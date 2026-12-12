---
type: statement
kind: theorem
title: Densities with respect to Haar measure
---

Let $B \subseteq \bbR^m$ be an open set on which $\Exp$ is a diffeomorphism onto its image, and let $\nu$ be the left Haar measure on $\bbG$ normalised so that, in exponential coordinates at the identity, it has density $1$ at $\tau = 0$. Then for every $\bar X \in \bbG$, the push-forward of $\nu$ restricted to $\bar X \Exp(B)$ under $X \mapsto \Log(\bar X^\inv X)$ is

$$
	\abs{\det J_r(\tau)} \, \rmd \tau \quad \text{on } B .
$$

Consequently, if $\boldsymbol\xi$ has a density $q$ with respect to $\rmd \tau$ vanishing outside $B$, then $\bfX = \bar X \Exp(\boldsymbol\xi)$ has the density

$$
	p_{\bfX}(X) = \frac{q\big(\Log(\bar X^\inv X)\big)}{\abs{\det J_r\big(\Log(\bar X^\inv X)\big)}}
$$

with respect to $\nu$ on $\bar X \Exp(B)$, and $p_{\bfX} = 0$ elsewhere.
