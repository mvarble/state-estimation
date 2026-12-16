---
type: statement
kind: theorem
title: Multifrontal elimination
---

In the Bayes tree of [%full](statement:tr-construct), the conditional of a clique $C$ and the new factor on $S_C$ produced by eliminating its frontal variables can be computed from the *frontal matrix* of $C$.
This is the stack of the original factors whose first variable lies in $F_C$, together with the new factors passed up by the children of $C$, with block columns $F_C \cup S_C$.
A QR factorisation of the frontal matrix with the columns of $F_C$ first,

$$
	Q^\T \begin{bmatrix} A_F & A_S & b \end{bmatrix} = \begin{bmatrix} R_F & T_F & d_F \\ 0 & \bar A_S & \bar b \end{bmatrix},
$$

with $R_F$ upper triangular, gives the clique conditional $\exp(-\tfrac{1}{2} \norm{R_F x_F + T_F x_S - d_F}^2)$, a Gaussian conditional density up to a constant, and the new factor $\exp(-\tfrac{1}{2} \norm{\bar A_S x_S - \bar b}^2)$ to be passed to the parent.
The result agrees with eliminating the frontal variables one at a time in the ordering.
