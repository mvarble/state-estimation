---
type: statement
kind: proposition
title: The trajectory information matrix is block tridiagonal
---

In the setting of the previous proposition, use the conventions $Q_0 \defeq P_0$, $u_0 \defeq m_0$, $H_0 \defeq 0$, and let terms with index $N + 1$ be absent.
Then $\Lambda$ is block tridiagonal, with diagonal blocks

$$
	\Lambda_{kk} = Q_k^\inv + H_k^\T R_k^\inv H_k + F_{k+1}^\T Q_{k+1}^\inv F_{k+1}
$$

and off-diagonal blocks

$$
	\Lambda_{k, k-1} = \Lambda_{k-1, k}^\T = -Q_k^\inv F_k,
$$

and the blocks of $\eta$ are $\eta_k = Q_k^\inv u_k - F_{k+1}^\T Q_{k+1}^\inv u_{k+1} + H_k^\T R_k^\inv y_k$.
