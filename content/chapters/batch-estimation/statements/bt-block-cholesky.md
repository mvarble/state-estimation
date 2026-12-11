---
type: statement
kind: proposition
title: Cholesky factorisation of a block-tridiagonal matrix
---

Let $\Lambda$ be symmetric positive definite and block tridiagonal, with diagonal blocks $\Lambda_{kk}$ and subdiagonal blocks $\Lambda_{k, k-1}$, $k = 0, \dots, N$. Define $S_0 \defeq \Lambda_{00}$ and

$$
	S_k \defeq \Lambda_{kk} - \Lambda_{k, k-1} S_{k-1}^\inv \Lambda_{k-1, k}, \qquad k = 1, \dots, N.
$$

Each $S_k$ is positive definite, and the Cholesky factor $L$ of $\Lambda$ is block lower bidiagonal, with diagonal blocks $L_{kk}$ the Cholesky factors of $S_k$ and subdiagonal blocks $L_{k, k-1} = \Lambda_{k, k-1} L_{k-1, k-1}^\invT$. Moreover $S_k$ is the leading diagonal block of the Schur complement of the leading $k \times k$ block submatrix (indices $0, \dots, k-1$) in $\Lambda$, and that Schur complement is block tridiagonal. Computing $L$ costs $O(N n^3)$ operations for blocks of size $n$.
