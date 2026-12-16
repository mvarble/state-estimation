---
type: statement
kind: definition
title: Least squares on a product of groups
---

Let the state space be a product $\bbX = \bbG_1 \times \dots \times \bbG_n$ of matrix Lie groups and vector spaces, of total dimension $d$, with the operations $\oplus$ and $\ominus$ of [%full](statement:lg-plus) taken componentwise (addition and subtraction on vector-space factors).
A *least-squares problem on $\bbX$* is the minimisation of $c(X) \defeq \tfrac{1}{2} \sum_a \norm{r_a(X_{S_a})}^2$ for continuously differentiable whitened residuals $r_a$.
Its *Gauss–Newton step* at $X$ is

$$
	\delta^\ast \in \argmin_{\delta \in \bbR^d} \tfrac{1}{2} \sum_a \norm{r_a(X_{S_a}) + D_{X_{S_a}} r_a \, \delta_{S_a}}^2 ,
$$

with the right Jacobians of [%full](statement:lg-jacobian), and the iteration is $X \leftarrow X \oplus \delta^\ast$.
