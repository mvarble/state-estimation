---
type: statement
kind: example
title: Pose graphs and landmark SLAM
---

In *landmark SLAM*, the variables are robot poses $x_0, \dots, x_N$ and landmark positions $\ell_1, \dots, \ell_L$. The factors are a prior on $x_0$, an *odometry factor* with scope $\{x_{k-1}, x_k\}$ for each step, and a *landmark factor* with scope $\{x_k, \ell_j\}$ for each sighting of landmark $j$ at time $k$. In a *pose graph*, the landmarks have been eliminated or were never modelled, and the factors are the prior, the odometry factors and *loop-closure factors* with scope $\{x_j, x_k\}$, $j < k - 1$, each a measurement of the relative pose between two times at which the robot recognised the same place. In both, the Markov graph is the trajectory's chain together with the extra edges, and the Jacobian has two nonzero blocks in each block row.
