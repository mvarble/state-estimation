---
type: statement
kind: proposition
title: Conditional densities
---

Let $\bfx$ and $\bfy$ be uncertain quantities with values in $\bbR^n$ and $\bbR^m$ whose joint quantity $(\bfx, \bfy)$ has a Lebesgue density $p_{\bfx, \bfy}$ on $\bbR^n \times \bbR^m$.
Then:

1. $p_{\bfy}(y) \defeq \int p_{\bfx, \bfy}(x, y) \, \rmd x$ is a density of $\bfy$;
2. fixing any probability density $q$ on $\bbR^n$, the function
   $$
   	p_{\bfx \mid \bfy}(x \mid y) \defeq \begin{cases} p_{\bfx, \bfy}(x, y) / p_{\bfy}(y), & p_{\bfy}(y) > 0, \\ q(x), & p_{\bfy}(y) = 0, \end{cases}
   $$
   defines a regular conditional distribution of $\bfx$ given $\bfy$ by $\mu_{\bfx \mid \bfy}(\rmd x \mid y) \defeq p_{\bfx \mid \bfy}(x \mid y) \, \rmd x$.
