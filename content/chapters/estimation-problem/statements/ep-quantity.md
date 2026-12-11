---
type: statement
kind: definition
title: Uncertain quantity, law
---

Let $(\Omega, \scrF, \rmP)$ be a probability space and $(\bbX, \scrX)$ a measurable space. An *uncertain quantity* with values in $\bbX$ is an $\scrF / \scrX$-measurable map $\bfx : \Omega \to \bbX$. Its *law* is the image measure $\mu_{\bfx} \defeq \rmP \circ \bfx^{-1}$ on $\scrX$, so that $\mu_{\bfx}(A) = \rmP(\bfx \in A)$ for every $A \in \scrX$.
