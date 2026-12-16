---
type: statement
kind: proposition
title: Densities under a change of variables
---

Let $U, V \subseteq \bbR^n$ be open, let $g : U \to V$ be a $C^1$ diffeomorphism, and let $\bfx$ be an uncertain quantity with values in $U$ and Lebesgue density $p_{\bfx}$.
Then $\bfy \defeq g \circ \bfx$ has the Lebesgue density

$$
	p_{\bfy}(y) = p_{\bfx}\big(g^\inv(y)\big) \, \abs{\det D g^\inv(y)}, \qquad y \in V,
$$

and $p_{\bfy}(y) = 0$ for $y \notin V$.
