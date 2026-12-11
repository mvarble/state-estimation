<!--
    A centred Gaussian in the plane, its 1σ and 2σ ellipses, the marginal
    density of x₁ along the bottom, and the conditional density of x₁ given
    x₂ = y drawn on the slice x₂ = y. The conditional mean moves along the
    regression line as y moves; the conditional spread, a Schur complement,
    does not depend on y at all.
-->
<script>
	let { children } = $props();

	let s1 = $state(1.4);
	let s2 = $state(1.0);
	let rho = $state(0.7);
	let y = $state(1.2);

	const W = 640;
	const H = 440;
	const R = 3.6; // half-width of the plotted square in x-units
	const pad = { l: 40, r: 16, t: 16, b: 90 };
	const sx = (x) => pad.l + ((x + R) / (2 * R)) * (W - pad.l - pad.r);
	const sy = (v) => pad.t + ((R - v) / (2 * R)) * (H - pad.t - pad.b);
	const baseline = H - 22;

	let S11 = $derived(s1 * s1);
	let S22 = $derived(s2 * s2);
	let S12 = $derived(rho * s1 * s2);
	// Cholesky factor of Σ: [[l11, 0], [l21, l22]].
	let l11 = $derived(s1);
	let l21 = $derived(S12 / s1);
	let l22 = $derived(Math.sqrt(Math.max(S22 - (S12 * S12) / S11, 1e-9)));

	function ellipse(r) {
		const pts = [];
		for (let i = 0; i <= 96; i++) {
			const t = (2 * Math.PI * i) / 96;
			const u = r * Math.cos(t);
			const v = r * Math.sin(t);
			pts.push(`${sx(l11 * u)},${sy(l21 * u + l22 * v)}`);
		}
		return pts.join(' ');
	}

	const gauss = (x, m, v) => Math.exp(-((x - m) ** 2) / (2 * v)) / Math.sqrt(2 * Math.PI * v);

	// x₁ given x₂ = y: mean (Σ₁₂/Σ₂₂) y, variance Σ₁₁ − Σ₁₂²/Σ₂₂.
	let condMean = $derived((S12 / S22) * y);
	let condVar = $derived(Math.max(S11 - (S12 * S12) / S22, 1e-6));

	function curve(m, v, base, scale) {
		const pts = [];
		for (let i = 0; i <= 200; i++) {
			const x = -R + (2 * R * i) / 200;
			pts.push(`${sx(x)},${base - scale * gauss(x, m, v)}`);
		}
		return pts.join(' ');
	}

	let marginalPath = $derived(curve(0, S11, baseline, 60));
	let conditionalPath = $derived(curve(condMean, condVar, sy(y), 55));
	let ticks = [-3, -2, -1, 0, 1, 2, 3];
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A bivariate Gaussian, its marginal and a conditional">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each ticks as t (t)}
			<line x1={sx(t)} x2={sx(t)} y1={sy(R)} y2={sy(-R)} stroke="var(--rule)" stroke-width="0.6" />
			<line x1={sx(-R)} x2={sx(R)} y1={sy(t)} y2={sy(t)} stroke="var(--rule)" stroke-width="0.6" />
			<text x={sx(t)} y={sy(-R) + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
			<text x={sx(-R) - 6} y={sy(t) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{t}</text>
		{/each}
		<text x={sx(R) - 2} y={sy(0) - 6} font-size="12" text-anchor="end" fill="var(--muted)">x₁</text>
		<text x={sx(0) + 6} y={sy(R) + 12} font-size="12" fill="var(--muted)">x₂</text>

		<polygon points={ellipse(2)} fill="none" stroke="var(--series-1)" stroke-width="1" stroke-dasharray="4 3" />
		<polygon points={ellipse(1)} fill="var(--series-1)" fill-opacity="0.12" stroke="var(--series-1)" stroke-width="1.5" />

		<!-- the regression line x₁ = (Σ₁₂/Σ₂₂) x₂ -->
		<line
			x1={sx((S12 / S22) * -R)}
			y1={sy(-R)}
			x2={sx((S12 / S22) * R)}
			y2={sy(R)}
			stroke="var(--series-3)"
			stroke-width="1"
			stroke-dasharray="6 4"
		/>

		<!-- the slice x₂ = y and the conditional density on it -->
		<line x1={sx(-R)} x2={sx(R)} y1={sy(y)} y2={sy(y)} stroke="var(--series-2)" stroke-width="1" />
		<polyline points={conditionalPath} fill="none" stroke="var(--series-2)" stroke-width="2" />
		<circle cx={sx(condMean)} cy={sy(y)} r="3.5" fill="var(--series-2)" />

		<!-- the marginal of x₁ -->
		<line x1={sx(-R)} x2={sx(R)} y1={baseline} y2={baseline} stroke="var(--rule-strong)" stroke-width="1" />
		<polyline points={marginalPath} fill="none" stroke="var(--series-1)" stroke-width="2" />
		<text x={sx(R) - 4} y={baseline - 8} font-size="11" text-anchor="end" fill="var(--muted)">marginal of x₁</text>
	</svg>
	<div class="controls">
		<label>σ₁ <input type="range" min="0.4" max="2" step="0.05" bind:value={s1} /> {s1.toFixed(2)}</label>
		<label>σ₂ <input type="range" min="0.4" max="2" step="0.05" bind:value={s2} /> {s2.toFixed(2)}</label>
		<label>ρ <input type="range" min="-0.95" max="0.95" step="0.05" bind:value={rho} /> {rho.toFixed(2)}</label>
		<label>y <input type="range" min="-3" max="3" step="0.05" bind:value={y} /> {y.toFixed(2)}</label>
	</div>
	<p class="readout">
		marginal variance of x₁: {S11.toFixed(2)} · conditional mean of x₁ given x₂ = y: {condMean.toFixed(2)} ·
		conditional variance: {condVar.toFixed(2)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
