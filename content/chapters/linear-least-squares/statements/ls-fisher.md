---
type: statement
kind: definition
title: Score, Fisher information
---

Let $\Theta \subseteq \bbR^n$ be open and let $\{\mu^\theta : \theta \in \Theta\}$ be a family of laws on $\bbR^k$ with Lebesgue densities $p^\theta$ such that $\theta \mapsto \log p^\theta(y)$ is differentiable for every $y$.
The *score* is $s(\theta; y) \defeq \nabla_\theta \log p^\theta(y)$, and the *Fisher information* at $\theta$ is

$$
	\calI(\theta) \defeq \int s(\theta; y) \, s(\theta; y)^\T \, \mu^\theta(\rmd y),
$$

whenever the integral is finite.
