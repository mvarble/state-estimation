---
type: statement
kind: theorem
title: Gaussian conditioning, covariance form
---

Let $(\bfx, \bfy)$ be Gaussian in $\bbR^n \times \bbR^k$ with

$$
	\begin{bmatrix} \bfx \\ \bfy \end{bmatrix} \sim \calN\left( \begin{bmatrix} a \\ b \end{bmatrix}, \begin{bmatrix} \Sigma_{xx} & \Sigma_{xy} \\ \Sigma_{yx} & \Sigma_{yy} \end{bmatrix} \right),
$$

and suppose $\Sigma_{yy}$ is positive definite. Then $\bfy \sim \calN(b, \Sigma_{yy})$, and a regular conditional distribution of $\bfx$ given $\bfy$ is

$$
	\mu_{\bfx \mid \bfy}(\cdot \mid y) = \calN\big( a + \Sigma_{xy} \Sigma_{yy}^\inv (y - b), \; \Sigma_{xx} - \Sigma_{xy} \Sigma_{yy}^\inv \Sigma_{yx} \big).
$$

The conditional covariance is the Schur complement $\Sigma / \Sigma_{yy}$, and it does not depend on $y$.
