---
type: statement
kind: proposition
title: Marginalising the past
---

In a state-space model with densities, for $0 \le j \le k \le N$ the conditional density of the window $\bfx_{j:k}$ given $\bfy_{1:k} = y_{1:k}$ is proportional to

$$
	\pi_j(x_j) \prod_{i = j+1}^k f_i(x_{i-1}, x_i) \, g_i(x_i, y_i),
$$

where $\pi_j$ is the filtering density at time $j$.
