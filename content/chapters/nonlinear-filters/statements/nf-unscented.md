---
type: statement
kind: proposition
title: The unscented transform
---

Let $\bfz \sim \calN(m, P)$ in $\bbR^n$, let $P = S S^\T$ with columns $s_1, \dots, s_n$ of $S$, and let $\kappa > -n$. Define the $2n + 1$ *sigma points*

$$
	\chi_0 = m, \qquad \chi_{\pm i} = m \pm \sqrt{n + \kappa} \, s_i,
$$

and their weights

$$
	W_0 = \frac{\kappa}{n + \kappa}, \qquad W_{\pm i} = \frac{1}{2(n + \kappa)},
$$

for $i = 1, \dots, n$.

Then $\sum W_j \chi_j = m$ and $\sum W_j (\chi_j - m)(\chi_j - m)^\T = P$. For every polynomial $f$ of degree at most $3$, $\sum_j W_j f(\chi_j) = \EE f(\bfz)$. Writing $\bfz = m + S \boldsymbol\zeta$, the fourth moments $\EE \zeta_i^4 = 3$ are also reproduced if and only if $n + \kappa = 3$, while the mixed moments $\EE \zeta_i^2 \zeta_j^2 = 1$, $i \neq j$, are never reproduced.
