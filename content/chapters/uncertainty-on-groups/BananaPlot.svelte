<!--
    Dead reckoning in the plane: a robot drives straight ahead in unit steps
    with noisy odometry, so its pose after K steps is a product of K noisy
    increments in SE(2). Samples of the final position, the 95% ellipse of
    the moment-matched Gaussian in the plane, and the 95% region of the
    concentrated Gaussian on SE(2) obtained by compounding to first order
    (drawn as the image in the plane of the surface of its tangent-space
    ellipsoid). Seeded, so the same on every load.
-->
<script>
	import { exp, compose, inverse, log, adjoint, mul, transpose, inv3, chol3 } from './se2.js';

	let { children } = $props();

	let K = $state(30);
	let sthDeg = $state(2);
	let sxy = $state(0.05);
	let seed = $state(1);

	function rng(s) {
		let a = s >>> 0;
		return () => {
			a = (a + 0x6d2b79f5) >>> 0;
			let t = a;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}
	const step = [1, 0, 0];
	const M = 1500;
	const C95_2 = 5.991;
	const C95_3 = 7.815;

	let sim = $derived.by(() => {
		const u = rng(seed);
		const gauss = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
		const sth = (sthDeg * Math.PI) / 180;
		const U = exp(step);
		// samples
		const pts = [];
		for (let m = 0; m < M; m++) {
			let X = [0, 0, 0];
			for (let k = 0; k < K; k++) X = compose(compose(X, U), exp([sxy * gauss(), sxy * gauss(), sth * gauss()]));
			pts.push(X);
		}
		// concentrated Gaussian by first-order compounding
		let Xbar = [0, 0, 0];
		let S = [
			[0, 0, 0],
			[0, 0, 0],
			[0, 0, 0],
		];
		const Q = [
			[sxy * sxy, 0, 0],
			[0, sxy * sxy, 0],
			[0, 0, sth * sth],
		];
		const A = adjoint(inverse(U));
		for (let k = 0; k < K; k++) {
			Xbar = compose(Xbar, U);
			S = mul(mul(A, S), transpose(A)).map((r, i) => r.map((v, j) => v + Q[i][j]));
		}
		// moment-matched Gaussian of the position
		let mx = 0;
		let my = 0;
		for (const p of pts) {
			mx += p[0] / M;
			my += p[1] / M;
		}
		let cxx = 0;
		let cxy = 0;
		let cyy = 0;
		for (const p of pts) {
			cxx += (p[0] - mx) ** 2 / M;
			cxy += ((p[0] - mx) * (p[1] - my)) / M;
			cyy += (p[1] - my) ** 2 / M;
		}
		// fractions inside the two 95% regions
		const det = cxx * cyy - cxy * cxy;
		const Si = inv3(S);
		let inXY = 0;
		let inG = 0;
		const Xinv = inverse(Xbar);
		for (const p of pts) {
			const dx = p[0] - mx;
			const dy = p[1] - my;
			if ((cyy * dx * dx - 2 * cxy * dx * dy + cxx * dy * dy) / det <= C95_2) inXY++;
			const xi = log(compose(Xinv, p));
			let q = 0;
			for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += xi[i] * Si[i][j] * xi[j];
			if (q <= C95_3) inG++;
		}
		// the image of the 95% tangent ellipsoid
		const L = chol3(S);
		const shell = [];
		const r = Math.sqrt(C95_3);
		for (let i = 0; i < 40; i++) {
			const ph = Math.PI * ((i + 0.5) / 40);
			for (let j = 0; j < 72; j++) {
				const th = (2 * Math.PI * j) / 72;
				const s = [Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph)];
				const xi = [0, 1, 2].map((a) => r * (L[a][0] * s[0] + L[a][1] * s[1] + L[a][2] * s[2]));
				shell.push(compose(Xbar, exp(xi)));
			}
		}
		return { pts, Xbar, mx, my, cxx, cxy, cyy, inXY: inXY / M, inG: inG / M, shell };
	});

	const W = 780;
	const H = 380;
	const P = { x: 30, y: 14, w: 520, h: 352 };
	let view = $derived.by(() => {
		let x0 = Infinity;
		let x1 = -Infinity;
		let y0 = Infinity;
		let y1 = -Infinity;
		for (const p of [...sim.pts, ...sim.shell]) {
			x0 = Math.min(x0, p[0]);
			x1 = Math.max(x1, p[0]);
			y0 = Math.min(y0, p[1]);
			y1 = Math.max(y1, p[1]);
		}
		const s = Math.max((x1 - x0) / P.w, (y1 - y0) / P.h) * 1.08;
		return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, s };
	});
	const sx = (x) => P.x + P.w / 2 + (x - view.cx) / view.s;
	const sy = (y) => P.y + P.h / 2 - (y - view.cy) / view.s;
	let ellipse = $derived.by(() => {
		const { cxx, cxy, cyy, mx, my } = sim;
		const t = (cxx + cyy) / 2;
		const d = Math.sqrt(Math.max(t * t - (cxx * cyy - cxy * cxy), 0));
		const l1 = t + d;
		const l2 = Math.max(t - d, 0);
		const ang = Math.atan2(l1 - cxx, cxy || 1e-12);
		const pts = [];
		for (let i = 0; i <= 96; i++) {
			const a = (2 * Math.PI * i) / 96;
			const u = Math.sqrt(C95_2 * l1) * Math.cos(a);
			const v = Math.sqrt(C95_2 * l2) * Math.sin(a);
			pts.push(`${sx(mx + u * Math.cos(ang) - v * Math.sin(ang))},${sy(my + u * Math.sin(ang) + v * Math.cos(ang))}`);
		}
		return pts.join(' ');
	});
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Samples of a dead-reckoned position with two approximations of their law">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each sim.shell as p, i (i)}
			<circle cx={sx(p[0])} cy={sy(p[1])} r="1.2" fill="var(--series-2)" fill-opacity="0.12" />
		{/each}
		{#each sim.pts as p, i (i)}
			<circle cx={sx(p[0])} cy={sy(p[1])} r="1.4" fill="var(--series-1)" fill-opacity="0.55" />
		{/each}
		<polyline points={ellipse} fill="none" stroke="var(--series-3)" stroke-width="2" stroke-dasharray="6 4" />
		<path d="M{sx(sim.Xbar[0]) - 6},{sy(sim.Xbar[1])} h12 M{sx(sim.Xbar[0])},{sy(sim.Xbar[1]) - 6} v12" stroke="var(--ink)" stroke-width="1.5" />
		<g font-size="11" fill="var(--muted)">
			<circle cx="570" cy="40" r="3" fill="var(--series-1)" />
			<text x="580" y="44">samples of the position</text>
			<line x1="564" x2="578" y1="64" y2="64" stroke="var(--series-3)" stroke-width="2" stroke-dasharray="6 4" />
			<text x="584" y="68">95% ellipse of the</text>
			<text x="584" y="82">moment-matched Gaussian</text>
			<circle cx="566" cy="102" r="3" fill="var(--series-2)" fill-opacity="0.5" />
			<circle cx="574" cy="102" r="3" fill="var(--series-2)" fill-opacity="0.5" />
			<text x="584" y="106">95% region of the</text>
			<text x="584" y="120">concentrated Gaussian</text>
			<text x="564" y="146">+ location X̄,</text>
			<text x="576" y="160">{K} units from the start</text>
			<text x="564" y="196">fraction of samples inside:</text>
			<text x="572" y="214">Gaussian in the plane {(100 * sim.inXY).toFixed(1)}%</text>
			<text x="572" y="230">concentrated Gaussian {(100 * sim.inG).toFixed(1)}%</text>
		</g>
	</svg>
	<div class="controls">
		<label>steps <input type="range" min="5" max="60" step="1" bind:value={K} /> {K}</label>
		<label>heading noise per step (degrees) <input type="range" min="0.2" max="6" step="0.1" bind:value={sthDeg} /> {sthDeg.toFixed(1)}</label>
		<label>position noise per step <input type="range" min="0.005" max="0.08" step="0.005" bind:value={sxy} /> {sxy.toFixed(3)}</label>
		<label>seed <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
	</div>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
