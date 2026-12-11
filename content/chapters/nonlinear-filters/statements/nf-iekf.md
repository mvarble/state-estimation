---
type: statement
kind: theorem
title: The iterated update is Gauss–Newton
---

Given a predictive law $\calN(\hat x^-, P^-)$ with $P^- \succ 0$, a measurement $y = h(x) + v$ with $v \sim \calN(0, R)$, $R \succ 0$, and $h$ continuously differentiable, define iterates $x^0 \defeq \hat x^-$ and, with $H_j \defeq D h(x^j)$ and $K_j \defeq P^- H_j^\T (H_j P^- H_j^\T + R)^\inv$,

$$
	x^{j+1} = \hat x^- + K_j \big( y - h(x^j) - H_j (\hat x^- - x^j) \big).
$$

These are exactly the Gauss–Newton iterates, started at $\hat x^-$, for minimising $\tfrac{1}{2} \norm{x - \hat x^-}_{(P^-)^\inv}^2 + \tfrac{1}{2} \norm{y - h(x)}_{R^\inv}^2$. The first iterate $x^1$ is the extended Kalman filter's updated mean.
