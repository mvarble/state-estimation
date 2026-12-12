---
type: statement
kind: theorem
title: Eliminating one variable
---

In a Gaussian factor graph ([%full](statement:fg-gaussian)), fix a variable $j$, let $\calA_j \defeq \{a : j \in S_a\}$ be the factors adjacent to it, and let $S \defeq \bigcup_{a \in \calA_j} S_a \setminus \{j\}$ be its *separator*, the set of its neighbours in the Markov graph. Stack the adjacent factors as $\sum_{a \in \calA_j} \norm{A_{a j} x_j + \sum_{i \in S} A_{a i} x_i - b_a}^2 = \norm{A_j x_j + A_S x_S - b}^2$, and suppose $A_j$ has full column rank $d_j$. Let $Q$ be orthogonal with

$$
	Q^\T \begin{bmatrix} A_j & A_S & b \end{bmatrix} = \begin{bmatrix} R_j & T_j & d_j \\ 0 & \bar A & \bar b \end{bmatrix},
$$

where $R_j \in \bbR^{d_j \times d_j}$ is upper triangular and invertible. Then:

1. the product of the adjacent factors equals $\exp(-\tfrac{1}{2} \norm{R_j x_j + T_j x_S - d_j}^2) \cdot \exp(-\tfrac{1}{2} \norm{\bar A x_S - \bar b}^2)$;
2. the first term is a constant multiple of $x_j \mapsto \varphi\big(x_j; R_j^\inv (d_j - T_j x_S), (R_j^\T R_j)^\inv\big)$, the conditional density of $\bfx_j$ given $\bfx_S = x_S$ under the represented law;
3. replacing the adjacent factors by the single *new factor* $x_S \mapsto \exp(-\tfrac{1}{2} \norm{\bar A x_S - \bar b}^2)$, of scope $S$, gives a factor graph on the variables other than $j$ that represents the marginal law of $(\bfx_i)_{i \ne j}$.
