<!--
    The translation-only pose graph of the gauge chapter: positions on a loop,
    related by noisy differences along the loop and, optionally, across it.
    Each position carries the circle of radius two standard deviations that a
    gauge fixing assigns to it. The absolute uncertainties change with the
    gauge; the uncertainty of the difference of two chosen positions does not.
-->
<script>
	let { children } = $props();

	const n = 16;
	const sigma = 0.1;
	let gauge = $state('fix');
	let k = $state(0);
	let cross = $state(true);
	let pi = $state(3);
	let pj = $state(11);

	const pos = Array.from({ length: n }, (_, i) => {
		const a = (2 * Math.PI * i) / n;
		return [Math.cos(a) * (4 + 0.6 * Math.sin(3 * a)), Math.sin(a) * (4 + 0.6 * Math.sin(3 * a))];
	});
	let edges = $derived([
		...Array.from({ length: n }, (_, i) => [i, (i + 1) % n]),
		...(cross ? [[0, 8], [4, 12]] : []),
	]);
	let L = $derived.by(() => {
		const M = Array.from({ length: n }, () => new Array(n).fill(0));
		for (const [a, b] of edges) {
			M[a][a] += 1;
			M[b][b] += 1;
			M[a][b] -= 1;
			M[b][a] -= 1;
		}
		return M;
	});
	function inverse(A) {
		const m = A.length;
		const M = A.map((r, i) => [...r, ...Array.from({ length: m }, (_, j) => (i === j ? 1 : 0))]);
		for (let c = 0; c < m; c++) {
			let p = c;
			for (let r = c + 1; r < m; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
			[M[c], M[p]] = [M[p], M[c]];
			const d = M[c][c];
			for (let j = 0; j < 2 * m; j++) M[c][j] /= d;
			for (let r = 0; r < m; r++)
				if (r !== c) {
					const f = M[r][c];
					for (let j = 0; j < 2 * m; j++) M[r][j] -= f * M[c][j];
				}
		}
		return M.map((r) => r.slice(m));
	}
	// Covariance of the positions (per coordinate), in units of sigma^2.
	let P = $derived.by(() => {
		if (gauge === 'inner') {
			const B = inverse(L.map((r) => r.map((v) => v + 1 / n)));
			return B.map((r) => r.map((v) => v - 1 / n));
		}
		const idx = Array.from({ length: n }, (_, i) => i).filter((i) => i !== k);
		const S = inverse(idx.map((i) => idx.map((j) => L[i][j])));
		const out = Array.from({ length: n }, () => new Array(n).fill(0));
		idx.forEach((i, a) => idx.forEach((j, b) => (out[i][j] = S[a][b])));
		return out;
	});
	let sdAbs = $derived(P.map((r, i) => sigma * Math.sqrt(Math.max(r[i], 0))));
	let sdRel = $derived(sigma * Math.sqrt(P[pi][pi] + P[pj][pj] - 2 * P[pi][pj]));

	const W = 720;
	const H = 380;
	const cx = 210;
	const cy = 190;
	const s = 36;
	const X = (p) => cx + p[0] * s;
	const Y = (p) => cy - p[1] * s;
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Absolute and relative uncertainty of positions under a gauge fixing">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each edges as [a, b] (a * 100 + b)}
			<line x1={X(pos[a])} y1={Y(pos[a])} x2={X(pos[b])} y2={Y(pos[b])} stroke={Math.abs(a - b) === 1 || Math.abs(a - b) === n - 1 ? 'var(--muted)' : 'var(--series-2)'} stroke-width="1.2" />
		{/each}
		<line x1={X(pos[pi])} y1={Y(pos[pi])} x2={X(pos[pj])} y2={Y(pos[pj])} stroke="var(--series-4)" stroke-width="2.5" stroke-dasharray="6 4" />
		{#each pos as p, i (i)}
			<circle cx={X(p)} cy={Y(p)} r={2 * sdAbs[i] * s} fill="var(--series-1)" fill-opacity="0.12" stroke="var(--series-1)" stroke-width="1" />
			<circle cx={X(p)} cy={Y(p)} r="3" fill={gauge === 'fix' && i === k ? 'var(--ink)' : 'var(--series-1)'} />
			<text x={X(p) + 6} y={Y(p) - 6} font-size="9" fill="var(--muted)">{i}</text>
		{/each}
		<g font-size="11" fill="var(--muted)">
			<text x="430" y="40">circles: ± 2 standard deviations of each</text>
			<text x="430" y="54">position under the chosen gauge</text>
			<text x="430" y="84">dashed: the difference p{pj} − p{pi}</text>
			<text x="430" y="130" fill="var(--ink)">sd of p{pi} (each coordinate): {sdAbs[pi].toFixed(3)}</text>
			<text x="430" y="148" fill="var(--ink)">sd of p{pj}: {sdAbs[pj].toFixed(3)}</text>
			<text x="430" y="172" fill="var(--ink)">sd of p{pj} − p{pi}: {sdRel.toFixed(3)}</text>
			<text x="430" y="200">measurement sd {sigma} per coordinate</text>
		</g>
	</svg>
	<div class="controls">
		<label><input type="radio" name="gauge" value="fix" bind:group={gauge} /> fix position</label>
		<label><input type="range" min="0" max={n - 1} step="1" bind:value={k} disabled={gauge !== 'fix'} /> {k}</label>
		<label><input type="radio" name="gauge" value="inner" bind:group={gauge} /> inner constraints (minimum norm)</label>
		<label><input type="checkbox" bind:checked={cross} /> two measurements across the loop</label>
		<label>pair <input type="range" min="0" max={n - 1} step="1" bind:value={pi} /> {pi}</label>
		<label><input type="range" min="0" max={n - 1} step="1" bind:value={pj} /> {pj}</label>
	</div>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
