---
type: statement
kind: definition
title: The groups of rigid motion and their coordinates
---

A *matrix Lie group* is a closed subgroup $\bbG$ of $\GL(n, \bbR)$; it is an embedded submanifold and a Lie group, with Lie algebra $\mathfrak g \defeq \{ A : \exp(t A) \in \bbG \text{ for all } t \}$. Fix a basis $E_1, \dots, E_m$ of $\mathfrak g$, and define the *hat* map $(\cdot)^\wedge : \bbR^m \to \mathfrak g$, $\tau^\wedge \defeq \sum_i \tau_i E_i$, with inverse the *vee* map $(\cdot)^\vee$. The groups used in this book, with their bases chosen as follows, are:

1. $\SO(2) = \{ C(\theta) \}$, rotations of the plane, $m = 1$, $\theta^\wedge = \theta J$ with
   $$
   	J \defeq \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} ;
   $$
2. $\SO(3) = \{ R \in \bbR^{3 \times 3} : R^\T R = I, \det R = 1 \}$, $m = 3$, $\theta^\wedge$ the skew-symmetric matrix with $\theta^\wedge v = \theta \times v$;
3. $\SE(2)$ and $\SE(3)$, the matrices
   $$
   	X = \begin{bmatrix} R & t \\ 0 & 1 \end{bmatrix}
   $$
   with $R$ a rotation and $t$ a translation, acting on points by $p \mapsto R p + t$, with $m = 3$ and $m = 6$, and with $\tau = (\rho, \theta)$ and
   $$
   	\tau^\wedge = \begin{bmatrix} \theta^\wedge & \rho \\ 0 & 0 \end{bmatrix} .
   $$

The *exponential* and *logarithm* in coordinates are $\Exp(\tau) \defeq \exp(\tau^\wedge)$ and $\Log \defeq \Exp^\inv$ on a neighbourhood of the identity on which $\Exp$ is a diffeomorphism.
