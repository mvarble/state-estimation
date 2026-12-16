---
type: statement
kind: theorem
title: The Kalman filter
---

In a linear-Gaussian state-space model ([%full](statement:ss-lg)), for every $k$ the filtering law, the conditional law of $\bfx_k$ given $\bfy_{1:k} = y_{1:k}$, is $\calN(\hat x_{k \mid k}, P_{k \mid k})$, where $\hat x_{0 \mid 0} = m_0$, $P_{0 \mid 0} = P_0$, and for $k = 1, \dots, N$:

1. (*prediction*) $\hat x_{k \mid k-1} = F_k \hat x_{k-1 \mid k-1} + u_k$ and $P_{k \mid k-1} = F_k P_{k-1 \mid k-1} F_k^\T + Q_k$ are the mean and covariance of the predictive law of $\bfx_k$ given $\bfy_{1:k-1}$;
2. (*update*) with the innovation $e_k \defeq y_k - H_k \hat x_{k \mid k-1}$, the innovation covariance $S_k \defeq H_k P_{k \mid k-1} H_k^\T + R_k$ and the gain $K_k \defeq P_{k \mid k-1} H_k^\T S_k^\inv$,

$$
	\hat x_{k \mid k} = \hat x_{k \mid k-1} + K_k e_k
$$

and

$$
	P_{k \mid k} = (I - K_k H_k) P_{k \mid k-1}.
$$
