---
type: statement
kind: proposition
title: Smoothed covariances
---

In the setting of the previous theorem, let $P_{k \mid N}$ be the covariance of the conditional law of $\bfx_k$ given $\bfy_{1:N}$. Then $P_{N \mid N}$ is the filtering covariance at $N$, and for $k < N$

$$
	P_{k \mid N} = P_{k \mid k} + G_k \big( P_{k+1 \mid N} - P_{k+1 \mid k} \big) G_k^\T
$$

and

$$
	\Cov(\bfx_k, \bfx_{k+1} \mid \bfy_{1:N}) = G_k P_{k+1 \mid N}.
$$
