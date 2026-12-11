---
type: statement
kind: proposition
title: The joint density of a state-space model
---

In a state-space model with $\bbX = \bbR^n$ and $\bbY_k = \bbR^{m_k}$, suppose that $\mu_0(\rmd x) = p_0(x) \, \rmd x$, $\kappa_k(x, \rmd x') = f_k(x, x') \, \rmd x'$ and $\gamma_k(x, \rmd y) = g_k(x, y) \, \rmd y$ for jointly measurable functions $p_0$, $f_k$, $g_k$. Then $(\bfx_{0:K}, \bfy_{1:K})$ has the density

$$
	p_{\bfx_{0:K}, \bfy_{1:K}}(x_{0:K}, y_{1:K}) = p_0(x_0) \prod_{k=1}^K f_k(x_{k-1}, x_k) \, g_k(x_k, y_k),
$$

and $f_k(x_{k-1}, x_k)$ and $g_k(x_k, y_k)$ are versions of the conditional densities $p_{\bfx_k \mid \bfx_{k-1}}(x_k \mid x_{k-1})$ and $p_{\bfy_k \mid \bfx_k}(y_k \mid x_k)$.
