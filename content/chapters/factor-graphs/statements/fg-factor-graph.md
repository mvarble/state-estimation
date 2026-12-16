---
type: statement
kind: definition
title: Factor graph
---

Let $\bbX = \bbX_1 \times \dots \times \bbX_n$ with each $\bbX_i = \bbR^{d_i}$, and write $x_S \defeq (x_i)_{i \in S}$ for $S \subseteq \{1, \dots, n\}$.
A *factor graph* on $\bbX$ is a finite family of pairs $(S_a, \psi_a)_{a \in \calA}$, where each *scope* $S_a$ is a nonempty subset of $\{1, \dots, n\}$ and each *factor* $\psi_a : \prod_{i \in S_a} \bbX_i \to [0, \infty)$ is measurable.
Its *graph* is the bipartite graph with a vertex for each variable $i$ and each factor $a$, and an edge between $i$ and $a$ when $i \in S_a$.
The factor graph *represents* the function

$$
	\psi(x) \defeq \prod_{a \in \calA} \psi_a(x_{S_a}), \qquad x \in \bbX,
$$

and, when $0 < \int \psi(x) \, \rmd x < \infty$, the law $\mu(\rmd x) = Z^\inv \psi(x) \, \rmd x$ with $Z \defeq \int \psi(x) \, \rmd x$.
Its *Markov graph* is the graph on $\{1, \dots, n\}$ in which $i \ne j$ are adjacent when some scope contains both.
