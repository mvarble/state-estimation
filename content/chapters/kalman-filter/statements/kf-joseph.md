---
type: statement
kind: proposition
title: Joseph's form and the optimality of the gain
---

In the update step of the Kalman filter, let $K$ be any $n \times m_k$ matrix and consider the estimate $\tilde x = \hat x_{k \mid k-1} + K e_k$.
Conditionally on $\bfy_{1:k-1}$, its error $\bfx_k - \tilde x$ has mean zero and covariance

$$
	P(K) = (I - K H_k) P_{k \mid k-1} (I - K H_k)^\T + K R_k K^\T = P_{k \mid k} + (K - K_k) S_k (K - K_k)^\T .
$$

Hence $P(K) \succeq P(K_k)$ for every $K$, with equality exactly when $K = K_k$, and $P(K_k) = P_{k \mid k}$.
