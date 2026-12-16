---
type: statement
kind: proposition
title: The Gauss–Newton step
---

At a point $x$ where $J = J(x)$ has full column rank, the *Gauss–Newton step* is the minimiser of the linearised problem,

$$
	\delta_{\mathrm{GN}} \defeq \argmin_{\delta \in \bbR^n} \norm{r(x) + J \delta}^2 = -(J^\T J)^\inv J^\T r(x).
$$

If $\nabla \phi(x) \neq 0$, it is a descent direction:

$$
	\nabla \phi(x)^\T \delta_{\mathrm{GN}} = -\norm{J \delta_{\mathrm{GN}}}^2 < 0 .
$$
