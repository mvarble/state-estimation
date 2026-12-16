---
type: statement
kind: definition
title: Linear-Gaussian state-space model
---

A *linear-Gaussian state-space model* is given by matrices $F_k \in \bbR^{n \times n}$, $H_k \in \bbR^{m_k \times n}$, vectors $u_k \in \bbR^n$, and covariances $P_0, Q_k \succeq 0$ and $R_k \succ 0$, through

$$
	\bfx_k = F_k \bfx_{k-1} + u_k + \bfw_k
$$

and

$$
	\bfy_k = H_k \bfx_k + \bfv_k
$$

for $k = 1, \dots, N$, where $\bfx_0 \sim \calN(m_0, P_0)$, $\bfw_k \sim \calN(0, Q_k)$ and $\bfv_k \sim \calN(0, R_k)$, and all of $\bfx_0, \bfw_1, \dots, \bfw_N, \bfv_1, \dots, \bfv_N$ are independent. $F_k$ is the *transition matrix*, $u_k$ the *input*, $\bfw_k$ the *process noise* with covariance $Q_k$, and $\bfv_k$ the *measurement noise* with covariance $R_k$.
