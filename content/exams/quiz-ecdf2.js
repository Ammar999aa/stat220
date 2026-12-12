EXAM({ id: 'quizecdf2', quiz: true, minutes: 45, title: 'Quiz: empirical CDF and plug-in estimators II', summary: 'Second exam-style quiz on Chapter 7: plug-in probabilities with pointwise confidence intervals and the general linear-functional result; paired data with plug-in covariance, correlation, differences and P(Y > X); the plug-in estimator of μ² with its exact bias, delta method, the degenerate case μ = 0 and a bias correction.',
  intro: R`More original exam-style questions on the empirical CDF and plug-in estimators (Chapter 7, with the Chapter 5 tools they rely on), in the style of the instructor's midterms: one setting per exercise and 10 points per part, going from easier to exam level. 45 minutes, paper, simple calculator. Justify every step by name ("by the LLN", "by independence", "by the CMT").

Useful values: $z_{0.025} = 1.96$, $\sqrt{3.84} = 1.960$, $\sqrt{148} = 12.17$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 20, intro: R`(Suggested time: about 12 min.) The lifetimes $X_1,\dots,X_{50}$ (in hours) of 50 light bulbs are iid from an unknown CDF $F$. Of the 50 bulbs, **8** failed by 500 hours and **38** failed by 1000 hours.`, parts: [
    { k: 'a', pts: 10, topic: '7.1', q: R`Compute $\hat F_{50}(500)$ and $\hat F_{50}(1000)$. Give the plug-in estimate of $p = P(X>1000)$, its estimated standard error and an approximate 95% confidence interval for $p$. Then give the plug-in estimate of $q = P(500<X\le1000)$ and its estimated standard error.`,
      h: [R`$P(X>1000) = 1 - F(1000)$: plug in $\hat F_{50}$. Since $n\hat F_n(x)\sim\Bin(n, F(x))$, $\var\{\hat F_n(x)\} = F(x)\{1 - F(x)\}/n$.`, R`$\hat F_n(1000) - \hat F_n(500) = \frac1n\sum_iI(500<X_i\le1000)$ is itself an average of iid Bernoulli($q$) variables.`],
      a: [[R`$\hat F_{50}(500)$`, '8/50'], [R`$\hat F_{50}(1000)$`, '38/50'], [R`$\hat p$`, '12/50'], [R`$\widehat{\text{se}}(\hat p)$`, 'sqrt(0.24*0.76/50)'], ['CI lower', '0.24-1.96*sqrt(0.24*0.76/50)'], ['CI upper', '0.24+1.96*sqrt(0.24*0.76/50)'], [R`$\hat q$`, '30/50'], [R`$\widehat{\text{se}}(\hat q)$`, 'sqrt(0.6*0.4/50)']],
      s: R`**Empirical CDF.** $\hat F_{50}(x)$ is the fraction of observations $\le x$:
$$\hat F_{50}(500) = \frac8{50} = 0.16,\qquad\hat F_{50}(1000) = \frac{38}{50} = 0.76.$$
**Plug-in for $p$.** $p = 1 - F(1000)$, so $\hat p = 1 - \hat F_{50}(1000) = 0.24$ (the 12 bulbs that lasted beyond 1000 h). Since $50\hat F_{50}(1000)\sim\Bin(50, F(1000))$, $\var(\hat p) = \var\{\hat F_{50}(1000)\} = p(1-p)/50$, and plugging in $\hat p$,
$$\widehat{\text{se}}(\hat p) = \sqrt{\frac{0.24\times0.76}{50}} = 0.0604.$$
By the **CLT** (and Slutsky, since $\hat p\xrightarrow{P}p$ by the LLN), an approximate 95% interval is
$$0.24\pm1.96\times0.0604 = 0.24\pm0.118 = [0.122,\ 0.358].$$
**Plug-in for $q$.** $q = F(1000) - F(500)$, so $\hat q = 0.76 - 0.16 = 0.60$ (30 bulbs failed between 500 and 1000 h). Since
$$\hat F_n(1000) - \hat F_n(500) = \frac1n\sum_iI(500<X_i\le1000)$$
is an average of iid $\Ber(q)$ variables, $\var(\hat q) = q(1-q)/n$ and
$$\widehat{\text{se}}(\hat q) = \sqrt{\frac{0.6\times0.4}{50}} = 0.0693.$$
(Check with the covariance formula: $\var\{\hat F(b) - \hat F(a)\} = \frac{F(b)(1-F(b)) + F(a)(1-F(a)) - 2F(a)(1-F(b))}{n}$, which simplifies to $\frac{q(1-q)}n$.)` },
    { k: 'b', pts: 10, topic: '7.2', q: R`A functional $T(F) = \int r(x)\dd F(x)$ is called **linear**. Show that its plug-in estimator is $T(\hat F_n) = \frac1n\sum_{i=1}^nr(X_i)$, that it is unbiased with $\var\{T(\hat F_n)\} = \var\{r(X_1)\}/n$, and that it is consistent (state your assumptions). Which of $p$, $q$ from (a), the mean $\mu$ and the median $F^{-1}(1/2)$ are linear functionals? Give $r$ for each linear one.`,
      h: [R`$\hat F_n$ puts mass $\frac1n$ on each $X_i$. Then use linearity of expectation and independence for the variance.`, R`$P(A) = \E\{I(X\in A)\}$: probabilities are means of indicators. The median is defined through the inverse of $F$.`],
      a: [[R`$\var\{T(\hat F_n)\}$ (use v $=\var\{r(X_1)\}$, n)`, 'v/n', { v: [0.1, 5], n: [1, 50, 'int'] }], [R`$q$ linear?`, { choice: ['Yes', 'No'], v: 0 }], ['median linear?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Plug-in.** $\hat F_n$ is the distribution putting mass $\frac1n$ on each $X_i$, so
$$T(\hat F_n) = \int r(x)\dd\hat F_n(x) = \frac1n\sum_{i=1}^nr(X_i).$$
**Unbiased.** By linearity of expectation and identical distribution, $\E\{T(\hat F_n)\} = \frac1n\sum_i\E\{r(X_i)\} = \E\{r(X_1)\} = T(F)$.

**Variance.** The $r(X_i)$ are **independent** (functions of independent variables), so variances add:
$$\var\{T(\hat F_n)\} = \frac1{n^2}\sum_i\var\{r(X_i)\} = \frac{\var\{r(X_1)\}}n.$$
**Consistent.** $T(\hat F_n)$ is a sample average of iid variables with finite mean $\E|r(X_1)|<\infty$, so by the **weak LLN** $T(\hat F_n)\xrightarrow{P}T(F)$. (With $\var\{r(X_1)\}<\infty$ the CLT gives the normal interval $T(\hat F_n)\pm1.96\,\widehat{\text{se}}$.)

**Which are linear.**
- $p = P(X>1000) = \int I(x>1000)\dd F(x)$: linear, $r(x) = I(x>1000)$.
- $q = \int I(500<x\le1000)\dd F(x)$: linear, $r(x) = I(500<x\le1000)$.
- $\mu = \int x\dd F(x)$: linear, $r(x) = x$.
- The median $\inf\{x: F(x)\ge\frac12\}$ is **not** linear: it is not of the form $\int r\dd F$ (e.g. for $F = \delta_0$, $G = \delta_1$ and the mixture $0.4F + 0.6G$ the median is 1, not $0.4\cdot0 + 0.6\cdot1$).

This explains (a): $\var(\hat p) = \var\{I(X>1000)\}/n = p(1-p)/n$.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 13 min.) Five patients have a symptom score measured before ($X$) and after ($Y$) a treatment. The pairs $(X_i, Y_i)$ are iid from an unknown joint CDF $F$:
$$\begin{array}{c|ccccc}i&1&2&3&4&5\\\hline x_i&1&2&3&4&5\\y_i&2&1&4&3&6\end{array}$$
The plug-in estimate of a functional $T(F)$ is $T(\hat F_n)$, where $\hat F_n$ puts mass $\frac15$ on each **pair**.`, parts: [
    { k: 'a', pts: 10, topic: '7.2', q: R`Compute the plug-in estimates of $\mu_X$, $\mu_Y$, $\sigma_X^2$, $\sigma_Y^2$, the covariance $\sigma_{XY} = \E\{(X - \mu_X)(Y - \mu_Y)\}$ and the correlation $\rho = \sigma_{XY}/(\sigma_X\sigma_Y)$. Does the plug-in correlation differ from the sample correlation computed with $\frac1{n-1}$ everywhere?`,
      h: [R`Plug-in moments are averages with $\frac1n$: $\hat\sigma_{XY} = \frac1n\sum_i(x_i - \bar x)(y_i - \bar y)$.`, R`In $\hat\rho$ the factor $\frac1n$ appears in the numerator and (as $\sqrt{\frac1n\cdot\frac1n}$) in the denominator.`],
      a: [[R`$\hat\mu_Y$`, '3.2'], [R`$\hat\sigma_X^2$`, '2'], [R`$\hat\sigma_Y^2$`, '2.96'], [R`$\hat\sigma_{XY}$`, '2'], [R`$\hat\rho$`, '10/sqrt(148)'], ['differ?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Means.** $\bar x = 15/5 = 3$, $\bar y = 16/5 = 3.2$.

**Deviations.** $x_i - \bar x = -2,-1,0,1,2$ and $y_i - \bar y = -1.2,-2.2,0.8,-0.2,2.8$. Then
$$\sum(x_i - \bar x)^2 = 10,\quad\sum(y_i - \bar y)^2 = 1.44 + 4.84 + 0.64 + 0.04 + 7.84 = 14.8,$$
$$\sum(x_i - \bar x)(y_i - \bar y) = 2.4 + 2.2 + 0 - 0.2 + 5.6 = 10.$$
**Plug-in values** (divide by $n = 5$):
$$\hat\sigma_X^2 = 2,\qquad\hat\sigma_Y^2 = 2.96,\qquad\hat\sigma_{XY} = 2,\qquad\hat\rho = \frac{2}{\sqrt{2\times2.96}} = \frac{10}{\sqrt{10\times14.8}} = \frac{10}{\sqrt{148}} = 0.822.$$
**Same as the sample correlation.** With $\frac1{n-1}$ everywhere, $r = \frac{10/4}{\sqrt{(10/4)(14.8/4)}} = \frac{10}{\sqrt{148}}$: the normalising constant cancels, so $\hat\rho = r$. (The plug-in variances and covariance do differ from the $\frac1{n-1}$ versions, by the factor $\frac{n-1}n$.)` },
    { k: 'b', pts: 10, topic: '7.2', q: R`Let $D = Y - X$ be the change. Compute the plug-in estimates of $\E(D)$ and $\var(D)$, and check that $\widehat{\var}(D) = \hat\sigma_X^2 + \hat\sigma_Y^2 - 2\hat\sigma_{XY}$. Then give the plug-in estimate of $\theta = P(Y>X)$ with its estimated standard error, and the plug-in median of $D$.`,
      h: [R`Compute $d_i = y_i - x_i$ for each pair. $\hat F_n$ puts mass $\frac15$ on each $d_i$.`, R`$\theta = \E\{I(Y>X)\}$ is a linear functional of the joint $F$, so $\hat\theta$ is a proportion with $\var(\hat\theta) = \theta(1-\theta)/n$.`],
      a: [[R`plug-in $\E(D)$`, '0.2'], [R`plug-in $\var(D)$`, '0.96'], [R`$\hat\theta$`, '3/5'], [R`$\widehat{\text{se}}(\hat\theta)$`, 'sqrt(0.6*0.4/5)'], ['plug-in median of D', '1']],
      s: R`**Differences.** $d_i = y_i - x_i = 1,\,-1,\,1,\,-1,\,1$.

**Mean and variance.** $\bar d = \frac15 = 0.2$ (which equals $\bar y - \bar x$, by linearity). The plug-in variance is
$$\frac1n\sum_id_i^2 - \bar d^2 = 1 - 0.04 = 0.96.$$
**Check.** $\hat\sigma_X^2 + \hat\sigma_Y^2 - 2\hat\sigma_{XY} = 2 + 2.96 - 4 = 0.96$. The identity $\var(Y - X) = \var X + \var Y - 2\cov(X,Y)$ holds for **every** distribution, in particular for $\hat F_n$, so the plug-in values must agree.

**$P(Y>X)$.** $\theta = \int\int I(y>x)\dd F(x,y)$ is linear with $r(x,y) = I(y>x)$, so $\hat\theta$ = fraction of pairs with $y_i>x_i$ = 3/5 = 0.6 (patients 1, 3, 5). It is an average of iid Bernoulli($\theta$) variables, so
$$\widehat{\text{se}}(\hat\theta) = \sqrt{\frac{0.6\times0.4}5} = 0.219.$$
With $n = 5$ this is far too small a sample for a normal interval to be trustworthy.

**Median of $D$.** Sorted: $-1,-1,1,1,1$. $\hat F(-1) = \frac25<\frac12$ and $\hat F(1) = 1\ge\frac12$, so the plug-in median is $1$.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 20 min.) Let $X_1,\dots,X_n\iid F$ with mean $\mu$ and finite variance $\sigma^2>0$, and consider the functional
$$\theta = T(F) = \left(\int x\dd F(x)\right)^2 = \mu^2.$$`, parts: [
    { k: 'a', pts: 10, topic: '7.2', q: R`Give the plug-in estimator $\hat\theta_n$. Is $T$ linear? Compute $\E(\hat\theta_n)$ exactly and the bias of $\hat\theta_n$, and show that $\hat\theta_n\xrightarrow{P}\theta$, stating the theorems you use.`,
      h: [R`$\E(W^2) = \var(W) + \{\E(W)\}^2$ for any $W$ with finite variance. Apply it to $W = \bar X_n$.`, R`For consistency: LLN for $\bar X_n$, then the CMT with $g(t) = t^2$.`],
      a: [[R`$T$ linear?`, { choice: ['Yes', 'No'], v: 1 }], [R`bias of $\hat\theta_n$ (use s $=\sigma$, n)`, 's^2/n', { s: [0.5, 3], n: [1, 50, 'int'] }]],
      s: R`**Plug-in.** $\int x\dd\hat F_n(x) = \bar X_n$, so $\hat\theta_n = T(\hat F_n) = \bar X_n^2$.

**Not linear.** $T(F) = \{L(F)\}^2$ with $L(F) = \int x\dd F$ linear, and squaring is not linear: for $F = \delta_0$, $G = \delta_2$, $T(\frac12F + \frac12G) = 1^2 = 1$, while $\frac12T(F) + \frac12T(G) = \frac12(0 + 4) = 2$.

**Exact mean.** By independence $\var(\bar X_n) = \sigma^2/n$, and $\E(\bar X_n) = \mu$, so
$$\E(\hat\theta_n) = \E(\bar X_n^2) = \var(\bar X_n) + \{\E(\bar X_n)\}^2 = \mu^2 + \frac{\sigma^2}n,\qquad\text{bias} = \frac{\sigma^2}n>0.$$
(This is also Jensen's inequality for the convex $t^2$, made exact.)

**Consistency.** By the **weak LLN**, $\bar X_n\xrightarrow{P}\mu$ (iid, finite mean). $g(t) = t^2$ is continuous, so by the **continuous mapping theorem** $\hat\theta_n = g(\bar X_n)\xrightarrow{P}g(\mu) = \mu^2 = \theta$. The bias $\sigma^2/n\to0$, as it must.` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Show that, if $\mu\ne0$,
$$\sqrt n(\hat\theta_n - \theta)\xrightarrow{D}N(0,\ 4\mu^2\sigma^2).$$
What goes wrong with this result when $\mu = 0$? In that case find the limiting distribution of $n\hat\theta_n/\sigma^2$.`,
      h: [R`CLT for $\bar X_n$, then the delta method with $g(t) = t^2$, $g'(t) = 2t$. When is the delta method informative?`, R`If $\mu = 0$, $\sqrt n\bar X_n/\sigma\xrightarrow{D}Z\sim N(0,1)$. Square it (CMT): what is the distribution of $Z^2$?`],
      a: [[R`asymptotic variance (use m $=\mu$, s $=\sigma$)`, '4*m^2*s^2', { m: [0.5, 3], s: [0.5, 3] }], [R`limit of $n\hat\theta_n/\sigma^2$ when $\mu=0$`, { choice: ['N(0, 1)', 'χ²₁', 'point mass at 0', 'Exp(1)'], v: 1 }]],
      s: R`**CLT.** The $X_i$ are iid with finite variance, so $\sqrt n(\bar X_n - \mu)\xrightarrow{D}N(0,\sigma^2)$.

**Delta method.** $g(t) = t^2$ is differentiable with $g'(\mu) = 2\mu\ne0$, so
$$\sqrt n(\hat\theta_n - \theta) = \sqrt n\{g(\bar X_n) - g(\mu)\}\xrightarrow{D}N\big(0,\ g'(\mu)^2\sigma^2\big) = N(0,\ 4\mu^2\sigma^2).$$
**When $\mu = 0$.** Then $g'(0) = 0$ and the limit is $N(0, 0)$, a point mass at 0: the first-order delta method only says $\sqrt n\hat\theta_n\xrightarrow{P}0$, so $\sqrt n$ is the wrong scale. Instead, by the CLT $\sqrt n\bar X_n/\sigma\xrightarrow{D}Z\sim N(0,1)$, and by the **CMT** with $h(t) = t^2$,
$$\frac{n\hat\theta_n}{\sigma^2} = \left(\frac{\sqrt n\bar X_n}{\sigma}\right)^2\xrightarrow{D}Z^2\sim\chi^2_1.$$
So when $\mu = 0$, $\hat\theta_n$ converges at the faster rate $1/n$, with a non-normal (skewed, non-negative) limit.` },
    { k: 'c', pts: 10, topic: '7.2', q: R`Show that $\tilde\theta_n = \bar X_n^2 - S^2/n$ is unbiased for $\theta$, where $S^2 = \frac1{n-1}\sum_i(X_i - \bar X_n)^2$. Can $\tilde\theta_n$ be negative? A sample of size $n = 25$ gives $\sum_ix_i = 75$ and $\sum_i(x_i - \bar x)^2 = 96$: compute $\hat\theta_n$, $\tilde\theta_n$, the plug-in standard error of $\hat\theta_n$ from (b) and an approximate 95% confidence interval for $\theta$.`,
      h: [R`$\E(S^2) = \sigma^2$. Combine with (a).`, R`Plug-in standard error: replace $\mu$, $\sigma$ in $\sqrt{4\mu^2\sigma^2/n}$ by $\bar x$ and $\hat\sigma = \sqrt{\frac1n\sum(x_i - \bar x)^2}$.`],
      a: [[R`$\hat\theta_n$`, '9'], [R`$\tilde\theta_n$`, '9-4/25'], [R`$\widehat{\text{se}}(\hat\theta_n)$`, '2*3*sqrt(3.84)/5'], ['CI lower', '9-1.96*2*3*sqrt(3.84)/5'], ['CI upper', '9+1.96*2*3*sqrt(3.84)/5']],
      s: R`**Unbiased.** $\E(S^2) = \sigma^2$, so by (a) and linearity
$$\E(\tilde\theta_n) = \mu^2 + \frac{\sigma^2}n - \frac{\sigma^2}n = \mu^2 = \theta.$$
**Negative values.** Yes: e.g. if $\bar x = 0$ and the data are not all equal, $\tilde\theta_n = -S^2/n<0$, even though $\theta = \mu^2\ge0$. Removing the bias costs the natural range of the parameter (one would use $\max(\tilde\theta_n, 0)$ in practice, which is biased again).

**Numbers.** $\bar x = 75/25 = 3$, so $\hat\theta_n = 9$. $S^2 = 96/24 = 4$, so $\tilde\theta_n = 9 - 4/25 = 8.84$.

**Standard error.** The plug-in variance is $\hat\sigma^2 = 96/25 = 3.84$, $\hat\sigma = 1.960$. From (b), $\var(\hat\theta_n)\approx4\mu^2\sigma^2/n$, so
$$\widehat{\text{se}}(\hat\theta_n) = \frac{2|\bar x|\hat\sigma}{\sqrt n} = \frac{2\times3\times1.960}{5} = 2.352.$$
**Interval.** By (b) and Slutsky (with $\bar x\xrightarrow{P}\mu$, $\hat\sigma\xrightarrow{P}\sigma$),
$$9\pm1.96\times2.352 = 9\pm4.609 = [4.39,\ 13.61].$$
The bias correction ($0.16$) is tiny compared with the standard error ($2.35$), as is typical: the bias is $O(1/n)$ while the standard error is $O(1/\sqrt n)$.` },
  ] },
]);
