---
type: statement
kind: lemma
title: Conditioning and marginalising a triangular data equation
---

Let $\bfx = (\bfx_1, \bfx_2)$ have density proportional to

$$
	\exp\Big( -\tfrac{1}{2} \norm{T_{11} x_1 + T_{12} x_2 - c_1}^2 - \tfrac{1}{2} \norm{T_{22} x_2 - c_2}^2 \Big)
$$

with $T_{11}$ square and invertible.
Then the marginal density of $\bfx_2$ is proportional to $\exp(-\tfrac{1}{2} \norm{T_{22} x_2 - c_2}^2)$, so $(T_{22}, c_2)$ is a square-root information pair for $\bfx_2$; and the conditional law of $\bfx_1$ given $\bfx_2 = x_2$ is $\calN\big(T_{11}^\inv (c_1 - T_{12} x_2), \, T_{11}^\inv T_{11}^\invT\big)$.
