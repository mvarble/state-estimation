---
type: statement
kind: definition
title: Density
---

Let $\lambda$ be a σ-finite measure on $(\bbX, \scrX)$ and $\bfx$ an uncertain quantity with values in $\bbX$. A *density of $\bfx$ with respect to $\lambda$* is a measurable function $p_{\bfx} : \bbX \to [0, \infty)$ with

$$
	\mu_{\bfx}(\rmd x) = p_{\bfx}(x) \, \lambda(\rmd x),
$$

that is, $\mu_{\bfx}(A) = \int_A p_{\bfx}(x) \, \lambda(\rmd x)$ for every $A \in \scrX$. By the Radon–Nikodym theorem, a density exists exactly when $\mu_{\bfx}$ is absolutely continuous with respect to $\lambda$, and any two densities agree $\lambda$-almost everywhere.
