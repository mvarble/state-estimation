<!--
    Truncated-SVD estimation on a fixed whitened problem A x ≈ b with A of size
    12 × 8 and singular values spread over three decades. The left panel shows
    the singular values σᵢ, the data coefficients |uᵢᵀb| (whose noise has unit
    standard deviation), and the tolerance τ. The right panel shows, against
    the truncation rank k, the squared bias, the variance and their sum, the
    mean squared error of the truncated estimator, together with the squared
    error actually incurred on this draw of the noise.
-->
<script>
	let { children } = $props();

	let logTau = $state(-0.3);
	let draw = $state(1);

	const m = 12;
	const n = 8;
	const sigma = [12, 7, 4, 2.2, 0.35, 0.12, 0.04, 0.01];
	// Coefficients of the true state in the basis of right singular vectors.
	const a = [4, -3, 2.5, 2, 1.6, -1.2, 1, 0.8];

	function rng(seed) {
		let s = seed >>> 0;
		return () => {
			s = (s + 0x6d2b79f5) >>> 0;
			let t = s;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}
	function gaussian(u) {
		return () => {
			const r = Math.sqrt(-2 * Math.log(1 - u()));
			return r * Math.cos(2 * Math.PI * u());
		};
	}
	// k orthonormal vectors in R^d, by Gram–Schmidt on Gaussian vectors.
	function orthonormal(d, k, g) {
		const out = [];
		while (out.length < k) {
			let v = Array.from({ length: d }, g);
			for (const q of out) {
				const c = q.reduce((s, qi, i) => s + qi * v[i], 0);
				v = v.map((vi, i) => vi - c * q[i]);
			}
			const nv = Math.hypot(...v);
			if (nv > 1e-8) out.push(v.map((vi) => vi / nv));
		}
		return out;
	}

	const g0 = gaussian(rng(20240611));
	const U = orthonormal(m, n, g0);

	// Coefficients uᵢᵀb = σᵢ aᵢ + uᵢᵀe for this draw of the noise e ~ N(0, I₁₂).
	let coeffs = $derived.by(() => {
		const g = gaussian(rng(1000 + draw));
		const e = Array.from({ length: m }, g);
		return U.map((u, i) => sigma[i] * a[i] + u.reduce((s, ui, j) => s + ui * e[j], 0));
	});

	let tau = $derived(10 ** logTau);
	let k = $derived(sigma.filter((s) => s > tau).length);

	// Expected squared bias and variance of the rank-j estimator, j = 0..n.
	const bias2 = Array.from({ length: n + 1 }, (_, j) => a.slice(j).reduce((s, ai) => s + ai * ai, 0));
	const vari = Array.from({ length: n + 1 }, (_, j) => sigma.slice(0, j).reduce((s, si) => s + 1 / (si * si), 0));
	const mse = bias2.map((b, j) => b + vari[j]);
	const best = mse.indexOf(Math.min(...mse));

	// Squared error on this draw: in the basis vᵢ, coefficient i is uᵢᵀb/σᵢ − aᵢ if kept, −aᵢ if not.
	let err = $derived(
		Array.from({ length: n + 1 }, (_, j) =>
			a.reduce((s, ai, i) => {
				const d = i < j ? coeffs[i] / sigma[i] - ai : -ai;
				return s + d * d;
			}, 0)
		)
	);

	const W = 720;
	const H = 330;
	const top = 18;
	const bottom = 280;
	// Left panel: index i against log10 of value, range [-2.5, 1.5].
	const L = { x0: 50, x1: 330, lo: -2.5, hi: 1.5 };
	const lx = (i) => L.x0 + ((i + 0.5) / n) * (L.x1 - L.x0);
	const ly = (v) => top + ((L.hi - Math.log10(Math.max(v, 10 ** L.lo))) / (L.hi - L.lo)) * (bottom - top);
	// Right panel: rank j against log10 of error, range [-2, 5].
	const Rp = { x0: 410, x1: 700, lo: -2, hi: 5 };
	const rx = (j) => Rp.x0 + (j / n) * (Rp.x1 - Rp.x0);
	const ry = (v) => top + ((Rp.hi - Math.log10(Math.min(Math.max(v, 10 ** Rp.lo), 10 ** Rp.hi))) / (Rp.hi - Rp.lo)) * (bottom - top);
	const path = (arr) => arr.map((v, j) => `${j ? 'L' : 'M'}${rx(j)},${ry(v)}`).join(' ');
	const leftTicks = [-2, -1, 0, 1];
	const rightTicks = [-2, -1, 0, 1, 2, 3, 4, 5];
	const sup = (t) => '10' + String(t).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Singular values against a tolerance, and the bias–variance trade-off of truncation">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />

		<!-- left panel -->
		{#each leftTicks as t (t)}
			<line x1={L.x0} x2={L.x1} y1={ly(10 ** t)} y2={ly(10 ** t)} stroke="var(--rule)" stroke-width="0.6" />
			<text x={L.x0 - 6} y={ly(10 ** t) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{sup(t)}</text>
		{/each}
		{#each sigma as _, i (i)}
			<text x={lx(i)} y={bottom + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{i + 1}</text>
		{/each}
		<text x={(L.x0 + L.x1) / 2} y={bottom + 30} font-size="11" text-anchor="middle" fill="var(--muted)">index i</text>
		<line x1={L.x0} x2={L.x1} y1={ly(1)} y2={ly(1)} stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3" />
		<text x={L.x0 + 4} y={ly(1) - 4} font-size="10" fill="var(--muted)">noise level</text>
		<line x1={L.x0} x2={L.x1} y1={ly(tau)} y2={ly(tau)} stroke="var(--series-2)" stroke-width="1.5" />
		<text x={L.x1 - 4} y={ly(tau) - 4} font-size="11" text-anchor="end" fill="var(--series-2)">τ</text>
		{#each sigma as s, i (i)}
			<circle
				cx={lx(i)}
				cy={ly(s)}
				r="4.5"
				fill={s > tau ? 'var(--series-1)' : 'none'}
				stroke="var(--series-1)"
				stroke-width="1.5"
			/>
			<path
				d="M{lx(i) - 4},{ly(Math.abs(coeffs[i])) - 4} l8,8 M{lx(i) - 4},{ly(Math.abs(coeffs[i])) + 4} l8,-8"
				stroke="var(--series-3)"
				stroke-width="1.5"
			/>
		{/each}
		<circle cx={L.x0 + 10} cy={H - 10} r="4" fill="var(--series-1)" />
		<text x={L.x0 + 18} y={H - 6} font-size="11" fill="var(--muted)">σᵢ</text>
		<path d="M{L.x0 + 56},{H - 14} l8,8 M{L.x0 + 56},{H - 6} l8,-8" stroke="var(--series-3)" stroke-width="1.5" />
		<text x={L.x0 + 70} y={H - 6} font-size="11" fill="var(--muted)">|uᵢᵀb|</text>

		<!-- right panel -->
		{#each rightTicks as t (t)}
			<line x1={Rp.x0} x2={Rp.x1} y1={ry(10 ** t)} y2={ry(10 ** t)} stroke="var(--rule)" stroke-width="0.6" />
			<text x={Rp.x0 - 6} y={ry(10 ** t) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{sup(t)}</text>
		{/each}
		{#each Array.from({ length: n + 1 }, (_, j) => j) as j (j)}
			<text x={rx(j)} y={bottom + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{j}</text>
		{/each}
		<text x={(Rp.x0 + Rp.x1) / 2} y={bottom + 30} font-size="11" text-anchor="middle" fill="var(--muted)">rank k kept</text>
		<line x1={rx(k)} x2={rx(k)} y1={top} y2={bottom} stroke="var(--series-2)" stroke-width="1.5" />
		<path d={path(bias2)} fill="none" stroke="var(--series-4)" stroke-width="1.5" stroke-dasharray="5 3" />
		<path d={path(vari)} fill="none" stroke="var(--series-5)" stroke-width="1.5" stroke-dasharray="2 2" />
		<path d={path(mse)} fill="none" stroke="var(--ink)" stroke-width="2" />
		<circle cx={rx(best)} cy={ry(mse[best])} r="3" fill="var(--ink)" />
		<circle cx={rx(k)} cy={ry(err[k])} r="5" fill="var(--series-3)" />
		<g font-size="11" fill="var(--muted)">
			<line x1={Rp.x0} x2={Rp.x0 + 18} y1={H - 10} y2={H - 10} stroke="var(--series-4)" stroke-width="1.5" stroke-dasharray="5 3" />
			<text x={Rp.x0 + 22} y={H - 6}>bias²</text>
			<line x1={Rp.x0 + 64} x2={Rp.x0 + 82} y1={H - 10} y2={H - 10} stroke="var(--series-5)" stroke-width="1.5" stroke-dasharray="2 2" />
			<text x={Rp.x0 + 86} y={H - 6}>variance</text>
			<line x1={Rp.x0 + 144} x2={Rp.x0 + 162} y1={H - 10} y2={H - 10} stroke="var(--ink)" stroke-width="2" />
			<text x={Rp.x0 + 166} y={H - 6}>MSE</text>
			<circle cx={Rp.x0 + 208} cy={H - 10} r="4" fill="var(--series-3)" />
			<text x={Rp.x0 + 216} y={H - 6}>this draw</text>
		</g>
	</svg>
	<div class="controls">
		<label>log₁₀ τ <input type="range" min="-2.5" max="1.5" step="0.05" bind:value={logTau} /> {logTau.toFixed(2)}</label>
		<label>noise draw <input type="range" min="1" max="30" step="1" bind:value={draw} /> {draw}</label>
	</div>
	<p class="readout">
		numerical rank r_τ = {k} · expected squared error {mse[k].toPrecision(3)} (bias² {bias2[k].toPrecision(3)}, variance
		{vari[k].toPrecision(3)}) · squared error on this draw {err[k].toPrecision(3)} · best rank {best}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
