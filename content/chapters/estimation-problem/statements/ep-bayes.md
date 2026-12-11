---
type: statement
kind: theorem
title: Bayes' formula for densities
---

Let $\bfx$ have a Lebesgue density $p_{\bfx}$ on $\bbR^n$, and suppose that the conditional law of $\bfy$ given $\bfx$ has a density: there is a measurable $p_{\bfy \mid \bfx} : \bbR^m \times \bbR^n \to [0, \infty)$ for which $\mu_{\bfy \mid \bfx}(\rmd y \mid x) \defeq p_{\bfy \mid \bfx}(y \mid x) \, \rmd y$ is a regular conditional distribution of $\bfy$ given $\bfx$. Then $(\bfx, \bfy)$ has the joint density $(x, y) \mapsto p_{\bfy \mid \bfx}(y \mid x) \, p_{\bfx}(x)$, the quantity $\bfy$ has the density

$$
	p_{\bfy}(y) = \int p_{\bfy \mid \bfx}(y \mid x') \, p_{\bfx}(x') \, \rmd x',
$$

and wherever $p_{\bfy}(y) > 0$,

$$
	p_{\bfx \mid \bfy}(x \mid y) = \frac{p_{\bfy \mid \bfx}(y \mid x) \, p_{\bfx}(x)}{p_{\bfy}(y)}
$$

defines (completed as in the preceding proposition where $p_{\bfy}(y) = 0$) a conditional density of $\bfx$ given $\bfy$.
