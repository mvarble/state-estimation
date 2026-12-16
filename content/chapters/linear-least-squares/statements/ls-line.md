---
type: statement
kind: example
title: Position and velocity from timed positions
---

A body moves along a line with constant velocity, so its position at time $t$ is $x_0 + v t$.
Its positions are measured at times $t_1, \dots, t_N$, not all equal, with independent $\calN(0, \sigma^2)$ errors.
With the state $(x_0, v)$ unknown and no prior, the least-squares estimate has covariance

$$
	\big(H^\T R^\inv H\big)^\inv = \frac{\sigma^2}{N \sum_i (t_i - \bar t)^2} \begin{bmatrix} \sum_i t_i^2 & -\sum_i t_i \\ -\sum_i t_i & N \end{bmatrix},
$$

where $\bar t \defeq \frac{1}{N} \sum_i t_i$, so that the variance of the estimated velocity is $\sigma^2 / \sum_i (t_i - \bar t)^2$.
