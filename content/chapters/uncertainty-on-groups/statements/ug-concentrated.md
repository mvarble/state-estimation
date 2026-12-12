---
type: statement
kind: definition
title: Concentrated Gaussian
---

Let $\bbG$ be a matrix Lie group of dimension $m$, $\bar X \in \bbG$ and $\Sigma \in \bbR^{m \times m}$ positive definite. A $\bbG$-valued uncertain quantity $\bfX$ is a *concentrated Gaussian* with *location* $\bar X$ and *covariance* $\Sigma$, written $\bfX \sim \calN_{\bbG}(\bar X, \Sigma)$, if $\bfX = \bar X \Exp(\boldsymbol\xi)$ for some $\boldsymbol\xi \sim \calN(0, \Sigma)$. Its law is the push-forward $\mu_{\bfX} = (\xi \mapsto \bar X \Exp(\xi))_{\#} \calN(0, \Sigma)$. The *left* concentrated Gaussian is defined in the same way with $\bfX = \Exp(\boldsymbol\xi) \bar X$.
