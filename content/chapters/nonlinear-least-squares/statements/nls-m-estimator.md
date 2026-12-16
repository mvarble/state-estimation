---
type: statement
kind: definition
title: Robust loss and M-estimator
---

A *robust loss* is a nondecreasing, continuously differentiable function $\rho : [0, \infty) \to [0, \infty)$ with $\rho(0) = 0$ and $\rho'(0) = 1$.
Given whitened residual blocks $e_1(x), \dots, e_M(x)$, the *M-estimate* is a minimiser of

$$
	\Phi(x) \defeq \tfrac{1}{2} \sum_{i=1}^M \rho\big( \norm{e_i(x)}^2 \big).
$$

Two standard choices, for a threshold $c > 0$, are *Huber's loss* $\rho(s) = s$ for $s \le c^2$ and $\rho(s) = 2 c \sqrt{s} - c^2$ for $s > c^2$, and the *Cauchy loss* $\rho(s) = c^2 \log(1 + s / c^2)$.
