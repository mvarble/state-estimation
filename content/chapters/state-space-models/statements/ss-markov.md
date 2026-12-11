---
type: statement
kind: proposition
title: Conditional independence in a state-space model
---

In the setting of the previous proposition, fix $k \in \{0, \dots, N\}$. Given $\bfx_k$:

1. the *past* $(\bfx_{0:k-1}, \bfy_{1:k})$ and the *future* $(\bfx_{k+1:N}, \bfy_{k+1:N})$ are conditionally independent;
2. the measurement $\bfy_k$ ($k \ge 1$) is conditionally independent of all the other states and measurements.

In particular $(\bfx_k)$ is a Markov chain with transition kernels $\kappa_k$, and conditionally on the whole state trajectory $\bfx_{0:N} = x_{0:N}$, the measurements are independent with laws $\gamma_k(x_k, \cdot)$.
