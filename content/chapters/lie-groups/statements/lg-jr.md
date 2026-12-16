---
type: statement
kind: theorem
title: The Jacobians of the exponential
---

The right Jacobian of $\Exp : \bbR^m \to \bbG$ at $\tau$, denoted $J_r(\tau)$, and its left Jacobian $J_l(\tau)$ are

$$
	J_r(\tau) = \sum_{k=0}^\infty \frac{(-\ad_\tau)^k}{(k+1)!}
$$

and

$$
	J_l(\tau) = \sum_{k=0}^\infty \frac{(\ad_\tau)^k}{(k+1)!} = J_r(-\tau) = \Ad_{\Exp(\tau)} J_r(\tau) ,
$$

where $\ad_\tau \in \bbR^{m \times m}$ is the matrix of $\delta \mapsto [\tau^\wedge, \delta^\wedge]^\vee$. Thus $\Exp(\tau + \delta) = \Exp(\tau) \Exp(J_r(\tau) \delta + o(\norm\delta))$. On $\SO(3)$, $\ad_\theta = \theta^\wedge$ and, with $\vartheta = \norm{\theta}$,

$$
	J_r(\theta) = I - \frac{1 - \cos\vartheta}{\vartheta^2} \theta^\wedge + \frac{\vartheta - \sin\vartheta}{\vartheta^3} (\theta^\wedge)^2
$$

and

$$
	J_r(\theta)^\inv = I + \tfrac{1}{2} \theta^\wedge + \Big( \frac{1}{\vartheta^2} - \frac{1 + \cos\vartheta}{2 \vartheta \sin\vartheta} \Big) (\theta^\wedge)^2 ;
$$

in particular $J_l(\theta) = V(\theta)$ of [%full](statement:lg-exp-so3).
