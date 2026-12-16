---
type: statement
kind: proposition
title: Exponential and logarithm of rotations and rigid motions
---

For $\theta \in \bbR^3 \setminus \{0\}$, with $\vartheta \defeq \norm{\theta}$ and $u \defeq \theta / \vartheta$,

$$
	\Exp(\theta) = I + \sin\vartheta \, u^\wedge + (1 - \cos\vartheta) (u^\wedge)^2 ,
$$

and $\Exp$ restricted to the open ball $\norm{\theta} < \pi$ is a diffeomorphism onto $\{ R \in \SO(3) : \tr R > -1 \}$, with inverse given by $\vartheta = \arccos\big(\tfrac{1}{2}(\tr R - 1)\big)$ and $\theta^\wedge = \frac{\vartheta}{2 \sin \vartheta} (R - R^\T)$ for $R \ne I$. For $\SE(3)$,

$$
	\Exp(\rho, \theta) = \begin{bmatrix} \Exp(\theta) & V(\theta) \rho \\ 0 & 1 \end{bmatrix} ,
$$

where

$$
	V(\theta) \defeq \sum_{k=0}^\infty \frac{(\theta^\wedge)^k}{(k+1)!} = I + \frac{1 - \cos \vartheta}{\vartheta} u^\wedge + \Big(1 - \frac{\sin\vartheta}{\vartheta}\Big) (u^\wedge)^2 ,
$$

and for $\SE(2)$ the same holds with $\Exp(\theta) = C(\theta)$ and $V(\theta) = \frac{\sin\theta}{\theta} I + \frac{1 - \cos\theta}{\theta} J$.
