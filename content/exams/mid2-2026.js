EXAM({ id: 'mid2y2026', title: 'Midterm 2 — Fall 2026 (real exam)', summary: 'This year\'s actual Midterm 2: LLN, CLT, delta method and CMT for a Poisson estimate of P(X = 0); exact and bootstrap distribution of the empirical CDF at a point; MoM, MLE, exact bias and MSE for Beta(θ, 1).',
  minutes: 80, original: true,
  intro: R`November 25, 2026. 80 minutes (08:30–09:50). Two double-sided A4 sheets of handwritten formulae (no photocopies) and a simple calculator were allowed. Points: 40 / 30 / 30. Solutions follow the instructor's own handwritten solutions (Raphaël Huser), with his justification labels kept ("Law of Large Numbers", "linearity of $\E(\cdot)$", "independence", "Law of Total Probability", "Continuous Mapping Theorem", "score equation", ...). His suggested time budget was about **25 min / 15 min / 20 min** for Exercises 1 / 2 / 3, which leaves 20 minutes to check.

**What it tells you about the final:**
<ol>
<li>**Chapter 5 tools are examined directly**, not only as justification: Exercise 1 asks you to *state* the LLN and CLT with their assumptions, apply the delta method and the CMT, and answer the classic "does $\xrightarrow{P}$ imply $\xrightarrow{D}$, and the converse?" question with the counterexample $W_n = (-1)^nZ$. Learn the exact statements (iid, finite mean, finite variance, $g'\ne0$, $g$ continuous).</li>
<li>**Chapters 7–8 come back as exact computations**: $n\hat F_n(x_0)\sim\Bin(n, F(x_0))$, and conditional on the data the bootstrap count is $\Bin(n,\hat p_n)$. Indicator = Bernoulli is the key trick.</li>
<li>**Chapter 9 is the usual MoM + MLE pair**, plus an **exact** bias/MSE computation using a given Gamma identity (a change of variables $-\log X\sim$ Exp with rate $\theta$). Expect the final to combine Chapter 9 with Chapter 10 (tests, Wald, LRT) in the same way.</li>
</ol>
Compare with last year's paper (Midterm 2, Fall 2025): both are 3 exercises of 10-point parts, every step labelled.` }, [
  { k: '1', pts: 40, intro: R`(Suggested time: about 25 min.) Let $X_1,\dots,X_n\iid\Pois(\lambda)$, with $\lambda>0$. Write $\bar X_n = n^{-1}\sum_{i=1}^nX_i$, and consider estimating $q = P(X_1 = 0) = e^{-\lambda}$ by $\hat q_n = e^{-\bar X_n}$.`, parts: [
    { k: 'a', pts: 10, topic: '5.3', q: R`Use the law of large numbers and the central limit theorem to establish
$$\bar X_n\xrightarrow{P}\lambda,\qquad\sqrt n(\bar X_n - \lambda)\xrightarrow{D}N(0,\lambda).$$
State briefly the main assumptions needed for these results.`,
      h: [R`State each theorem in general first ("if $X_1, X_2,\dots$ is a sequence of iid random variables with finite mean $\mu$ ..."), then check the assumptions for the Poisson.`, R`For $\Pois(\lambda)$: $\E(X_1) = \lambda$ and $\var(X_1) = \lambda$, both finite.`],
      a: [[R`avar of $\sqrt n(\bar X_n-\lambda)$ (use lambda)`, 'lambda', { lambda: [0.2, 5] }]],
      s: R`**Law of Large Numbers.** If $X_1, X_2,\dots$ is a sequence of iid random variables with finite mean $\mu = \E(X_1)<\infty$, then
$$\bar X_n = \frac1n\sum_{i=1}^nX_i\xrightarrow{P}\mu,\quad\text{as }n\to\infty.$$
Here, with $X_i\iid\Pois(\lambda)$, one has $\E(X_1) = \lambda<\infty$. So $\bar X_n\xrightarrow{P}\lambda$, as $n\to\infty$.

**Central Limit Theorem.** If $X_1, X_2,\dots$ is a sequence of iid random variables with finite mean $\mu = \E(X_1)<\infty$ and finite variance $\sigma^2 = \var(X_1)<\infty$, then
$$\frac{\bar X_n - \mu}{\sqrt{\sigma^2/n}}\xrightarrow{D}N(0,1),\quad\text{as }n\to\infty.$$
Here, with $X_i\iid\Pois(\lambda)$, one has $\mu = \E(X_1) = \lambda<\infty$ and $\sigma^2 = \var(X_1) = \lambda<\infty$. So
$$\frac{\bar X_n - \lambda}{\sqrt{\lambda/n}}\xrightarrow{D}N(0,1)\iff\sqrt n(\bar X_n - \lambda)\xrightarrow{D}N(0,\lambda),\quad\text{as }n\to\infty.$$
**Main assumptions:** independence, identical distribution, finite mean (LLN), and in addition finite variance (CLT).` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Apply the delta method to find the limiting distribution of $\sqrt n(\hat q_n - q)$.`,
      h: [R`Write $\hat q_n = g(\bar X_n)$ with $g(x) = e^{-x}$. What is $g'(\lambda)$? Is it nonzero?`, R`Delta method: if $\sqrt n(\bar X_n - \lambda)\xrightarrow{D}N(0,\sigma^2)$ and $g'(\lambda)\ne0$, then $\sqrt n(g(\bar X_n) - g(\lambda))\xrightarrow{D}N(0,\sigma^2g'(\lambda)^2)$.`],
      a: [[R`avar of $\sqrt n(\hat q_n-q)$ (use lambda)`, 'lambda*exp(-2*lambda)', { lambda: [0.2, 5] }]],
      s: R`$\hat q_n = e^{-\bar X_n} := g(\bar X_n)$ with $g(x) = e^{-x}$.

We know from (a) that $\sqrt n(\bar X_n - \lambda)\xrightarrow{D}N(0,\lambda)$, as $n\to\infty$.

Furthermore, $g'(x) = -e^{-x}$, so $g'(\lambda) = -e^{-\lambda}\ne0$.

Therefore, from the **delta method**, we get
$$\sqrt n\big(g(\bar X_n) - g(\lambda)\big)\xrightarrow{D}N\big(0, \lambda|g'(\lambda)|^2\big).$$
That is, with $\hat q_n = g(\bar X_n)$ and $q = g(\lambda) = e^{-\lambda}$,
$$\sqrt n(\hat q_n - q)\xrightarrow{D}N\big(0, \lambda e^{-2\lambda}\big),\quad n\to\infty.$$` },
    { k: 'c', pts: 10, topic: '5.4', q: R`Show that $\hat q_n\xrightarrow{P}q$.`,
      h: [R`You already have $\bar X_n\xrightarrow{P}\lambda$ from (a). Which theorem pushes convergence in probability through a continuous function?`],
      s: R`$\hat q_n = e^{-\bar X_n} := g(\bar X_n)$, with $g(x) = e^{-x}$.

From (a), we know that $\bar X_n\xrightarrow{P}\lambda$. Furthermore, the function $g(x) = e^{-x}$ is continuous in $x$.

Therefore, by the **Continuous Mapping Theorem**, we get
$$\hat q_n = g(\bar X_n)\xrightarrow{P}g(\lambda) = e^{-\lambda} = q,\quad n\to\infty.$$
(Alternative: (b) gives $\hat q_n - q = O_P(n^{-1/2})$, which also implies consistency, but the CMT argument is the one expected.)` },
    { k: 'd', pts: 10, topic: '5.1', q: R`Does convergence in probability always imply convergence in distribution (Yes/No)? Does the converse always hold? To justify your answer, consider $Z\sim N(0,1)$ and $W_n = (-1)^nZ$, and check whether or not $W_n\xrightarrow{D}Z$ and $W_n\xrightarrow{P}Z$.`,
      h: [R`$-Z$ has the same distribution as $Z$ (symmetry of $N(0,1)$). So what is the distribution of $W_n$ for every $n$?`, R`For convergence in probability, look at $P(|W_n - Z|>\varepsilon)$ separately for $n$ even ($W_n - Z = 0$) and $n$ odd ($W_n - Z = -2Z$).`],
      a: [[R`$\xrightarrow{P}$ implies $\xrightarrow{D}$?`, { choice: ['Yes, always', 'No'], v: 0 }], [R`$\xrightarrow{D}$ implies $\xrightarrow{P}$?`, { choice: ['Yes, always', 'No, only when the limit is a constant (point mass)'], v: 1 }]],
      s: R`**YES**, convergence in probability **always** implies convergence in distribution.

The converse does **NOT** hold in general. It holds only if the limit has a (degenerate) point mass distribution (i.e., if it is constant).

For example, let $Z\sim N(0,1)$ and $W_n = (-1)^nZ$. Since the $N(0,1)$ distribution is symmetric about 0, $W_n\overset{D}{=}Z$ for all $n\in\N$. Thus, trivially, $W_n\xrightarrow{D}Z$ as $n\to\infty$.

However, for any $\varepsilon>0$,
$$P(|W_n - Z|>\varepsilon) = P\big(|(-1)^nZ - Z|>\varepsilon\big) = \begin{cases}0, & n\text{ even},\\ P(|2Z|>\varepsilon), & n\text{ odd}\end{cases} = \begin{cases}0, & n\text{ even},\\ P(|Z|>\varepsilon/2), & n\text{ odd}\end{cases} = \begin{cases}0, & n\text{ even},\\ 2\Phi(-\varepsilon/2), & n\text{ odd},\end{cases}$$
where $\Phi(\cdot)$ is the $N(0,1)$ CDF. The odd terms stay at $2\Phi(-\varepsilon/2)>0$, so $P(|W_n - Z|>\varepsilon)\not\to0$ as $n\to\infty$, and so $W_n\not\xrightarrow{P}Z$. ∎` },
  ] },
  { k: '2', pts: 30, intro: R`(Suggested time: about 15 min.) Let $X_1,\dots,X_n\iid F$, for an unknown CDF $F$. Fix $x_0$ and suppose $p = F(x_0)\in(0,1)$. The empirical CDF and the corresponding estimate of $p$ are, respectively,
$$\hat F_n(x) = \frac1n\sum_{i=1}^nI(X_i\le x),\qquad\hat p_n = \hat F_n(x_0).$$
A nonparametric bootstrap sample $X_1^*,\dots,X_n^*$ is drawn independently, with replacement, from the observed data. Let $\hat p_n^* = n^{-1}\sum_{i=1}^nI(X_i^*\le x_0)$.`, parts: [
    { k: 'a', pts: 10, topic: '7.1', q: R`Determine the exact distribution of $n\hat p_n$, and derive $\E(\hat p_n)$ and $\var(\hat p_n)$. Is $\hat p_n$ biased for estimating $p$?`,
      h: [R`$n\hat p_n = \sum_iI(X_i\le x_0)$. Each indicator takes value 1 with probability $F(x_0)$: what distribution is that? What about a sum of $n$ independent ones?`, R`Then linearity of $\E$ and independence for the variance.`],
      a: [[R`$\var(\hat p_n)$ (use p, n)`, 'p*(1-p)/n', { p: [0.05, 0.95], n: [1, 100, 'int'] }], [R`bias of $\hat p_n$`, '0']],
      s: R`$n\hat p_n = n\hat F_n(x_0) = \sum_{i=1}^nI(X_i\le x_0)$.

We know that all indicators $I(X_i\le x_0)$ are independent and take value 1 with probability $p = P(X_i\le x_0) = F(x_0)$, and value 0 with probability $1 - p$. Therefore $I(X_i\le x_0)\iid\Ber(F(x_0))$, and so
$$n\hat p_n = \sum_{i=1}^nI(X_i\le x_0)\sim\Bin\big(n, F(x_0)\big).$$
**Mean:**
$$\E(\hat p_n) = \E\Big(\frac1n\sum_{i=1}^nI(X_i\le x_0)\Big) \overset{\text{linearity of }\E(\cdot)}{=} \frac1n\sum_{i=1}^n\E\big(I(X_i\le x_0)\big) = \frac1n\sum_{i=1}^nF(x_0) = F(x_0) = p.$$
**Variance:**
$$\var(\hat p_n) = \var\Big(\frac1n\sum_{i=1}^nI(X_i\le x_0)\Big) \overset{\text{independence of }I(X_i\le x_0)}{=} \frac1{n^2}\sum_{i=1}^n\var\big(I(X_i\le x_0)\big) \overset{I(X_i\le x_0)\sim\Ber(F(x_0))}{=} \frac1{n^2}\sum_{i=1}^nF(x_0)\big[1 - F(x_0)\big] = \frac{F(x_0)[1 - F(x_0)]}n = \frac{p(1-p)}n.$$
**Bias:** $\operatorname{bias}(\hat p_n) = \E(\hat p_n) - p = p - p = 0\Rightarrow\hat p_n$ is **unbiased**.` },
    { k: 'b', pts: 10, topic: '8.1', q: R`Conditional on the observations $X_1,\dots,X_n$, show that the distribution of $n\hat p_n^*$ is $\Bin(n,\hat p_n)$, and deduce the conditional expectation and variance of $\hat p_n^*$.`,
      h: [R`Conditional on the data, each $X_i^*$ is drawn uniformly from $\{X_1,\dots,X_n\}$: $P(X_i^* = X_j\mid X_1,\dots,X_n) = 1/n$.`, R`Compute $P^*(X_i^*\le x_0)$ with the Law of Total Probability over which $X_j$ was drawn. Then repeat (a) with $\hat p_n$ in place of $p$.`],
      a: [[R`$\var^*(\hat p_n^*)$ (use ph = $\hat p_n$, n)`, 'ph*(1-ph)/n', { ph: [0.05, 0.95], n: [1, 100, 'int'] }]],
      s: R`$\hat p_n^* = \frac1n\sum_{i=1}^nI(X_i^*\le x_0)$, where $X_i^*\mid\{X_1,\dots,X_n\}\overset{\text{ind}}{\sim}\Unif\{X_1,\dots,X_n\}$. (That is: $P(X_i^* = X_j\mid\{X_1,\dots,X_n\}) = \frac1n$.)

Conditional on $\{X_1,\dots,X_n\}$,
$$P^*(X_i^*\le x_0) \overset{\text{Law of Total Probability}}{=} \sum_{j=1}^nP^*(X_i^*\le x_0\mid X_i^* = X_j)\,P^*(X_i^* = X_j) = \sum_{j=1}^nI(X_j\le x_0)\cdot\frac1n = \hat p_n.$$
This implies that $I(X_i^*\le x_0)\mid\{X_1,\dots,X_n\}\overset{\text{ind}}{\sim}\Ber(\hat p_n)$, and so (conditional on $\{X_1,\dots,X_n\}$)
$$n\hat p_n^* = \sum_{i=1}^nI(X_i^*\le x_0)\sim\Bin(n,\hat p_n).$$
Therefore, the conditional mean and variance are
$$\E^*(n\hat p_n^*) = n\hat p_n\iff\E^*(\hat p_n^*) = \hat p_n,\qquad\var^*(n\hat p_n^*) = n\hat p_n(1 - \hat p_n)\iff\var^*(\hat p_n^*) = \frac{\hat p_n(1-\hat p_n)}n.$$` },
    { k: 'c', pts: 10, topic: '8.1', q: R`Show that the bootstrap variance consistently estimates the true variance, in the sense that
$$\frac{\var^*(\hat p_n^*)}{\var(\hat p_n)}\xrightarrow{P}1,\qquad n\to\infty,$$
where $\var^*$ denotes variance conditional on the original data.`,
      h: [R`Take the ratio of the two formulas from (a) and (b): the $1/n$ cancels.`, R`$\hat p_n\xrightarrow{P}p$ by the LLN; then the CMT with $x\mapsto x(1-x)$.`],
      s: R`From (a) and (b),
$$\frac{\var^*(\hat p_n^*)}{\var(\hat p_n)} = \frac{\hat p_n(1 - \hat p_n)/n}{p(1-p)/n} = \frac{\hat p_n(1 - \hat p_n)}{p(1-p)}\xrightarrow[n\to\infty]{P}1,$$
because $\hat p_n\xrightarrow{P}p$ (**law of large numbers**: $\hat p_n$ is an average of iid $\Ber(p)$ indicators), such that $\hat p_n(1 - \hat p_n)\xrightarrow{P}p(1-p)$ (**continuous mapping theorem** with $x\mapsto x(1-x)$; then divide by the constant $p(1-p)\ne0$, since $p\in(0,1)$). ∎` },
  ] },
  { k: '3', pts: 30, intro: R`(Suggested time: about 20 min.) Let $X_1,\dots,X_n\iid\Bet(\theta,1)$, with $\theta>0$ and $n\ge3$, where the density is
$$f(x;\theta) = \theta x^{\theta-1},\qquad0<x<1.$$
Write $\bar X_n = n^{-1}\sum_{i=1}^nX_i$.`, parts: [
    { k: 'a', pts: 10, topic: '9.1', q: R`Compute $\E(X_1)$ and use the first theoretical moment to derive the method-of-moments estimator $\hat\theta_{\text{MOM}}$.`,
      h: [R`$\E(X_1) = \int_0^1x\,\theta x^{\theta-1}\dd x = \int_0^1\theta x^\theta\dd x$.`, R`Set $\frac{\hat\theta}{\hat\theta + 1} = \bar X_n$ and solve for $\hat\theta$.`],
      a: [[R`$\E(X_1)$ (use theta)`, 'theta/(theta+1)', { theta: [0.2, 5] }], [R`$\hat\theta_{\text{MOM}}$ (use xbar)`, 'xbar/(1-xbar)', { xbar: [0.05, 0.95] }]],
      s: R`$$\E(X_1) = \int_0^1x\,\theta x^{\theta-1}\dd x = \int_0^1\theta x^\theta\dd x = \left[\frac\theta{\theta+1}x^{\theta+1}\right]_0^1 = \frac\theta{\theta+1}.$$
Set
$$\frac{\hat\theta_{\text{MOM}}}{\hat\theta_{\text{MOM}} + 1} = \frac1n\sum_{i=1}^nX_i = \bar X_n\iff\hat\theta_{\text{MOM}} = \bar X_n\hat\theta_{\text{MOM}} + \bar X_n\iff\hat\theta_{\text{MOM}}(1 - \bar X_n) = \bar X_n\iff\hat\theta_{\text{MOM}} = \frac{\bar X_n}{1 - \bar X_n}.$$
(Well defined since $0<\bar X_n<1$.)` },
    { k: 'b', pts: 10, topic: '9.2', q: R`Write down the likelihood and derive the maximum likelihood estimator $\hat\theta_{\text{ML}}$. Explain why it is the unique maximizer.`,
      h: [R`$L(\theta) = \prod_i\theta X_i^{\theta-1} = \theta^n\big(\prod_iX_i\big)^{\theta-1}$. Take logs: the product becomes $\sum_i\log X_i$.`, R`Unique maximizer: compute $\ell''(\theta)$. A strictly concave function has at most one stationary point, and it is the global max.`],
      a: [[R`$\hat\theta_{\text{ML}}$ (use n and s $=\sum_i\log X_i$)`, '-n/s', { n: [1, 50, 'int'], s: [-40, -0.5] }]],
      s: R`**Likelihood:**
$$L(\theta) = \prod_{i=1}^nf(X_i;\theta) = \prod_{i=1}^n\theta X_i^{\theta-1} = \theta^n\Big(\prod_{i=1}^nX_i\Big)^{\theta-1}.$$
**Log-likelihood:**
$$\ell(\theta) = \log\big(L(\theta)\big) = n\log\theta + (\theta - 1)\sum_{i=1}^n\log(X_i).$$
**Score:**
$$\ell'(\theta) = \frac n\theta + \sum_{i=1}^n\log(X_i).$$
**Score equation:**
$$\ell'(\hat\theta_{\text{ML}}) = 0\iff\frac n{\hat\theta_{\text{ML}}} + \sum_{i=1}^n\log(X_i) = 0\iff\frac n{\hat\theta_{\text{ML}}} = -\sum_{i=1}^n\log(X_i)\iff\hat\theta_{\text{ML}} = -\frac n{\sum_{i=1}^n\log(X_i)}.$$
(Positive, because $0<X_i<1$ makes every $\log X_i<0$.)

We have that $\ell''(\theta) = -\frac n{\theta^2}<0$, so $\ell(\theta)$ is **concave** and $\hat\theta_{\text{ML}}$ is thus the **unique maximizer**.` },
    { k: 'c', pts: 10, topic: '6.2', q: R`Find the *exact bias* and *mean squared error* (MSE) of $\hat\theta_{\text{ML}}$.
<br>*Hints:* Show that $Y_i = -\log X_i$ has an exponential distribution with rate $\theta$, so that $S_n = \sum_{i=1}^nY_i\sim\Gam(n,\text{rate} = \theta)$. You may use without proof the identities
$$\E(S_n^{-1}) = \frac\theta{n-1},\qquad\E(S_n^{-2}) = \frac{\theta^2}{(n-1)(n-2)}.$$`,
      h: [R`CDF of $-\log X_i$: $P(-\log X_i\le x) = P(X_i\ge e^{-x}) = \int_{e^{-x}}^1\theta t^{\theta-1}\dd t$.`, R`$\hat\theta_{\text{ML}} = n/S_n$. So $\E(\hat\theta_{\text{ML}}) = n\E(S_n^{-1})$ and $\E(\hat\theta_{\text{ML}}^2) = n^2\E(S_n^{-2})$.`, R`$\text{MSE} = \var + \text{bias}^2$, and $n^2 + n - 2 = (n+2)(n-1)$.`],
      a: [[R`bias (use theta, n)`, 'theta/(n-1)', { theta: [0.2, 5], n: [3, 50, 'int'] }], [R`$\var(\hat\theta_{\text{ML}})$`, 'n^2*theta^2/((n-1)^2*(n-2))', { theta: [0.2, 5], n: [3, 50, 'int'] }], ['MSE', 'theta^2*(n+2)/((n-1)*(n-2))', { theta: [0.2, 5], n: [3, 50, 'int'] }]],
      s: R`**First, note that** for $x>0$,
$$P(-\log X_i\le x) = P(X_i\ge e^{-x}) = \int_{e^{-x}}^1\theta t^{\theta-1}\dd t = \big[t^\theta\big]_{e^{-x}}^1 = 1 - e^{-\theta x},\quad x>0.$$
So $-\log X_i\iid\Exp(\text{rate} = \theta)$ (in the course's scale notation, $\Exp(1/\theta)$). This implies, using the hint, that $-\sum_{i=1}^n\log X_i\sim\Gam(n,\text{rate} = \theta)$, and that (for $n\ge3$)
$$\E\Big(\Big(-\sum_{i=1}^n\log X_i\Big)^{-1}\Big) = \frac\theta{n-1}\quad\text{and}\quad\E\Big(\Big(-\sum_{i=1}^n\log X_i\Big)^{-2}\Big) = \frac{\theta^2}{(n-1)(n-2)}.$$
**Bias.** Now, from (b),
$$\E(\hat\theta_{\text{ML}}) = \E\Big(-\frac n{\sum_i\log(X_i)}\Big) = n\,\E\Big(\Big(-\sum_i\log X_i\Big)^{-1}\Big) = \frac{n\theta}{n-1}.$$
So
$$\operatorname{bias}(\hat\theta_{\text{ML}}) = \E(\hat\theta_{\text{ML}}) - \theta = \frac{n\theta}{n-1} - \theta = \frac{n\theta - n\theta + \theta}{n-1} = \frac\theta{n-1}.$$
**Variance.** Further,
$$\E(\hat\theta_{\text{ML}}^2) = \E\Big(\Big(-\frac n{\sum_i\log X_i}\Big)^2\Big) = n^2\,\E\Big(\Big(-\sum_i\log X_i\Big)^{-2}\Big) = \frac{n^2\theta^2}{(n-1)(n-2)}.$$
So
$$\var(\hat\theta_{\text{ML}}) = \E(\hat\theta_{\text{ML}}^2) - \E(\hat\theta_{\text{ML}})^2 = \frac{n^2\theta^2}{(n-1)(n-2)} - \frac{n^2\theta^2}{(n-1)^2} = \frac{n^3\theta^2 - n^2\theta^2 - n^3\theta^2 + 2n^2\theta^2}{(n-1)^2(n-2)} = \frac{n^2\theta^2}{(n-1)^2(n-2)}.$$
**MSE.** Finally,
$$\begin{aligned}\text{MSE}(\hat\theta_{\text{ML}}) &= \var(\hat\theta_{\text{ML}}) + \operatorname{bias}(\hat\theta_{\text{ML}})^2 = \frac{n^2\theta^2}{(n-1)^2(n-2)} + \frac{\theta^2}{(n-1)^2} = \frac{n^2\theta^2 + n\theta^2 - 2\theta^2}{(n-1)^2(n-2)}\\
&= \frac{\theta^2(n^2 + n - 2)}{(n-1)^2(n-2)} = \frac{\theta^2(n+2)(n-1)}{(n-1)^2(n-2)} = \frac{\theta^2(n+2)}{(n-1)(n-2)}.\end{aligned}$$
(Sanity check: both bias and MSE $\to0$, consistent with the MLE being consistent; for large $n$, $\text{MSE}\approx\theta^2/n = 1/I_n(\theta)$, the Cramér–Rao bound.)` },
  ] },
]);
