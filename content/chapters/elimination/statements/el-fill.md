---
type: statement
kind: proposition
title: Fill-in and chordality
---

Define the *elimination graphs* $G_0, \dots, G_n$ by letting $G_0$ be the Markov graph and $G_t$ the graph obtained from $G_{t-1}$ by joining every two neighbours of $v_t$ and then deleting $v_t$. Then:

1. $G_{t-1}$ is the Markov graph of the factor graph that remains after $t - 1$ steps of variable elimination, and the separator $S_{v_t}$ is the set of neighbours of $v_t$ in $G_{t-1}$;
2. the *filled graph*, the Markov graph together with every edge added in the process, is *chordal*: every cycle of length at least four in it has a *chord*, an edge joining two vertices of the cycle that are not consecutive on it.
