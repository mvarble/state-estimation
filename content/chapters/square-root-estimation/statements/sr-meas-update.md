---
type: statement
kind: proposition
title: Square-root measurement update
---

Let $(T, c)$, with $T \in \bbR^{n \times n}$ invertible, be a square-root information pair for the predictive law $\calN(\hat x^-, P^-)$ of $\bfx_k$, and let the measurement be $\bfy_k = H \bfx_k + \bfv_k$ with $\bfv_k \sim \calN(0, R)$, $R \succ 0$. Put $A \defeq R^{-1/2} H$ and $z \defeq R^{-1/2} y_k$. If $\tilde Q$ is orthogonal with

$$
	\tilde Q^\T \begin{bmatrix} T & c \\ A & z \end{bmatrix} = \begin{bmatrix} T' & c' \\ 0 & e \end{bmatrix}, \qquad T' \in \bbR^{n \times n} \text{ upper triangular},
$$

then $(T', c')$ is a square-root information pair for the filtering law of $\bfx_k$, and $\norm{e}^2 = (y_k - H \hat x^-)^\T S^\inv (y_k - H \hat x^-)$ with $S = H P^- H^\T + R$, the normalised innovation squared.
