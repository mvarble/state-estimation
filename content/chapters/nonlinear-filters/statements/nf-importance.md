---
type: statement
kind: proposition
title: Self-normalised importance sampling
---

Let $\pi$ and $\pi^-$ be probability densities on $\bbX$ with $\pi(x) = g(x) \pi^-(x) / c$, where $g \ge 0$ is bounded and $c = \int g \, \pi^- \, \rmd x > 0$. Let $\bfx^1, \bfx^2, \dots$ be independent with density $\pi^-$, and put $\bar w^i \defeq g(\bfx^i) / \sum_{l=1}^M g(\bfx^l)$. Then for every bounded measurable $\psi$, almost surely,

$$
	\sum_{i=1}^M \bar w^i \, \psi(\bfx^i) \longrightarrow \int \psi(x) \, \pi(x) \, \rmd x \qquad (M \to \infty).
$$
