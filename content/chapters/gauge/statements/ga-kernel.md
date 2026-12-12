---
type: statement
kind: proposition
title: Gauge freedom makes the normal matrix singular
---

In the setting of [%full](statement:ga-gauge), let $J(x)$ be the stacked right Jacobian of the residuals at $x$, and $N(x)$ the span of the generators at $x$.

1. If every residual is invariant, $r_a(g \cdot x) = r_a(x)$, then $J(x) N(x) = 0$ at every $x$, so the Gauss–Newton matrix $J(x)^\T J(x)$ is singular whenever $N(x) \ne 0$.
2. If only the cost is invariant, then at every stationary point $x^\ast$ of $c$, the Hessian of $\delta \mapsto c(x^\ast \oplus \delta)$ at $0$ annihilates $N(x^\ast)$, and every point of the orbit of $x^\ast$ is a stationary point with the same cost.
