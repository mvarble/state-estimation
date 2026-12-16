---
type: statement
kind: definition
title: Nonlinear least-squares problem
---

Let $r : \bbR^n \to \bbR^m$ be twice continuously differentiable, with Jacobian $J(x) \defeq D r(x) \in \bbR^{m \times n}$.
The *nonlinear least-squares problem* is to minimise

$$
	\phi(x) \defeq \tfrac{1}{2} \norm{r(x)}^2,
$$

whose gradient is $\nabla \phi(x) = J(x)^\T r(x)$ and whose Hessian is

$$
	\nabla^2 \phi(x) = J(x)^\T J(x) + \sum_{i=1}^m r_i(x) \, \nabla^2 r_i(x).
$$

The components of $r$ are the *residuals*.
