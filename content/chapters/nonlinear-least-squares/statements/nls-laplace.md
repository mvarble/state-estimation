---
type: statement
kind: theorem
title: Laplace's method
---

Let $\phi : \bbR^n \to \bbR$ be twice continuously differentiable with $\int e^{-\phi(x)} \, \rmd x < \infty$, and suppose that $\phi$ has a unique global minimiser $\hat x$, that $\Sigma^\inv \defeq \nabla^2 \phi(\hat x)$ is positive definite, and that $\liminf_{\norm{x} \to \infty} \phi(x) > \phi(\hat x)$. For $0 < \varepsilon \le 1$ let $\bfx_\varepsilon$ have density proportional to $\exp(-\phi(x) / \varepsilon)$. Then the law of $(\bfx_\varepsilon - \hat x) / \sqrt{\varepsilon}$ converges to $\calN(0, \Sigma)$ in total variation as $\varepsilon \to 0$.
