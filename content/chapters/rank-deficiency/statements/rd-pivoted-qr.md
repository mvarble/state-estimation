---
type: statement
kind: proposition
title: What a partial QR factorisation reveals
---

Let $A \in \bbR^{m \times n}$, $m \ge n$, let $\Pi$ be a permutation matrix and $Q$ orthogonal with

$$
	Q^\T A \Pi = \begin{bmatrix} R_{11} & R_{12} \\ 0 & R_{22} \end{bmatrix}, \qquad R_{11} \in \bbR^{k \times k} \text{ upper triangular}.
$$

Then $\sigma_i(R_{11}) \le \sigma_i(A)$ for $i \le k$, and $\sigma_{k+1}(A) \le \norm{R_{22}}$. If $\Pi$ was chosen by column pivoting, so that every column of $R_{22}$ has norm at most $\abs{r_{k+1,k+1}}$, then $\sigma_{k+1}(A) \le \norm{R_{22}} \le \sqrt{n - k} \, \abs{r_{k+1,k+1}}$.
