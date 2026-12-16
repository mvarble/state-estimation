---
type: statement
kind: proposition
title: The lifted form
---

In a linear-Gaussian state-space model with $P_0 \succ 0$ and $Q_k \succ 0$, stack the trajectory as $x = (x_0, \dots, x_N) \in \bbR^{n(N+1)}$ and the measurements as $y = (y_1, \dots, y_N)$, and put

$$
	D \defeq \begin{bmatrix} I \\ -F_1 & I \\ & \ddots & \ddots \\ & & -F_N & I \end{bmatrix}, \qquad \nu \defeq \begin{bmatrix} m_0 \\ u_1 \\ \vdots \\ u_N \end{bmatrix}
$$

and

$$
	\bar H \defeq \begin{bmatrix} 0 & H_1 \\ \vdots & & \ddots \\ 0 & & & H_N \end{bmatrix},
$$

with $\bar Q \defeq \diag(P_0, Q_1, \dots, Q_N)$ and $\bar R \defeq \diag(R_1, \dots, R_N)$. Then $D$ is invertible, the block $(j, k)$ of $D^\inv$ being $F_{j \leftarrow k}$ for $j \ge k$ and $0$ otherwise, and the trajectory $\bfx = \bfx_{0:N}$ has prior law $\calN(D^\inv \nu, \, D^\inv \bar Q D^\invT)$. Its posterior law given $\bfy_{1:N} = y$ has information matrix and information vector

$$
	\Lambda = D^\T \bar Q^\inv D + \bar H^\T \bar R^\inv \bar H
$$

and

$$
	\eta = D^\T \bar Q^\inv \nu + \bar H^\T \bar R^\inv y.
$$
