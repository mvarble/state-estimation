---
type: statement
kind: theorem
title: The backward recursion
---

In a state-space model with densities as in [%full](statement:ss-joint), fix measurements $y_{1:N}$, let $\pi_k$ and $\pi_{k \mid k-1}$ be the filtering and predictive densities of [%full](statement:kf-bayes-filter), and let $\pi_{k \mid N}$ be the smoothing density of $\bfx_k$ given $\bfy_{1:N} = y_{1:N}$.
Then for $k < N$:

1. the conditional law of $\bfx_k$ given $\bfx_{k+1:N} = x_{k+1:N}$ and $\bfy_{1:N} = y_{1:N}$ depends only on $x_{k+1}$ and $y_{1:k}$, and has density
$$
	x \mapsto \frac{f_{k+1}(x, x_{k+1}) \, \pi_k(x)}{\pi_{k+1 \mid k}(x_{k+1})} ;
$$
2. the smoothing densities satisfy $\pi_{N \mid N} = \pi_N$ and
$$
	\pi_{k \mid N}(x) = \pi_k(x) \int \frac{f_{k+1}(x, x') \, \pi_{k+1 \mid N}(x')}{\pi_{k+1 \mid k}(x')} \, \rmd x' .
$$
