---
type: statement
kind: theorem
title: Incremental update of a Bayes tree
---

Let a Bayes tree represent a Gaussian law with density proportional to $\psi$, and let new Gaussian factors with scopes in a set $V$ of variables be added, so that the new law has density proportional to $\psi$ times the new factors.
Call *affected* the cliques whose frontal sets meet $V$, together with all their ancestors.
Then a Bayes tree for the new law is obtained as follows:

1. remove the affected cliques, keeping the subtrees hanging from them (the *orphans*) unchanged;
2. form the factor graph consisting of the removed cliques' conditionals, read as factors, and the new factors, and eliminate it, in any ordering, into a Bayes tree;
3. attach each orphan below the clique of the new tree whose frontal set contains the first variable of the orphan's separator in the new ordering.
