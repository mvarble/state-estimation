---
type: statement
kind: definition
title: Consistency of a filter
---

A *filter* for a state-space model is a sequence of measurable maps $y_{1:k} \mapsto (\hat x_k(y_{1:k}), P_k(y_{1:k}))$, $k = 1, \dots, N$, with values in $\bbR^n \times \{\text{symmetric positive definite matrices}\}$: an estimate of $\bfx_k$ and a matrix the filter reports as the covariance of its error. The *estimation error* is the uncertain quantity $\tilde\bfx_k \defeq \bfx_k - \hat x_k(\bfy_{1:k})$. The filter is *consistent* at step $k$ if

$$
	\EE\big[\tilde\bfx_k \given \bfy_{1:k}\big] = 0 \qquad \text{and} \qquad \EE\big[\tilde\bfx_k \tilde\bfx_k^\T \given \bfy_{1:k}\big] = P_k(\bfy_{1:k}) \quad \text{almost surely,}
$$

that is, if $\hat x_k(\bfy_{1:k})$ and $P_k(\bfy_{1:k})$ are versions of the conditional mean and conditional covariance of $\bfx_k$ given $\bfy_{1:k}$. It is *overconfident* (or *optimistic*) at step $k$ if $\EE[\tilde\bfx_k \tilde\bfx_k^\T] - \EE[P_k(\bfy_{1:k})]$ is positive semidefinite and nonzero, and *conservative* (or *pessimistic*) if it is negative semidefinite and nonzero.
