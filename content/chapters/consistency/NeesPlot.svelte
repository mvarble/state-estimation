<!--
    Monte Carlo consistency test of three extended Kalman filters for planar
    SLAM (see slam.js). Top: the average over runs of the normalised
    estimation error squared of the robot pose, against the two-sided 95%
    acceptance region. Bottom: the root mean squared heading error (solid)
    against the root mean reported heading variance (dashed). Recomputed when
    a slider is released, since a recomputation takes a moment.
-->
<script>
	import { monteCarlo, band, STEPS } from './slam.js';

	let { children } = $props();

	const RANGE = 3.5;
	let draft = $state({ sd: 0.1, sthDeg: 1.7, sz: 0.5, runs: 25, seed: 1 });
	let params = $state({ sd: 0.1, sthDeg: 1.7, sz: 0.5, runs: 25, seed: 1 });
	const apply = () => (params = { ...draft });

	let mc = $derived(
		monteCarlo({
			runs: params.runs,
			sd: params.sd,
			sth: (params.sthDeg * Math.PI) / 180,
			sz: params.sz,
			seed: params.seed,
			range: RANGE,
		})
	);
	let bounds = $derived(band(params.runs, 3));

	const kinds = [
		{ key: 'ideal', label: 'ideal EKF (Jacobians at the truth)', color: 'var(--series-3)', dash: '' },
		{ key: 'fej', label: 'first-estimates Jacobian EKF', color: 'var(--series-4)', dash: '' },
		{ key: 'ekf', label: 'standard EKF', color: 'var(--series-1)', dash: '' },
	];

	const W = 720;
	const pad = { l: 46, r: 12 };
	const panelH = 170;
	const tops = [26, 26 + panelH + 46];
	const H = tops[1] + panelH + 54;
	const sx = (k) => pad.l + (k / STEPS) * (W - pad.l - pad.r);

	let neesMax = $derived(
		Math.max(bounds[1] * 1.15, ...kinds.map((c) => Math.max(...mc[c.key].nees.slice(1))))
	);
	let hdgMax = $derived(
		Math.max(...kinds.flatMap((c) => [...mc[c.key].hrms, ...mc[c.key].hsd])) * (180 / Math.PI) * 1.08
	);
	const syN = (v) => tops[0] + (1 - v / neesMax) * panelH;
	const syH = (v) => tops[1] + (1 - (v * 180) / Math.PI / hdgMax) * panelH;
	const line = (vals, sy, from = 1) =>
		vals
			.slice(from)
			.map((v, i) => `${i ? 'L' : 'M'}${sx(i + from)},${sy(v)}`)
			.join(' ');
	function ticks(max) {
		const raw = max / 4;
		const p = 10 ** Math.floor(Math.log10(raw));
		const s = raw / p >= 5 ? 5 * p : raw / p >= 2 ? 2 * p : p;
		const out = [];
		for (let t = 0; t <= max; t += s) out.push(Math.round(t / s) * s);
		return out;
	}
	const xticks = [0, 40, 80, 120, 160, 200, 240];

	let summary = $derived(
		kinds.map((c) => {
			const v = mc[c.key].nees.slice(1);
			const mean = v.reduce((a, b) => a + b, 0) / v.length;
			const out = v.filter((x) => x < bounds[0] || x > bounds[1]).length / v.length;
			return { ...c, mean, out };
		})
	);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Average normalised estimation error squared and heading errors of three filters">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<!-- NEES panel -->
		{#each ticks(neesMax) as t (t)}
			<line x1={pad.l} x2={W - pad.r} y1={syN(t)} y2={syN(t)} stroke="var(--rule)" stroke-width="0.6" />
			<text x={pad.l - 6} y={syN(t) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{t}</text>
		{/each}
		<rect x={pad.l} y={syN(bounds[1])} width={W - pad.l - pad.r} height={syN(bounds[0]) - syN(bounds[1])} fill="var(--ink)" fill-opacity="0.07" />
		<line x1={pad.l} x2={W - pad.r} y1={syN(3)} y2={syN(3)} stroke="var(--ink)" stroke-dasharray="4 3" stroke-width="0.8" />
		{#each kinds as c (c.key)}
			<path d={line(mc[c.key].nees, syN)} fill="none" stroke={c.color} stroke-width="1.6" />
		{/each}
		<text x={pad.l} y={tops[0] - 8} font-size="11" fill="var(--muted)">average NEES of the pose over {params.runs} runs (shaded: 95% acceptance region; dashed: 3)</text>
		<!-- heading panel -->
		{#each ticks(hdgMax) as t (t)}
			<line x1={pad.l} x2={W - pad.r} y1={tops[1] + (1 - t / hdgMax) * panelH} y2={tops[1] + (1 - t / hdgMax) * panelH} stroke="var(--rule)" stroke-width="0.6" />
			<text x={pad.l - 6} y={tops[1] + (1 - t / hdgMax) * panelH + 3} font-size="10" text-anchor="end" fill="var(--muted)">{t}°</text>
		{/each}
		{#each kinds as c (c.key)}
			<path d={line(mc[c.key].hrms, syH)} fill="none" stroke={c.color} stroke-width="1.6" />
			<path d={line(mc[c.key].hsd, syH)} fill="none" stroke={c.color} stroke-width="1.6" stroke-dasharray="5 3" />
		{/each}
		<text x={pad.l} y={tops[1] - 8} font-size="11" fill="var(--muted)">heading: root mean squared error (solid) and reported standard deviation (dashed)</text>
		{#each [0, 1] as p (p)}
			{#each xticks as t (t)}
				<text x={sx(t)} y={tops[p] + panelH + 13} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
			{/each}
		{/each}
		<g font-size="11" fill="var(--muted)">
			{#each kinds as c, i (c.key)}
				<line x1={pad.l + i * 215} x2={pad.l + i * 215 + 18} y1={H - 12} y2={H - 12} stroke={c.color} stroke-width="2" />
				<text x={pad.l + i * 215 + 22} y={H - 8}>{c.label}</text>
			{/each}
			<text x={W - pad.r} y={tops[1] + panelH + 28} text-anchor="end">time step</text>
		</g>
	</svg>
	<div class="controls">
		<label>odometry σ <input type="range" min="0.02" max="0.2" step="0.01" bind:value={draft.sd} onchange={apply} /> {draft.sd.toFixed(2)}</label>
		<label>turn σ (degrees) <input type="range" min="0.3" max="3" step="0.1" bind:value={draft.sthDeg} onchange={apply} /> {draft.sthDeg.toFixed(1)}</label>
		<label>measurement σ <input type="range" min="0.1" max="1" step="0.05" bind:value={draft.sz} onchange={apply} /> {draft.sz.toFixed(2)}</label>
		<label>runs <input type="range" min="5" max="50" step="5" bind:value={draft.runs} onchange={apply} /> {draft.runs}</label>
		<label>seed <input type="range" min="1" max="20" step="1" bind:value={draft.seed} onchange={apply} /> {draft.seed}</label>
	</div>
	<p class="readout">
		time-averaged NEES (fraction of steps outside the region):
		{#each summary as s, i (s.key)}{i ? ' · ' : ''}{s.key === 'ideal' ? 'ideal' : s.key === 'fej' ? 'FEJ' : 'standard'} {s.mean.toFixed(2)} ({(100 * s.out).toFixed(0)}%){/each}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
