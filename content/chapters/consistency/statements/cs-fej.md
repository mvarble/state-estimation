---
type: statement
kind: theorem
title: Linearisation points and the unobservable subspace
---

In the planar SLAM model of [%full](statement:cs-planar-slam), suppose a linearised model is formed by choosing points $\bar p_k, \bar\theta_k$ for each pose and $\bar\ell_j$ for each landmark, and setting $F_k \defeq \diag(\Phi(\bar p_{k-1}, \bar p_k), I)$ and taking each $H_k$ to be the measurement derivative at $(\bar p_k, \bar\theta_k, \bar\ell_1, \dots, \bar\ell_L)$.
Write $\bar x_k \defeq (\bar p_k, \bar\theta_k, \bar\ell_1, \dots, \bar\ell_L)$.
Then:

1. for every choice of points, $\nu_a(\bar x_0) \in \ker O_N$ for all $a \in \bbR^2$;
2. $\nu_{\mathrm{rot}}(\bar x_0) \in \ker O_N$, so that $\dim \ker O_N \ge 3$.

The conclusion of 1 holds for any linearisation whatever, and that of 2 relies on each state having a single linearisation point used in all of the Jacobians in which it appears.
