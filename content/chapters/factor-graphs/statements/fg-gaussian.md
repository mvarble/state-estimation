---
type: statement
kind: proposition
title: Gaussian factor graphs are least-squares problems
---

Suppose every factor has the form $\psi_a(x_{S_a}) = \exp\big(-\tfrac{1}{2} \norm{\textstyle\sum_{i \in S_a} A_{a i} x_i - b_a}^2\big)$ for matrices $A_{a i} \in \bbR^{m_a \times d_i}$ and vectors $b_a \in \bbR^{m_a}$. Let $A$ be the block matrix whose block $(a, i)$ is $A_{a i}$ if $i \in S_a$ and $0$ otherwise, and $b \defeq (b_a)_{a \in \calA}$. Then

$$
	-\log \psi(x) = \tfrac{1}{2} \norm{A x - b}^2 ,
$$

and if $A$ has full column rank, the represented law is $\calN(\Lambda^\inv A^\T b, \Lambda^\inv)$ with $\Lambda \defeq A^\T A$. Block $(i, j)$ of $\Lambda$, $i \ne j$, is zero unless $i$ and $j$ are adjacent in the Markov graph.
