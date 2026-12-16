---
type: statement
kind: example
title: The constant-velocity model
---

A point moves on a line with position $\bfx^{(1)}$ and velocity $\bfx^{(2)}$, and its acceleration is white noise of intensity $q > 0$: $\rmd \bfx^{(1)} = \bfx^{(2)} \rmd t$ and $\rmd \bfx^{(2)} = \rmd \boldsymbol\beta$ with $\Var(\boldsymbol\beta(t) - \boldsymbol\beta(s)) = q \, (t - s)$.
Here

$$
	A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad L = \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

and for a step $\Delta$

$$
	\Phi = \begin{bmatrix} 1 & \Delta \\ 0 & 1 \end{bmatrix}, \qquad Q = q \begin{bmatrix} \Delta^3 / 3 & \Delta^2 / 2 \\ \Delta^2 / 2 & \Delta \end{bmatrix}.
$$
