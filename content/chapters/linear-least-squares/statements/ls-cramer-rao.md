---
type: statement
kind: theorem
title: Cramér–Rao
---

In the setting of the previous definition, let $\hat x : \bbR^k \to \bbR^n$ be an estimator with $\int \norm{\hat x}^2 \, \rmd \mu^\theta < \infty$ that is unbiased, $\int \hat x(y) \, \mu^\theta(\rmd y) = \theta$ for all $\theta \in \Theta$. Suppose that $\calI(\theta)$ is finite and positive definite, and that the derivatives in $\theta$ of $\int p^\theta(y) \, \rmd y$ and of $\int \hat x(y) \, p^\theta(y) \, \rmd y$ may be taken under the integral sign. Then

$$
	\int \big(\hat x(y) - \theta\big)\big(\hat x(y) - \theta\big)^\T \, \mu^\theta(\rmd y) \succeq \calI(\theta)^\inv .
$$
