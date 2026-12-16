---
type: statement
kind: example
title: Planar SLAM
---

A robot moves in the plane among $L$ stationary landmarks.
The state is $x = (p, \theta, \ell_1, \dots, \ell_L) \in \bbR^2 \times \bbR \times (\bbR^2)^L$: the robot's position, its heading and the landmark positions.
With $C(\theta) \in \SO(2)$ the rotation by $\theta$ and $J \defeq C(\pi / 2)$, the model moves the robot by

$$
	\bfp_k = \bfp_{k-1} + C(\boldsymbol\theta_{k-1}) (d_k + \bfw^d_k)
$$

and

$$
	\boldsymbol\theta_k = \boldsymbol\theta_{k-1} + \delta_k + \bfw^\theta_k,
$$

leaves the landmarks in place, $\boldsymbol\ell_{j, k} = \boldsymbol\ell_{j, k-1}$, and is driven by an odometry reading $(d_k, \delta_k)$ (a displacement in the robot's frame and a change of heading), and observed through the landmark positions in the robot's frame, $\bfy_{k, j} = C(\boldsymbol\theta_k)^\T (\boldsymbol\ell_{j, k} - \bfp_k) + \bfv_{k, j}$, for the landmarks within sensing range.
The noises are independent Gaussian.
The Jacobians are block matrices: the dynamics act on the pose by

$$
	\Phi(p_{k-1}, p_k) \defeq \begin{bmatrix} I & J (p_k - p_{k-1}) \\ 0 & 1 \end{bmatrix},
$$

where $p_k - p_{k-1} = C(\theta_{k-1}) d_k$ along a noise-free step, and on the landmarks by the identity.
The measurement of landmark $j$ has derivative $\big[ -C(\theta_k)^\T \;\, -C(\theta_k)^\T J (\ell_j - p_k) \;\, C(\theta_k)^\T \big]$ with respect to $(p_k, \theta_k, \ell_j)$, and zero with respect to the other landmarks.
The model is invariant under translating everything by $a \in \bbR^2$ and under rotating everything about the origin.
Their generators at $x$ are

$$
	\nu_a(x) = (a, 0, a, \dots, a), \qquad \nu_{\mathrm{rot}}(x) = (J p, 1, J \ell_1, \dots, J \ell_L).
$$
