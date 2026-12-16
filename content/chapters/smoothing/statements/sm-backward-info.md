---
type: statement
kind: proposition
title: The backward information filter
---

In a linear-Gaussian state-space model with $Q_k \succ 0$, the functions of the previous theorem have the form $\beta_k(x) \propto \exp\big(-\tfrac{1}{2} x^\T B_k x + b_k^\T x\big)$ with $B_k \succeq 0$, where $B_N = 0$, $b_N = 0$, and for $k = N - 1, \dots, 0$, with $\tilde B \defeq B_{k+1} + H_{k+1}^\T R_{k+1}^\inv H_{k+1}$, $\tilde b \defeq b_{k+1} + H_{k+1}^\T R_{k+1}^\inv y_{k+1}$ and $M \defeq (I + \tilde B Q_{k+1})^\inv$,

$$
	B_k = F_{k+1}^\T M \tilde B F_{k+1}
$$

and

$$
	b_k = F_{k+1}^\T M \big( \tilde b - \tilde B u_{k+1} \big).
$$

The smoothing law of $\bfx_k$ has information matrix $P_{k \mid k}^\inv + B_k$ and information vector $P_{k \mid k}^\inv \hat x_{k \mid k} + b_k$.
