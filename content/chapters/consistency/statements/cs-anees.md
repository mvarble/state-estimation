---
type: statement
kind: proposition
title: Averaged tests
---

1. (*Monte Carlo average.*)
   Let $\bfa_k^1, \dots, \bfa_k^M$ be the normalised estimation errors squared at step $k$ of $M$ independent simulations of a linear-Gaussian model, each filtered by the Kalman filter.
   Then $M \bar\bfa_k \sim \chi^2_{Mn}$, where $\bar\bfa_k \defeq M^\inv \sum_{i=1}^M \bfa_k^i$.
2. (*Time average.*)
   In one realisation, $\sum_{k=1}^N \bfb_k \sim \chi^2_{m}$ with $m \defeq \sum_{k=1}^N m_k$.

Consequently, if $c_\pm$ are the $\alpha / 2$ and $1 - \alpha / 2$ quantiles of $\chi^2_{Mn}$, the rule *reject consistency at step $k$ if $M \bar a_k \notin [c_-, c_+]$* rejects a correctly specified Kalman filter with probability $\alpha$; and similarly for the time-averaged innovations.
