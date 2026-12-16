---
type: statement
kind: theorem
title: Gauge-invariant quantities do not depend on the gauge
---

In the setting of [%full](statement:ga-fixing), let $\Pi_W$ be the projection onto $W$ along $N$.
Then $\delta_W = \Pi_W \delta_{N^\perp}$, and the covariance of the gauge-fixed step, when $r$ has identity covariance, is

$$
	P_W = \Pi_W H^\pinv \Pi_W^\T .
$$

For every matrix $C$ with $C N = 0$, the quantities $C \delta_W$ and $C P_W C^\T$ do not depend on $W$: they equal $-C H^\pinv b$ and $C H^\pinv C^\T$.
In particular, if $q$ is gauge-invariant and differentiable, its linearisation $C = D q(x)$ satisfies $C N(x) = 0$, so the first-order estimate and covariance of $q$ are the same under every gauge fixing.
