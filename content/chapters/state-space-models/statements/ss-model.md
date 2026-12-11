---
type: statement
kind: definition
title: State-space model
---

Let $(\bbX, \scrX)$ and $(\bbY_k, \scrY_k)$, $k = 1, \dots, N$, be standard Borel spaces. A *state-space model* on the times $0, 1, \dots, N$ consists of

1. a probability measure $\mu_0$ on $\bbX$, the *initial law* or *prior*;
2. probability kernels $\kappa_k$ from $\bbX$ to $\bbX$, $k = 1, \dots, N$, the *process model*;
3. probability kernels $\gamma_k$ from $\bbX$ to $\bbY_k$, $k = 1, \dots, N$, the *measurement model*.

Uncertain quantities $\bfx_0, \dots, \bfx_N$ in $\bbX$ and $\bfy_1, \dots, \bfy_N$ in $\bbY_1, \dots, \bbY_N$ *follow the model* if their joint law is

$$
	\mu_0(\rmd x_0) \prod_{k=1}^N \kappa_k(x_{k-1}, \rmd x_k) \, \gamma_k(x_k, \rmd y_k).
$$
