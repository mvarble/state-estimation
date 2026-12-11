---
type: statement
kind: example
title: A random walk observed in noise
---

Let $n = m = 1$, $F = H = 1$, $Q = q > 0$ and $R = r > 0$, so that a scalar state performs a Gaussian random walk and is measured with independent noise. The steady-state predicted variance and gain are

$$
	\bar P = \frac{q + \sqrt{q^2 + 4 q r}}{2}, \qquad \bar K = \frac{\bar P}{\bar P + r} \in (0, 1),
$$

and the steady-state filter is $\hat x_{k \mid k} = (1 - \bar K) \, \hat x_{k-1 \mid k-1} + \bar K \, y_k$.
