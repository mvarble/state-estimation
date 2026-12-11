---
type: statement
kind: proposition
title: A triangular factor is a chain of conditionals
---

Let $\bfx$ be Gaussian in $\bbR^n$ with information matrix $\Lambda \succ 0$ and information vector $\eta$, let $\Lambda = R^\T R$ with $R$ upper triangular with positive diagonal, and put $d \defeq R^\invT \eta$. Then the density of $\bfx$ is proportional to $\exp(-\tfrac{1}{2} \norm{R x - d}^2)$, and for each $i$ the conditional law of the component $\bfx_i$ given the later components $(\bfx_{i+1}, \dots, \bfx_n) = (x_{i+1}, \dots, x_n)$ is

$$
	\calN\Big( \frac{1}{r_{ii}} \Big( d_i - \sum_{j > i} r_{ij} x_j \Big), \; \frac{1}{r_{ii}^2} \Big).
$$

Moreover $(\bfx_{i}, \dots, \bfx_n)$ has information matrix $R_{\ge i}^\T R_{\ge i}$, where $R_{\ge i}$ is the trailing $(n - i + 1) \times (n - i + 1)$ block of $R$.
