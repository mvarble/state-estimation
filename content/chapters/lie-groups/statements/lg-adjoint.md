---
type: statement
kind: proposition
title: The adjoint
---

For $X \in \bbG$, the *adjoint* $\Ad_X \in \bbR^{m \times m}$ is the matrix of $\tau \mapsto (X \tau^\wedge X^\inv)^\vee$. Then $X \Exp(\tau) = \Exp(\Ad_X \tau) X$ for all $\tau$, that is, $X \oplus \tau = (\Ad_X \tau) \oplus_{\mathrm L} X$, and $\Ad_{X Y} = \Ad_X \Ad_Y$, $\Ad_{X^\inv} = \Ad_X^\inv$. In coordinates: $\Ad_R = R$ on $\SO(3)$ and $\Ad_{C(\theta)} = 1$ on $\SO(2)$, and

$$
	\Ad_X = \begin{bmatrix} R & t^\wedge R \\ 0 & R \end{bmatrix} \text{ on } \SE(3), \qquad \Ad_X = \begin{bmatrix} R & -J t \\ 0 & 1 \end{bmatrix} \text{ on } \SE(2).
$$
