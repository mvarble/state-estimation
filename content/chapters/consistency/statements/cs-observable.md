---
type: statement
kind: definition
title: Observability
---

For the matrices $F_1, \dots, F_N$ and $H_1, \dots, H_N$ of a linear state-space model, the *observability matrix* over the steps $0, \dots, N$ is

$$
	O_N \defeq \begin{bmatrix} H_1 F_{1 \leftarrow 0} \\ H_2 F_{2 \leftarrow 0} \\ \vdots \\ H_N F_{N \leftarrow 0} \end{bmatrix}, \qquad F_{k \leftarrow 0} \defeq F_k F_{k-1} \cdots F_1 .
$$

The model is *observable* over these steps if $O_N$ is injective.
The subspace $\ker O_N$ of $\bbR^n$ is its *unobservable subspace*.
With noise covariances $R_k \succ 0$, the matrix

$$
	G_N \defeq O_N^\T \bar R^\inv O_N = \sum_{k=1}^N F_{k \leftarrow 0}^\T H_k^\T R_k^\inv H_k F_{k \leftarrow 0}
$$

is the *observability Gramian*; it has the same kernel as $O_N$.
