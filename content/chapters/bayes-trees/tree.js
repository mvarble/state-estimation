// Bayes trees built from symbolic elimination (see ../elimination/ordering.js),
// and the cliques affected by adding a factor.
import { eliminate } from '../elimination/ordering.js';

// Cliques of the Bayes tree, by the rule of the theorem: processing the
// variables from last to first, a variable joins the clique of its parent
// when its separator is exactly that clique's variables.
export function bayesTree(adj, order) {
	const { rows, parent } = eliminate(adj, order);
	const n = order.length;
	const sep = rows.map((r) => r.map((e) => e.j)); // in positions
	const cliqueOf = new Array(n);
	const cliques = [];
	for (let i = n - 1; i >= 0; i--) {
		if (parent[i] < 0) {
			cliqueOf[i] = cliques.length;
			cliques.push({ frontal: [i], sep: [], parent: -1, children: [] });
			continue;
		}
		const c = cliqueOf[parent[i]];
		const C = cliques[c];
		const vars = new Set([...C.frontal, ...C.sep]);
		const same = vars.size === sep[i].length && sep[i].every((j) => vars.has(j));
		if (same) {
			C.frontal.unshift(i);
			cliqueOf[i] = c;
		} else {
			cliqueOf[i] = cliques.length;
			cliques.push({ frontal: [i], sep: sep[i], parent: c, children: [] });
			C.children.push(cliques.length - 1);
		}
	}
	const pos = new Array(n);
	order.forEach((v, i) => (pos[v] = i));
	return { cliques, cliqueOf, pos };
}

// Cliques whose conditionals change when a factor on `vars` (original
// variable indices) is added: those containing one of them as a frontal
// variable, and all their ancestors.
export function affected(tree, vars) {
	const hit = new Set();
	for (const v of vars) {
		let c = tree.cliqueOf[tree.pos[v]];
		while (c >= 0 && !hit.has(c)) {
			hit.add(c);
			c = tree.cliques[c].parent;
		}
	}
	return hit;
}

// A tidy layout: leaves spaced evenly, parents centred over their children.
export function layout(tree) {
	const { cliques } = tree;
	const x = new Array(cliques.length);
	const depth = new Array(cliques.length).fill(0);
	let next = 0;
	(function place(c, d) {
		depth[c] = d;
		const ch = cliques[c].children;
		if (!ch.length) {
			x[c] = next++;
			return;
		}
		for (const k of ch) place(k, d + 1);
		x[c] = (x[ch[0]] + x[ch[ch.length - 1]]) / 2;
	})(0, 0);
	return { x, depth, width: Math.max(next, 1), height: Math.max(...depth) + 1 };
}

// Minimum degree on all variables except `last`, which are eliminated at the
// end in the order given: a constrained ordering that keeps recent variables
// near the root.
export function constrainedMinimumDegree(adj, last) {
	const n = adj.length;
	const g = adj.map((s) => new Set(s));
	const done = new Array(n).fill(false);
	const late = new Set(last);
	const order = [];
	const drop = (v) => {
		const nb = [...g[v]];
		for (const a of nb) {
			g[a].delete(v);
			for (const b of nb) if (a !== b) g[a].add(b);
		}
		done[v] = true;
		order.push(v);
	};
	for (let step = 0; step < n - late.size; step++) {
		let best = -1;
		for (let v = 0; v < n; v++) if (!done[v] && !late.has(v) && (best < 0 || g[v].size < g[best].size)) best = v;
		drop(best);
	}
	for (const v of last) drop(v);
	return order;
}
