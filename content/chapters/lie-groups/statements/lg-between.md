---
type: statement
kind: example
title: The relative-pose residual
---

For poses $X_i, X_j \in \bbG$ and a measured relative pose $Z \in \bbG$, the *relative-pose residual* is $r(X_i, X_j) \defeq \Log(Z^\inv X_i^\inv X_j)$, defined when its argument lies in the domain of $\Log$. Its right Jacobians are

$$
	D_{X_j} r = J_r(r)^\inv
$$

and

$$
	D_{X_i} r = -J_r(r)^\inv \Ad_{X_j^\inv X_i} .
$$
