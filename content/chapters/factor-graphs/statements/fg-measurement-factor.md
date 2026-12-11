---
type: statement
kind: proposition
title: Measurements become factors
---

Let $\bfx$ have a density $p_{\bfx}$ with respect to $\rmd x$ on $\bbX$, and let $\bfy_1, \dots, \bfy_K$ be measurements, conditionally independent given $\bfx$, with $\bfy_a$ depending on $\bfx$ only through $\bfx_{S_a}$: its conditional law given $\bfx = x$ has a density $y_a \mapsto g_a(x_{S_a}, y_a)$. Fix measured values $y_1, \dots, y_K$ with $\int p_{\bfx}(x) \prod_a g_a(x_{S_a}, y_a) \, \rmd x \in (0, \infty)$. Then the conditional law of $\bfx$ given $\bfy_{1:K} = y_{1:K}$ is represented by the factor graph whose factors are the *likelihood factors* $x_{S_a} \mapsto g_a(x_{S_a}, y_a)$ together with the factors of $p_{\bfx}$. For a measurement $\bfy_a = h_a(\bfx_{S_a}) + \bfv_a$ with $\bfv_a \sim \calN(0, \Sigma_a)$ independent of $\bfx$, the likelihood factor is proportional to

$$
	x_{S_a} \mapsto \exp\big(-\tfrac{1}{2} \norm{\Sigma_a^{-1/2} (h_a(x_{S_a}) - y_a)}^2\big).
$$
