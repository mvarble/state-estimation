---
type: statement
kind: theorem
title: The Bayes filter
---

In a state-space model with densities as in [%full](statement:ss-joint), let $y_{1:N}$ be measurements and suppose the filtering density $\pi_{k-1}$, a version of $p_{\bfx_{k-1} \mid \bfy_{1:k-1}}(\cdot \mid y_{1:k-1})$, is known ($\pi_0 = p_0$).
Then

$$
	\pi_{k \mid k-1}(x') \defeq \int f_k(x, x') \, \pi_{k-1}(x) \, \rmd x
$$

is a version of the predictive density $p_{\bfx_k \mid \bfy_{1:k-1}}(\cdot \mid y_{1:k-1})$, and if $c_k \defeq \int g_k(x, y_k) \, \pi_{k \mid k-1}(x) \, \rmd x$ is positive, then

$$
	\pi_k(x) \defeq \frac{g_k(x, y_k) \, \pi_{k \mid k-1}(x)}{c_k}
$$

is a version of the filtering density $p_{\bfx_k \mid \bfy_{1:k}}(\cdot \mid y_{1:k})$.
Moreover $c_k$ is the predictive density of $\bfy_k$ given $\bfy_{1:k-1} = y_{1:k-1}$, evaluated at $y_k$, and $p_{\bfy_{1:N}}(y_{1:N}) = \prod_{k=1}^N c_k$.
