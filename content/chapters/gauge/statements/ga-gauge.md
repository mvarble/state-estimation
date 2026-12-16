---
type: statement
kind: definition
title: Gauge freedom
---

Let $\bbX$ be the state space of a least-squares problem with cost $c$, as in [%full](statement:eg-problem), and let a Lie group $\bbK$ act smoothly on $\bbX$, written $(g, x) \mapsto g \cdot x$.
The problem has *gauge freedom* $\bbK$ if $c(g \cdot x) = c(x)$ for all $g$ and $x$.
The *orbit* of $x$ is $\bbK \cdot x$, and the *generators* at $x$ are the tangent vectors $\nu_\zeta(x) \defeq \frac{\rmd}{\rmd t} \exp(t \zeta) \cdot x \big|_{t=0}$, $\zeta$ in the Lie algebra of $\bbK$, written in the coordinates of the chart $\delta \mapsto x \oplus \delta$.
A function $q$ on $\bbX$ is *gauge-invariant* if $q(g \cdot x) = q(x)$ for all $g$ and $x$.
