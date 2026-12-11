<!--
    A small landmark-SLAM factor graph beside the block sparsity patterns of
    its Jacobian A and its information matrix Λ = AᵀA. Pointing at a factor
    highlights its block row of A and the blocks of Λ it contributes to;
    pointing at a variable highlights its block column of A, its neighbours
    in the Markov graph and its block row and column of Λ.
-->
<script>
	let { children } = $props();

	const vars = [
		...[0, 1, 2, 3, 4, 5].map((k) => ({ name: `x${k}`, label: `x${'₀₁₂₃₄₅'[k]}`, x: 40 + k * 52, y: 220, kind: 'pose' })),
		{ name: 'l1', label: 'ℓ₁', x: 66, y: 70, kind: 'lm' },
		{ name: 'l2', label: 'ℓ₂', x: 170, y: 70, kind: 'lm' },
		{ name: 'l3', label: 'ℓ₃', x: 274, y: 70, kind: 'lm' },
	];
	const idx = Object.fromEntries(vars.map((v, i) => [v.name, i]));
	const factors = [
		{ scope: ['x0'], kind: 'prior' },
		...[1, 2, 3, 4, 5].map((k) => ({ scope: [`x${k - 1}`, `x${k}`], kind: 'odometry' })),
		{ scope: ['x0', 'l1'], kind: 'landmark' },
		{ scope: ['x1', 'l1'], kind: 'landmark' },
		{ scope: ['x2', 'l2'], kind: 'landmark' },
		{ scope: ['x3', 'l2'], kind: 'landmark' },
		{ scope: ['x3', 'l3'], kind: 'landmark' },
		{ scope: ['x4', 'l3'], kind: 'landmark' },
		{ scope: ['x5', 'l1'], kind: 'landmark' },
	].map((f) => {
		const s = f.scope.map((n) => idx[n]);
		const pts = s.map((i) => vars[i]);
		let fx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
		let fy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
		if (f.kind === 'prior') {
			fx = pts[0].x;
			fy = pts[0].y + 38;
		}
		// The sighting that closes the loop is drawn above the map, out of the way.
		const loop = f.scope[0] === 'x5' && f.scope[1] === 'l1';
		if (loop) {
			fx = 322;
			fy = 26;
		}
		return { ...f, s, fx, fy, loop };
	});
	const n = vars.length;
	const markov = Array.from({ length: n }, () => new Array(n).fill(false));
	for (const f of factors) for (const i of f.s) for (const j of f.s) markov[i][j] = true;

	let sel = $state({ type: 'factor', a: 12 });

	const inRow = (a, i) => factors[a].s.includes(i);
	const rowOn = (a) => sel.type === 'factor' && sel.a === a;
	const colOn = (i) => sel.type === 'var' && sel.i === i;
	function lamOn(i, j) {
		if (sel.type === 'factor') return factors[sel.a].s.includes(i) && factors[sel.a].s.includes(j);
		return (i === sel.i || j === sel.i) && markov[i][j];
	}
	const varOn = (i) =>
		sel.type === 'factor' ? factors[sel.a].s.includes(i) : sel.i === i || markov[sel.i][i];

	const cell = 14;
	const Ax = 372;
	const Ay = 40;
	const Lx = 548;
	const Ly = 40;
	const W = 720;
	const H = 300;
	let text = $derived(
		sel.type === 'factor'
			? `${factors[sel.a].kind} factor on {${factors[sel.a].s.map((i) => vars[i].label).join(', ')}}`
			: `variable ${vars[sel.i].label}: neighbours ${vars
					.filter((v, j) => j !== sel.i && markov[sel.i][j])
					.map((v) => v.label)
					.join(', ')}`
	);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A factor graph with the sparsity of its Jacobian and information matrix">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<!-- edges -->
		{#each factors as f, a (a)}
			{#each f.s as i (i)}
				{#if f.loop && vars[i].kind === 'lm'}
					<path d="M{f.fx},{f.fy} Q{(f.fx + vars[i].x) / 2},{f.fy - 30} {vars[i].x},{vars[i].y}" fill="none" stroke={rowOn(a) ? 'var(--series-1)' : 'var(--rule)'} stroke-width={rowOn(a) ? 2 : 1.2} />
				{:else}
					<line x1={f.fx} y1={f.fy} x2={vars[i].x} y2={vars[i].y} stroke={rowOn(a) ? 'var(--series-1)' : 'var(--rule)'} stroke-width={rowOn(a) ? 2 : 1.2} />
				{/if}
			{/each}
		{/each}
		<!-- factors -->
		{#each factors as f, a (a)}
			<rect
				x={f.fx - 5}
				y={f.fy - 5}
				width="10"
				height="10"
				fill={rowOn(a) ? 'var(--series-1)' : 'var(--ink)'}
				role="button"
				tabindex="0"
				aria-label="factor {a + 1}"
				style="cursor: pointer"
				onmouseenter={() => (sel = { type: 'factor', a })}
				onclick={() => (sel = { type: 'factor', a })}
				onkeydown={() => (sel = { type: 'factor', a })}
			/>
		{/each}
		<!-- variables -->
		{#each vars as v, i (i)}
			<circle
				cx={v.x}
				cy={v.y}
				r="15"
				fill={varOn(i) ? 'var(--series-2)' : 'var(--paper-raised)'}
				fill-opacity={varOn(i) ? 0.35 : 1}
				stroke={colOn(i) ? 'var(--series-2)' : 'var(--ink)'}
				stroke-width={colOn(i) ? 2.5 : 1.2}
				role="button"
				tabindex="0"
				aria-label="variable {v.name}"
				style="cursor: pointer"
				onmouseenter={() => (sel = { type: 'var', i })}
				onclick={() => (sel = { type: 'var', i })}
				onkeydown={() => (sel = { type: 'var', i })}
			/>
			<text x={v.x} y={v.y + 4} font-size="12" text-anchor="middle" fill="var(--ink)" pointer-events="none">{v.label}</text>
		{/each}
		<!-- Jacobian -->
		<text x={Ax} y={Ay - 22} font-size="11" fill="var(--muted)">Jacobian A</text>
		{#each vars as v, i (i)}
			<text x={Ax + i * cell + cell / 2} y={Ay - 6} font-size="9" text-anchor="middle" fill={colOn(i) ? 'var(--series-2)' : 'var(--muted)'}>{v.label}</text>
		{/each}
		{#each factors as f, a (a)}
			{#each vars as v, i (i)}
				<rect
					x={Ax + i * cell + 0.5}
					y={Ay + a * cell + 0.5}
					width={cell - 1}
					height={cell - 1}
					fill={inRow(a, i) ? (rowOn(a) ? 'var(--series-1)' : colOn(i) ? 'var(--series-2)' : 'var(--ink)') : 'var(--rule)'}
					fill-opacity={inRow(a, i) ? 0.85 : 0.35}
				/>
			{/each}
		{/each}
		<!-- information matrix -->
		<text x={Lx} y={Ly - 22} font-size="11" fill="var(--muted)">information Λ = AᵀA</text>
		{#each vars as v, i (i)}
			<text x={Lx + i * cell + cell / 2} y={Ly - 6} font-size="9" text-anchor="middle" fill="var(--muted)">{v.label}</text>
			<text x={Lx - 4} y={Ly + i * cell + cell / 2 + 3} font-size="9" text-anchor="end" fill="var(--muted)">{v.label}</text>
			{#each vars as w, j (j)}
				<rect
					x={Lx + j * cell + 0.5}
					y={Ly + i * cell + 0.5}
					width={cell - 1}
					height={cell - 1}
					fill={markov[i][j] ? (lamOn(i, j) ? (sel.type === 'factor' ? 'var(--series-1)' : 'var(--series-2)') : 'var(--ink)') : 'var(--rule)'}
					fill-opacity={markov[i][j] ? 0.85 : 0.35}
				/>
			{/each}
		{/each}
		<text x={Lx} y={Ly + n * cell + 20} font-size="11" fill="var(--muted)">
			<tspan x={Lx} dy="0">dark: structurally nonzero blocks</tspan>
			<tspan x={Lx} dy="15">pale: zero blocks</tspan>
		</text>
		<text x="16" y={H - 12} font-size="11" fill="var(--muted)">■ factors · ○ variables — {text}</text>
	</svg>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
