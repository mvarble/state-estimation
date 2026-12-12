---
type: statement
kind: definition
title: Gauge fixing
---

Consider a linearised problem with normal equations $H \delta = -b$, where $H = J^\T J$ is positive semidefinite with kernel $N$ and $b = J^\T r \in \range H$. A *gauge fixing* is a subspace $W \subseteq \bbR^d$ with $W \oplus N = \bbR^d$, and the *gauge-fixed step* $\delta_W$ is the unique solution of $H \delta = -b$ in $W$. Standard choices are:

1. (*fixing variables*) $W = \{ \delta : \delta_i = 0 \text{ for } i \in I \}$, which holds a set $I$ of coordinates at their current values, provided this $W$ meets $N$ only in $0$;
2. (*inner constraints*) $W = N^\perp$, for which $\delta_W = -H^\pinv b$ is the minimum-norm step of [](chap:rank-deficiency).
