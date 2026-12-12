<!--
    The Bayes tree of a pose graph under three orderings, and the cliques
    that an incremental update must recompute when a factor joining the
    latest pose to an earlier one is added. Left: the pose graph, with the
    new factor dashed and the variables of the affected cliques marked.
    Right: the Bayes tree, root at the top, affected cliques in colour; a
    clique's area is proportional to its number of frontal variables.
-->
<script>
	import { poseGraph, cellOf, natural, minimumDegree } from '../elimination/ordering.js';
	import { bayesTree, affected, layout, constrainedMinimumDegree } from './tree.js';

	let { children } = $props();

	let k = $state(7);
	let closure = $state(0.3);
	let target = $state(40);
	let which = $state('constrained');

	const names = {
		time: 'time order',
		mindeg: 'minimum degree',
		constrained: 'minimum degree, last row last',
	};
	let g = $derived(poseGraph(k, closure, 3));
	let n = $derived(k * k);
	let a = $derived(Math.min(target, n - 2));
	let order = $derived(
		which === 'time'
			? natural(n)
			: which === 'mindeg'
				? minimumDegree(g.adj)
				: constrainedMinimumDegree(
						g.adj,
						Array.from({ length: k }, (_, i) => n - k + i)
					)
	);
	let tree = $derived(bayesTree(g.adj, order));
	let lay = $derived(layout(tree));
	let hit = $derived(affected(tree, [n - 1, a]));
	let hitVars = $derived.by(() => {
		const s = new Set();
		for (const c of hit) for (const i of tree.cliques[c].frontal) s.add(order[i]);
		return s;
	});

	const W = 720;
	const H = 380;
	const G = { x: 16, y: 20, s: 300 };
	const T = { x: 350, y: 24, w: 356, h: 330 };
	let step = $derived(G.s / k);
	const px = (t) => G.x + (cellOf(k, t)[1] + 0.5) * step;
	const py = (t) => G.y + (cellOf(k, t)[0] + 0.5) * step;
	let edges = $derived(g.adj.flatMap((s, u) => [...s].filter((v) => v > u).map((v) => [u, v])));
	let tx = $derived((c) => T.x + ((lay.x[c] + 0.5) / lay.width) * T.w);
	let ty = $derived((c) => T.y + (lay.height > 1 ? (lay.depth[c] / (lay.height - 1)) * T.h : T.h / 2));
	let unit = $derived(Math.max(1.6, Math.min(5, (0.45 * T.h) / Math.max(lay.height, 1))));
	const label = (c) =>
		`frontal: ${tree.cliques[c].frontal.map((i) => order[i]).join(', ')}; separator: ${
			tree.cliques[c].sep.map((i) => order[i]).join(', ') || '∅'
		}`;
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A pose graph, its Bayes tree, and the cliques affected by a new factor">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each edges as [u, v] (u * 100000 + v)}
			<line x1={px(u)} y1={py(u)} x2={px(v)} y2={py(v)} stroke={Math.abs(u - v) === 1 ? 'var(--muted)' : 'var(--series-2)'} stroke-width={Math.abs(u - v) === 1 ? 1.5 : 1} />
		{/each}
		<line x1={px(n - 1)} y1={py(n - 1)} x2={px(a)} y2={py(a)} stroke="var(--series-1)" stroke-width="2" stroke-dasharray="5 3" />
		{#each Array.from({ length: n }, (_, t) => t) as t (t)}
			<circle cx={px(t)} cy={py(t)} r={Math.max(2.5, Math.min(6, step / 5))} fill={hitVars.has(t) ? 'var(--series-1)' : 'var(--paper-raised)'} stroke="var(--ink)" stroke-width="0.7" />
		{/each}
		{#each tree.cliques as C, c (c)}
			{#if C.parent >= 0}
				<line x1={tx(c)} y1={ty(c)} x2={tx(C.parent)} y2={ty(C.parent)} stroke={hit.has(c) ? 'var(--series-1)' : 'var(--rule)'} stroke-width="1.2" />
			{/if}
		{/each}
		{#each tree.cliques as C, c (c)}
			<circle cx={tx(c)} cy={ty(c)} r={unit * Math.sqrt(C.frontal.length)} fill={hit.has(c) ? 'var(--series-1)' : 'var(--ink)'} fill-opacity={hit.has(c) ? 0.9 : 0.55}>
				<title>{label(c)}</title>
			</circle>
		{/each}
		<g font-size="11" fill="var(--muted)">
			<text x={G.x} y={H - 8}>dashed: new factor · filled poses: frontal variables of affected cliques</text>
			<text x={T.x} y={14}>Bayes tree (root at top)</text>
		</g>
	</svg>
	<div class="controls">
		<label>grid side <input type="range" min="4" max="10" step="1" bind:value={k} /> {k}</label>
		<label>loop-closure rate <input type="range" min="0" max="1" step="0.05" bind:value={closure} /> {closure.toFixed(2)}</label>
		<label>new factor to pose <input type="range" min="0" max={n - 2} step="1" bind:value={target} /> {a}</label>
		<span>
			{#each Object.keys(names) as key (key)}
				<label><input type="radio" name="bt-order" value={key} bind:group={which} /> {names[key]}</label>
			{/each}
		</span>
	</div>
	<p class="readout">
		{tree.cliques.length} cliques, tree height {lay.height}; the new factor between poses {n - 1} and {a} affects
		{hit.size} cliques holding {hitVars.size} of the {n} variables
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
