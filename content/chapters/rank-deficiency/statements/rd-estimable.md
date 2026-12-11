---
type: statement
kind: proposition
title: What a linear-Gaussian model identifies
---

Let $A \in \bbR^{m \times n}$ be arbitrary and consider the family $\mu^x = \calN(A x, I)$, $x \in \bbR^n$. Then:

1. the family is identifiable if and only if $\nullsp(A) = \{0\}$, if and only if the Fisher information $A^\T A$ is positive definite;
2. for $c \in \bbR^n$, the linear function $x \mapsto c^\T x$ is identifiable if and only if $c \in \range(A^\T) = \nullsp(A)^\perp$, and this holds if and only if $c^\T x$ admits an unbiased estimator;
3. in that case $c^\T \hat x$ takes the same value for every least-squares solution $\hat x$ of $A x \approx y$, and as an estimator it is unbiased with variance $c^\T (A^\T A)^\pinv c$.
