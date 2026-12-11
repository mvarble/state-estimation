---
type: statement
kind: theorem
title: Gaussian marginals and conditionals, information form
---

Let $(\bfx, \bfy)$ be Gaussian with positive-definite covariance $\Sigma$, and write the information matrix $\Lambda \defeq \Sigma^\inv$ and information vector $\eta \defeq \Lambda \, \EE(\bfx, \bfy)$ in blocks,

$$
	\Lambda = \begin{bmatrix} \Lambda_{xx} & \Lambda_{xy} \\ \Lambda_{yx} & \Lambda_{yy} \end{bmatrix}, \qquad \eta = \begin{bmatrix} \eta_x \\ \eta_y \end{bmatrix}.
$$

Then:

1. (*conditioning*) given $\bfy = y$, the quantity $\bfx$ has information matrix $\Lambda_{xx}$ and information vector $\eta_x - \Lambda_{xy} y$;
2. (*marginalisation*) $\bfy$ has information matrix $\Lambda / \Lambda_{xx} = \Lambda_{yy} - \Lambda_{yx} \Lambda_{xx}^\inv \Lambda_{xy}$ and information vector $\eta_y - \Lambda_{yx} \Lambda_{xx}^\inv \eta_x$.
