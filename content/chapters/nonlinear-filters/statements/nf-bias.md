---
type: statement
kind: proposition
title: The mean of a nonlinear function of a Gaussian
---

Let $f : \bbR^n \to \bbR$ be four times continuously differentiable with bounded fourth derivatives, and let $\bfz \sim \calN(m, P)$.
Then

$$
	\EE f(\bfz) = f(m) + \tfrac{1}{2} \tr\big( \nabla^2 f(m) \, P \big) + O(\norm{P}^2)
$$

and

$$
	\Var f(\bfz) = \nabla f(m)^\T P \, \nabla f(m) + O(\norm{P}^2).
$$
