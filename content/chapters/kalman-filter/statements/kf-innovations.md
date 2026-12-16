---
type: statement
kind: theorem
title: The innovations
---

In a linear-Gaussian state-space model, define the uncertain quantities $\boldsymbol\epsilon_k \defeq \bfy_k - H_k \hat x_{k \mid k-1}(\bfy_{1:k-1})$, the innovations, where $\hat x_{k \mid k-1}(y_{1:k-1})$ is the predicted mean as a function of the earlier measurements.
Then $\boldsymbol\epsilon_1, \dots, \boldsymbol\epsilon_N$ are independent with $\boldsymbol\epsilon_k \sim \calN(0, S_k)$.
The map $y_{1:N} \mapsto \epsilon_{1:N}$ is affine and invertible, with block unit lower triangular linear part $M$, and

$$
	\Cov(\bfy_{1:N}) = M^\inv \diag(S_1, \dots, S_N) M^\invT .
$$
