<!--
    The posterior of a constant-velocity trajectory (position and velocity at
    N + 1 = 16 times, position measured at times 1..N) in two forms. Left: the
    information matrix Λ, scaled to unit diagonal, which is block tridiagonal.
    Right: the covariance Λ⁻¹, scaled to correlations, which is dense. Each
    cell's opacity is the magnitude of the scaled entry.
-->
<script>
	let { children } = $props();

	let logQ = $state(-1);
	let logR = $state(0);

	const N = 15;
	const n = 2;
	const d = n * (N + 1);
	const dt = 1;

	function inv2(M) {
		const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
		return [
			[M[1][1] / det, -M[0][1] / det],
			[-M[1][0] / det, M[0][0] / det],
		];
	}

	// Information matrix of the trajectory from the block formulas.
	let lambda = $derived.by(() => {
		const q = 10 ** logQ;
		const r = 10 ** logR;
		const F = [
			[1, dt],
			[0, 1],
		];
		const Q = [
			[(q * dt ** 3) / 3, (q * dt ** 2) / 2],
			[(q * dt ** 2) / 2, q * dt],
		];
		const Qi = inv2(Q);
		const P0i = inv2([
			[100, 0],
			[0, 100],
		]);
		const L = Array.from({ length: d }, () => new Array(d).fill(0));
		const add = (i0, j0, B) => {
			for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) L[i0 + a][j0 + b] += B[a][b];
		};
		// FᵀQ⁻¹F, Q⁻¹F
		const QiF = [
			[Qi[0][0] * F[0][0] + Qi[0][1] * F[1][0], Qi[0][0] * F[0][1] + Qi[0][1] * F[1][1]],
			[Qi[1][0] * F[0][0] + Qi[1][1] * F[1][0], Qi[1][0] * F[0][1] + Qi[1][1] * F[1][1]],
		];
		const FtQiF = [
			[F[0][0] * QiF[0][0] + F[1][0] * QiF[1][0], F[0][0] * QiF[0][1] + F[1][0] * QiF[1][1]],
			[F[0][1] * QiF[0][0] + F[1][1] * QiF[1][0], F[0][1] * QiF[0][1] + F[1][1] * QiF[1][1]],
		];
		add(0, 0, P0i);
		for (let k = 1; k <= N; k++) {
			add(2 * k, 2 * k, Qi);
			add(2 * (k - 1), 2 * (k - 1), FtQiF);
			const off = QiF.map((row) => row.map((v) => -v));
			add(2 * k, 2 * (k - 1), off);
			add(2 * (k - 1), 2 * k, [
				[off[0][0], off[1][0]],
				[off[0][1], off[1][1]],
			]);
			add(2 * k, 2 * k, [
				[1 / (r * r), 0],
				[0, 0],
			]);
		}
		return L;
	});

	// Inverse by Gauss–Jordan elimination (the matrix is positive definite).
	let sigma = $derived.by(() => {
		const A = lambda.map((row, i) => [...row, ...Array.from({ length: d }, (_, j) => (i == j ? 1 : 0))]);
		for (let c = 0; c < d; c++) {
			const p = A[c][c];
			for (let j = 0; j < 2 * d; j++) A[c][j] /= p;
			for (let i = 0; i < d; i++) {
				if (i == c || A[i][c] == 0) continue;
				const f = A[i][c];
				for (let j = 0; j < 2 * d; j++) A[i][j] -= f * A[c][j];
			}
		}
		return A.map((row) => row.slice(d));
	});

	const scaled = (M) => M.map((row, i) => row.map((v, j) => Math.abs(v) / Math.sqrt(M[i][i] * M[j][j])));
	let left = $derived(scaled(lambda));
	let right = $derived(scaled(sigma));
	const tiny = 1e-12;
	let nnzL = $derived(left.flat().filter((v) => v > tiny).length);
	let nnzS = $derived(right.flat().filter((v) => v > tiny).length);
	let endCorr = $derived(sigma[0][2 * N] / Math.sqrt(sigma[0][0] * sigma[2 * N][2 * N]));

	const cell = 9;
	const size = cell * d;
	const gap = 60;
	const W = 2 * size + gap + 20;
	const H = size + 40;
	const x0 = 10;
	const x1 = x0 + size + gap;
	const ticks = Array.from({ length: N + 2 }, (_, k) => k);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Sparsity of the information matrix and density of the covariance of a trajectory">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each [{ M: left, x: x0, label: 'information Λ' }, { M: right, x: x1, label: 'covariance Λ⁻¹' }] as panel (panel.label)}
			<rect x={panel.x} y="10" width={size} height={size} fill="none" stroke="var(--rule)" />
			{#each panel.M as row, i (i)}
				{#each row as v, j (j)}
					{#if v > tiny}
						<rect
							x={panel.x + j * cell}
							y={10 + i * cell}
							width={cell}
							height={cell}
							fill="var(--series-1)"
							fill-opacity={0.08 + 0.92 * Math.min(1, v)}
						/>
					{/if}
				{/each}
			{/each}
			{#each ticks as k (k)}
				<line x1={panel.x + 2 * k * cell} x2={panel.x + 2 * k * cell} y1="10" y2={10 + size} stroke="var(--rule)" stroke-width="0.4" />
				<line x1={panel.x} x2={panel.x + size} y1={10 + 2 * k * cell} y2={10 + 2 * k * cell} stroke="var(--rule)" stroke-width="0.4" />
			{/each}
			<text x={panel.x + size / 2} y={H - 10} font-size="12" text-anchor="middle" fill="var(--muted)">{panel.label}</text>
		{/each}
	</svg>
	<div class="controls">
		<label>log₁₀ q <input type="range" min="-3" max="1" step="0.1" bind:value={logQ} /> {logQ.toFixed(1)}</label>
		<label>log₁₀ r <input type="range" min="-1" max="1.5" step="0.1" bind:value={logR} /> {logR.toFixed(1)}</label>
	</div>
	<p class="readout">
		nonzero entries: information {nnzL} of {d * d}, covariance {nnzS} of {d * d} · posterior correlation of the first and
		last positions: {endCorr.toFixed(3)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
