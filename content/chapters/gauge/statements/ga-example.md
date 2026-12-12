---
type: statement
kind: example
title: A translation-only pose graph
---

Let positions $p_0, \dots, p_n \in \bbR^2$ be related by measurements $\bfz_{i j} = p_j - p_i + \bfv_{i j}$ for the edges $\{i, j\}$ of a connected graph, with $\bfv_{i j} \sim \calN(0, \sigma^2 I)$ independent. The cost is invariant under translating all positions by the same vector, so the gauge group is $\bbR^2$ acting by translation, and $N$ is spanned by the two vectors $(a, \dots, a)$, $a \in \bbR^2$. The normal matrix is $\sigma^{-2} L \otimes I_2$, where $L$ is the Laplacian of the graph, whose kernel is spanned by the vector of ones. Fixing $p_k$ gives covariance $\sigma^2 L_{(k)}^\inv \otimes I_2$ on the other positions, with $L_{(k)}$ the matrix $L$ with row and column $k$ deleted. Inner constraints give $\sigma^2 L^\pinv \otimes I_2$. The differences $p_j - p_i$ are gauge-invariant.
