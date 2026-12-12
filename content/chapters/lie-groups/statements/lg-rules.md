---
type: statement
kind: proposition
title: Rules for right Jacobians
---

1. (*chain rule*) $D_X (g \circ f) = D_{f(X)} g \; D_X f$;
2. (*inverse*) for $f(X) = X^\inv$, $D_X f = -\Ad_X$;
3. (*composition*) for $f(X, Y) = X Y$, the Jacobians with respect to $X$ and $Y$ are $\Ad_Y^\inv$ and $I$;
4. (*action*) on $\SE(3)$, for $f(X) = R p + t$ with $p \in \bbR^3$ fixed, $D_X f = \begin{bmatrix} R & -R p^\wedge \end{bmatrix}$; on $\SO(3)$, for $f(R) = R p$, $D_R f = -R p^\wedge$;
5. (*change of side*) left and right Jacobians are related by $D^{\mathrm L}_X f = \Ad_{f(X)} \, D_X f \, \Ad_X^\inv$.
