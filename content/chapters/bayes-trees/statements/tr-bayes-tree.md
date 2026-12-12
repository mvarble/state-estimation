---
type: statement
kind: definition
title: Bayes tree
---

A *Bayes tree* on $\bbX = \bbX_1 \times \dots \times \bbX_n$ is a rooted tree whose nodes, the *cliques*, each carry a set $F_C$ of *frontal* variables and a set $S_C$ of *separator* variables, together with a probability kernel from $\prod_{i \in S_C} \bbX_i$ to $\prod_{i \in F_C} \bbX_i$ with density $c_C(x_{S_C}, x_{F_C})$, such that:

1. the frontal sets partition $\{1, \dots, n\}$;
2. for each clique $C$ with parent $P$, $S_C \subseteq F_P \cup S_P$, and the root has $S_C = \emptyset$.

It represents the law $\mu(\rmd x) = \prod_C c_C(x_{S_C}, x_{F_C}) \, \rmd x$.
