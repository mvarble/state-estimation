---
type: statement
kind: proposition
title: Iteratively reweighted least squares
---

In the setting of the previous definition, with each $e_i$ continuously differentiable, define weights $w_i(x) \defeq \rho'\big(\norm{e_i(x)}^2\big)$. Then for every $x$,

$$
	\nabla \Phi(x) = \nabla_z \Big( \tfrac{1}{2} \sum_{i=1}^M w_i(x) \, \norm{e_i(z)}^2 \Big) \Big|_{z = x},
$$

so $x$ is a stationary point of $\Phi$ if and only if it is a stationary point of the weighted least-squares cost with the weights frozen at $x$.
