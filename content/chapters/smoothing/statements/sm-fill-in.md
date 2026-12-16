---
type: statement
kind: proposition
title: Marginalisation creates fill-in
---

Let $\bfx = (\bfx_1, \dots, \bfx_M)$ be Gaussian with positive-definite covariance and information matrix $\Lambda$ in blocks.
Call $\bfx_i$ and $\bfx_j$ *neighbours* if $\Lambda_{ij} \neq 0$.
The information matrix $\Lambda'$ of the marginal law of $(\bfx_2, \dots, \bfx_M)$ has blocks

$$
	\Lambda'_{ij} = \Lambda_{ij} - \Lambda_{i1} \Lambda_{11}^\inv \Lambda_{1j}, \qquad 2 \le i, j \le M.
$$

In particular $\Lambda'_{ij} = \Lambda_{ij}$ unless both $\bfx_i$ and $\bfx_j$ are neighbours of $\bfx_1$, and if they are, $\Lambda'_{ij}$ is in general nonzero even when $\Lambda_{ij} = 0$.
