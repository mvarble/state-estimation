---
type: statement
kind: theorem
title: Invariant errors of group-affine dynamics
---

Call $f : \bbG \to \bbG$ *group-affine* if $f(X Y) = f(X) f(I)^\inv f(Y)$ for all $X, Y$. For two trajectories $X_k = f_k(X_{k-1})$ and $\hat X_k = f_k(\hat X_{k-1})$ of group-affine maps, define the *left-invariant error* $\eta_k \defeq \hat X_k^\inv X_k$ and the *right-invariant error* $e_k \defeq X_k \hat X_k^\inv$. Then:

1. $\eta_k = g_k(\eta_{k-1})$ with $g_k(\eta) \defeq f_k(I)^\inv f_k(\eta)$, and $e_k = g'_k(e_{k-1})$ with $g'_k(e) \defeq f_k(e) f_k(I)^\inv$; both maps are independent of the trajectories, and both are group homomorphisms;
2. (*log-linearity*) there are matrices $A_k, A'_k$, the derivatives at $I$ of $g_k, g'_k$ in coordinates, such that $g_k(\Exp(\xi)) = \Exp(A_k \xi)$ and $g'_k(\Exp(\xi)) = \Exp(A'_k \xi)$ for all $\xi$, exactly.

Moreover, for a measurement $y = X^\inv b$ of a known $b$ (in a space on which $\bbG$ acts linearly), the quantity $\hat X y - b = (e^\inv - I) \, b$ depends on the trajectories only through $e$, and its derivative with respect to $\xi$ at $e = \Exp(\xi)$, $\xi = 0$, is $\xi \mapsto -\xi^\wedge b$, which does not depend on $\hat X$.
