---
type: statement
kind: lemma
title: The cost is a squared distance from the estimate
---

Let $A \in \bbR^{m \times n}$ have full column rank, $b \in \bbR^m$, and $\hat x \defeq (A^\T A)^\inv A^\T b$. Then $A \hat x$ is the orthogonal projection of $b$ onto $\range A$, the residual $b - A\hat x$ is orthogonal to $\range A$, and for every $x \in \bbR^n$

$$
	\tfrac{1}{2} \norm{A x - b}^2 = \tfrac{1}{2} \norm{A \hat x - b}^2 + \tfrac{1}{2} (x - \hat x)^\T A^\T A \, (x - \hat x).
$$
