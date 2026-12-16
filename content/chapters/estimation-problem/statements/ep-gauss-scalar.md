---
type: statement
kind: example
title: One Gaussian measurement of one Gaussian quantity
---

Let $\bfx \sim \calN(m_0, \sigma_0^2)$ and $\bfv \sim \calN(0, \sigma^2)$ be independent real quantities with $\sigma_0, \sigma > 0$, and let $\bfy = \bfx + \bfv$.
Then for every $y \in \bbR$ the conditional law of $\bfx$ given $\bfy = y$ is $\calN\big(m(y), s^2\big)$, where

$$
	\frac{1}{s^2} = \frac{1}{\sigma_0^2} + \frac{1}{\sigma^2}
$$

and

$$
	m(y) = s^2 \Big( \frac{m_0}{\sigma_0^2} + \frac{y}{\sigma^2} \Big) = m_0 + \frac{\sigma_0^2}{\sigma_0^2 + \sigma^2} \, (y - m_0).
$$
