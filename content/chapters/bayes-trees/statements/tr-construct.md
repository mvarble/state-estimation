---
type: statement
kind: theorem
title: From elimination to a Bayes tree
---

Run variable elimination ([%full](statement:el-algorithm)) with ordering $(v_1, \dots, v_n)$ on a Gaussian factor graph with connected Markov graph and full-rank $A$. Process the variables in the order $v_n, v_{n-1}, \dots, v_1$: make $v_n$ the frontal variable of a root clique; for $t < n$, with $u$ the parent of $v_t$ in the elimination tree and $C$ the clique whose frontal set contains $u$, add $v_t$ to $F_C$ if $F_C \cup S_C = S_{v_t}$, and otherwise create a new child clique of $C$ with $F = \{v_t\}$ and $S = S_{v_t}$. Give each clique the product of the conditionals of its frontal variables. The result is a Bayes tree representing the same law. Each set $F_C \cup S_C$ is complete in the filled graph, and every complete subset $K$ of the filled graph is contained in $F_C \cup S_C$ for the clique $C$ whose frontal set contains the first variable of $K$ in the ordering.
