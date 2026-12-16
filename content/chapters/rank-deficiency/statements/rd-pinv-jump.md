---
type: statement
kind: example
title: The pseudo-inverse is discontinuous
---

For $\varepsilon \ge 0$ let $A_\varepsilon = \diag(1, \varepsilon)$ and $b = (1, \beta)$ with $\beta \neq 0$.
For $\varepsilon > 0$ the least-squares solution is $A_\varepsilon^\pinv b = (1, \beta / \varepsilon)$, whose norm tends to infinity as $\varepsilon \downarrow 0$, whereas $A_0^\pinv b = (1, 0)$.
