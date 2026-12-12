<!--
    Fill-in under four elimination orderings of a grid-like pose graph. Left:
    the Markov graph, each pose shaded by its position in the ordering (pale
    first, dark last). Right: the pattern of the square-root information
    matrix R in that ordering, with entries already present in the
    information matrix in ink and fill-in in colour. Below: the counts for
    all four orderings.
-->
<script>
	import { poseGraph, cellOf, natural, randomOrder, minimumDegree, nestedDissection, eliminate } from './ordering.js';

	let { children } = $props();

	let k = $state(8);
	let closure = $state(1);
	let seed = $state(1);
	let which = $state('natural');

	const names = {
		natural: 'time order',
		random: 'random',
		mindeg: 'minimum degree',
		nd: 'nested dissection',
	};
	let g = $derived(poseGraph(k, closure, seed));
	let orders = $derived({
		natural: natural(g.n),
		random: randomOrder(g.n, seed),
		mindeg: minimumDegree(g.adj),
		nd: nestedDissection(k, g.time),
	});
	let results = $derived(Object.fromEntries(Object.entries(orders).map(([key, o]) => [key, eliminate(g.adj, o)])));
	let res = $derived(results[which]);
	let pos = $derived.by(() => {
		const p = new Array(g.n);
		orders[which].forEach((v, i) => (p[v] = i));
		return p;
	});

	const W = 720;
	const H = 352;
	const G = { x: 20, y: 24, s: 316 };
	const M = { x: 384, y: 24, s: 316 };
	let step = $derived(G.s / k);
	const px = (t) => G.x + (cellOf(k, t)[1] + 0.5) * step;
	const py = (t) => G.y + (cellOf(k, t)[0] + 0.5) * step;
	let edges = $derived(g.adj.flatMap((s, a) => [...s].filter((b) => b > a).map((b) => [a, b])));
	let cell = $derived(M.s / g.n);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A pose graph and the fill-in of its square-root information matrix under an elimination ordering">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each edges as [a, b] (a * 100000 + b)}
			<line x1={px(a)} y1={py(a)} x2={px(b)} y2={py(b)} stroke={Math.abs(a - b) === 1 ? 'var(--muted)' : 'var(--series-2)'} stroke-width={Math.abs(a - b) === 1 ? 1.6 : 1} />
		{/each}
		{#each pos as p, t (t)}
			<circle cx={px(t)} cy={py(t)} r={Math.max(2.5, Math.min(7, step / 4))} fill="var(--series-1)" fill-opacity={0.15 + (0.85 * p) / (g.n - 1)} stroke="var(--ink)" stroke-width="0.6" />
		{/each}
		<rect x={M.x} y={M.y} width={M.s} height={M.s} fill="none" stroke="var(--rule)" />
		{#each res.rows as row, i (i)}
			<rect x={M.x + i * cell} y={M.y + i * cell} width={Math.max(cell, 0.8)} height={Math.max(cell, 0.8)} fill="var(--ink)" />
			{#each row as e (e.j)}
				<rect x={M.x + e.j * cell} y={M.y + i * cell} width={Math.max(cell, 0.8)} height={Math.max(cell, 0.8)} fill={e.fill ? 'var(--series-1)' : 'var(--ink)'} />
			{/each}
		{/each}
		<g font-size="11" fill="var(--muted)">
			<text x={G.x} y={14}>grey: odometry · coloured: loop closures · darker: eliminated later</text>
			<text x={M.x} y={14}>R in this order: ink, nonzero in Λ; colour, fill-in</text>
		</g>
	</svg>
	<div class="controls">
		<label>grid side <input type="range" min="4" max="16" step="1" bind:value={k} /> {k}</label>
		<label>loop-closure rate <input type="range" min="0" max="1" step="0.05" bind:value={closure} /> {closure.toFixed(2)}</label>
		<label>seed <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
		<span>
			{#each Object.keys(names) as key (key)}
				<label><input type="radio" name="elim-order" value={key} bind:group={which} /> {names[key]}</label>
			{/each}
		</span>
	</div>
	<table class="readout">
		<thead><tr><th>ordering</th><th>nonzeros of R</th><th>fill-in</th><th>operations (≈ Σ column count²)</th><th>elimination tree height</th></tr></thead>
		<tbody>
			{#each Object.keys(names) as key (key)}
				<tr style={key === which ? 'font-weight: 600' : ''}>
					<td>{names[key]}</td><td>{results[key].nnz}</td><td>{results[key].fill}</td><td>{results[key].flops}</td><td>{results[key].height}</td>
				</tr>
			{/each}
		</tbody>
	</table>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
