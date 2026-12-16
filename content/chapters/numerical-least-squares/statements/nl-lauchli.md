---
type: statement
kind: example
title: Läuchli's matrix
---

For $\varepsilon > 0$ let

$$
	A = \begin{bmatrix} 1 & 1 \\ \varepsilon & 0 \\ 0 & \varepsilon \end{bmatrix}, \qquad A^\T A = \begin{bmatrix} 1 + \varepsilon^2 & 1 \\ 1 & 1 + \varepsilon^2 \end{bmatrix}.
$$

Then $\kappa(A) = \sqrt{2 + \varepsilon^2} / \varepsilon$.
If $\varepsilon^2$ is below the unit roundoff, the computed $1 + \varepsilon^2$ is exactly $1$, and the computed $A^\T A$ is exactly singular, although $A$ is far from singular in working precision.
