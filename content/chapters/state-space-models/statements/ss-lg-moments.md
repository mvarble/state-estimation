---
type: statement
kind: proposition
title: Moments of a linear-Gaussian state-space model
---

In a linear-Gaussian state-space model, $(\bfx_{0:N}, \bfy_{1:N})$ is Gaussian, and the quantities follow the model of [%full](statement:ss-model) with $\kappa_k(x, \cdot) = \calN(F_k x + u_k, Q_k)$ and $\gamma_k(x, \cdot) = \calN(H_k x, R_k)$. The means $m_k \defeq \EE \bfx_k$ and covariances $P_k \defeq \Cov \bfx_k$ satisfy

$$
	m_k = F_k m_{k-1} + u_k
$$

and

$$
	P_k = F_k P_{k-1} F_k^\T + Q_k,
$$

and for $j \ge k$, $\Cov(\bfx_j, \bfx_k) = F_{j \leftarrow k} P_k$ with $F_{j \leftarrow k} \defeq F_j F_{j-1} \cdots F_{k+1}$ ($F_{k \leftarrow k} \defeq I$). Moreover $\EE \bfy_k = H_k m_k$, $\Cov(\bfy_j, \bfy_k) = H_j F_{j \leftarrow k} P_k H_k^\T$ for $j > k$, and $\Cov \bfy_k = H_k P_k H_k^\T + R_k$.
