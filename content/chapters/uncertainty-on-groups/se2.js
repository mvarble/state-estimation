// The group SE(2), as triples [x, y, theta], with tangent coordinates
// (rho_x, rho_y, theta) in the convention of the Lie group chapter.

export function exp([rx, ry, th]) {
	let a;
	let b;
	if (Math.abs(th) < 1e-9) {
		a = 1 - (th * th) / 6;
		b = th / 2;
	} else {
		a = Math.sin(th) / th;
		b = (1 - Math.cos(th)) / th;
	}
	// V = a I + b J
	return [a * rx - b * ry, b * rx + a * ry, th];
}

export function compose([x1, y1, t1], [x2, y2, t2]) {
	const c = Math.cos(t1);
	const s = Math.sin(t1);
	return [x1 + c * x2 - s * y2, y1 + s * x2 + c * y2, t1 + t2];
}

export function inverse([x, y, t]) {
	const c = Math.cos(t);
	const s = Math.sin(t);
	return [-(c * x + s * y), -(-s * x + c * y), -t];
}

export function log([x, y, t]) {
	const th = Math.atan2(Math.sin(t), Math.cos(t));
	let a;
	let b;
	if (Math.abs(th) < 1e-9) {
		a = 1 - (th * th) / 6;
		b = th / 2;
	} else {
		a = Math.sin(th) / th;
		b = (1 - Math.cos(th)) / th;
	}
	// V^{-1} = (a I - b J) / (a^2 + b^2)
	const d = a * a + b * b;
	return [(a * x + b * y) / d, (-b * x + a * y) / d, th];
}

// The adjoint of X acting on (rho, theta): [[C, -J t], [0, 1]].
export function adjoint([x, y, t]) {
	const c = Math.cos(t);
	const s = Math.sin(t);
	return [
		[c, -s, y],
		[s, c, -x],
		[0, 0, 1],
	];
}

export function mul(A, B) {
	return A.map((r) => B[0].map((_, j) => r.reduce((acc, v, k) => acc + v * B[k][j], 0)));
}
export const transpose = (A) => A[0].map((_, j) => A.map((r) => r[j]));

export function inv3(A) {
	const [[a, b, c], [d, e, f], [g, h, i]] = A;
	const C = [
		[e * i - f * h, -(b * i - c * h), b * f - c * e],
		[-(d * i - f * g), a * i - c * g, -(a * f - c * d)],
		[d * h - e * g, -(a * h - b * g), a * e - b * d],
	];
	const det = a * C[0][0] + b * C[1][0] + c * C[2][0];
	return C.map((r) => r.map((v) => v / det));
}

// Cholesky factor (lower) of a symmetric positive definite 3 x 3 matrix.
export function chol3(A) {
	const L = [
		[0, 0, 0],
		[0, 0, 0],
		[0, 0, 0],
	];
	for (let i = 0; i < 3; i++)
		for (let j = 0; j <= i; j++) {
			let s = A[i][j];
			for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
			L[i][j] = i === j ? Math.sqrt(Math.max(s, 0)) : s / L[j][j];
		}
	return L;
}
