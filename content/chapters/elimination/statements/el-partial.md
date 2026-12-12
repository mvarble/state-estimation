---
type: statement
kind: corollary
title: Partial elimination is marginalisation
---

Stopping variable elimination after the first $t$ variables of the ordering leaves a Gaussian factor graph on $\{v_{t+1}, \dots, v_n\}$ that represents the marginal law of $(\bfx_{v_{t+1}}, \dots, \bfx_{v_n})$, and a Gaussian Bayes network on $\{v_1, \dots, v_t\}$ that represents their conditional law given the rest. The information matrix of the remaining factor graph is the Schur complement of the block of $\Lambda$ indexed by $\{v_1, \dots, v_t\}$.
