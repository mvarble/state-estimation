<!--
    Filter against smoother on the constant-velocity data of the filtering
    chapter. Both panels are drawn relative to the truth, so each curve is an
    estimation error and each band is ± 2 reported standard deviations.
    Optionally the measurements in a stretch of time are removed: the filter
    then extrapolates and its band widens until measurements return, while
    the smoother interpolates across the gap.
-->
<script>
	import { simulate, kalman, rts } from '../kalman-filter/cv.js';

	let { children } = $props();

	let logQ = $state(-1.3);
	let r = $state(2);
	let seed = $state(1);
	let gap = $state(true);

	const N = 60;
	const gapFrom = 25;
	const gapTo = 40;
	let data = $derived(simulate({ seed, q: 10 ** logQ, r, N }));
	let y = $derived(data.y.map((v, k) => (gap && k >= gapFrom && k <= gapTo ? null : v)));
	let filt = $derived(kalman({ y, q: 10 ** logQ, r, N }));
	let smooth = $derived(rts({ ...filt, N }));

	let stats = $derived.by(() => {
		let ef = 0;
		let es = 0;
		let sf = 0;
		let ss = 0;
		for (let k = 1; k <= N; k++) {
			ef += (filt.m[k][0] - data.x[k][0]) ** 2;
			es += (smooth.ms[k][0] - data.x[k][0]) ** 2;
			sf += Math.sqrt(filt.P[k][0][0]);
			ss += Math.sqrt(smooth.Ps[k][0][0]);
		}
		return { ef: Math.sqrt(ef / N), es: Math.sqrt(es / N), sf: sf / N, ss: ss / N };
	});

	const W = 720;
	const pad = { l: 46, r: 12 };
	const panelH = 150;
	const tops = [14, 14 + panelH + 30];
	const H = tops[1] + panelH + 32;
	const sx = (k) => pad.l + (k / N) * (W - pad.l - pad.r);

	// Errors relative to the truth for component i.
	const errs = (ms, i) => ms.map((v, k) => v[i] - data.x[k][i]);
	const sds = (Ps, i) => Ps.map((P) => Math.sqrt(P[i][i]));

	function rangeOf(i) {
		let hi = 0;
		for (let k = 0; k <= N; k++) {
			hi = Math.max(
				hi,
				Math.abs(filt.m[k][i] - data.x[k][i]) + 2 * Math.sqrt(filt.P[k][i][i]),
				Math.abs(smooth.ms[k][i] - data.x[k][i]) + 2 * Math.sqrt(smooth.Ps[k][i][i])
			);
			if (i == 0 && y[k] != null) hi = Math.max(hi, Math.abs(y[k] - data.x[k][0]));
		}
		return 1.05 * hi;
	}
	let ranges = $derived([rangeOf(0), rangeOf(1)]);
	const sy = (v, R, top) => top + ((R - v) / (2 * R)) * panelH;
	const path = (vals, R, top) => vals.map((v, k) => `${k ? 'L' : 'M'}${sx(k)},${sy(v, R, top)}`).join(' ');
	function band(mean, sd, R, top) {
		const up = mean.map((v, k) => `${sx(k)},${sy(v + 2 * sd[k], R, top)}`);
		const dn = mean.map((v, k) => `${sx(k)},${sy(v - 2 * sd[k], R, top)}`).reverse();
		return [...up, ...dn].join(' ');
	}
	function ticks(R) {
		const raw = R / 2;
		const p = 10 ** Math.floor(Math.log10(raw));
		const s = raw / p >= 5 ? 5 * p : raw / p >= 2 ? 2 * p : p;
		const out = [];
		for (let t = -Math.floor(R / s) * s; t <= R; t += s) out.push(Math.round(t / s) * s);
		return out;
	}
	const xticks = [0, 10, 20, 30, 40, 50, 60];
	let panels = $derived(
		[0, 1].map((i) => ({
			i,
			R: ranges[i],
			top: tops[i],
			label: i == 0 ? 'position error' : 'velocity error',
			fe: errs(filt.m, i),
			fs: sds(filt.P, i),
			se: errs(smooth.ms, i),
			ss: sds(smooth.Ps, i),
		}))
	);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Errors and uncertainty bands of a filter and a smoother">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each panels as p (p.i)}
			{#if gap}
				<rect x={sx(gapFrom - 0.5)} y={p.top} width={sx(gapTo + 0.5) - sx(gapFrom - 0.5)} height={panelH} fill="var(--rule)" fill-opacity="0.35" />
			{/if}
			{#each ticks(p.R) as t (t)}
				<line x1={pad.l} x2={W - pad.r} y1={sy(t, p.R, p.top)} y2={sy(t, p.R, p.top)} stroke="var(--rule)" stroke-width="0.6" />
				<text x={pad.l - 6} y={sy(t, p.R, p.top) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{t}</text>
			{/each}
			{#each xticks as t (t)}
				<text x={sx(t)} y={p.top + panelH + 13} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
			{/each}
			<text x={pad.l + 4} y={p.top + 12} font-size="11" fill="var(--muted)">{p.label}</text>
			<polygon points={band(p.fe, p.fs, p.R, p.top)} fill="var(--series-1)" fill-opacity="0.13" />
			<polygon points={band(p.se, p.ss, p.R, p.top)} fill="var(--series-4)" fill-opacity="0.22" />
			<line x1={pad.l} x2={W - pad.r} y1={sy(0, p.R, p.top)} y2={sy(0, p.R, p.top)} stroke="var(--ink)" stroke-dasharray="4 3" />
			<path d={path(p.fe, p.R, p.top)} fill="none" stroke="var(--series-1)" stroke-width="1.8" />
			<path d={path(p.se, p.R, p.top)} fill="none" stroke="var(--series-4)" stroke-width="2.2" />
		{/each}
		{#each y as yk, k (k)}
			{#if k > 0 && yk != null}
				<circle cx={sx(k)} cy={sy(yk - data.x[k][0], ranges[0], tops[0])} r="2.2" fill="var(--series-2)" />
			{/if}
		{/each}
		<g font-size="11" fill="var(--muted)">
			<line x1={pad.l} x2={pad.l + 18} y1={H - 10} y2={H - 10} stroke="var(--series-1)" stroke-width="2" />
			<text x={pad.l + 22} y={H - 6}>filter (± 2 sd shaded)</text>
			<line x1={pad.l + 160} x2={pad.l + 178} y1={H - 10} y2={H - 10} stroke="var(--series-4)" stroke-width="2" />
			<text x={pad.l + 182} y={H - 6}>smoother (± 2 sd shaded)</text>
			<circle cx={pad.l + 340} cy={H - 10} r="3" fill="var(--series-2)" />
			<text x={pad.l + 348} y={H - 6}>measurement errors</text>
			<text x={W - pad.r} y={H - 6} text-anchor="end">time step</text>
		</g>
	</svg>
	<div class="controls">
		<label>log₁₀ q <input type="range" min="-3" max="0.5" step="0.1" bind:value={logQ} /> {logQ.toFixed(1)}</label>
		<label>r <input type="range" min="0.2" max="5" step="0.1" bind:value={r} /> {r.toFixed(1)}</label>
		<label>data <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
		<label><input type="checkbox" bind:checked={gap} /> no measurements at steps {gapFrom}–{gapTo}</label>
	</div>
	<p class="readout">
		root mean squared position error: filter {stats.ef.toFixed(2)}, smoother {stats.es.toFixed(2)} · average reported
		position standard deviation: filter {stats.sf.toFixed(2)}, smoother {stats.ss.toFixed(2)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
