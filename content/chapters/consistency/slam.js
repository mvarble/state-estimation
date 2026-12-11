// Planar SLAM with odometry and relative-position measurements of landmarks,
// estimated by three extended Kalman filters that differ only in where their
// Jacobians are evaluated: the standard EKF (latest estimates), the
// first-estimates-Jacobian EKF, and the ideal EKF (true states).

function rng(seed) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
function normal(u) {
	let spare = null;
	return () => {
		if (spare !== null) {
			const s = spare;
			spare = null;
			return s;
		}
		const r = Math.sqrt(-2 * Math.log(1 - u()));
		const t = 2 * Math.PI * u();
		spare = r * Math.sin(t);
		return r * Math.cos(t);
	};
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const LANDMARKS = Array.from({ length: 16 }, (_, j) => {
	const a = (2 * Math.PI * j) / 16;
	const rad = j % 2 ? 3.6 : 6.4;
	return [rad * Math.cos(a), rad * Math.sin(a)];
});
const R0 = 5; // radius of the circular path
export const STEPS = 240; // three laps
const dTheta = (6 * Math.PI) / STEPS;
const dStep = 2 * R0 * Math.sin(dTheta / 2);

function truePath() {
	const x = [[R0, 0, Math.PI / 2]];
	for (let k = 1; k <= STEPS; k++) {
		const [px, py, th] = x[k - 1];
		const c = Math.cos(th + dTheta / 2);
		const s = Math.sin(th + dTheta / 2);
		// odometry (d, 0) expressed in the frame rotated by half the turn
		x.push([px + dStep * c, py + dStep * s, th + dTheta]);
	}
	return x;
}

// Odometry: displacement in the body frame and heading change.
function odometryTruth(x) {
	const out = [];
	for (let k = 1; k <= STEPS; k++) {
		const [px, py, th] = x[k - 1];
		const dx = x[k][0] - px;
		const dy = x[k][1] - py;
		const c = Math.cos(th);
		const s = Math.sin(th);
		out.push([c * dx + s * dy, -s * dx + c * dy, x[k][2] - th]);
	}
	return out;
}

const PATH = truePath();
const ODO = odometryTruth(PATH);
const L = LANDMARKS.length;
const n = 3 + 2 * L;

function zeros(r, c) {
	return Array.from({ length: r }, () => new Array(c).fill(0));
}

// One run: simulate noisy odometry and measurements, then run each filter.
function run(seed, sd, sth, sz, kinds, range) {
	const u = rng(seed);
	const g = normal(u);
	const odo = ODO.map(([a, b, c]) => [a + sd * g(), b + sd * g(), c + sth * g()]);
	const meas = [];
	for (let k = 0; k <= STEPS; k++) {
		const [px, py, th] = PATH[k];
		const c = Math.cos(th);
		const s = Math.sin(th);
		meas.push(
			LANDMARKS.map(([lx, ly]) => [c * (lx - px) + s * (ly - py) + sz * g(), -s * (lx - px) + c * (ly - py) + sz * g()]),
		);
	}
	const out = {};
	for (const kind of kinds) out[kind] = filter(kind, odo, meas, sd, sth, sz, range);
	return out;
}

function filter(kind, odo, meas, sd, sth, sz, range) {
	// Initial pose known exactly; landmarks initialised from the first measurement.
	const x = new Array(n).fill(0);
	const P = zeros(n, n);
	x[0] = PATH[0][0];
	x[1] = PATH[0][1];
	x[2] = PATH[0][2];
	const seen = new Array(L).fill(false);
	const firstLm = new Array(2 * L).fill(0); // first estimates of the landmarks
	// Augment the state with landmark j from its first measurement z: l = p + C(theta) z.
	const initialise = (j, z) => {
		const c = Math.cos(x[2]);
		const s = Math.sin(x[2]);
		const wx = c * z[0] - s * z[1];
		const wy = s * z[0] + c * z[1];
		const i = 3 + 2 * j;
		x[i] = x[0] + wx;
		x[i + 1] = x[1] + wy;
		// Jacobian with respect to the pose: [I, J C z] with J C z = (-wy, wx).
		const Jp = [
			[1, 0, -wy],
			[0, 1, wx],
		];
		for (let q = 0; q < n; q++)
			for (let r = 0; r < 2; r++) P[i + r][q] = Jp[r][0] * P[0][q] + Jp[r][1] * P[1][q] + Jp[r][2] * P[2][q];
		for (let q = 0; q < n; q++) for (let r = 0; r < 2; r++) P[q][i + r] = P[i + r][q];
		for (let r = 0; r < 2; r++)
			for (let t = 0; t < 2; t++)
				P[i + r][i + t] = Jp[r][0] * P[0][i + t] + Jp[r][1] * P[1][i + t] + Jp[r][2] * P[2][i + t] + (r === t ? sz * sz : 0);
		firstLm[2 * j] = x[i];
		firstLm[2 * j + 1] = x[i + 1];
		seen[j] = true;
	};
	for (let j = 0; j < L; j++)
		if (Math.hypot(LANDMARKS[j][0] - PATH[0][0], LANDMARKS[j][1] - PATH[0][1]) <= range) initialise(j, meas[0][j]);
	let firstPrevPose = x.slice(0, 2); // first estimate of the previous position
	const nees = [0];
	const herr = [0];
	const hvar = [0];
	for (let k = 1; k <= STEPS; k++) {
		// ---- prediction
		const [dx, dy, dth] = odo[k - 1];
		const th = x[2];
		const c = Math.cos(th);
		const s = Math.sin(th);
		const xp = [x[0] + c * dx - s * dy, x[1] + s * dx + c * dy, x[2] + dth];
		// Jacobian of the pose with respect to the previous heading: J (p_k - p_{k-1}).
		let a;
		let b;
		if (kind === 'ekf') {
			a = -(xp[1] - x[1]);
			b = xp[0] - x[0];
		} else if (kind === 'fej') {
			a = -(xp[1] - firstPrevPose[1]);
			b = xp[0] - firstPrevPose[0];
		} else {
			a = -(PATH[k][1] - PATH[k - 1][1]);
			b = PATH[k][0] - PATH[k - 1][0];
		}
		// P <- F P F^T + G Q G^T, with F = I except F[0][2] = a, F[1][2] = b.
		for (let j = 0; j < n; j++) {
			P[0][j] += a * P[2][j];
			P[1][j] += b * P[2][j];
		}
		for (let i = 0; i < n; i++) {
			P[i][0] += a * P[i][2];
			P[i][1] += b * P[i][2];
		}
		// G = blockdiag(C(theta), 1) and Q = diag(sd^2, sd^2, sth^2), so G Q G^T = diag(sd^2, sd^2, sth^2).
		P[0][0] += sd * sd;
		P[1][1] += sd * sd;
		P[2][2] += sth * sth;
		x[0] = xp[0];
		x[1] = xp[1];
		x[2] = xp[2];
		const firstPose = x.slice(0, 3);
		// ---- update: all landmarks, linearised once, processed sequentially.
		const lin = x.slice(); // the point of the residual
		let lp; // pose for the Jacobian
		if (kind === 'ideal') lp = PATH[k];
		else lp = firstPose;
		const ct = Math.cos(lp[2]);
		const st = Math.sin(lp[2]);
		for (let j = 0; j < L; j++) {
			if (Math.hypot(LANDMARKS[j][0] - PATH[k][0], LANDMARKS[j][1] - PATH[k][1]) > range) continue;
			if (!seen[j]) continue;
			let lx;
			let ly;
			if (kind === 'ekf') {
				lx = lin[3 + 2 * j];
				ly = lin[4 + 2 * j];
			} else if (kind === 'fej') {
				lx = firstLm[2 * j];
				ly = firstLm[2 * j + 1];
			} else {
				[lx, ly] = LANDMARKS[j];
			}
			// h = C^T (l - p); dh/dp = -C^T, dh/dth = -C^T J (l - p), dh/dl = C^T.
			const ex = lx - lp[0];
			const ey = ly - lp[1];
			const H = zeros(2, n);
			H[0][0] = -ct;
			H[0][1] = -st;
			H[1][0] = st;
			H[1][1] = -ct;
			// C^T J (ex,ey) with J(ex,ey) = (-ey, ex)
			H[0][2] = -(ct * -ey + st * ex);
			H[1][2] = -(-st * -ey + ct * ex);
			H[0][3 + 2 * j] = ct;
			H[0][4 + 2 * j] = st;
			H[1][3 + 2 * j] = -st;
			H[1][4 + 2 * j] = ct;
			// residual of the linearised model about `lin`
			const c0 = Math.cos(lin[2]);
			const s0 = Math.sin(lin[2]);
			const fx = lin[3 + 2 * j] - lin[0];
			const fy = lin[4 + 2 * j] - lin[1];
			const h0 = [c0 * fx + s0 * fy, -s0 * fx + c0 * fy];
			const r = [meas[k][j][0] - h0[0], meas[k][j][1] - h0[1]];
			for (let i = 0; i < 2; i++) for (let q = 0; q < n; q++) r[i] -= H[i][q] * (q === 2 ? wrap(x[q] - lin[q]) : x[q] - lin[q]);
			// gain; the Jacobian is nonzero only in the pose and in landmark j
			const idx = [0, 1, 2, 3 + 2 * j, 4 + 2 * j];
			const PHt = zeros(n, 2);
			for (let i = 0; i < n; i++) {
				const Pi = P[i];
				for (let q = 0; q < 2; q++) {
					const Hq = H[q];
					let v = 0;
					for (const t of idx) v += Pi[t] * Hq[t];
					PHt[i][q] = v;
				}
			}
			const S = [
				[sz * sz, 0],
				[0, sz * sz],
			];
			for (let i = 0; i < 2; i++) for (let q = 0; q < 2; q++) for (const t of idx) S[i][q] += H[i][t] * PHt[t][q];
			const det = S[0][0] * S[1][1] - S[0][1] * S[1][0];
			const Si = [
				[S[1][1] / det, -S[0][1] / det],
				[-S[1][0] / det, S[0][0] / det],
			];
			const K = zeros(n, 2);
			for (let i = 0; i < n; i++)
				for (let q = 0; q < 2; q++) K[i][q] = PHt[i][0] * Si[0][q] + PHt[i][1] * Si[1][q];
			for (let i = 0; i < n; i++) x[i] += K[i][0] * r[0] + K[i][1] * r[1];
			// P <- P - K S K^T, written symmetrically as P - (K PHt^T + PHt K^T) / 2.
			for (let i = 0; i < n; i++) {
				const Pi = P[i];
				const [k0, k1] = K[i];
				const [h0, h1] = PHt[i];
				for (let q = 0; q <= i; q++) {
					const v = (k0 * PHt[q][0] + k1 * PHt[q][1] + h0 * K[q][0] + h1 * K[q][1]) / 2;
					Pi[q] -= v;
					if (q !== i) P[q][i] -= v;
				}
			}
		}
		x[2] = wrap(x[2]);
		for (let j = 0; j < L; j++)
			if (!seen[j] && Math.hypot(LANDMARKS[j][0] - PATH[k][0], LANDMARKS[j][1] - PATH[k][1]) <= range) initialise(j, meas[k][j]);
		firstPrevPose = firstPose.slice(0, 2);
		// ---- NEES of the robot pose
		const e = [PATH[k][0] - x[0], PATH[k][1] - x[1], wrap(PATH[k][2] - x[2])];
		nees.push(quad(e, [P[0].slice(0, 3), P[1].slice(0, 3), P[2].slice(0, 3)]));
		herr.push(e[2] * e[2]);
		hvar.push(P[2][2]);
	}
	return { nees, herr, hvar };
}

// e^T A^{-1} e for a 3x3 symmetric positive definite A.
function quad(e, A) {
	const [[a, b, c], [, d, f], [, , g]] = A;
	const C00 = d * g - f * f;
	const C01 = -(b * g - c * f);
	const C02 = b * f - c * d;
	const C11 = a * g - c * c;
	const C12 = -(a * f - b * c);
	const C22 = a * d - b * b;
	const det = a * C00 + b * C01 + c * C02;
	const [x, y, z] = e;
	return (C00 * x * x + C11 * y * y + C22 * z * z + 2 * (C01 * x * y + C02 * x * z + C12 * y * z)) / det;
}

// Over `runs` Monte Carlo runs, for each filter and time step: the average NEES
// of the pose, the root mean squared heading error, and the root mean reported
// heading variance.
export function monteCarlo({ runs, sd, sth, sz, seed, range = Infinity }) {
	const kinds = ['ideal', 'fej', 'ekf'];
	const blank = () => new Array(STEPS + 1).fill(0);
	const out = Object.fromEntries(kinds.map((k) => [k, { nees: blank(), hrms: blank(), hsd: blank() }]));
	for (let m = 0; m < runs; m++) {
		const r = run(seed * 1000 + m + 1, sd, sth, sz, kinds, range);
		for (const kind of kinds)
			for (let k = 0; k <= STEPS; k++) {
				out[kind].nees[k] += r[kind].nees[k] / runs;
				out[kind].hrms[k] += r[kind].herr[k] / runs;
				out[kind].hsd[k] += r[kind].hvar[k] / runs;
			}
	}
	for (const kind of kinds) {
		out[kind].hrms = out[kind].hrms.map(Math.sqrt);
		out[kind].hsd = out[kind].hsd.map(Math.sqrt);
	}
	return out;
}

// Two-sided acceptance region for the average of `runs` independent chi-square(dof)
// variables, by the Wilson–Hilferty approximation.
export function band(runs, dof, z = 1.96) {
	const nu = runs * dof;
	const q = (zz) => nu * (1 - 2 / (9 * nu) + zz * Math.sqrt(2 / (9 * nu))) ** 3;
	return [q(-z) / runs, q(z) / runs];
}

export { PATH };
