<!--
    A Kalman filter on the constant-velocity model. Top: position (truth,
    measurements, filtered mean with a band of ±2 filtered standard
    deviations). Bottom: velocity, which is never measured. The filter's model
    may use a process noise intensity different from the one that generated
    the data, to show what a mis-specified filter reports.
-->
<script>
	import { simulate, kalman } from './cv.js';

	let { children } = $props();

	let logQ = $state(-1.3);
	let logMismatch = $state(0);
	let r = $state(2);
	let seed = $state(1);

	const N = 60;
	let data = $derived(simulate({ seed, q: 10 ** logQ, r, N }));
	let qModel = $derived(10 ** (logQ + logMismatch));
	let filt = $derived(kalman({ y: data.y, q: qModel, r, N }));

	let stats = $derived.by(() => {
		let se = 0;
		let nis = 0;
		let inside = 0;
		for (let k = 1; k <= N; k++) {
			const e = filt.m[k][0] - data.x[k][0];
			se += e * e;
			nis += (filt.innov[k] * filt.innov[k]) / filt.S[k];
			if (Math.abs(e) <= 2 * Math.sqrt(filt.P[k][0][0])) inside++;
		}
		return { rmse: Math.sqrt(se / N), nis: nis / N, inside: inside / N };
	});

	const W = 720;
	const pad = { l: 46, r: 12 };
	const panelH = 170;
	const tops = [12, 12 + panelH + 30];
	const H = tops[1] + panelH + 30;
	const sx = (k) => pad.l + (k / N) * (W - pad.l - pad.r);

	function range(values) {
		let lo = Math.min(...values);
		let hi = Math.max(...values);
		const m = 0.08 * (hi - lo || 1);
		return [lo - m, hi + m];
	}
	// The position panel shows everything relative to the true position, so
	// that the uncertainty band is not swamped by the motion.
	const off = (k, i) => (i == 0 ? data.x[k][0] : 0);
	let posRange = $derived(
		range([
			...data.y.slice(1).map((v, j) => v - data.x[j + 1][0]),
			...filt.m.map((v, k) => v[0] - off(k, 0) + 2 * Math.sqrt(filt.P[k][0][0])),
			...filt.m.map((v, k) => v[0] - off(k, 0) - 2 * Math.sqrt(filt.P[k][0][0])),
		])
	);
	let velRange = $derived(
		range([
			...data.x.map((v) => v[1]),
			...filt.m.map((v, k) => v[1] + 2 * Math.sqrt(filt.P[k][1][1])),
			...filt.m.map((v, k) => v[1] - 2 * Math.sqrt(filt.P[k][1][1])),
		])
	);
	const sy = (v, [lo, hi], top) => top + ((hi - v) / (hi - lo)) * panelH;
	const line = (vals, rg, top) => vals.map((v, k) => `${k ? 'L' : 'M'}${sx(k)},${sy(v, rg, top)}`).join(' ');
	function band(i, rg, top) {
		const up = filt.m.map((v, k) => `${sx(k)},${sy(v[i] - off(k, i) + 2 * Math.sqrt(filt.P[k][i][i]), rg, top)}`);
		const dn = filt.m
			.map((v, k) => `${sx(k)},${sy(v[i] - off(k, i) - 2 * Math.sqrt(filt.P[k][i][i]), rg, top)}`)
			.reverse();
		return [...up, ...dn].join(' ');
	}
	function ticks([lo, hi]) {
		const step = 10 ** Math.floor(Math.log10((hi - lo) / 3));
		const s = (hi - lo) / step > 12 ? 5 * step : (hi - lo) / step > 6 ? 2 * step : step;
		const out = [];
		for (let t = Math.ceil(lo / s) * s; t <= hi; t += s) out.push(Math.round(t / s) * s);
		return out;
	}
	const xticks = [0, 10, 20, 30, 40, 50, 60];
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A Kalman filter tracking position and velocity">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each [{ i: 0, rg: posRange, top: tops[0], label: 'position, relative to the true position' }, { i: 1, rg: velRange, top: tops[1], label: 'velocity' }] as p (p.label)}
			{#each ticks(p.rg) as t (t)}
				<line x1={pad.l} x2={W - pad.r} y1={sy(t, p.rg, p.top)} y2={sy(t, p.rg, p.top)} stroke="var(--rule)" stroke-width="0.6" />
				<text x={pad.l - 6} y={sy(t, p.rg, p.top) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{t}</text>
			{/each}
			{#each xticks as t (t)}
				<text x={sx(t)} y={p.top + panelH + 13} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
			{/each}
			<text x={pad.l + 4} y={p.top + 12} font-size="11" fill="var(--muted)">{p.label}</text>
			<polygon points={band(p.i, p.rg, p.top)} fill="var(--series-1)" fill-opacity="0.15" stroke="none" />
			<path d={line(data.x.map((v, k) => v[p.i] - off(k, p.i)), p.rg, p.top)} fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 3" />
			<path d={line(filt.m.map((v, k) => v[p.i] - off(k, p.i)), p.rg, p.top)} fill="none" stroke="var(--series-1)" stroke-width="2" />
		{/each}
		{#each data.y as yk, k (k)}
			{#if k > 0}
				<circle cx={sx(k)} cy={sy(yk - data.x[k][0], posRange, tops[0])} r="2.4" fill="var(--series-2)" />
			{/if}
		{/each}
		<g font-size="11" fill="var(--muted)">
			<line x1={pad.l} x2={pad.l + 18} y1={H - 10} y2={H - 10} stroke="var(--ink)" stroke-dasharray="4 3" />
			<text x={pad.l + 22} y={H - 6}>truth</text>
			<circle cx={pad.l + 70} cy={H - 10} r="3" fill="var(--series-2)" />
			<text x={pad.l + 78} y={H - 6}>measurements</text>
			<line x1={pad.l + 170} x2={pad.l + 188} y1={H - 10} y2={H - 10} stroke="var(--series-1)" stroke-width="2" />
			<text x={pad.l + 192} y={H - 6}>filtered mean</text>
			<rect x={pad.l + 284} y={H - 15} width="18" height="10" fill="var(--series-1)" fill-opacity="0.15" />
			<text x={pad.l + 306} y={H - 6}>± 2 filtered standard deviations</text>
			<text x={W - pad.r} y={H - 6} text-anchor="end">time step</text>
		</g>
	</svg>
	<div class="controls">
		<label>log₁₀ q (true) <input type="range" min="-3" max="0.5" step="0.1" bind:value={logQ} /> {logQ.toFixed(1)}</label>
		<label>log₁₀ (q model / q true) <input type="range" min="-2" max="2" step="0.1" bind:value={logMismatch} /> {logMismatch.toFixed(1)}</label>
		<label>r <input type="range" min="0.2" max="5" step="0.1" bind:value={r} /> {r.toFixed(1)}</label>
		<label>data <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		root mean squared position error {stats.rmse.toFixed(2)} · truth inside the band at {(100 * stats.inside).toFixed(0)}% of
		times · average normalised innovation squared {stats.nis.toFixed(2)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
