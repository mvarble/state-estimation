---
type: statement
kind: example
title: A random walk observed in noise
---

Let the state and the measurement be scalars ($n$ and $m$ equal to $1$), let $F$ and $H$ equal $1$, and let $Q = q$ and $R = r$ with $q, r > 0$, so that a scalar state performs a Gaussian random walk and is measured with independent noise.
The steady-state predicted variance and gain are

$$
	\bar P = \frac{q + \sqrt{q^2 + 4 q r}}{2}
$$

and

$$
	\bar K = \frac{\bar P}{\bar P + r} \in (0, 1),
$$

and the steady-state filter is $\hat x_{k \mid k} = (1 - \bar K) \, \hat x_{k-1 \mid k-1} + \bar K \, y_k$.
