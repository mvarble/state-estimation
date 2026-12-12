---
type: statement
kind: definition
title: Jacobians on groups
---

Let $f : \bbG \to \bbH$ be smooth between matrix Lie groups of dimensions $m$ and $m'$. Its *right Jacobian* at $X$ is the matrix $D_X f \in \bbR^{m' \times m}$ of the derivative at $0$ of $\tau \mapsto f(X \oplus \tau) \ominus f(X)$, so that

$$
	f(X \oplus \tau) = f(X) \oplus \big( D_X f \, \tau + o(\norm{\tau}) \big).
$$

If one side is a vector space, its $\oplus$ is addition. The *left Jacobian* is defined in the same way with $\oplus_{\mathrm L}$ and $\ominus_{\mathrm L}$.
