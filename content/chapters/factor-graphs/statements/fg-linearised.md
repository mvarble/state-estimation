---
type: statement
kind: definition
title: Linearised factor graph
---

A *nonlinear least-squares factor graph* has factors $\psi_a(x_{S_a}) = \exp(-\tfrac{1}{2} \norm{r_a(x_{S_a})}^2)$ with continuously differentiable *whitened residuals* $r_a : \prod_{i \in S_a} \bbX_i \to \bbR^{m_a}$.
Its *linearisation* at $\bar x \in \bbX$ is the Gaussian factor graph on increments $\delta \in \bbX$ with the same scopes and with factors

$$
	\delta_{S_a} \mapsto \exp\big(-\tfrac{1}{2} \norm{r_a(\bar x_{S_a}) + D r_a(\bar x_{S_a}) \, \delta_{S_a}}^2\big),
$$

that is, with blocks $A_{a i} = \partial_i r_a(\bar x_{S_a})$ and $b_a = -r_a(\bar x_{S_a})$ in [%full](statement:fg-gaussian).
