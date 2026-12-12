---
type: statement
kind: definition
title: Error-state Kalman filter on a group
---

For a model $\bfX_k = f_k(\bfX_{k-1}) \Exp(\bfw_k)$, $\bfy_k = h_k(\bfX_k) + \bfv_k$ on a matrix Lie group, with $\bfw_k \sim \calN(0, Q_k)$ and $\bfv_k \sim \calN(0, R_k)$, the *error-state* (or *multiplicative*) extended Kalman filter represents the filtering law by a concentrated Gaussian $\calN_{\bbG}(\hat X_k, P_k)$ and iterates:

1. (*prediction*) $\hat X_{k \mid k-1} = f_k(\hat X_{k-1})$ and $P_{k \mid k-1} = F_k P_{k-1} F_k^\T + Q_k$, with $F_k \defeq D_{\hat X_{k-1}} f_k$;
2. (*update*) with $H_k \defeq D_{\hat X_{k \mid k-1}} h_k$, $S_k = H_k P_{k \mid k-1} H_k^\T + R_k$ and $K_k = P_{k \mid k-1} H_k^\T S_k^\inv$, put $\hat\delta = K_k (y_k - h_k(\hat X_{k \mid k-1}))$, $\hat X_k = \hat X_{k \mid k-1} \Exp(\hat\delta)$ and $P_k = (I - K_k H_k) P_{k \mid k-1}$.
