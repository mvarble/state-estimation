---
type: statement
kind: theorem
title: Distribution of the normalised errors
---

In a linear-Gaussian state-space model ([%full](statement:ss-lg)) with $P_{k \mid k} \succ 0$, let $\hat x_{k \mid k}$, $P_{k \mid k}$ and $S_k$ be as in the Kalman filter ([%full](statement:kf-kalman)), let $\tilde\bfx_k \defeq \bfx_k - \hat x_{k \mid k}(\bfy_{1:k})$ be the estimation error and $\boldsymbol\epsilon_k$ the innovation of [%full](statement:kf-innovations).
Define the *normalised estimation error squared* and the *normalised innovation squared*

$$
	\bfa_k \defeq \tilde\bfx_k^\T P_{k \mid k}^\inv \tilde\bfx_k, \qquad \bfb_k \defeq \boldsymbol\epsilon_k^\T S_k^\inv \boldsymbol\epsilon_k .
$$

Then $\bfa_k \sim \chi^2_n$ for each $k$, and $\bfb_1, \dots, \bfb_N$ are independent with $\bfb_k \sim \chi^2_{m_k}$.
