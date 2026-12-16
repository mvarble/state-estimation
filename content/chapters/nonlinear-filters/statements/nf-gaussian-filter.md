---
type: statement
kind: definition
title: Gaussian filter
---

For the model $\bfx_k = f_k(\bfx_{k-1}) + \bfw_k$, $\bfy_k = h_k(\bfx_k) + \bfv_k$ with independent noises $\bfw_k \sim \calN(0, Q_k)$ and $\bfv_k \sim \calN(0, R_k)$, a *Gaussian filter* maintains $\calN(\hat x_{k \mid k}, P_{k \mid k})$ and performs, for $k = 1, 2, \dots$,

1. (*prediction*) with $\bfz \sim \calN(\hat x_{k-1 \mid k-1}, P_{k-1 \mid k-1})$: $\hat x_{k \mid k-1} = \EE f_k(\bfz)$ and $P_{k \mid k-1} = \Cov f_k(\bfz) + Q_k$;
2. (*update*) with $\bfz \sim \calN(\hat x_{k \mid k-1}, P_{k \mid k-1})$: $\hat y_k = \EE h_k(\bfz)$, $S_k = \Cov h_k(\bfz) + R_k$, $C_k = \Cov(\bfz, h_k(\bfz))$, $K_k = C_k S_k^\inv$, and

$$
	\hat x_{k \mid k} = \hat x_{k \mid k-1} + K_k (y_k - \hat y_k)
$$

and

$$
	P_{k \mid k} = P_{k \mid k-1} - K_k S_k K_k^\T .
$$

Particular Gaussian filters differ in how the expectations are approximated.
