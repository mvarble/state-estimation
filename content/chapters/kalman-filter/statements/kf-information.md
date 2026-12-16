---
type: statement
kind: proposition
title: The information filter
---

In the setting of the previous theorem, suppose $Q_k \succ 0$ and $P_{k-1 \mid k-1} \succ 0$, and write $Y \defeq P^\inv$ and $z \defeq P^\inv \hat x$ for the information matrix and vector of each law.
With $\Omega_k \defeq \big( Y_{k-1 \mid k-1} + F_k^\T Q_k^\inv F_k \big)^\inv$, the prediction is

$$
	Y_{k \mid k-1} = Q_k^\inv - Q_k^\inv F_k \Omega_k F_k^\T Q_k^\inv
$$

and

$$
	z_{k \mid k-1} = Q_k^\inv F_k \Omega_k z_{k-1 \mid k-1} + Y_{k \mid k-1} u_k,
$$

and the update is $Y_{k \mid k} = Y_{k \mid k-1} + H_k^\T R_k^\inv H_k$ and $z_{k \mid k} = z_{k \mid k-1} + H_k^\T R_k^\inv y_k$.
