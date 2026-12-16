---
type: statement
kind: theorem
title: The linear-Gaussian update
---

Let $\bfx \sim \calN(m_0, P_0)$ in $\bbR^n$ and $\bfv \sim \calN(0, R)$ in $\bbR^k$ be independent, with $R$ positive definite, let $H \in \bbR^{k \times n}$, and let $\bfy = H \bfx + \bfv$.
Put

$$
	S \defeq H P_0 H^\T + R, \qquad K \defeq P_0 H^\T S^\inv.
$$

Then the conditional law of $\bfx$ given $\bfy = y$ is $\calN\big(m(y), P\big)$ with

$$
	m(y) = m_0 + K (y - H m_0)
$$

and

$$
	P = P_0 - K S K^\T = (I - K H) P_0 .
$$

If moreover $P_0$ is positive definite, then $P$ is positive definite and

$$
	P^\inv = P_0^\inv + H^\T R^\inv H
$$

and

$$
	P^\inv m(y) = P_0^\inv m_0 + H^\T R^\inv y .
$$
