---
type: statement
kind: proposition
title: Additive noise
---

Let $\bfx$ take values in $\bbR^n$, let $\bfv$ take values in $\bbR^m$ with Lebesgue density $p_{\bfv}$ and be independent of $\bfx$, let $h : \bbR^n \to \bbR^m$ be measurable, and put $\bfy \defeq h(\bfx) + \bfv$. Then

$$
	p_{\bfy \mid \bfx}(y \mid x) \defeq p_{\bfv}\big(y - h(x)\big)
$$

is a conditional density of $\bfy$ given $\bfx$.
