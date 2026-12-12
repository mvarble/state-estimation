---
type: statement
kind: definition
title: Variable elimination
---

Given a Gaussian factor graph on variables $1, \dots, n$ and an *ordering*, a permutation $(v_1, \dots, v_n)$ of them, *variable elimination* performs, for $t = 1, \dots, n$: remove the factors adjacent to $v_t$, eliminate $v_t$ from them as in [%full](statement:el-eliminate), record the conditional $(R_{v_t}, T_{v_t}, d_{v_t})$ with its separator $S_{v_t}$, and add the new factor to the graph. At step $n$ the separator is empty and the new factor is a constant.
