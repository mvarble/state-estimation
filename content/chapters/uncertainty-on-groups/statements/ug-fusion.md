---
type: statement
kind: proposition
title: Fusing concentrated Gaussians
---

Suppose that a $\bbG$-valued quantity is measured twice, with independent errors in the tangent space, so that the negative log-likelihood of a candidate $X$ is, up to a constant and in the region where the logarithms are defined,

$$
	\ell(X) \defeq \tfrac{1}{2} \sum_{i=1}^2 \norm{\Log(\bar X_i^\inv X)}^2_{\Sigma_i} .
$$

The Gauss–Newton iteration for $\ell$ on $\bbG$ updates $X \leftarrow X \Exp(\delta)$, with $r_i \defeq \Log(\bar X_i^\inv X)$, $G_i \defeq J_r(r_i)^\inv$ and

$$
	\delta = -\Big( \sum_i G_i^\T \Sigma_i^\inv G_i \Big)^\inv \sum_i G_i^\T \Sigma_i^\inv r_i .
$$

At a fixed point $X^\ast$, the Laplace approximation of the normalised likelihood is $\calN_{\bbG}\big(X^\ast, (\sum_i G_i^\T \Sigma_i^\inv G_i)^\inv\big)$.
When $\bar X_1 = \bar X_2$, this point is a fixed point, and the covariance is the usual fused covariance $(\Sigma_1^\inv + \Sigma_2^\inv)^\inv$.
