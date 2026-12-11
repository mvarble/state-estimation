---
type: statement
kind: proposition
title: Ridge regression is a prior
---

In the setting of the previous proposition, let $\lambda > 0$. The minimiser of $\norm{A x - b}^2 + \lambda \norm{x}^2$, which is the posterior mean for the measurement $\bfb = A \bfx + \bfe$ with $\bfe \sim \calN(0, I)$ independent of $\bfx \sim \calN(0, \lambda^\inv I)$, is

$$
	\hat x^\lambda(b) = \sum_{i \le r} \frac{\sigma_i^2}{\sigma_i^2 + \lambda} \, \frac{u_i^\T b}{\sigma_i} \, v_i,
$$

and the posterior covariance is $\sum_{i \le n} (\sigma_i^2 + \lambda)^\inv v_i v_i^\T$, with $\sigma_i \defeq 0$ for $i > r$.
