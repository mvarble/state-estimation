---
type: statement
kind: definition
title: Square-root information pair
---

A *square-root information pair* for a quantity $\bfx$ in $\bbR^n$ is a matrix $T \in \bbR^{p \times n}$ and a vector $c \in \bbR^p$, standing for the *data equation*

$$
	c = T x + \nu, \qquad \nu \sim \calN(0, I_p),
$$

that is, for the (possibly improper) Gaussian density proportional to $\exp\big(-\tfrac{1}{2} \norm{T x - c}^2\big)$, with information matrix $T^\T T$ and information vector $T^\T c$. When $T$ is square and invertible, the law is $\calN\big(T^\inv c, \, T^\inv T^\invT\big)$.
