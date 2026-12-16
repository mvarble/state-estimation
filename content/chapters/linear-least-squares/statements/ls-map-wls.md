---
type: statement
kind: theorem
title: The Gaussian posterior as a least-squares problem
---

In the linear-Gaussian batch model with $P_0 \succ 0$, let $A$ and $b(y)$ be the whitened system matrix and right-hand side. Then $A$ has full column rank, and for every $y$ the posterior law of $\bfx$ given $\bfy = y$ is

$$
	\calN\big( \hat x(y), \, (A^\T A)^\inv \big),
$$

where

$$
	\hat x(y) = \argmin_{x \in \bbR^n} \tfrac{1}{2} \norm{A x - b(y)}^2 = (A^\T A)^\inv A^\T b(y).
$$

The minimiser is the unique solution of the *normal equations* $A^\T A \, x = A^\T b(y)$, and $A^\T A = P_0^\inv + \sum_i H_i^\T R_i^\inv H_i$ is the posterior information matrix.
