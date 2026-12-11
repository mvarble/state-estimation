---
type: statement
kind: definition
title: Maximum a posteriori and maximum likelihood
---

Suppose that $\bfx$ and $\bfy$ have densities as in Bayes' formula, with $p_{\bfx}$ and $p_{\bfy \mid \bfx}$ fixed versions. A *maximum a posteriori* (MAP) estimator is a measurable $\hat x$ with

$$
	\hat x(y) \in \argmax_{x \in \bbR^n} \; p_{\bfy \mid \bfx}(y \mid x) \, p_{\bfx}(x)
$$

for every $y$ at which the maximum is attained. A *maximum likelihood* (ML) estimator is one with $\hat x(y) \in \argmax_x p_{\bfy \mid \bfx}(y \mid x)$.
