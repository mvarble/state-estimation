---
type: statement
kind: theorem
title: Bayes estimators
---

Let $L : \bbX \times \bbX \to [0, \infty]$ be measurable, and let $\mu_{\bfx \mid \bfy}$ be a regular conditional distribution of $\bfx$ given $\bfy$. Suppose that $\hat x : \bbY \to \bbX$ is measurable and that, for $\mu_{\bfy}$-almost every $y$, the point $\hat x(y)$ minimises

$$
	x' \mapsto \int L(x, x') \, \mu_{\bfx \mid \bfy}(\rmd x \mid y).
$$

Then $\hat x$ minimises the risk $\EE \, L\big(\bfx, \tilde x(\bfy)\big)$ over all estimators $\tilde x$ of $\bfx$ from $\bfy$.
