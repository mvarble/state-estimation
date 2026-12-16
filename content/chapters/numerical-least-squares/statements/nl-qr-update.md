---
type: statement
kind: proposition
title: Adding measurements to a triangular factor
---

Let $R \in \bbR^{n \times n}$ be upper triangular, $c \in \bbR^n$, and let $B \in \bbR^{k \times n}$ and $\beta \in \bbR^k$. If an orthogonal $\tilde Q$ satisfies

$$
	\tilde Q^\T \begin{bmatrix} R & c \\ B & \beta \end{bmatrix} = \begin{bmatrix} R' & c' \\ 0 & e' \end{bmatrix}
$$

with $R'$ upper triangular, then for every $x$

$$
	\norm{R x - c}^2 + \norm{B x - \beta}^2 = \norm{R' x - c'}^2 + \norm{e'}^2 .
$$

Such a $\tilde Q$ is a product of $k n$ Givens rotations, and computing it costs $O(k n^2)$ operations.
