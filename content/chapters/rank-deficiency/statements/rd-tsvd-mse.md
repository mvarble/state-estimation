---
type: statement
kind: proposition
title: Bias and variance of truncation
---

Let $A \in \bbR^{m \times n}$ have rank $r$ and singular value decomposition $A = \sum_{i \le r} \sigma_i u_i v_i^\T$, completed by $v_{r+1}, \dots, v_n$ to an orthonormal basis of $\bbR^n$.
Let $\bfb = A x + \bfe$ with $\EE \bfe = 0$ and $\Cov \bfe = I$.
For $k \le r$, the *truncated* estimator

$$
	\hat x_k(b) \defeq \sum_{i \le k} \frac{u_i^\T b}{\sigma_i} \, v_i
$$

has mean $\sum_{i \le k} (v_i^\T x) \, v_i$, covariance $\sum_{i \le k} \sigma_i^{-2} v_i v_i^\T$, and mean squared error

$$
	\EE \norm{\hat x_k(\bfb) - x}^2 = \sum_{i > k} (v_i^\T x)^2 + \sum_{i \le k} \sigma_i^{-2}.
$$
