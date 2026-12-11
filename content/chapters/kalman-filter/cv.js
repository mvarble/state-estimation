// A constant-velocity model on a line (position and velocity, step 1), its
// simulation from a seeded generator, the Kalman filter, and the
// Rauch–Tung–Striebel smoother. Shared by the plots of the filtering and
// smoothing chapters, so that both show the same data.

export function rng(seed) {
	let s = seed >>> 0;
	return () => {
		s = (s + 0x6d2b79f5) >>> 0;
		let t = s;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

// Standard normal variates from a uniform generator (Box–Muller).
export function normals(seed) {
	const u = rng(seed);
	return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
}

// 2 × 2 helpers on [[a, b], [c, d]].
const mul = (A, B) => [
	[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
	[A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
];
const tr = (A) => [
	[A[0][0], A[1][0]],
	[A[0][1], A[1][1]],
];
const add = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
const sub = (A, B) => A.map((r, i) => r.map((v, j) => v - B[i][j]));
const mv = (A, x) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
const inv = (A) => {
	const d = A[0][0] * A[1][1] - A[0][1] * A[1][0];
	return [
		[A[1][1] / d, -A[0][1] / d],
		[-A[1][0] / d, A[0][0] / d],
	];
};

export const F = [
	[1, 1],
	[0, 1],
];
export const Qof = (q) => [
	[q / 3, q / 2],
	[q / 2, q],
];

// Truth and position measurements at times 1..N; x₀ ~ N(0, diag(1, 1)).
export function simulate({ seed, q, r, N }) {
	const g = normals(seed);
	const x = [[g(), g()]];
	const y = [null];
	for (let k = 1; k <= N; k++) {
		// Process noise with covariance q [[1/3, 1/2], [1/2, 1]], via its Cholesky factor.
		const a = g();
		const b = g();
		const w = [Math.sqrt(q / 3) * a, Math.sqrt(q) * ((Math.sqrt(3) / 2) * a + 0.5 * b)];
		const prev = x[k - 1];
		x.push([prev[0] + prev[1] + w[0], prev[1] + w[1]]);
		y.push(x[k][0] + r * g());
	}
	return { x, y };
}

// Kalman filter with the model's q and r; returns predicted and filtered moments.
// A measurement given as null is missing, and its update is skipped.
export function kalman({ y, q, r, N }) {
	const Q = Qof(q);
	const m = [[0, 0]];
	const P = [
		[
			[1, 0],
			[0, 1],
		],
	];
	const mp = [null];
	const Pp = [null];
	const innov = [null];
	const S = [null];
	for (let k = 1; k <= N; k++) {
		const xm = mv(F, m[k - 1]);
		const Pm = add(mul(mul(F, P[k - 1]), tr(F)), Q);
		mp.push(xm);
		Pp.push(Pm);
		if (y[k] == null) {
			// No measurement at this time: the filtering law is the predictive law.
			innov.push(null);
			S.push(null);
			m.push(xm);
			P.push(Pm);
			continue;
		}
		const s = Pm[0][0] + r * r;
		const K = [Pm[0][0] / s, Pm[1][0] / s];
		const e = y[k] - xm[0];
		innov.push(e);
		S.push(s);
		m.push([xm[0] + K[0] * e, xm[1] + K[1] * e]);
		// Joseph form, for symmetry: (I − K H) P⁻ (I − K H)ᵀ + K r² Kᵀ.
		const IKH = [
			[1 - K[0], 0],
			[-K[1], 1],
		];
		P.push(
			add(mul(mul(IKH, Pm), tr(IKH)), [
				[K[0] * K[0] * r * r, K[0] * K[1] * r * r],
				[K[1] * K[0] * r * r, K[1] * K[1] * r * r],
			])
		);
	}
	return { m, P, mp, Pp, innov, S };
}

// Rauch–Tung–Striebel smoother on the output of `kalman`.
export function rts({ m, P, mp, Pp, N }) {
	const ms = new Array(N + 1);
	const Ps = new Array(N + 1);
	ms[N] = m[N];
	Ps[N] = P[N];
	for (let k = N - 1; k >= 0; k--) {
		const G = mul(mul(P[k], tr(F)), inv(Pp[k + 1]));
		const d = [ms[k + 1][0] - mp[k + 1][0], ms[k + 1][1] - mp[k + 1][1]];
		const c = mv(G, d);
		ms[k] = [m[k][0] + c[0], m[k][1] + c[1]];
		Ps[k] = add(P[k], mul(mul(G, sub(Ps[k + 1], Pp[k + 1])), tr(G)));
	}
	return { ms, Ps };
}
