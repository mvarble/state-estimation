---
type: statement
kind: definition
title: Filtering, prediction and smoothing
---

Let quantities follow a state-space model, and write $\bfy_{1:k} \defeq (\bfy_1, \dots, \bfy_k)$. For $0 \le j \le K$ and $1 \le k \le K$, the conditional law of $\bfx_j$ given $\bfy_{1:k}$ is called

1. the *filtering law* at time $k$ if $j = k$;
2. a *predictive law* if $j > k$;
3. a *smoothing law* if $j < k$.

The conditional law of the whole trajectory $\bfx_{0:K}$ given $\bfy_{1:K}$ is the *joint smoothing law*.
