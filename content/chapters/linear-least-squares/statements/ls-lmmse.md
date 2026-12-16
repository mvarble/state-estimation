---
type: statement
kind: theorem
title: The best affine estimator
---

Let $\bfx$ and $\bfy$ be square-integrable quantities in $\bbR^n$ and $\bbR^k$ with means $a$ and $b$, covariances $\Sigma_{xx}$ and $\Sigma_{yy} \succ 0$, and cross-covariance $\Sigma_{xy}$, but otherwise arbitrary joint law.
Among all affine estimators $\tilde x(y) = C y + d$, the risk $\EE \norm{\bfx - \tilde x(\bfy)}^2$ is minimised exactly by

$$
	\tilde x(y) = a + \Sigma_{xy} \Sigma_{yy}^\inv (y - b),
$$

whose error has covariance $\Sigma_{xx} - \Sigma_{xy} \Sigma_{yy}^\inv \Sigma_{yx}$.
