---
type: statement
kind: proposition
title: The distribution of the minimal cost
---

Suppose $\bfb = A \bfx + \bfw$, where $A \in \bbR^{m \times n}$ has full column rank and $\bfw \sim \calN(0, I_m)$; $\bfx$ may be deterministic or an uncertain quantity, and need not be independent of $\bfw$.
Then the minimal cost $\min_x \norm{A x - \bfb}^2 = \norm{(I - \Pi) \bfw}^2$, where $\Pi$ is the orthogonal projector onto $\range A$, has the $\chi^2$ law with $m - n$ degrees of freedom.
