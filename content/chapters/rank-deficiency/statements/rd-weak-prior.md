---
type: statement
kind: theorem
title: The limit of a vanishing prior
---

Let $A \in \bbR^{m \times n}$ and $b \in \bbR^m$ be arbitrary, let $m_0 \in \bbR^n$ and $P_0 \succ 0$, and for $\lambda > 0$ let $x_\lambda$ be the minimiser of

$$
	\norm{A x - b}^2 + \lambda \, (x - m_0)^\T P_0^\inv (x - m_0),
$$

the posterior mean for the whitened measurement $b$ and the prior $\calN(m_0, \lambda^\inv P_0)$.
As $\lambda \downarrow 0$, $x_\lambda$ converges to the unique least-squares solution $x_0$ that minimises $(x - m_0)^\T P_0^\inv (x - m_0)$ among all least-squares solutions.
For $m_0 = 0$ and $P_0 = I$, $x_0 = A^\pinv b$.
