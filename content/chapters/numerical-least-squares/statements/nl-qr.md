---
type: statement
kind: theorem
title: QR factorisation
---

Let $A \in \bbR^{m \times n}$ with $m \ge n$.
There is an orthogonal $Q \in \bbR^{m \times m}$ and an upper triangular $R_1 \in \bbR^{n \times n}$ with

$$
	A = Q \begin{bmatrix} R_1 \\ 0 \end{bmatrix} = Q_1 R_1,
$$

where $Q_1$ is the first $n$ columns of $Q$.
If $A$ has full column rank, then $R_1$ is invertible.
If moreover the diagonal of $R_1$ is required to be positive, then $Q_1$ and $R_1$ are unique, and $R_1 = L^\T$ where $L$ is the Cholesky factor of $A^\T A$.
