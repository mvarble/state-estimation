---
type: statement
kind: proposition
title: The Gaussian density
---

If $\Sigma$ is positive definite, then $\calN(m, \Sigma)$ has the Lebesgue density

$$
	\varphi(x; m, \Sigma) \defeq \det(2 \pi \Sigma)^{-1/2} \exp\Big( -\frac{1}{2} (x - m)^\T \Sigma^\inv (x - m) \Big), \qquad x \in \bbR^n.
$$

If $\Sigma$ is singular, then $\calN(m, \Sigma)$ is concentrated on the affine subspace $m + \range \Sigma$, which is Lebesgue-null, so it has no Lebesgue density.
