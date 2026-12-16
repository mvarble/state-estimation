---
type: statement
kind: theorem
title: Least squares by QR
---

Let $A$ have full column rank, with

$$
	A = Q \begin{bmatrix} R_1 \\ 0 \end{bmatrix},
$$

and partition

$$
	Q^\T b = \begin{bmatrix} c \\ e \end{bmatrix}
$$

with $c \in \bbR^n$.
Then for every $x$

$$
	\norm{A x - b}^2 = \norm{R_1 x - c}^2 + \norm{e}^2,
$$

so the least-squares solution is $\hat x = R_1^\inv c$, found by back substitution, the minimal value is $\norm{e}^2$, and $(A^\T A)^\inv = R_1^\inv R_1^\invT$.
