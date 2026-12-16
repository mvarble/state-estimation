---
type: statement
kind: proposition
title: Square-root covariance update
---

Let $P^- = S S^\T$ and $R = R^{1/2} (R^{1/2})^\T$ with $S \in \bbR^{n \times n}$, and let $\Theta$ be orthogonal with

$$
	\begin{bmatrix} R^{1/2} & H S \\ 0 & S \end{bmatrix} \Theta = \begin{bmatrix} X & 0 \\ Y & Z \end{bmatrix}, \qquad X \in \bbR^{m \times m}, \; Z \in \bbR^{n \times n}.
$$

Then $X X^\T = S_k$, where $S_k \defeq H P^- H^\T + R$, the Kalman gain is $K = Y X^\inv$, and $Z Z^\T = P^- - K S_k K^\T$ is the updated covariance.
