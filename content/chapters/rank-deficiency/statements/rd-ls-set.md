---
type: statement
kind: theorem
title: The least-squares solutions and the pseudo-inverse
---

Let $A \in \bbR^{m \times n}$ have rank $r$ and thin singular value decomposition $A = U_r \Sigma_r V_r^\T$, with $\Sigma_r = \diag(\sigma_1, \dots, \sigma_r)$, $\sigma_1 \ge \dots \ge \sigma_r > 0$.
For $b \in \bbR^m$, the set of minimisers of $\norm{A x - b}$ is the affine subspace $A^\pinv b + \nullsp(A)$, where

$$
	A^\pinv \defeq V_r \Sigma_r^\inv U_r^\T \in \bbR^{n \times m}.
$$

All minimisers have the same residual $b - A A^\pinv b$, the orthogonal projection of $b$ onto $\range(A)^\perp$, and $A^\pinv b$ is the unique minimiser of least Euclidean norm.
In particular $A^\pinv$ does not depend on the choice of singular value decomposition.
