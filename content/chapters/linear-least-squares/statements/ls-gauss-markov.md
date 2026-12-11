---
type: statement
kind: theorem
title: Gauss–Markov
---

Let $\bfy = H x + \bfv$, where $x \in \bbR^n$ is an unknown parameter, $H \in \bbR^{k \times n}$ has full column rank, and $\bfv$ is any uncertain quantity with $\EE \bfv = 0$ and $\Cov \bfv = R \succ 0$. Among all estimators of the form $\tilde x(y) = C y$ that are unbiased, $\EE \, \tilde x(\bfy) = x$ for every $x$, the weighted least-squares estimator with

$$
	C_\star = (H^\T R^\inv H)^\inv H^\T R^\inv
$$

has the smallest covariance in the Loewner order: $\Cov(C \bfy) \succeq \Cov(C_\star \bfy) = (H^\T R^\inv H)^\inv$.
