---
type: statement
kind: theorem
title: Local convergence of Gauss–Newton
---

Let $r$ be three times continuously differentiable, and let $x_\star$ be a stationary point of $\phi$ at which $J_\star \defeq J(x_\star)$ has full column rank.
Put

$$
	C \defeq (J_\star^\T J_\star)^\inv \sum_{i=1}^m r_i(x_\star) \, \nabla^2 r_i(x_\star).
$$

If the spectral radius $\varrho(C)$ is less than $1$, then for every $\varrho(C) < \theta < 1$ there is a neighbourhood of $x_\star$ from which the Gauss–Newton iterates $x_{j+1} = x_j + \delta_{\mathrm{GN}}(x_j)$ converge to $x_\star$ with $\norm{x_j - x_\star} \le c \, \theta^j$ for some constant $c$.
If $r(x_\star) = 0$, the convergence is quadratic.
