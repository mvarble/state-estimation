---
type: statement
kind: theorem
title: The square-root filter and smoother factor the batch problem
---

In a linear-Gaussian state-space model with $P_0, Q_k \succ 0$, start from $T_{0 \mid 0} = P_0^{-1/2}$, $c_{0 \mid 0} = P_0^{-1/2} m_0$, and apply the time and measurement updates of the two previous propositions for $k = 1, \dots, N$, keeping the rows $(\tilde T_{11}^{(k)}, \tilde T_{12}^{(k)}, \tilde c_1^{(k)})$ of each time update. Assemble the block upper bidiagonal matrix $\bar T$ whose block row $k - 1$ is $\tilde T_{11}^{(k)}$ in block column $k - 1$ and $\tilde T_{12}^{(k)}$ in block column $k$, for $k = 1, \dots, N$, and whose last block row is $T_{N \mid N}$ in block column $N$. Then $\bar T^\T \bar T = \Lambda$, the information matrix of the trajectory in [%full](statement:bt-lifted). If each triangular block is normalised to have positive diagonal, then $\bar T$ is the transpose of the Cholesky factor of $\Lambda$, and equals the triangular factor of the QR factorisation of the whitened batch system [](eq:bt-system).
