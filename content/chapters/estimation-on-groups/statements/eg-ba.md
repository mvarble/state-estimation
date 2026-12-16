---
type: statement
kind: example
title: Bundle adjustment
---

A camera with pose $T = (R, t) \in \SE(3)$, mapping camera coordinates to world coordinates, observes a point $p \in \bbR^3$ at the normalised image coordinates $z = \pi(T^\inv p) + v$, where $\pi(q) \defeq (q_1 / q_3, q_2 / q_3)$ for $q_3 > 0$. With $q \defeq T^\inv p$, that is, $q = R^\T (p - t)$, the residual $r(T, p) \defeq \Sigma^{-1/2} (\pi(q) - z)$ has the Jacobians

$$
	D_T r = \Sigma^{-1/2} D\pi(q) \begin{bmatrix} -I & q^\wedge \end{bmatrix}
$$

and

$$
	D_p r = \Sigma^{-1/2} D\pi(q) R^\T ,
$$

where

$$
	D\pi(q) = \frac{1}{q_3} \begin{bmatrix} 1 & 0 & -q_1 / q_3 \\ 0 & 1 & -q_2 / q_3 \end{bmatrix} .
$$
