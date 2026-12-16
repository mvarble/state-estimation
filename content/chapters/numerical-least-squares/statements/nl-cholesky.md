---
type: statement
kind: theorem
title: Cholesky factorisation
---

Every symmetric positive-definite $M \in \bbR^{n \times n}$ factors uniquely as $M = L L^\T$ with $L$ lower triangular with positive diagonal entries. If

$$
	M = \begin{bmatrix} \alpha & w^\T \\ w & M' \end{bmatrix}
$$

with $\alpha \in \bbR$, then

$$
	L = \begin{bmatrix} \sqrt{\alpha} & 0 \\ w / \sqrt{\alpha} & L' \end{bmatrix},
$$

where $L'$ is the Cholesky factor of the Schur complement $M / \alpha = M' - w w^\T / \alpha$.
