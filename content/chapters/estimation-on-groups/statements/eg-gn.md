---
type: statement
kind: proposition
title: Gauss–Newton in a moving chart
---

The Gauss–Newton step of [%full](statement:eg-problem) at $X$ is the ordinary Gauss–Newton step at $\delta = 0$ for the function $\delta \mapsto c(X \oplus \delta)$ on $\bbR^d$. Consequently:

1. $\delta^\ast = 0$ is a solution exactly when $X$ is a stationary point of $c$, that is, when the derivative of $c$ at $X$ vanishes;
2. if the Jacobian at a local minimiser $X^\ast$ has full column rank and the residuals there are small enough, the iteration converges locally to $X^\ast$, at the rate given by [%full](statement:nls-gn-local) for the chart $\delta \mapsto X^\ast \oplus \delta$;
3. at $X^\ast$, the Laplace approximation of the law with density proportional to $\exp(-c)$, in the chart $\delta \mapsto X^\ast \oplus \delta$, is the concentrated Gaussian $\calN_{\bbX}(X^\ast, (J^\T J)^\inv)$, where $J$ is the stacked Jacobian.
