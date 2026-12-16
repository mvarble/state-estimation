---
type: statement
kind: theorem
title: The steady-state filter
---

Let the model be time invariant, $F_k = F$, $H_k = H$, $Q_k = Q$ and $R_k = R$, with $Q = G G^\T$ and $R \succ 0$. Suppose that $(F, H)$ is *detectable*, meaning that no eigenvector $v$ of $F$ with eigenvalue $\abs{\lambda} \ge 1$ satisfies $H v = 0$, and that $(F, G)$ is *stabilisable*, meaning that $(F^\T, G^\T)$ is detectable. Then the algebraic Riccati equation

$$
	\bar P = F \bar P F^\T - F \bar P H^\T (H \bar P H^\T + R)^\inv H \bar P F^\T + Q
$$

has a unique positive-semidefinite solution $\bar P$; for every $P_0 \succeq 0$ the predicted covariances $P_{k \mid k-1}$ converge to $\bar P$; and the matrix $(I - \bar K H) F$, with the steady-state gain $\bar K \defeq \bar P H^\T (H \bar P H^\T + R)^\inv$, has spectral radius less than $1$.
