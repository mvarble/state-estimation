---
type: statement
kind: proposition
title: Square-root time update
---

Let $(T, c)$, with $T \in \bbR^{n \times n}$ invertible, be a square-root information pair for the filtering law of $\bfx_{k-1}$, and let $\bfx_k = F \bfx_{k-1} + u + \bfw_k$ with $\bfw_k \sim \calN(0, Q)$, $Q \succ 0$, independent of $\bfx_{k-1}$ and the measurements so far. If $\tilde Q$ is orthogonal with

$$
	\tilde Q^\T \begin{bmatrix} T & 0 & c \\ -Q^{-1/2} F & Q^{-1/2} & Q^{-1/2} u \end{bmatrix} = \begin{bmatrix} \tilde T_{11} & \tilde T_{12} & \tilde c_1 \\ 0 & T^- & c^- \end{bmatrix}
$$

with $\tilde T_{11}$ and $T^-$ upper triangular $n \times n$, then $(T^-, c^-)$ is a square-root information pair for the predictive law of $\bfx_k$, and the conditional law of $\bfx_{k-1}$ given $\bfx_k = x_k$ and the measurements so far is $\calN\big(\tilde T_{11}^\inv (\tilde c_1 - \tilde T_{12} x_k), \, \tilde T_{11}^\inv \tilde T_{11}^\invT\big)$.
