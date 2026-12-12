---
type: statement
kind: theorem
title: Compounding to first order
---

Let $\bfX_1 = \bar X_1 \Exp(\boldsymbol\xi_1)$ and $\bfX_2 = \bar X_2 \Exp(\boldsymbol\xi_2)$ with $\boldsymbol\xi_1 \sim \calN(0, \Sigma_1)$ and $\boldsymbol\xi_2 \sim \calN(0, \Sigma_2)$ independent. Then $\bfX_1 \bfX_2 = \bar X_1 \bar X_2 \Exp(\boldsymbol\xi)$ with

$$
	\boldsymbol\xi = \Ad_{\bar X_2}^\inv \boldsymbol\xi_1 + \boldsymbol\xi_2 + O\big(\norm{\boldsymbol\xi_1} \norm{\boldsymbol\xi_2}\big),
$$

so that, neglecting the remainder, $\bfX_1 \bfX_2 \sim \calN_{\bbG}(\bar X_1 \bar X_2, \, \Ad_{\bar X_2}^\inv \Sigma_1 \Ad_{\bar X_2}^\invT + \Sigma_2)$.
