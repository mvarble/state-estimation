// Symbolic elimination on the Markov graph of a pose graph laid out on a
// k × k grid: the robot sweeps the grid row by row, alternating direction,
// with odometry between consecutive poses and, with a given probability,
// a loop closure between each pose and the pose directly below it.

function rng(seed) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

// Grid cell of the pose at time t.
export function cellOf(k, t) {
	const r = Math.floor(t / k);
	const c = r % 2 === 0 ? t % k : k - 1 - (t % k);
	return [r, c];
}

export function poseGraph(k, closure, seed) {
	const n = k * k;
	const time = Array.from({ length: k }, () => new Array(k));
	for (let t = 0; t < n; t++) {
		const [r, c] = cellOf(k, t);
		time[r][c] = t;
	}
	const adj = Array.from({ length: n }, () => new Set());
	const edge = (a, b) => {
		adj[a].add(b);
		adj[b].add(a);
	};
	for (let t = 1; t < n; t++) edge(t - 1, t);
	const u = rng(seed);
	for (let r = 1; r < k; r++)
		for (let c = 0; c < k; c++) {
			const a = time[r - 1][c];
			const b = time[r][c];
			if (Math.abs(a - b) > 1 && u() < closure) edge(a, b);
		}
	return { n, adj, time };
}

// Orderings: arrays listing the variables in the order they are eliminated.
export function natural(n) {
	return Array.from({ length: n }, (_, i) => i);
}

export function randomOrder(n, seed) {
	const u = rng(seed + 7);
	const o = natural(n);
	for (let i = n - 1; i > 0; i--) {
		const j = Math.floor(u() * (i + 1));
		[o[i], o[j]] = [o[j], o[i]];
	}
	return o;
}

// Exact minimum degree on the elimination graph, ties broken by index.
export function minimumDegree(adj) {
	const n = adj.length;
	const g = adj.map((s) => new Set(s));
	const done = new Array(n).fill(false);
	const order = [];
	for (let step = 0; step < n; step++) {
		let best = -1;
		for (let v = 0; v < n; v++) if (!done[v] && (best < 0 || g[v].size < g[best].size)) best = v;
		const nb = [...g[best]];
		for (const a of nb) {
			g[a].delete(best);
			for (const b of nb) if (a !== b) g[a].add(b);
		}
		done[best] = true;
		order.push(best);
	}
	return order;
}

// Nested dissection by grid lines: order each half, then the separating line.
export function nestedDissection(k, time) {
	const order = [];
	(function dissect(r0, r1, c0, c1) {
		const h = r1 - r0;
		const w = c1 - c0;
		if (h <= 0 || w <= 0) return;
		if (h * w <= 4) {
			for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) order.push(time[r][c]);
			return;
		}
		if (h >= w) {
			const m = r0 + Math.floor(h / 2);
			dissect(r0, m, c0, c1);
			dissect(m + 1, r1, c0, c1);
			for (let c = c0; c < c1; c++) order.push(time[m][c]);
		} else {
			const m = c0 + Math.floor(w / 2);
			dissect(r0, r1, c0, m);
			dissect(r0, r1, m + 1, c1);
			for (let r = r0; r < r1; r++) order.push(time[r][m]);
		}
	})(0, k, 0, k);
	return order;
}

// Symbolic elimination. Returns, for each position i in the order, the
// positions of the later variables in the conditional of order[i] (the
// nonzeros of row i of R), which of them are fill, and the elimination tree.
export function eliminate(adj, order) {
	const n = adj.length;
	const pos = new Array(n);
	order.forEach((v, i) => (pos[v] = i));
	const g = adj.map((s) => new Set([...s].map((v) => pos[v])));
	const gp = new Array(n);
	order.forEach((v, i) => (gp[i] = g[v]));
	const rows = [];
	let flops = 0;
	for (let i = 0; i < n; i++) {
		const sep = [...gp[i]].filter((j) => j > i).sort((a, b) => a - b);
		const orig = new Set([...adj[order[i]]].map((v) => pos[v]));
		rows.push(sep.map((j) => ({ j, fill: !orig.has(j) })));
		flops += (sep.length + 1) ** 2;
		for (const a of sep) for (const b of sep) if (a !== b) gp[a].add(b);
	}
	const parent = rows.map((r) => (r.length ? r[0].j : -1));
	const depth = new Array(n).fill(0);
	for (let i = n - 1; i >= 0; i--) if (parent[i] >= 0) depth[i] = depth[parent[i]] + 1;
	const nnz = rows.reduce((a, r) => a + r.length, 0) + n;
	const fill = rows.reduce((a, r) => a + r.filter((e) => e.fill).length, 0);
	return { rows, parent, nnz, fill, flops, height: Math.max(...depth) + 1 };
}
