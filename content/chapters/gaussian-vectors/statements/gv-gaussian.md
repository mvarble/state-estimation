---
type: statement
kind: definition
title: Gaussian law
---

Let $m \in \bbR^n$ and let $\Sigma \in \bbR^{n \times n}$ be symmetric positive semidefinite.
An uncertain quantity $\bfx$ with values in $\bbR^n$ is *Gaussian with mean $m$ and covariance $\Sigma$*, written $\bfx \sim \calN(m, \Sigma)$, if its characteristic function is

$$
	\EE \, e^{\im a^\T \bfx} = \exp\big( \im a^\T m - \tfrac{1}{2} a^\T \Sigma a \big), \qquad a \in \bbR^n.
$$

The law $\calN(m, \Sigma)$ is the probability measure on $\bbR^n$ with this Fourier transform.
Quantities $\bfx_1, \dots, \bfx_k$ are *jointly Gaussian* if $(\bfx_1, \dots, \bfx_k)$ is Gaussian.
