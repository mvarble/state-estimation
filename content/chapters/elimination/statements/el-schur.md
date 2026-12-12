---
type: statement
kind: proposition
title: Elimination in information form
---

In the setting of [%full](statement:el-eliminate), let $\Lambda$ be the information matrix of the whole factor graph. Then $R_j^\T R_j = \Lambda_{j j}$, $R_j^\T T_j = \Lambda_{j S}$, and the information matrix of the new factor is the Schur complement of the adjacent factors' contribution:

$$
	\bar A^\T \bar A = A_S^\T A_S - \Lambda_{S j} \Lambda_{j j}^\inv \Lambda_{j S} .
$$
