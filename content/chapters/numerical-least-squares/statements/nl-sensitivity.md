---
type: statement
kind: theorem
title: Sensitivity of least squares
---

Let $A \in \bbR^{m \times n}$, $m \ge n$, have full column rank, let $b \neq 0$, let $\hat x$ minimise $\norm{Ax - b}$ with residual $r = b - A \hat x$, and define $\theta \in [0, \pi/2)$ by $\sin \theta = \norm{r} / \norm{b}$.
Let $\hat x + \delta x$ minimise $\norm{(A + \delta A) x - (b + \delta b)}$, where $\varepsilon \defeq \max\{\norm{\delta A}/\norm{A}, \norm{\delta b}/\norm{b}\}$ is less than $1/\kappa(A)$.
Then

$$
	\frac{\norm{\delta x}}{\norm{\hat x}} \le \varepsilon \Big( \frac{2 \kappa(A)}{\cos \theta} + \tan \theta \, \kappa(A)^2 \Big) + O(\varepsilon^2).
$$
