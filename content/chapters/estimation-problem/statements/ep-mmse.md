---
type: statement
kind: corollary
title: The conditional mean
---

Let $\bbX = \bbR^n$, let $\EE \norm{\bfx}^2 < \infty$, and take the squared loss $L(x, x') = \norm{x - x'}^2$.
Then the estimator

$$
	\hat x(y) \defeq \int x \, \mu_{\bfx \mid \bfy}(\rmd x \mid y)
$$

(set to $0$ on the $\mu_{\bfy}$-null set where the integral diverges) minimises the risk, $\hat x(\bfy) = \EE[\bfx \mid \bfy]$ almost surely, and the minimal risk is $\EE \tr \Sigma(\bfy)$, where $\Sigma(y)$ is the covariance matrix of $\mu_{\bfx \mid \bfy}(\cdot \mid y)$.
