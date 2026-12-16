---
type: statement
kind: theorem
title: Eckart–Young
---

Let $A \in \bbR^{m \times n}$ have singular values $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_{\min(m,n)} \ge 0$ and singular vectors $u_i$, $v_i$.
For $0 \le k < \min(m, n)$,

$$
	\min \{ \norm{A - B} : \rank B \le k \} = \sigma_{k+1},
$$

and the minimum is attained by $A_k \defeq \sum_{i \le k} \sigma_i u_i v_i^\T$.
