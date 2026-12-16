---
type: statement
kind: proposition
title: Sampling a linear stochastic differential equation
---

Let $A \in \bbR^{n \times n}$ and $L \in \bbR^{n \times p}$, let $\boldsymbol\beta$ be a Brownian motion in $\bbR^p$ with $\Cov(\boldsymbol\beta(t) - \boldsymbol\beta(s)) = (t - s) Q_c$, and let $\bfx(0)$ be independent of $\boldsymbol\beta$.
Let $\bfx$ be the solution of $\rmd \bfx = A \bfx \, \rmd t + L \, \rmd \boldsymbol\beta$, that is,

$$
	\bfx(t) = e^{A (t - s)} \bfx(s) + \int_s^t e^{A (t - r)} L \, \rmd \boldsymbol\beta(r), \qquad 0 \le s \le t.
$$

For times $t_0 < t_1 < \dots < t_N$ with $t_0 = 0$ and $\Delta_k \defeq t_k - t_{k-1}$, the samples $\bfx_k \defeq \bfx(t_k)$ satisfy $\bfx_k = \Phi_k \bfx_{k-1} + \bfw_k$, where $\Phi_k = e^{A \Delta_k}$, the quantities $\bfx_0, \bfw_1, \dots, \bfw_N$ are independent, and $\bfw_k \sim \calN(0, Q_k)$ with

$$
	Q_k = \int_0^{\Delta_k} e^{A r} L Q_c L^\T e^{A^\T r} \, \rmd r.
$$
