---
type: statement
kind: lemma
title: Block factorisation and the Schur complement
---

Let

$$
	M = \begin{bmatrix} A & B \\ B^\T & C \end{bmatrix}
$$

be symmetric, with $A \in \bbR^{n \times n}$ invertible, and define the *Schur complement of $A$ in $M$* by $M / A \defeq C - B^\T A^\inv B$.
Then

$$
	M = \begin{bmatrix} I & 0 \\ B^\T A^\inv & I \end{bmatrix} \begin{bmatrix} A & 0 \\ 0 & M / A \end{bmatrix} \begin{bmatrix} I & A^\inv B \\ 0 & I \end{bmatrix},
$$

and consequently:

1. $\det M = \det A \, \det(M / A)$;
2. $M$ is positive definite if and only if $A$ and $M / A$ are;
3. $M$ is invertible if and only if $M / A$ is, and then, with $S \defeq M / A$,
   $$
   	M^\inv = \begin{bmatrix} A^\inv + A^\inv B S^\inv B^\T A^\inv & -A^\inv B S^\inv \\ -S^\inv B^\T A^\inv & S^\inv \end{bmatrix}.
   $$
