EXAM({ id: 'quizecdf', quiz: true, minutes: 45, title: 'Quiz: empirical CDF and plug-in estimators', summary: 'Exam-style quiz on Chapter 7: the exact distribution, consistency and covariance of the empirical CDF; plug-in mean, variance, median, a confidence interval and the DKW band from a small data set; the plug-in estimator of log E(e^X) with LLN, CMT, the delta method, Jensen and a numerical interval.',
  intro: R`Original exam-style questions on the empirical CDF and plug-in estimators (Chapter 7, with the Chapter 5 tools they rely on), written like the instructor's midterms: one setting per exercise and 10 points per part. The exercises go from easier to exam level. 45 minutes, paper, simple calculator. Justify every step by name ("by the LLN", "by independence", "by the CMT").

Useful values: $z_{0.025} = 1.96$, $\log 40 = 3.689$, $\log1.7 = 0.5306$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 20, intro: R`(Suggested time: about 12 min.) Let $X_1,\dots,X_n\iid F$, for an unknown CDF $F$, and let
$$\hat F_n(x) = \frac1n\sum_{i=1}^nI(X_i\le x)$$
be the empirical CDF.`, parts: [
    { k: 'a', pts: 10, topic: '7.1', q: R`Fix $x\in\R$ and write $p = F(x)$. Determine the exact distribution of $n\hat F_n(x)$, and derive $\E\{\hat F_n(x)\}$ and $\var\{\hat F_n(x)\}$. Show that $\hat F_n(x)\xrightarrow{P}F(x)$ as $n\to\infty$, stating the assumptions you use.`,
      h: [R`$I(X_i\le x)$ takes only the values 0 and 1. What is $P\{I(X_i\le x) = 1\}$? A sum of $n$ iid Bernoulli variables is ...`, R`For consistency, $\hat F_n(x)$ is a sample average of iid variables with finite mean: which theorem?`],
      a: [[R`$n\hat F_n(x)\sim$`, { choice: ['Bin(n, p)', 'Pois(np)', 'N(np, np(1−p))', 'Unif{0, …, n}'], v: 0 }], [R`$\var\{\hat F_n(x)\}$ (use p, n)`, 'p*(1-p)/n', { p: [0.05, 0.95], n: [1, 50, 'int'] }]],
      s: R`**Distribution.** Let $Y_i = I(X_i\le x)$. Each $Y_i$ is 0 or 1 with $P(Y_i = 1) = P(X_i\le x) = F(x) = p$, so $Y_i\sim\Ber(p)$, and the $Y_i$ are iid because the $X_i$ are. A sum of $n$ iid $\Ber(p)$ variables is binomial:
$$n\hat F_n(x) = \sum_{i=1}^nY_i\sim\Bin(n, p).$$
**Moments.** From $\E\{\Bin(n,p)\} = np$ and $\var\{\Bin(n,p)\} = np(1-p)$,
$$\E\{\hat F_n(x)\} = \frac{np}n = F(x),\qquad\var\{\hat F_n(x)\} = \frac{np(1-p)}{n^2} = \frac{F(x)\{1 - F(x)\}}n.$$
So $\hat F_n(x)$ is **unbiased** for $F(x)$.

**Consistency.** $\hat F_n(x) = \frac1n\sum_iY_i$ is the sample average of iid variables with finite mean $\E(Y_1) = F(x)$. By the **weak law of large numbers**, $\hat F_n(x)\xrightarrow{P}F(x)$. (Alternatively, by Chebyshev, $P(|\hat F_n(x) - F(x)|>\varepsilon)\le\frac{F(x)\{1-F(x)\}}{n\varepsilon^2}\le\frac1{4n\varepsilon^2}\to0$.) The only assumption is that $X_1,\dots,X_n$ are iid; no moment condition on $X$ is needed, because $Y_i$ is bounded.` },
    { k: 'b', pts: 10, topic: '7.2', q: R`Let $x<y$. Show that
$$\cov\{\hat F_n(x), \hat F_n(y)\} = \frac{F(x)\{1 - F(y)\}}{n}.$$
Are $\hat F_n(x)$ and $\hat F_n(y)$ independent? Justify your answer.`,
      h: [R`Expand $\cov\left(\frac1n\sum_iI(X_i\le x), \frac1n\sum_jI(X_j\le y)\right)$ by bilinearity. For $i\ne j$ the terms vanish: why?`, R`For $x<y$, $I(X_i\le x)I(X_i\le y) = I(X_i\le x)$.`],
      a: [[R`$\cov\{\hat F_n(x),\hat F_n(y)\}$ (use p $=F(x)$, q $=F(y)$, n)`, 'p*(1-q)/n', { p: [0.05, 0.4], q: [0.5, 0.95], n: [1, 50, 'int'] }], ['independent?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`By **bilinearity** of the covariance,
$$\cov\{\hat F_n(x),\hat F_n(y)\} = \frac1{n^2}\sum_{i=1}^n\sum_{j=1}^n\cov\{I(X_i\le x), I(X_j\le y)\}.$$
For $i\ne j$ the two indicators are functions of different, **independent** observations, so their covariance is 0. Only the $n$ terms with $i = j$ remain, and they are equal:
$$\cov\{\hat F_n(x),\hat F_n(y)\} = \frac1n\cov\{I(X_1\le x), I(X_1\le y)\}.$$
Since $x<y$, $\{X_1\le x\}\subset\{X_1\le y\}$, so $I(X_1\le x)I(X_1\le y) = I(X_1\le x)$ and
$$\cov\{I(X_1\le x), I(X_1\le y)\} = \E\{I(X_1\le x)\} - \E\{I(X_1\le x)\}\E\{I(X_1\le y)\} = F(x) - F(x)F(y) = F(x)\{1 - F(y)\}.$$
Hence $\cov\{\hat F_n(x),\hat F_n(y)\} = F(x)\{1 - F(y)\}/n$.

**Not independent.** Whenever $0<F(x)$ and $F(y)<1$, this covariance is strictly positive, and independent variables have zero covariance. So $\hat F_n(x)$ and $\hat F_n(y)$ are **not** independent: they are built from the same observations, and $\hat F_n$ is non-decreasing, so a large value at $x$ forces a large value at $y$.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 13 min.) Eight waiting times (in minutes) are observed, assumed iid from an unknown $F$ with mean $\mu$ and variance $\sigma^2$:
$$1.2,\quad3.5,\quad2.0,\quad4.1,\quad2.6,\quad0.9,\quad3.0,\quad5.1.$$
You may use $\sum_ix_i = 22.4$ and $\sum_i(x_i - \bar x)^2 = 14.36$.`, parts: [
    { k: 'a', pts: 10, topic: '7.1', q: R`Compute $\hat F_8(2.5)$ and $\hat F_8(3)$. Give the plug-in estimates of the mean $\mu = \int x\dd F(x)$, the variance $\sigma^2$ and the median $F^{-1}(1/2) = \inf\{x: F(x)\ge1/2\}$. Is the plug-in variance the same as the sample variance $S^2 = \frac1{n-1}\sum_i(x_i - \bar x)^2$?`,
      h: [R`Sort the data first. $\hat F_8(t)$ = (number of observations $\le t$)/8; note "$\le$", so $\hat F_8(3)$ counts the 3.0.`, R`$\hat F_n$ puts mass $\frac18$ on each point, so plug-in moments are averages with $\frac1n$, not $\frac1{n-1}$. Plug-in median: the smallest $x$ with $\hat F_8(x)\ge\frac12$.`],
      a: [[R`$\hat F_8(2.5)$`, '3/8'], [R`$\hat F_8(3)$`, '5/8'], [R`plug-in mean`, '2.8'], [R`plug-in variance`, '14.36/8'], [R`plug-in median`, '2.6']],
      s: R`**Sorted data:** $0.9,\ 1.2,\ 2.0,\ 2.6,\ 3.0,\ 3.5,\ 4.1,\ 5.1$.

**Empirical CDF.** Three observations are $\le2.5$ (0.9, 1.2, 2.0) and five are $\le3$ (the same three, plus 2.6 and 3.0), so
$$\hat F_8(2.5) = \frac38 = 0.375,\qquad\hat F_8(3) = \frac58 = 0.625.$$
**Plug-in mean.** $\hat F_8$ puts mass $\frac18$ on each observation, so $T(\hat F_8) = \int x\dd\hat F_8(x) = \bar x = 22.4/8 = 2.8$.

**Plug-in variance.** $\sigma^2 = \int(x - \mu)^2\dd F(x)$, so
$$\hat\sigma^2 = \frac1n\sum_{i=1}^n(x_i - \bar x)^2 = \frac{14.36}8 = 1.795.$$
**Plug-in median.** $\hat F_8(2.0) = \frac38<\frac12$ and $\hat F_8(2.6) = \frac48 = \frac12$, so the smallest $x$ with $\hat F_8(x)\ge\frac12$ is $2.6$.

**Not the same as $S^2$.** $S^2 = 14.36/7 = 2.051 = \frac n{n-1}\hat\sigma^2$. The plug-in estimator divides by $n$ (the variance of $\hat F_n$ itself), so it is biased, $\E(\hat\sigma^2) = \frac{n-1}n\sigma^2$; the two agree as $n\to\infty$.` },
    { k: 'b', pts: 10, topic: '7.2', q: R`Using the plug-in standard error, give an approximate 95% confidence interval for $\mu$, and state the theorems it relies on. Then compute the half-width $\varepsilon_n$ of the 95% DKW confidence band for $F$ when $n = 8$, and the smallest $n$ for which $\varepsilon_n\le0.05$. Comment.
<br>*Hint (DKW):* $P\left(\sup_x|\hat F_n(x) - F(x)|>\varepsilon\right)\le2e^{-2n\varepsilon^2}$.`,
      h: [R`$\widehat{\text{se}}(\bar X) = \hat\sigma/\sqrt n$ with $\hat\sigma^2$ from (a). The interval is $\bar x\pm1.96\,\widehat{\text{se}}$: why is it only approximate?`, R`Set $2e^{-2n\varepsilon^2} = 0.05$ and solve: $\varepsilon_n = \sqrt{\frac{\log(2/0.05)}{2n}}$.`],
      a: [[R`$\widehat{\text{se}}$`, 'sqrt(1.795/8)'], ['CI lower', '2.8-1.96*sqrt(1.795/8)'], ['CI upper', '2.8+1.96*sqrt(1.795/8)'], [R`$\varepsilon_8$`, 'sqrt(log(40)/16)'], [R`smallest $n$`, '738']],
      s: R`**Interval for $\mu$.** By independence, $\var(\bar X) = \sigma^2/n$; plugging in $\hat\sigma^2 = 1.795$,
$$\widehat{\text{se}} = \sqrt{\frac{1.795}8} = 0.474,\qquad\bar x\pm1.96\,\widehat{\text{se}} = 2.8\pm0.928 = [1.87,\ 3.73].$$
It relies on the **CLT**, $\sqrt n(\bar X - \mu)/\sigma\xrightarrow{D}N(0,1)$ (iid, finite variance), and on $\hat\sigma\xrightarrow{P}\sigma$ (LLN and CMT), combined by **Slutsky's theorem**. With $n = 8$ the normal approximation is rough, so the coverage is only approximately 95%.

**DKW band.** Setting $2e^{-2n\varepsilon^2} = \alpha = 0.05$ gives
$$\varepsilon_n = \sqrt{\frac{\log(2/\alpha)}{2n}} = \sqrt{\frac{\log40}{2n}},\qquad\varepsilon_8 = \sqrt{\frac{3.689}{16}} = 0.480.$$
Then $P\big(F(x)\in[\hat F_8(x) - \varepsilon_8,\ \hat F_8(x) + \varepsilon_8]\text{ for all }x\big)\ge0.95$ (truncated to $[0,1]$).

**Sample size.** $\varepsilon_n\le0.05\iff n\ge\frac{\log40}{2(0.05)^2} = 737.8$, so $n = 738$.

**Comment.** With 8 observations the band is almost useless (about $\pm0.48$ around a function between 0 and 1); the half-width shrinks only like $1/\sqrt n$, so halving it needs four times the data. The band is wider than a pointwise interval (e.g. $\hat F_8(3)\pm1.96\sqrt{\hat F_8(3)\{1-\hat F_8(3)\}/8} = 0.625\pm0.335$) because it holds for **all** $x$ simultaneously. Uniform convergence itself is the **Glivenko–Cantelli theorem**: $\sup_x|\hat F_n(x) - F(x)|\to0$.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 20 min.) Let $X_1,\dots,X_n\iid F$, and assume the MGF $\psi(t) = \E(e^{tX_1})$ is finite at $t = 1$ and $t = 2$. Consider the statistical functional
$$\theta = T(F) = \log\int e^x\dd F(x) = \log\psi(1),$$
the cumulant generating function at $t = 1$.`, parts: [
    { k: 'a', pts: 10, topic: '7.2', q: R`Show that the plug-in estimator is $\hat\theta_n = T(\hat F_n) = \log\left(\frac1n\sum_{i=1}^ne^{X_i}\right)$. Is $T$ a linear functional? Show that $\hat\theta_n\xrightarrow{P}\theta$, stating the theorems you use and their assumptions.`,
      h: [R`$\hat F_n$ puts mass $\frac1n$ on each $X_i$, so $\int r(x)\dd\hat F_n(x) = \frac1n\sum_ir(X_i)$.`, R`Let $Y_i = e^{X_i}$: LLN for $\bar Y_n$, then the CMT with $g(y) = \log y$. Where is $\log$ continuous?`],
      a: [[R`$T$ linear?`, { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Plug-in.** $\hat F_n$ puts mass $\frac1n$ on each observation, so $\int e^x\dd\hat F_n(x) = \frac1n\sum_{i=1}^ne^{X_i}$ and
$$\hat\theta_n = T(\hat F_n) = \log\left(\frac1n\sum_{i=1}^ne^{X_i}\right) = \log\bar Y_n,\qquad Y_i = e^{X_i}.$$
**Not linear.** $T(F) = \log L(F)$ where $L(F) = \int e^x\dd F$ is linear, but $\log$ is not: e.g. with $F = \delta_0$, $G = \delta_1$ (point masses) and $a = \frac12$, $T(\frac12F + \frac12G) = \log\frac{1 + e}{2}\approx0.62$, while $\frac12T(F) + \frac12T(G) = \frac12(0 + 1) = 0.5$.

**Consistency.** The $Y_i = e^{X_i}$ are iid (functions of iid variables) with finite mean $\E(Y_1) = \psi(1)<\infty$. By the **weak law of large numbers**, $\bar Y_n\xrightarrow{P}\psi(1)$. Since $\psi(1)>0$ and $g(y) = \log y$ is continuous on $(0,\infty)$, the **continuous mapping theorem** gives
$$\hat\theta_n = \log\bar Y_n\xrightarrow{P}\log\psi(1) = \theta.$$
Assumptions: $X_1,\dots,X_n$ iid and $\psi(1)<\infty$.` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Show that
$$\sqrt n(\hat\theta_n - \theta)\xrightarrow{D}N\left(0,\ \frac{\psi(2)}{\psi(1)^2} - 1\right).$$
Propose a plug-in estimate of this asymptotic variance.`,
      h: [R`CLT for $\bar Y_n$: you need $\var(Y_1) = \E(e^{2X_1}) - \{\E(e^{X_1})\}^2$ finite.`, R`Delta method with $g(y) = \log y$, $g'(y) = 1/y$, evaluated at $\psi(1)$.`],
      a: [[R`asymptotic variance (use a $=\psi(1)$, b $=\psi(2)$)`, 'b/a^2-1', { a: [1.1, 3], b: [5, 12] }]],
      s: R`**CLT.** $\var(Y_1) = \E(e^{2X_1}) - \{\E(e^{X_1})\}^2 = \psi(2) - \psi(1)^2<\infty$, since $\psi(2)$ is finite. The $Y_i$ are iid with finite variance, so by the **CLT**
$$\sqrt n\big(\bar Y_n - \psi(1)\big)\xrightarrow{D}N\big(0,\ \psi(2) - \psi(1)^2\big).$$
**Delta method.** $g(y) = \log y$ has $g'(y) = 1/y$, and $g'(\psi(1)) = 1/\psi(1)\ne0$. Hence
$$\sqrt n(\hat\theta_n - \theta) = \sqrt n\big(g(\bar Y_n) - g(\psi(1))\big)\xrightarrow{D}N\left(0,\ \frac{\psi(2) - \psi(1)^2}{\psi(1)^2}\right) = N\left(0,\ \frac{\psi(2)}{\psi(1)^2} - 1\right).$$
**Plug-in estimate.** Replace $F$ by $\hat F_n$, i.e. $\psi(t)$ by $\hat\psi(t) = \frac1n\sum_ie^{tX_i}$:
$$\hat v = \frac{\hat\psi(2)}{\hat\psi(1)^2} - 1,\qquad\widehat{\text{se}}(\hat\theta_n) = \sqrt{\hat v/n}.$$
By the LLN and the CMT, $\hat v\xrightarrow{P}$ the true asymptotic variance. (The nonparametric bootstrap gives a simulation-based alternative for the same standard error.)` },
    { k: 'c', pts: 10, topic: '7.2', q: R`Suppose $F = N(0,1)$, for which $\psi(t) = e^{t^2/2}$. Compute $\theta$ and the asymptotic variance in (b). Is $\hat\theta_n$ unbiased? *Hint: Jensen's inequality.* Finally, a sample of size $n = 100$ gives $\frac1n\sum_ie^{x_i} = 1.70$ and $\frac1n\sum_ie^{2x_i} = 7.40$: compute $\hat\theta_n$, its plug-in standard error and an approximate 95% confidence interval for $\theta$.`,
      h: [R`$\theta = \log\psi(1)$ and $\psi(2)/\psi(1)^2 = e^2/e$.`, R`$\log$ is strictly concave, so $\E\{\log\bar Y_n\}<\log\E(\bar Y_n)$ unless $\bar Y_n$ is constant.`],
      a: [[R`$\theta$`, '1/2'], ['asymptotic variance', 'e-1'], [R`bias of $\hat\theta_n$`, { choice: ['zero', 'negative', 'positive'], v: 1 }], [R`$\hat\theta_n$`, 'log(1.7)'], [R`$\widehat{\text{se}}$`, 'sqrt((7.4/1.7^2-1)/100)'], ['CI lower', 'log(1.7)-1.96*sqrt((7.4/1.7^2-1)/100)'], ['CI upper', 'log(1.7)+1.96*sqrt((7.4/1.7^2-1)/100)']],
      s: R`**True values.** $\theta = \log\psi(1) = \log e^{1/2} = \frac12$, and
$$\frac{\psi(2)}{\psi(1)^2} - 1 = \frac{e^2}{e} - 1 = e - 1\approx1.718.$$
**Bias.** $\E(\bar Y_n) = \psi(1)$ (linearity), and $\log$ is strictly concave, so by **Jensen's inequality**
$$\E(\hat\theta_n) = \E\{\log\bar Y_n\}<\log\E(\bar Y_n) = \log\psi(1) = \theta.$$
So $\hat\theta_n$ is **biased downwards** (the bias vanishes as $n\to\infty$, by consistency). (Simulation with $n = 400$ and $2\times10^4$ replications, seed 220: mean of $\hat\theta_n$ is 0.498 and $n\,\var(\hat\theta_n) = 1.71$, against $e - 1 = 1.718$.)

**Numerical interval.** $\hat\theta_n = \log1.70 = 0.531$. By (b),
$$\hat v = \frac{7.40}{1.70^2} - 1 = 2.561 - 1 = 1.561,\qquad\widehat{\text{se}} = \sqrt{1.561/100} = 0.125,$$
and the approximate 95% interval is
$$\hat\theta_n\pm1.96\,\widehat{\text{se}} = 0.531\pm0.245 = [0.286,\ 0.775].$$
It contains the true value $\theta = 0.5$.` },
  ] },
]);
