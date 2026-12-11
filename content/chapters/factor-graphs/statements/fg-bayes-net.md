---
type: statement
kind: definition
title: Bayes network
---

A *Bayes network* on $\bbX = \bbX_1 \times \dots \times \bbX_n$ is a choice, for each $i$, of a set of *parents* $\pi_i \subseteq \{1, \dots, n\} \setminus \{i\}$ such that the directed graph with edges $j \to i$ for $j \in \pi_i$ has no directed cycle, together with probability kernels $\kappa_i$ from $\prod_{j \in \pi_i} \bbX_j$ to $\bbX_i$ with densities $\kappa_i(x_{\pi_i}, \rmd x_i) = c_i(x_{\pi_i}, x_i) \, \rmd x_i$. It represents the law

$$
	\mu(\rmd x) = \prod_{i=1}^n c_i(x_{\pi_i}, x_i) \, \rmd x .
$$
