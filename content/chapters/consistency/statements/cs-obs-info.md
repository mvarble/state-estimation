---
type: statement
kind: theorem
title: Unobservable directions carry no information
---

In a linear-Gaussian state-space model with $P_0 \succ 0$ and $Q_k \succ 0$, write the information matrix of the lifted form ([%full](statement:bt-lifted)) as $\Lambda = \Lambda_0 + \Lambda_{\mathrm{d}}$, where $\Lambda_0 \defeq E_0^\T P_0^\inv E_0$ comes from the prior on $\bfx_0$ ($E_0 x \defeq x_0$) and $\Lambda_{\mathrm{d}}$ from the dynamics and the measurements.
Then

$$
	\ker \Lambda_{\mathrm{d}} = \big\{ (v, F_{1 \leftarrow 0} v, \dots, F_{N \leftarrow 0} v) : v \in \ker O_N \big\} .
$$

In particular, for $z = (F_{k \leftarrow 0} v)_{k = 0}^N$ with $v \in \ker O_N$, the posterior precision along $z$ equals the prior precision along $v$: $z^\T \Lambda z = v^\T P_0^\inv v$.
