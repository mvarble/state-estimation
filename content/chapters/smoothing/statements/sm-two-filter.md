---
type: statement
kind: theorem
title: The two-filter formula
---

In the setting of the previous theorem, define functions $\beta_k$ on $\bbX$ by $\beta_N \defeq 1$ and

$$
	\beta_k(x) \defeq \int f_{k+1}(x, x') \, g_{k+1}(x', y_{k+1}) \, \beta_{k+1}(x') \, \rmd x', \qquad k = N - 1, \dots, 0.
$$

Then $\beta_k(x)$ is a version of the conditional density of $\bfy_{k+1:N}$ given $\bfx_k = x$, evaluated at $y_{k+1:N}$, and the smoothing density is

$$
	\pi_{k \mid N}(x) = \frac{\pi_k(x) \, \beta_k(x)}{\int \pi_k(x'') \, \beta_k(x'') \, \rmd x''} .
$$
