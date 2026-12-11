---
type: statement
kind: proposition
title: The Levenberg–Marquardt step
---

Let $J \in \bbR^{m \times n}$, $r \in \bbR^m$ and $\lambda > 0$, and let $\delta_\lambda$ minimise $\norm{r + J \delta}^2 + \lambda \norm{\delta}^2$, so that $(J^\T J + \lambda I) \delta_\lambda = -J^\T r$. Then:

1. $\delta_\lambda$ solves the *trust-region subproblem* of minimising $\norm{r + J \delta}^2$ over $\norm{\delta} \le \norm{\delta_\lambda}$;
2. $\lambda \mapsto \norm{\delta_\lambda}$ is nonincreasing, tends to $0$ as $\lambda \to \infty$, and $\lambda \delta_\lambda \to -J^\T r$;
3. as $\lambda \downarrow 0$, $\delta_\lambda$ tends to the minimum-norm minimiser $-J^\pinv r$ of $\norm{r + J \delta}$.
