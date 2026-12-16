---
type: statement
kind: theorem
title: Forward elimination filters, back substitution smooths
---

In the setting of [%full](statement:bt-lifted), let $\calN(\hat x_{k \mid k}, P_{k \mid k})$ be the filtering law, the conditional law of $\bfx_k$ given $\bfy_{1:k}$ (the prior law for $k = 0$), and for $k < N$ put

$$
	\hat x_{k+1 \mid k} \defeq F_{k+1} \hat x_{k \mid k} + u_{k+1}, \qquad P_{k+1 \mid k} \defeq F_{k+1} P_{k \mid k} F_{k+1}^\T + Q_{k+1},
$$

and

$$
	G_k \defeq P_{k \mid k} F_{k+1}^\T P_{k+1 \mid k}^\inv.
$$

Then the matrices $S_k$ of [%full](statement:bt-block-cholesky), computed from $\Lambda$, are

$$
	S_k = P_{k \mid k}^\inv + F_{k+1}^\T Q_{k+1}^\inv F_{k+1}
$$

for $k < N$, and $S_N = P_{N \mid N}^\inv$.

For $k < N$, the conditional law of $\bfx_k$ given $\bfx_{k+1:N} = x_{k+1:N}$ and $\bfy_{1:N} = y$ is $\calN\big(\hat x_{k \mid k} + G_k (x_{k+1} - \hat x_{k+1 \mid k}), \; S_k^\inv\big)$.
Consequently the smoothed means $\hat x_{k \mid N} \defeq \EE(\bfx_k \mid \bfy_{1:N} = y)$ satisfy, starting from the filtering mean $\hat x_{N \mid N}$,

$$
	\hat x_{k \mid N} = \hat x_{k \mid k} + G_k \big( \hat x_{k+1 \mid N} - \hat x_{k+1 \mid k} \big), \qquad k = N - 1, \dots, 0.
$$
