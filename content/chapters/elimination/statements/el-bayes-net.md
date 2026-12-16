---
type: statement
kind: theorem
title: Elimination produces a Bayes network and a sparse factorisation
---

Suppose the Gaussian factor graph's matrix $A$ has full column rank, and run variable elimination with ordering $(v_1, \dots, v_n)$.
Then every $A_j$ met has full column rank, and:

1. the recorded conditionals form a Gaussian Bayes network, in which the parents of $v_t$ are $S_{v_t}$, all ordered after $v_t$, representing the same law as the factor graph;
2. let $P$ be the permutation matrix putting the block columns in the order $v_1, \dots, v_n$, and let $R$ be the block upper triangular matrix with diagonal blocks $R_{v_t}$ and, in block row $t$, the blocks of $T_{v_t}$ in the columns of $S_{v_t}$.
   Then $R^\T R = P^\T \Lambda P$, and $R$ is the triangular factor of a QR factorisation of $A P$;
3. the posterior mean $m$ solves $R P^\T m = d$, with $d \defeq (d_{v_1}, \dots, d_{v_n})$, and is computed by back substitution in the order $v_n, \dots, v_1$.
