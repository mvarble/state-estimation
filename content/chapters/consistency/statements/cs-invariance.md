---
type: statement
kind: proposition
title: Symmetries give unobservable directions
---

Let $f_k, h_k$ be continuously differentiable, and let $(\phi_t)_{t \in \bbR}$ be a one-parameter group of diffeomorphisms of $\bbR^n$ with generator $\nu(x) \defeq \frac{\rmd}{\rmd t} \phi_t(x) \big|_{t = 0}$. Suppose that, for every $k$ and $t$, $h_k \circ \phi_t = h_k$ and $f_k \circ \phi_t = \phi_t \circ f_k$. Then for every $x$,

$$
	D h_k(x) \, \nu(x) = 0
$$

and

$$
	D f_k(x) \, \nu(x) = \nu(f_k(x)).
$$

Consequently, if $\bar x_0, \dots, \bar x_N$ satisfy $\bar x_k = f_k(\bar x_{k-1})$, the model linearised along them ($F_k \defeq D f_k(\bar x_{k-1})$, $H_k \defeq D h_k(\bar x_k)$) has $\nu(\bar x_0) \in \ker O_N$. More generally, for any matrices $F_k$, $H_k$ and vectors $u_0, \dots, u_N$ with $F_k u_{k-1} = u_k$ and $H_k u_k = 0$ for all $k$, $u_0 \in \ker O_N$.
