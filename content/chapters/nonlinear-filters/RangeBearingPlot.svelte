<!--
    One measurement update with a range–bearing sensor at the origin. The
    prior on the target's planar position is Gaussian; the measurement is its
    range and bearing with independent Gaussian errors. The exact posterior
    density is evaluated on a grid and shaded. Over it are drawn the 2σ
    ellipses of the moment-matched Gaussian (the best Gaussian approximation,
    from the grid), the extended Kalman filter, the iterated extended Kalman
    filter, and the unscented Kalman filter.
-->
<script>
	let { children } = $props();

	let sigmaP = $state(2.5);
	let sigmaR = $state(0.1);
	let sigmaBdeg = $state(15);
	let seed = $state(2);

	const m0 = [0, 10];

	function rng(s0) {
		let s = s0 >>> 0;
		return () => {
			s = (s + 0x6d2b79f5) >>> 0;
			let t = s;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}
	function normals(s0) {
		const u = rng(s0);
		return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
	}

	const h = (x) => [Math.hypot(x[0], x[1]), Math.atan2(x[1], x[0])];
	const Dh = (x) => {
		const r2 = x[0] * x[0] + x[1] * x[1];
		const r = Math.sqrt(r2);
		return [
			[x[0] / r, x[1] / r],
			[-x[1] / r2, x[0] / r2],
		];
	};
	const mul = (A, B) => A.map((row) => B[0].map((_, j) => row.reduce((s, a, k) => s + a * B[k][j], 0)));
	const tr = (A) => A[0].map((_, j) => A.map((row) => row[j]));
	const inv2 = (A) => {
		const d = A[0][0] * A[1][1] - A[0][1] * A[1][0];
		return [
			[A[1][1] / d, -A[0][1] / d],
			[-A[1][0] / d, A[0][0] / d],
		];
	};
	const add = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
	const mv = (A, x) => A.map((row) => row[0] * x[0] + row[1] * x[1]);
	const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

	let sim = $derived.by(() => {
		const g = normals(500 + seed);
		const truth = [m0[0] + sigmaP * g(), m0[1] + sigmaP * g()];
		const hb = h(truth);
		const sb = (sigmaBdeg * Math.PI) / 180;
		const y = [hb[0] + sigmaR * g(), hb[1] + sb * g()];
		return { truth, y, sb };
	});

	// Linearised update about a point xl (EKF when xl is the prior mean).
	function linUpdate(xl, P0, R, y) {
		const H = Dh(xl);
		const S = add(mul(mul(H, P0), tr(H)), R);
		const K = mul(mul(P0, tr(H)), inv2(S));
		const hx = h(xl);
		const innov = [y[0] - hx[0] - (H[0][0] * (m0[0] - xl[0]) + H[0][1] * (m0[1] - xl[1])), wrap(y[1] - hx[1]) - (H[1][0] * (m0[0] - xl[0]) + H[1][1] * (m0[1] - xl[1]))];
		const d = mv(K, innov);
		const m = [m0[0] + d[0], m0[1] + d[1]];
		const KH = mul(K, H);
		const P = [
			[P0[0][0] - (KH[0][0] * P0[0][0] + KH[0][1] * P0[1][0]), P0[0][1] - (KH[0][0] * P0[0][1] + KH[0][1] * P0[1][1])],
			[P0[1][0] - (KH[1][0] * P0[0][0] + KH[1][1] * P0[1][0]), P0[1][1] - (KH[1][0] * P0[0][1] + KH[1][1] * P0[1][1])],
		];
		return { m, P };
	}

	let est = $derived.by(() => {
		const P0 = [
			[sigmaP * sigmaP, 0],
			[0, sigmaP * sigmaP],
		];
		const R = [
			[sigmaR * sigmaR, 0],
			[0, sim.sb * sim.sb],
		];
		const y = sim.y;
		const ekf = linUpdate(m0, P0, R, y);
		let xi = m0;
		let iekf = ekf;
		for (let j = 0; j < 20; j++) {
			iekf = linUpdate(xi, P0, R, y);
			xi = iekf.m;
		}
		// Unscented update, κ = 3 − n = 1.
		const n = 2;
		const kappa = 1;
		const c = Math.sqrt(n + kappa);
		const pts = [m0, [m0[0] + c * sigmaP, m0[1]], [m0[0] - c * sigmaP, m0[1]], [m0[0], m0[1] + c * sigmaP], [m0[0], m0[1] - c * sigmaP]];
		const W = [kappa / (n + kappa), ...Array(4).fill(1 / (2 * (n + kappa)))];
		const Y = pts.map(h);
		const yb = [0, 0];
		// Average bearings on the circle.
		yb[0] = Y.reduce((s, v, i) => s + W[i] * v[0], 0);
		yb[1] = Math.atan2(
			Y.reduce((s, v, i) => s + W[i] * Math.sin(v[1]), 0),
			Y.reduce((s, v, i) => s + W[i] * Math.cos(v[1]), 0)
		);
		let S = R.map((r) => [...r]);
		let C = [
			[0, 0],
			[0, 0],
		];
		Y.forEach((v, i) => {
			const dy = [v[0] - yb[0], wrap(v[1] - yb[1])];
			const dx = [pts[i][0] - m0[0], pts[i][1] - m0[1]];
			for (let a = 0; a < 2; a++)
				for (let b = 0; b < 2; b++) {
					S[a][b] += W[i] * dy[a] * dy[b];
					C[a][b] += W[i] * dx[a] * dy[b];
				}
		});
		const K = mul(C, inv2(S));
		const d = mv(K, [y[0] - yb[0], wrap(y[1] - yb[1])]);
		const KSKt = mul(mul(K, S), tr(K));
		const ukf = { m: [m0[0] + d[0], m0[1] + d[1]], P: add(P0, KSKt.map((r) => r.map((v) => -v))) };
		return { ekf, iekf, ukf };
	});

	// Exact posterior on a polar grid about the measurement: the likelihood is
	// negligible more than five standard deviations away in range or bearing.
	const GR = 30;
	const GT = 240;
	let grid = $derived.by(() => {
		const [yr, yb] = sim.y;
		const dr = Math.min(5 * sigmaR, 5 * sigmaP);
		const dt = Math.min(5 * sim.sb, (5 * sigmaP) / Math.max(yr, 1e-6), Math.PI);
		const vals = [];
		let max = -Infinity;
		for (let i = 0; i < GR; i++)
			for (let j = 0; j < GT; j++) {
				const r = Math.max(yr - dr + ((i + 0.5) * 2 * dr) / GR, 1e-6);
				const t = yb - dt + ((j + 0.5) * 2 * dt) / GT;
				const x = [r * Math.cos(t), r * Math.sin(t)];
				const lp =
					-((x[0] - m0[0]) ** 2 + (x[1] - m0[1]) ** 2) / (2 * sigmaP * sigmaP) -
					(yr - r) ** 2 / (2 * sigmaR * sigmaR) -
					wrap(yb - t) ** 2 / (2 * sim.sb * sim.sb);
				vals.push({ x, lp, r });
				if (lp > max) max = lp;
			}
		// Moments with the polar area element r dr dθ.
		let Z = 0;
		const mean = [0, 0];
		for (const v of vals) {
			v.p = Math.exp(v.lp - max);
			Z += v.p * v.r;
			mean[0] += v.p * v.r * v.x[0];
			mean[1] += v.p * v.r * v.x[1];
		}
		mean[0] /= Z;
		mean[1] /= Z;
		const P = [
			[0, 0],
			[0, 0],
		];
		for (const v of vals) {
			const d = [v.x[0] - mean[0], v.x[1] - mean[1]];
			for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) P[a][b] += (v.p * v.r * d[a] * d[b]) / Z;
		}
		return { vals, mean, P };
	});

	const W = 720;
	const Hh = 470;
	const plot = { x: 20, y: 10, s: 450 };
	const lmax = (P) => {
		const t = (P[0][0] + P[1][1]) / 2;
		return t + Math.sqrt(Math.max(t * t - (P[0][0] * P[1][1] - P[0][1] * P[1][0]), 0));
	};
	// The view: a square about the exact posterior mean that holds every ellipse.
	let view = $derived.by(() => {
		const c = grid.mean;
		let half = 0.5;
		for (const it of [{ m: grid.mean, P: grid.P }, est.ekf, est.iekf, est.ukf])
			half = Math.max(half, Math.abs(it.m[0] - c[0]) + 2.3 * Math.sqrt(lmax(it.P)), Math.abs(it.m[1] - c[1]) + 2.3 * Math.sqrt(lmax(it.P)));
		return { c, half: 1.1 * half };
	});
	let sx = $derived((x) => plot.x + ((x - (view.c[0] - view.half)) / (2 * view.half)) * plot.s);
	let sy = $derived((y) => plot.y + ((view.c[1] + view.half - y) / (2 * view.half)) * plot.s);

	function ellipse(m, P) {
		const a = P[0][0];
		const b = P[0][1];
		const d = P[1][1];
		const l11 = Math.sqrt(Math.max(a, 1e-12));
		const l21 = b / l11;
		const l22 = Math.sqrt(Math.max(d - l21 * l21, 1e-12));
		const pts = [];
		for (let i = 0; i <= 80; i++) {
			const t = (2 * Math.PI * i) / 80;
			const u = 2 * Math.cos(t);
			const v = 2 * Math.sin(t);
			pts.push(`${sx(m[0] + l11 * u)},${sy(m[1] + l21 * u + l22 * v)}`);
		}
		return pts.join(' ');
	}
	function mahal(m) {
		const d = [m[0] - grid.mean[0], m[1] - grid.mean[1]];
		const Pi = inv2(grid.P);
		return Math.sqrt(d[0] * (Pi[0][0] * d[0] + Pi[0][1] * d[1]) + d[1] * (Pi[1][0] * d[0] + Pi[1][1] * d[1]));
	}
	let items = $derived([
		{ name: 'best Gaussian', m: grid.mean, P: grid.P, color: 'var(--ink)', dash: '' },
		{ name: 'EKF', m: est.ekf.m, P: est.ekf.P, color: 'var(--series-2)', dash: '6 4' },
		{ name: 'iterated EKF', m: est.iekf.m, P: est.iekf.P, color: 'var(--series-3)', dash: '2 3' },
		{ name: 'UKF', m: est.ukf.m, P: est.ukf.P, color: 'var(--series-4)', dash: '10 3 2 3' },
	]);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {Hh}" role="img" aria-label="Exact posterior of a range and bearing measurement against Gaussian filter approximations">
		<rect x="0" y="0" width={W} height={Hh} fill="var(--paper-raised)" />
		<rect x={plot.x} y={plot.y} width={plot.s} height={plot.s} fill="none" stroke="var(--rule)" />
		<defs>
			<clipPath id="rb-clip"><rect x={plot.x} y={plot.y} width={plot.s} height={plot.s} /></clipPath>
		</defs>
		<g clip-path="url(#rb-clip)">
			{#each grid.vals as v, i (i)}
				{#if v.p > 0.004}
					<circle cx={sx(v.x[0])} cy={sy(v.x[1])} r="2" fill="var(--series-1)" fill-opacity={0.6 * Math.sqrt(v.p)} />
				{/if}
			{/each}
		<!-- prior 2σ circle -->
		<circle cx={sx(m0[0])} cy={sy(m0[1])} r={(2 * sigmaP / (2 * view.half)) * plot.s} fill="none" stroke="var(--muted)" stroke-dasharray="3 3" />
		{#each items as it (it.name)}
			<polygon points={ellipse(it.m, it.P)} fill="none" stroke={it.color} stroke-width="1.8" stroke-dasharray={it.dash} />
			<circle cx={sx(it.m[0])} cy={sy(it.m[1])} r="2.5" fill={it.color} />
		{/each}
		<path d="M{sx(sim.truth[0]) - 5},{sy(sim.truth[1])} h10 M{sx(sim.truth[0])},{sy(sim.truth[1]) - 5} v10" stroke="var(--ink)" stroke-width="1.5" />
		</g>

		<g font-size="12" fill="var(--muted)">
			{#each items as it, i (it.name)}
				<line x1={500} x2={530} y1={40 + 26 * i} y2={40 + 26 * i} stroke={it.color} stroke-width="1.8" stroke-dasharray={it.dash} />
				<text x={538} y={44 + 26 * i}>{it.name}</text>
			{/each}
			<circle cx={507} cy={145} r="3" fill="var(--series-1)" fill-opacity="0.6" /><circle cx={515} cy={145} r="3" fill="var(--series-1)" fill-opacity="0.6" /><circle cx={523} cy={145} r="3" fill="var(--series-1)" fill-opacity="0.6" />
			<text x={538} y={149}>exact posterior</text>
			<line x1={500} x2={530} y1={170} y2={170} stroke="var(--muted)" stroke-dasharray="3 3" />
			<text x={538} y={174}>prior (2σ)</text>
			<path d="M510,196 h10 M515,191 v10" stroke="var(--ink)" stroke-width="1.5" />
			<text x={538} y={200}>true position</text>
			<text x={500} y={240}>sensor at the origin, 10 units</text>
			<text x={500} y={256}>below the prior mean; view zoomed</text>
			<text x={500} y={290}>distance of each mean from the</text>
			<text x={500} y={306}>exact posterior mean, in posterior</text>
			<text x={500} y={322}>standard deviations:</text>
			{#each items.slice(1) as it, i (it.name)}
				<text x={510} y={344 + 18 * i}>{it.name}: {mahal(it.m).toFixed(2)}</text>
			{/each}
		</g>
	</svg>
	<div class="controls">
		<label>prior σ <input type="range" min="0.3" max="4" step="0.1" bind:value={sigmaP} /> {sigmaP.toFixed(1)}</label>
		<label>range σ <input type="range" min="0.02" max="1" step="0.02" bind:value={sigmaR} /> {sigmaR.toFixed(2)}</label>
		<label>bearing σ (degrees) <input type="range" min="0.5" max="20" step="0.5" bind:value={sigmaBdeg} /> {sigmaBdeg.toFixed(1)}</label>
		<label>draw <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
	</div>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
