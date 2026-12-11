---
type: statement
kind: theorem
title: The global Markov property
---

Let a factor graph represent a law $\mu$ as in [%full](statement:fg-factor-graph), and let $\bfx = (\bfx_1, \dots, \bfx_n)$ have law $\mu$. If $A, B, C \subseteq \{1, \dots, n\}$ are disjoint and every path in the Markov graph from a vertex of $A$ to a vertex of $B$ passes through $C$, then $\bfx_A$ and $\bfx_B$ are conditionally independent given $\bfx_C$.
