---
type: statement
kind: theorem
title: Marginals from a Gaussian Bayes tree
---

Let a Gaussian Bayes tree have clique conditionals $\bfx_{F_C} = R_C^\inv (d_C - T_C \bfx_{S_C}) + R_C^\inv \bfz_C$, where $\bfz_C \sim \calN(0, I)$ is independent of $\bfx_{S_C}$.
Then the mean and covariance of $\bfx_{F_C \cup S_C}$ are computed from those of $\bfx_{S_C}$, which involve only variables of the parent clique: the mean of $\bfx_{F_C}$ by

$$
	m_F = R_C^\inv (d_C - T_C m_S),
$$

its cross-covariance with $\bfx_{S_C}$ by

$$
	\Sigma_{F S} = -R_C^\inv T_C \Sigma_{S S},
$$

and its covariance by

$$
	\Sigma_{F F} = R_C^\inv R_C^\invT + R_C^\inv T_C \Sigma_{S S} T_C^\T R_C^\invT ,
$$

so that one pass from the root to a clique yields the joint marginal of the clique's variables.
