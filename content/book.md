---
title: State Estimation
subtitle: Gaussian inference, least squares, filtering, factor graphs and Lie groups, with the numerical linear algebra underneath
parts:
    - title: Inference with Gaussians
      chapters: [estimation-problem, gaussian-vectors, linear-least-squares, numerical-least-squares, rank-deficiency]
    - title: Time
      chapters: [state-space-models, batch-estimation, kalman-filter, smoothing, square-root-estimation]
    - title: Nonlinear models
      chapters: [nonlinear-least-squares, nonlinear-filters, consistency]
    - title: Sparsity
      chapters: [factor-graphs, elimination, bayes-trees]
    - title: Lie groups
      chapters: [lie-groups, uncertainty-on-groups, estimation-on-groups]
    - title: Gauge
      chapters: [gauge]
appendices: [notation, dictionary]
---

This book is about one question, asked over and over in different settings.
An uncertain quantity, the *state*, cannot be observed directly.
What it can be related to are noisy measurements, through a known probabilistic model.
What should be believed about the state once the measurements are in, and how is that belief computed, accurately and quickly, when the state has thousands of components and the measurements keep arriving?
The subject that answers this is called *state estimation*.
Its central objects are the Kalman filter, smoothers, nonlinear least squares, factor graphs, and estimation on Lie groups.
In practice it is usually met as a collection of algorithms, each described in its own vocabulary and its own notation.
The aim here is to present it as a single body of mathematics, carefully enough that every algorithm can be seen to compute something precisely stated.

## What the reader is assumed to know

The book is written for a reader with the coursework of a doctoral student in mathematics.
Measure-theoretic probability is assumed throughout: probability spaces, random variables as measurable maps, laws, the Radon–Nikodym theorem and densities, conditional expectation and regular conditional distributions, independence, and the standard convergence theorems.
Linear algebra is assumed in full: the spectral theorem, the singular value decomposition, positive-definite matrices, orthogonal projections, and the elementary facts about determinants and block matrices.
So are real analysis and point-set topology, and the language of smooth manifolds and matrix Lie groups at the level of a first graduate course.
None of these is reviewed.
Where a theorem from them is used, it is named.

What the reader is *not* assumed to know is statistics or the estimation literature.
Estimators, the Fisher information, the Cramér–Rao bound, consistency of a filter and similar notions are developed from the beginning.
Numerical linear algebra is not assumed either.
The QR and Cholesky factorisations, conditioning, rank-revealing factorisations and sparse elimination are treated in detail, because the algorithms of state estimation are, almost without exception, these factorisations applied to particular matrices, and knowing which factorisation is being computed is most of what it means to understand an estimator.

## What the book does

[](chap:estimation-problem) sets up the probabilistic framework and fixes the notation.
Part I develops inference for Gaussian models and its equivalence with linear least squares, together with the numerical methods for least squares and the rank-deficient case.
Part II introduces time: state-space models, batch estimation over a trajectory, the Kalman filter and its square-root forms, smoothing, and marginalisation.
Part III treats nonlinear models: Gauss–Newton and its relatives, the extended and unscented Kalman filters, and the questions of consistency and observability that nonlinearity raises.
Part IV treats sparsity through factor graphs, the elimination algorithm and its orderings, and Bayes trees with their incremental updates.
Part V develops estimation when the state lives on a Lie group: coordinates and Jacobians, Gaussian uncertainty on a group, and Gauss–Newton and Kalman filtering on groups, including invariant filters.
Part VI explains gauge freedom: what changes and what does not when a problem's solution is determined only up to a group of symmetries.
[](chap:notation) lists the notation and [](chap:dictionary) is a dictionary between the vocabulary of state estimation and that of probability and optimisation.

Throughout, the vocabulary particular to estimation is introduced only when it is needed, and it is always set beside the corresponding notion from probability or optimisation.
A “belief” is a conditional law.
“Information” is an inverse covariance.
“Marginalising out a state” is integrating a density over some of its arguments, which for Gaussians is a Schur complement.
“Elimination” is a step of a matrix factorisation.

## Notation, in brief

The conventions are fixed in [](chap:estimation-problem) and listed in [](chap:notation).
Two are worth stating at the outset.
First, for each letter there is a family of typefaces: $\bbX$ is a measurable space with σ-algebra $\scrX$, $x \in \bbX$ is a point of it, and $\bfx : \Omega \to \bbX$ is an uncertain quantity, a measurable map on the underlying probability space $(\Omega, \scrF, \rmP)$.
Second, functions are never named by their arguments.
The density of $\bfx$ is a function $p_{\bfx}$, its value at $x$ is $p_{\bfx}(x)$, and a conditional density of $\bfx$ given $\bfy$ is a function $p_{\bfx \mid \bfy}$ of two arguments, evaluated as $p_{\bfx \mid \bfy}(x \mid y)$.
The common abbreviation in which $p(x)$ and $p(y)$ denote different functions is never used.

## How the numbering works

Chapters are numbered $1, 2, \dots$, and appendices are lettered.
Each chapter is divided into sections, numbered $c.s$ within chapter $c$.
Inside a section, the displayed equations that are referred to and the formal statements (definitions, theorems, lemmas, propositions, corollaries, remarks, examples) share a single counter.
So “Theorem 2.3.4” is the fourth numbered item of the third section of the second chapter, and the equation after it is “(2.3.5)”.
References to sections are written with a section sign, as in “§2.3”.

## Sources

The book draws on a small number of texts, cited where they are used.
The closest single treatment of the subject is Barfoot's *State Estimation for Robotics* [](cite:barfoot2024).
The factor-graph view is that of Dellaert and Kaess [](cite:dellaert2017).
Numerical linear algebra follows Golub and Van Loan [](cite:golub2013), with Trefethen and Bau [](cite:trefethen1997) for a gentler account and Björck [](cite:bjorck1996) for least squares in depth.
The square-root methods are Bierman's [](cite:bierman1977).
The micro Lie theory of Solà, Deray and Atchuthan [](cite:sola2018) underlies Part V. Gauge freedom follows Triggs, McLauchlan, Hartley and Fitzgibbon [](cite:triggs2000).
The analysis of filter consistency is from the work of Huang, Mourikis and Roumeliotis [](cite:huang2008) [](cite:huang2009) [](cite:huang2010).
