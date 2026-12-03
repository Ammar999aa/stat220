EXAM({ id: 'final5', title: 'Final Mock 5', summary: 'Original cumulative 3-hour mock final, slightly heavier on post-Midterm 2 material: joint density c(x + y) (marginals, E(Y | X), correlation, Markov); the plug-in estimator F̂(b) − F̂(a) with its CI, an exact bootstrap and a convergence counterexample; censored exponential lifetimes (MLE by equivariance, Fisher information, delta method, ARE and the best censoring time); N(0, σ²) sufficiency, Cramér–Rao and the efficiency 1/(π − 2) of the mean-absolute-deviation estimator; a one-sided Poisson test (exact, Wald, LRT, power, sample size, Bonferroni).',
  minutes: 180, original: true,
  intro: R`Original mock final (STAT 220, Fall 2026). **Assumptions:** the length of the final has not been announced, so this paper assumes **3 hours (180 min)**, with **3 double-sided A4 sheets** of handwritten formulae and a **simple calculator**. It is cumulative over Chapters 1–10 but **slightly heavier on material taught after Midterm 2: end of Ch.9 and Ch.10** (about 45% of the points: part of Exercise 3, all of Exercises 4 and 5). Points: **15 / 20 / 25 / 15 / 25 = 100**, in 5- and 10-point parts. Justify every step and label it the way the instructor does ("by independence", "by the LLN", "by Slutsky", "by the factorization theorem", "by Wilks' theorem", ...).

**Suggested time budget** (155 min of work + 25 min to check):
<ol>
<li>Exercise 1 (15 pts, Ch. 2–4): about **20 min**.</li>
<li>Exercise 2 (20 pts, Ch. 5–8): about **30 min**.</li>
<li>Exercise 3 (25 pts, Ch. 9, MLE and ARE): about **40 min**.</li>
<li>Exercise 4 (15 pts, Ch. 9, Cramér–Rao and sufficiency): about **25 min**.</li>
<li>Exercise 5 (25 pts, Ch. 10): about **40 min** (numerical work).</li>
</ol>
Useful values: $\Phi(1.2816) = 0.90$, $\Phi(1.645) = 0.95$, $\Phi(1.96) = 0.975$, $\Phi(0.4827) = 0.6853$, $\Phi(1.671) = 0.9527$, $\Phi(1.884) = 0.9702$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point), $\log 0.3 = -1.2040$, $\log1.45 = 0.3716$. If you are stuck on a part, take its result as given and move on: later parts never need the *method* of an earlier part, only its answer.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 15, intro: R`(Suggested time: about 20 min.) The pair $(X,Y)$ has joint density
$$f(x,y) = c\,(x+y),\qquad 0<x<1,\ 0<y<1,$$
and $f(x,y) = 0$ otherwise.`, parts: [
    { k: 'a', pts: 5, topic: '2.6', q: R`Find $c$ and the marginal density $f_X$. (By symmetry $f_Y$ is the same function.) Are $X$ and $Y$ independent? Justify.`,
      h: [R`$\int_0^1\int_0^1(x+y)\dd y\dd x = \frac12 + \frac12$.`, R`$f_X(x) = \int_0^1 f(x,y)\dd y$. For independence, compare $f(x,y)$ with $f_X(x)f_Y(y)$ at a single point, e.g. $(0,0)$ (or near it).`],
      a: [['c', '1'], [R`$f_X(x)$ (use x)`, 'x+1/2', { x: [0.01, 0.99] }], ['independent?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Constant.** A density integrates to 1:
$$1 = c\int_0^1\int_0^1(x+y)\dd y\dd x = c\int_0^1\left(x + \frac12\right)\dd x = c\left(\frac12 + \frac12\right) = c,\qquad\text{so } c = 1.$$
**Marginal.** For $0<x<1$,
$$f_X(x) = \int_0^1(x+y)\dd y = x + \frac12,$$
and $f_X(x) = 0$ otherwise. By symmetry of $f$ in $(x,y)$, $f_Y(y) = y + \frac12$ on $(0,1)$.

**Not independent.** Independence requires $f(x,y) = f_X(x)f_Y(y)$ for (almost) all $(x,y)$. But for example near $(0,0)$, $f(x,y)\approx0$ while $f_X(x)f_Y(y)\approx\frac14$. Since both are continuous, they differ on a set of positive area (a neighbourhood of the origin), so $X$ and $Y$ are **not independent**.` },
    { k: 'b', pts: 5, topic: '3.6', q: R`Find the conditional density $f_{Y\mid X}(y\mid x)$ and the regression function $r(x) = \E(Y\mid X = x)$. Check your answer with the rule of iterated expectations.`,
      h: [R`$f_{Y\mid X}(y\mid x) = f(x,y)/f_X(x)$ for $0<y<1$.`, R`$\int_0^1y(x+y)\dd y = \frac x2 + \frac13$. For the check: $\E\{r(X)\} = \int_0^1 r(x)f_X(x)\dd x$ should equal $\E(Y) = \E(X)$.`],
      a: [[R`$\E(Y\mid X = x)$ (use x)`, '(3*x+2)/(6*x+3)', { x: [0.01, 0.99] }], [R`$\E(Y)$`, '7/12']],
      s: R`**Conditional density.** For $0<x<1$ (where $f_X(x)>0$),
$$f_{Y\mid X}(y\mid x) = \frac{f(x,y)}{f_X(x)} = \frac{x+y}{x + 1/2},\qquad 0<y<1.$$
**Regression function.**
$$r(x) = \E(Y\mid X = x) = \int_0^1 y\,\frac{x+y}{x+1/2}\dd y = \frac{x/2 + 1/3}{x + 1/2} = \frac{3x + 2}{6x + 3}.$$
It decreases from $2/3$ at $x = 0$ to $5/9$ at $x = 1$: a large $X$ goes with a slightly smaller $Y$ on average (see (c)).

**Check (iterated expectations).** $\E(Y) = \E\{\E(Y\mid X)\}$, and
$$\E\{r(X)\} = \int_0^1\frac{x/2 + 1/3}{x + 1/2}\left(x + \frac12\right)\dd x = \int_0^1\left(\frac x2 + \frac13\right)\dd x = \frac14 + \frac13 = \frac7{12}.$$
Directly: $\E(Y) = \int_0^1y\left(y + \frac12\right)\dd y = \frac13 + \frac14 = \frac7{12}$. ✓` },
    { k: 'c', pts: 5, topic: '3.5', q: R`Compute $\cov(X,Y)$ and $\corr(X,Y)$. Then use Markov's inequality to bound $P(X + Y\ge1.5)$, and compute this probability exactly.`,
      h: [R`$\E(XY) = \int\!\!\int xy(x+y)\dd x\dd y = 2\int_0^1x^2\dd x\int_0^1y\dd y$. $\E(X^2) = \int_0^1x^2(x + 1/2)\dd x$.`, R`Markov: $P(S\ge a)\le\E(S)/a$ for $S\ge0$. For the exact value, the region $\{x+y\ge1.5\}$ is a triangle; with $s = x+y$, the strip $\{s<x+y<s+\dd s\}$ inside the square has area $(2-s)\dd s$ for $1<s<2$, so $P(S\ge1.5) = \int_{1.5}^2 s(2-s)\dd s$.`],
      a: [[R`$\cov(X,Y)$`, '-1/144'], [R`$\corr(X,Y)$`, '-1/11'], ['Markov bound', '7/9'], ['exact probability', '5/24']],
      s: R`**Moments.** From (b), $\E(X) = \E(Y) = 7/12$. Further
$$\E(X^2) = \int_0^1x^2\left(x + \frac12\right)\dd x = \frac14 + \frac16 = \frac5{12},\qquad\var(X) = \frac5{12} - \frac{49}{144} = \frac{11}{144},$$
$$\E(XY) = \int_0^1\!\!\int_0^1xy(x+y)\dd x\dd y = \int_0^1\!\!\int_0^1(x^2y + xy^2)\dd x\dd y = \frac13\cdot\frac12 + \frac12\cdot\frac13 = \frac13.$$
**Covariance and correlation.**
$$\cov(X,Y) = \E(XY) - \E(X)\E(Y) = \frac13 - \frac{49}{144} = -\frac1{144},\qquad\corr(X,Y) = \frac{\cov(X,Y)}{\sqrt{\var(X)\var(Y)}} = \frac{-1/144}{11/144} = -\frac1{11}\approx-0.091.$$
A weak negative dependence, consistent with the decreasing regression function in (b).

**Markov.** $S = X + Y\ge0$ with $\E(S) = 7/6$ by **linearity**, so
$$P(S\ge1.5)\le\frac{\E(S)}{1.5} = \frac{7/6}{3/2} = \frac79\approx0.78.$$
**Exact.** The event is the triangle with vertices $(0.5,1)$, $(1,0.5)$, $(1,1)$. On the line $x + y = s$ the density equals $s$, and the strip between $s$ and $s + \dd s$ has area $(2-s)\dd s$ for $1<s<2$, so
$$P(S\ge1.5) = \int_{1.5}^2s(2-s)\dd s = \left[s^2 - \frac{s^3}3\right]_{1.5}^2 = \frac43 - \frac98 = \frac5{24}\approx0.208.$$
(Check: $\int_{1.5}^2(2-s)\dd s = 1/8$ is the area of the triangle.) Markov's bound is valid but loose: it uses only $\E(S)$.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 30 min.) Let $X_1,\dots,X_n$ be iid with unknown CDF $F$, and let $\hat F_n(x) = \frac1n\sum_{i=1}^n\1\{X_i\le x\}$ be the empirical CDF. For fixed $a<b$ we estimate
$$\theta = P(a<X_1\le b) = F(b) - F(a)\qquad\text{by the plug-in estimator}\qquad\hat\theta_n = \hat F_n(b) - \hat F_n(a).$$`, parts: [
    { k: 'a', pts: 5, topic: '7.1', q: R`Show that $\hat\theta_n$ is unbiased. Show that $\cov\big(\hat F_n(a),\hat F_n(b)\big) = \frac{F(a)\{1 - F(b)\}}n$ and deduce that $\var(\hat\theta_n) = \frac{\theta(1-\theta)}n$. What is the exact distribution of $n\hat\theta_n$?`,
      h: [R`By independence, $\cov\big(\hat F_n(a),\hat F_n(b)\big) = \frac1n\cov\big(\1\{X_1\le a\},\1\{X_1\le b\}\big)$. For $a<b$, $\1\{X_1\le a\}\1\{X_1\le b\} = \1\{X_1\le a\}$.`, R`$\hat\theta_n = \frac1n\sum_i\1\{a<X_i\le b\}$: a mean of iid Bernoulli($\theta$) variables.`],
      a: [[R`$\cov(\hat F_n(a),\hat F_n(b))$ (use Fa, Fb, n)`, 'Fa*(1-Fb)/n', { Fa: [0.05, 0.4], Fb: [0.5, 0.95], n: [1, 50, 'int'] }], [R`$n\hat\theta_n\sim$`, { choice: ['Bin(n, θ)', 'Poisson(nθ)', 'N(nθ, nθ(1−θ))', 'Bin(n, F(b))'], v: 0 }]],
      s: R`**Unbiased.** $n\hat F_n(x)\sim\Bin(n, F(x))$, so $\E\hat F_n(x) = F(x)$, and by **linearity** $\E(\hat\theta_n) = F(b) - F(a) = \theta$.

**Covariance.** Write $A_i = \1\{X_i\le a\}$, $B_i = \1\{X_i\le b\}$. By **independence**, terms with $i\ne j$ have zero covariance, so
$$\cov\big(\hat F_n(a),\hat F_n(b)\big) = \frac1{n^2}\sum_{i=1}^n\cov(A_i,B_i) = \frac1n\cov(A_1,B_1).$$
Since $a<b$, $A_1B_1 = \1\{X_1\le a\} = A_1$, so $\cov(A_1,B_1) = \E(A_1) - \E(A_1)\E(B_1) = F(a) - F(a)F(b) = F(a)\{1 - F(b)\}$. Hence $\cov = F(a)\{1-F(b)\}/n$.

**Variance.** With $\var\hat F_n(x) = F(x)\{1-F(x)\}/n$ and writing $F_a = F(a)$, $F_b = F(b)$:
$$n\var(\hat\theta_n) = F_b(1-F_b) + F_a(1-F_a) - 2F_a(1-F_b) = (F_b - F_a) - (F_b^2 - 2F_aF_b + F_a^2) = \theta - \theta^2.$$
So $\var(\hat\theta_n) = \theta(1-\theta)/n$.

**Exact distribution.** Directly, $\hat\theta_n = \frac1n\sum_i\1\{a<X_i\le b\}$ and the indicators are iid $\Ber(\theta)$, so $n\hat\theta_n\sim\Bin(n,\theta)$ (consistent with the mean and variance above).` },
    { k: 'b', pts: 5, topic: '6.4', q: R`Show that $\frac{\hat\theta_n - \theta}{\widehat{\text{se}}}\xrightarrow{D}N(0,1)$ with $\widehat{\text{se}} = \sqrt{\hat\theta_n(1-\hat\theta_n)/n}$, naming each theorem used, assuming $0<\theta<1$. Deduce an approximate 95% CI for $\theta$, and compute it when $n = 200$ and 58 observations fall in $(a,b]$.`,
      h: [R`CLT for the Bernoulli mean; LLN + CMT for $\hat\theta_n(1-\hat\theta_n)$; then Slutsky for the ratio.`],
      a: [['CI lower', '0.29-1.96*sqrt(0.29*0.71/200)'], ['CI upper', '0.29+1.96*sqrt(0.29*0.71/200)']],
      s: R`**CLT.** The indicators $\1\{a<X_i\le b\}$ are iid with mean $\theta$ and variance $\theta(1-\theta)\in(0,\infty)$, so $\frac{\sqrt n(\hat\theta_n - \theta)}{\sqrt{\theta(1-\theta)}}\xrightarrow{D}N(0,1)$.

**LLN + CMT.** $\hat\theta_n\xrightarrow{P}\theta$ by the LLN, and $g(t) = \sqrt{\theta(1-\theta)/(t(1-t))}$ is continuous at $t = \theta\in(0,1)$, so $\frac{\sqrt{\theta(1-\theta)}}{\sqrt{\hat\theta_n(1-\hat\theta_n)}}\xrightarrow{P}1$ by the **CMT**.

**Slutsky.** The product of a sequence converging in distribution to $Z$ and one converging in probability to 1 converges in distribution to $Z$:
$$\frac{\hat\theta_n - \theta}{\widehat{\text{se}}} = \frac{\sqrt n(\hat\theta_n - \theta)}{\sqrt{\theta(1-\theta)}}\cdot\frac{\sqrt{\theta(1-\theta)}}{\sqrt{\hat\theta_n(1-\hat\theta_n)}}\xrightarrow{D}N(0,1).$$
Hence $P\left(|\hat\theta_n - \theta|\le1.96\,\widehat{\text{se}}\right)\to0.95$, and $\hat\theta_n\pm1.96\,\widehat{\text{se}}$ is an approximate 95% CI.

**Data.** $\hat\theta = 58/200 = 0.29$, $\widehat{\text{se}} = \sqrt{0.29\times0.71/200} = 0.0321$, so the CI is $0.29\pm1.96(0.0321) = [0.227,\ 0.353]$.` },
    { k: 'c', pts: 5, topic: '5.1', q: R`(Convergence.) Let $U\sim\Unif(0,1)$ and $Y_n = n\,\1\{U\le1/n\}$. Show that $Y_n\xrightarrow{\text{a.s.}}0$ and $Y_n\xrightarrow{P}0$, but that $Y_n$ does **not** converge to 0 in quadratic mean. Compute $\E(Y_n)$ and $\E(Y_n^2)$.`,
      h: [R`For a fixed outcome with $U(\omega)>0$, $Y_n(\omega) = 0$ as soon as $n>1/U(\omega)$.`, R`$P(|Y_n|>\varepsilon) = P(U\le1/n)$. $\E(Y_n^2) = n^2P(U\le1/n)$.`],
      a: [[R`$\E(Y_n)$ (use n)`, '1', { n: [1, 50, 'int'] }], [R`$\E(Y_n^2)$ (use n)`, 'n', { n: [1, 50, 'int'] }]],
      s: R`**Almost surely.** $P(U>0) = 1$. For any outcome with $U(\omega)>0$, $Y_n(\omega) = 0$ for all $n>1/U(\omega)$, so $Y_n(\omega)\to0$. Hence $P(Y_n\to0) = 1$: $Y_n\xrightarrow{\text{a.s.}}0$.

**In probability.** For any $\varepsilon>0$ (and $n>\varepsilon$), $P(|Y_n|>\varepsilon) = P(U\le1/n) = 1/n\to0$. (This also follows from a.s. convergence.)

**Not in quadratic mean.** $\E(Y_n) = n\cdot P(U\le1/n) = n\cdot\frac1n = 1$ and
$$\E\{(Y_n - 0)^2\} = n^2\cdot\frac1n = n\to\infty\ne0.$$
So $Y_n\not\xrightarrow{\text{qm}}0$: convergence in probability (even a.s.) does not imply convergence in quadratic mean, nor convergence of the means ($\E Y_n = 1$ for all $n$ although $Y_n\to0$). The rare but huge values $Y_n = n$ carry all the mean.` },
    { k: 'd', pts: 5, topic: '8.1', q: R`Back to $\hat\theta_n$. Let $X_1^*,\dots,X_n^*$ be a nonparametric bootstrap sample and $\hat\theta_n^* = \hat F_n^*(b) - \hat F_n^*(a)$. Give the exact conditional distribution of $n\hat\theta_n^*$ given the data and the exact bootstrap variance $v_{\text{boot}}$ (no simulation). For a tiny sample with $n = 5$ and two observations in $(a,b]$, compute $P^*(\hat\theta_n^* = 0)$ and $P^*(\hat\theta_n^* = \hat\theta_n)$.`,
      h: [R`Conditional on the data, each $X_i^*$ is drawn uniformly from $\{X_1,\dots,X_n\}$, so $P^*(a<X_i^*\le b) = \hat\theta_n$, independently across $i$.`],
      a: [[R`$v_{\text{boot}}$ (use th $=\hat\theta_n$, n)`, 'th*(1-th)/n', { th: [0.05, 0.95], n: [1, 50, 'int'] }], [R`$P^*(\hat\theta^* = 0)$`, '(3/5)^5'], [R`$P^*(\hat\theta^* = \hat\theta)$`, '10*0.4^2*0.6^3']],
      s: R`**Exact bootstrap distribution.** Conditional on the data, $X_1^*,\dots,X_n^*$ are **iid from $\hat F_n$**, and $P^*(a<X_i^*\le b) = \hat F_n(b) - \hat F_n(a) = \hat\theta_n$. So the indicators $\1\{a<X_i^*\le b\}$ are iid $\Ber(\hat\theta_n)$ and
$$n\hat\theta_n^*\mid\text{data}\ \sim\ \Bin(n,\hat\theta_n),\qquad v_{\text{boot}} = \var^*(\hat\theta_n^*) = \frac{\hat\theta_n(1-\hat\theta_n)}n.$$
This is exactly the plug-in $\widehat{\text{se}}^2$ of (b): with $B\to\infty$ resamples, the bootstrap se converges to it.

**Tiny sample.** $\hat\theta_5 = 2/5 = 0.4$ and $5\hat\theta_5^*\sim\Bin(5, 0.4)$:
$$P^*(\hat\theta^* = 0) = 0.6^5 = 0.0778,\qquad P^*(\hat\theta^* = 0.4) = \binom52(0.4)^2(0.6)^3 = 0.3456.$$
With small $n$ the bootstrap distribution is very discrete: almost 8% of resamples put no point at all in $(a,b]$.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 25, intro: R`(Suggested time: about 40 min.) Light bulbs have lifetimes $X_1,\dots,X_n\iid\Exp(1/\lambda)$ (scale $1/\lambda$, i.e. rate $\lambda>0$ and mean $1/\lambda$). To save time, the bulbs are only inspected once, at a fixed time $c>0$: we observe
$$Y_i = \1\{X_i>c\},\qquad i = 1,\dots,n,$$
and not the lifetimes themselves. Let $p = P(X_1>c)$.`, parts: [
    { k: 'a', pts: 5, topic: '9.3', q: R`Show that $p = e^{-\lambda c}$. Find the MLE $\hat p$ of $p$ from $Y_1,\dots,Y_n$ and deduce the MLE $\hat\lambda$ of $\lambda$, naming the property you use. When does $\hat\lambda$ exist? Compute $\hat\lambda$ when $n = 100$, $c = 2$ hours, and 30 bulbs still work at time $c$.`,
      h: [R`$Y_i\iid\Ber(p)$. The Bernoulli MLE is the sample proportion.`, R`$\lambda = -\log(p)/c$ is a one-to-one function of $p$: **equivariance** of the MLE.`],
      a: [[R`$\hat\lambda$ (use ph $=\hat p$, c)`, '-log(ph)/c', { ph: [0.05, 0.95], c: [0.5, 5] }], [R`numerical $\hat\lambda$`, '-log(0.3)/2']],
      s: R`**Survival probability.** $p = P(X_1>c) = \int_c^\infty\lambda e^{-\lambda x}\dd x = e^{-\lambda c}$.

**MLE of $p$.** The $Y_i$ are iid $\Ber(p)$, so by **independence** $\ell(p) = S\log p + (n-S)\log(1-p)$ with $S = \sum_iY_i$. The score equation $\frac Sp - \frac{n-S}{1-p} = 0$ gives $\hat p = S/n = \bar Y$ (a maximum when $0<S<n$, since $\ell$ is strictly concave).

**MLE of $\lambda$.** The map $p\mapsto\lambda = -\log(p)/c$ is a bijection from $(0,1)$ to $(0,\infty)$. By **equivariance of the MLE**,
$$\hat\lambda = -\frac{\log\hat p}{c} = -\frac{\log\bar Y}{c}.$$
It exists (in $(0,\infty)$) only when $0<\hat p<1$, i.e. at least one bulb has failed and at least one still works. If $\hat p = 1$ the likelihood increases as $\lambda\downarrow0$; if $\hat p = 0$ it increases as $\lambda\to\infty$. (The probability of these events tends to 0.)

**Data.** $\hat p = 30/100 = 0.3$, so $\hat\lambda = -\log(0.3)/2 = 1.2040/2 = 0.602$ per hour (estimated mean lifetime $1/\hat\lambda\approx1.66$ h).` },
    { k: 'b', pts: 5, topic: '9.3', q: R`Write the log-likelihood as a function of $\lambda$ and compute the Fisher information $I_1(\lambda)$ of one observation $Y_1$.`,
      h: [R`$\log f(y;\lambda) = y(-\lambda c) + (1-y)\log(1 - e^{-\lambda c})$.`, R`$\frac{\dd}{\dd\lambda}\log(1 - e^{-\lambda c}) = \frac{c}{e^{\lambda c} - 1}$. Differentiate again, then use $\E(1 - Y_1) = 1 - e^{-\lambda c}$.`],
      a: [[R`$I_1(\lambda)$ (use lambda, c)`, 'c^2/(exp(lambda*c)-1)', { lambda: [0.1, 2], c: [0.5, 3] }]],
      s: R`**Log-likelihood** (independence):
$$\ell_n(\lambda) = \sum_{i=1}^n\left\{-\lambda cY_i + (1-Y_i)\log\left(1 - e^{-\lambda c}\right)\right\}.$$
**One observation.** $\log f(y;\lambda) = -\lambda cy + (1-y)\log(1 - e^{-\lambda c})$, so
$$\frac{\partial}{\partial\lambda}\log f = -cy + (1-y)\frac{c}{e^{\lambda c} - 1},\qquad\frac{\partial^2}{\partial\lambda^2}\log f = -(1-y)\frac{c^2e^{\lambda c}}{(e^{\lambda c} - 1)^2}.$$
With $\E(1-Y_1) = 1 - e^{-\lambda c} = \frac{e^{\lambda c} - 1}{e^{\lambda c}}$:
$$I_1(\lambda) = -\E\left(\frac{\partial^2}{\partial\lambda^2}\log f(Y_1;\lambda)\right) = \frac{e^{\lambda c} - 1}{e^{\lambda c}}\cdot\frac{c^2e^{\lambda c}}{(e^{\lambda c} - 1)^2} = \frac{c^2}{e^{\lambda c} - 1}.$$
(Check via reparametrization: $I_p = \frac1{p(1-p)}$ for a Bernoulli and $I_1(\lambda) = I_p\cdot\left(\frac{\dd p}{\dd\lambda}\right)^2 = \frac{c^2e^{-2\lambda c}}{e^{-\lambda c}(1 - e^{-\lambda c})}$, the same.)` },
    { k: 'c', pts: 5, topic: '9.4', q: R`Use the delta method on $\hat p$ to derive the asymptotic distribution of $\sqrt n(\hat\lambda - \lambda)$, and check that its variance is $1/I_1(\lambda)$. Give the estimated standard error and an approximate 95% CI for $\lambda$ with the data of (a).`,
      h: [R`CLT: $\sqrt n(\hat p - p)\xrightarrow{D}N(0, p(1-p))$. With $g(p) = -\log(p)/c$, $g'(p) = -1/(cp)$.`, R`$\widehat{\text{se}} = \sqrt{\frac{1-\hat p}{c^2n\hat p}}$.`],
      a: [[R`$\widehat{\text{se}}(\hat\lambda)$`, 'sqrt((1/0.3-1)/(4*100))'], ['CI lower', '-log(0.3)/2-1.96*sqrt((1/0.3-1)/400)'], ['CI upper', '-log(0.3)/2+1.96*sqrt((1/0.3-1)/400)']],
      s: R`**CLT** for the iid Bernoulli($p$) variables: $\sqrt n(\hat p - p)\xrightarrow{D}N(0, p(1-p))$.

**Delta method** with $g(p) = -\log(p)/c$, $g'(p) = -\frac1{cp}\ne0$:
$$\sqrt n(\hat\lambda - \lambda)\xrightarrow{D}N\left(0,\ \frac{p(1-p)}{c^2p^2}\right) = N\left(0,\ \frac{1-p}{c^2p}\right) = N\left(0,\ \frac{e^{\lambda c} - 1}{c^2}\right),$$
using $\frac{1-p}p = e^{\lambda c} - 1$. This is exactly $1/I_1(\lambda)$ from (b), as the asymptotic normality of the MLE requires.

**Data.** Plugging in $\hat p = 0.3$, $c = 2$, $n = 100$:
$$\widehat{\text{se}}(\hat\lambda) = \sqrt{\frac{1-\hat p}{c^2n\hat p}} = \sqrt{\frac{0.7}{4\times100\times0.3}} = \sqrt{0.005833} = 0.0764,$$
and the 95% CI is $0.602\pm1.96(0.0764) = [0.452,\ 0.752]$.` },
    { k: 'd', pts: 10, topic: '9.5', q: R`Had the lifetimes been observed, the MLE would be $\tilde\lambda = 1/\bar X_n$. Give its asymptotic variance (via the Fisher information of $X_1$). Show that the asymptotic relative efficiency of the censored-data MLE is
$$\operatorname{ARE}(\hat\lambda,\tilde\lambda) = \frac{u^2}{e^u - 1},\qquad u = \lambda c.$$
Evaluate it at the estimate from (a). Which inspection time $c$ makes $\hat\lambda$ most efficient? (Show that the optimal $u$ solves $2(1 - e^{-u}) = u$; its root is $u^*\approx1.594$.) What is the maximal ARE?`,
      h: [R`For $\Exp$ with rate $\lambda$: $\log f(x;\lambda) = \log\lambda - \lambda x$, so $I_1(\lambda) = 1/\lambda^2$.`, R`$\operatorname{ARE}(\hat\lambda,\tilde\lambda) = \frac{\text{asymptotic variance of }\tilde\lambda}{\text{asymptotic variance of }\hat\lambda} = \frac{\lambda^2}{(e^{\lambda c} - 1)/c^2}$.`, R`Maximize $h(u) = \frac{u^2}{e^u - 1}$: $h'(u) = 0\iff2u(e^u - 1) = u^2e^u$; divide by $ue^u$.`],
      a: [[R`ARE (use u)`, 'u^2/(exp(u)-1)', { u: [0.1, 4] }], [R`ARE at $\hat u = \hat\lambda c$`, 'log(0.3)^2/(1/0.3-1)'], ['maximal ARE', '1.593624^2/(exp(1.593624)-1)']],
      s: R`**Full-data MLE.** $\log f(x;\lambda) = \log\lambda - \lambda x$, $\frac{\partial^2}{\partial\lambda^2}\log f = -\frac1{\lambda^2}$, so $I_1(\lambda) = 1/\lambda^2$. The model is regular, so by **asymptotic normality of the MLE**
$$\sqrt n(\tilde\lambda - \lambda)\xrightarrow{D}N(0,\lambda^2)$$
(equivalently: CLT for $\bar X_n$ plus delta method with $g(x) = 1/x$: $\frac1{\lambda^2}\cdot\lambda^4 = \lambda^2$).

**ARE.** Using (c),
$$\operatorname{ARE}(\hat\lambda,\tilde\lambda) = \frac{\lambda^2}{(e^{\lambda c} - 1)/c^2} = \frac{(\lambda c)^2}{e^{\lambda c} - 1} = \frac{u^2}{e^u - 1}.$$
It depends only on $u = \lambda c$, the inspection time measured in units of the mean lifetime. It is always $<1$ (at most about 0.65, see below), as it must be: the indicators $Y_i$ are functions of the $X_i$, so they cannot carry more information about $\lambda$.

**At the estimate.** $\hat u = \hat\lambda c = -\log0.3 = 1.204$ and $e^{\hat u} = 1/0.3$, so
$$\operatorname{ARE}\approx\frac{1.204^2}{1/0.3 - 1} = \frac{1.4496}{2.3333} = 0.621:$$
inspecting once costs about 38% of the information; we need about $1/0.621\approx1.6$ times as many bulbs.

**Best inspection time.** Let $h(u) = u^2/(e^u - 1)$. Then
$$h'(u) = \frac{2u(e^u - 1) - u^2e^u}{(e^u - 1)^2} = 0\iff2(e^u - 1) = ue^u\iff2(1 - e^{-u}) = u.$$
The positive root is $u^*\approx1.594$ (for $u<u^*$, $h'>0$; for $u>u^*$, $h'<0$, so it is the maximum). The best inspection time is $c^* = 1.594/\lambda$, about 1.6 mean lifetimes, where $p = e^{-1.594}\approx0.20$ of the bulbs still work. The maximal ARE is
$$h(u^*) = \frac{1.594^2}{e^{1.594} - 1} = \frac{2.540}{3.922}\approx0.648.$$
Inspecting too early ($u\to0$) or too late ($u\to\infty$) sends the ARE to 0: almost all $Y_i$ are 1 (or 0) and carry almost no information. (Simulation with $\lambda = 0.6$, $c = 2$, $n = 400$, $2\times10^4$ replications: $n\var(\hat\lambda) = 0.584$ vs. theory $0.580$; $n\var(\tilde\lambda) = 0.364$ vs. $0.36$.)` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 15, intro: R`(Suggested time: about 25 min.) Let $X_1,\dots,X_n\iid N(0,\sigma^2)$ with known mean 0 and unknown $\sigma>0$ (measurement errors of a calibrated instrument). Let $T = \sum_{i=1}^nX_i^2$.`, parts: [
    { k: 'a', pts: 5, topic: '9.7', q: R`Show with the factorization theorem that $T$ is sufficient for $\sigma^2$. Show that $\hat\sigma^2 = T/n$ is the MLE of $\sigma^2$ and that it is unbiased, with $\var(\hat\sigma^2) = 2\sigma^4/n$.`,
      h: [R`$f(x_1,\dots,x_n;\sigma^2) = (2\pi\sigma^2)^{-n/2}\exp\{-\sum x_i^2/(2\sigma^2)\}$ depends on the data only through $\sum x_i^2$.`, R`$X_i^2/\sigma^2\sim\chi^2_1$, which has mean 1 and variance 2.`],
      a: [[R`$\var(\hat\sigma^2)$ (use sigma, n)`, '2*sigma^4/n', { sigma: [0.2, 3], n: [1, 50, 'int'] }]],
      s: R`**Sufficiency.** By **independence**,
$$f(x_1,\dots,x_n;\sigma^2) = \underbrace{(2\pi\sigma^2)^{-n/2}\exp\left\{-\frac{\sum_ix_i^2}{2\sigma^2}\right\}}_{g\left(\sum_ix_i^2;\ \sigma^2\right)}\cdot\underbrace{1}_{h(x)},$$
so by the **factorization theorem** $T = \sum_iX_i^2$ is sufficient for $\sigma^2$.

**MLE.** With $v = \sigma^2$: $\ell_n(v) = -\frac n2\log v - \frac T{2v} + \text{const}$, score $\ell_n'(v) = -\frac n{2v} + \frac T{2v^2} = \frac n{2v^2}\left(\frac Tn - v\right)$, positive for $v<T/n$ and negative after, so $\hat\sigma^2 = T/n$ is the unique maximizer.

**Moments.** $X_i/\sigma\sim N(0,1)$, so $X_i^2/\sigma^2\sim\chi^2_1$ with mean 1 and variance 2. By **linearity** $\E(\hat\sigma^2) = \sigma^2$ (unbiased), and by **independence**
$$\var(\hat\sigma^2) = \frac1{n^2}\sum_i\var(X_i^2) = \frac{n\cdot2\sigma^4}{n^2} = \frac{2\sigma^4}n.$$` },
    { k: 'b', pts: 5, topic: '9.6', q: R`Compute the Fisher information for $v = \sigma^2$ and the Cramér–Rao lower bound for unbiased estimators of $\sigma^2$. Is $\hat\sigma^2$ efficient? Then give the Cramér–Rao bound for unbiased estimators of $\sigma$ itself.`,
      h: [R`$\log f(x;v) = -\frac12\log v - \frac{x^2}{2v} + c$; $\frac{\partial^2}{\partial v^2}\log f = \frac1{2v^2} - \frac{x^2}{v^3}$.`, R`For $g(v) = \sqrt v$, the bound is $g'(v)^2/I_n(v)$. Or reparametrize: $I(\sigma) = I(v)\left(\frac{\dd v}{\dd\sigma}\right)^2$.`],
      a: [[R`$I_1(\sigma^2)$ (use sigma)`, '1/(2*sigma^4)', { sigma: [0.2, 3] }], [R`efficient?`, { choice: ['Yes', 'No'], v: 0 }], [R`CRLB for $\sigma$ (use sigma, n)`, 'sigma^2/(2*n)', { sigma: [0.2, 3], n: [1, 50, 'int'] }]],
      s: R`**Fisher information for $v = \sigma^2$.** Per observation,
$$\frac{\partial}{\partial v}\log f = -\frac1{2v} + \frac{x^2}{2v^2},\qquad\frac{\partial^2}{\partial v^2}\log f = \frac1{2v^2} - \frac{x^2}{v^3},$$
and with $\E(X^2) = v$: $I_1(v) = -\frac1{2v^2} + \frac v{v^3} = \frac1{2v^2} = \frac1{2\sigma^4}$, $I_n(v) = \frac n{2\sigma^4}$.

**Cramér–Rao.** Any unbiased estimator $W$ of $\sigma^2$ has $\var(W)\ge\frac1{I_n(v)} = \frac{2\sigma^4}n$. By (a), $\var(\hat\sigma^2) = 2\sigma^4/n$: **$\hat\sigma^2$ attains the bound, so it is efficient** (the best unbiased estimator of $\sigma^2$).

**Bound for $\sigma$.** For unbiased estimators of $g(v) = \sqrt v = \sigma$, with $g'(v) = \frac1{2\sqrt v} = \frac1{2\sigma}$:
$$\var(W)\ge\frac{g'(v)^2}{I_n(v)} = \frac1{4\sigma^2}\cdot\frac{2\sigma^4}n = \frac{\sigma^2}{2n}.$$
(Equivalently $I_1(\sigma) = I_1(v)(2\sigma)^2 = 2/\sigma^2$.)` },
    { k: 'c', pts: 5, topic: '9.6', q: R`Using $\E|X_1| = \sigma\sqrt{2/\pi}$, show that $\tilde\sigma = \sqrt{\pi/2}\cdot\frac1n\sum_{i=1}^n|X_i|$ is unbiased for $\sigma$, compute $\var(\tilde\sigma)$, and show that its efficiency relative to the Cramér–Rao bound is $\frac1{\pi - 2}$ for every $n$. Without computing anything, explain how the Rao–Blackwell theorem could improve $\tilde\sigma$.`,
      h: [R`$\var|X_1| = \E(X_1^2) - (\E|X_1|)^2 = \sigma^2 - \frac{2\sigma^2}\pi$.`, R`Efficiency = CRLB / $\var(\tilde\sigma)$. Rao–Blackwell: condition on the sufficient statistic $T$.`],
      a: [[R`$\var(\tilde\sigma)$ (use sigma, n)`, 'sigma^2*(pi-2)/(2*n)', { sigma: [0.2, 3], n: [1, 50, 'int'] }], ['efficiency', '1/(pi-2)']],
      s: R`**Unbiased.** By **linearity**, $\E(\tilde\sigma) = \sqrt{\pi/2}\,\E|X_1| = \sqrt{\pi/2}\cdot\sigma\sqrt{2/\pi} = \sigma$.

**Variance.** $\var|X_1| = \E(X_1^2) - (\E|X_1|)^2 = \sigma^2 - \frac{2\sigma^2}\pi = \sigma^2\frac{\pi - 2}{\pi}$. By **independence**,
$$\var(\tilde\sigma) = \frac\pi2\cdot\frac{\var|X_1|}n = \frac\pi2\cdot\frac{\sigma^2(\pi - 2)}{\pi n} = \frac{\sigma^2(\pi - 2)}{2n}.$$
**Efficiency.** From (b) the bound is $\sigma^2/(2n)$, so
$$\frac{\text{CRLB}}{\var(\tilde\sigma)} = \frac{\sigma^2/(2n)}{\sigma^2(\pi - 2)/(2n)} = \frac1{\pi - 2}\approx0.876,$$
the same for every $n$: $\tilde\sigma$ is unbiased but not efficient; it needs about 14% more data than an efficient estimator. (Since both variances are exactly proportional to $1/n$, this is also $\operatorname{ARE}(\tilde\sigma,\sqrt{\hat\sigma^2})$.)

**Rao–Blackwell.** $\tilde\sigma$ is not a function of the sufficient statistic $T = \sum X_i^2$. The estimator $\sigma^\dagger = \E(\tilde\sigma\mid T)$ does not depend on $\sigma$ (because $T$ is **sufficient**), is still unbiased (iterated expectations), is a function of $T$ only, and has $\var(\sigma^\dagger)\le\var(\tilde\sigma)$ (law of total variance). So conditioning on $T$ gives an unbiased estimator of $\sigma$ at least as good (it is a constant times $\sqrt T$). (Simulation, $\sigma = 1.7$, $n = 20$, $5\times10^4$ replications: mean of $\tilde\sigma$ $1.700$, variance $0.0828$ vs. theory $0.0825$.)` },
  ] },
  // ---------------- Exercise 5 ----------------
  { k: '5', pts: 25, intro: R`(Suggested time: about 40 min.) A call centre receives $X_1,\dots,X_n\iid\Pois(\lambda)$ calls per hour. Staffing is planned for $\lambda\le2$, and the manager wants evidence that demand has grown:
$$H_0:\lambda\le2\qquad\text{versus}\qquad H_1:\lambda>2.$$
Over $n = 10$ hours, $S = \sum_{i=1}^{10}X_i = 29$ calls are recorded ($\hat\lambda = 2.9$). You may use the Poisson tail probabilities for $N\sim\Pois(20)$:

<table><tr><th>$k$</th><th>26</th><th>27</th><th>28</th><th>29</th><th>30</th></tr><tr><td>$P(N\ge k)$</td><td>0.1122</td><td>0.0779</td><td>0.0525</td><td>0.0343</td><td>0.0218</td></tr></table>`, parts: [
    { k: 'a', pts: 5, topic: '10.1', q: R`Show that $S\sim\Pois(n\lambda)$. Consider the tests that reject $H_0$ when $S\ge k$. Show that the size of such a test is $P(N\ge k)$ with $N\sim\Pois(20)$, and find the smallest $k$ for which the test has level $0.05$. What is its exact size? Do you reject?`,
      h: [R`MGF: $\psi_{X_1}(t) = e^{\lambda(e^t - 1)}$, then independence. Or: sums of independent Poissons are Poisson.`, R`Size $= \sup_{\lambda\le2}P_\lambda(S\ge k)$. Is $P_\lambda(S\ge k)$ increasing in $\lambda$? (Think of a Poisson process: more rate, more events.)`],
      a: [['k', '29'], ['exact size', '0.03433']],
      s: R`**Distribution of $S$.** $\psi_{X_1}(t) = \E(e^{tX_1}) = e^{\lambda(e^t - 1)}$, so by **independence** $\psi_S(t) = e^{n\lambda(e^t - 1)}$, the MGF of $\Pois(n\lambda)$; the MGF determines the distribution.

**Size.** The power function $\beta(\lambda) = P_\lambda(S\ge k)$ is **increasing** in $\lambda$ (a $\Pois(n\lambda')$ with $\lambda'>\lambda$ is a $\Pois(n\lambda)$ plus an independent $\Pois(n(\lambda' - \lambda))\ge0$). Hence
$$\text{size} = \sup_{\lambda\le2}\beta(\lambda) = \beta(2) = P(N\ge k),\qquad N\sim\Pois(20).$$
**Choice of $k$.** We need $P(N\ge k)\le0.05$: $k = 28$ gives $0.0525>0.05$, $k = 29$ gives $0.0343\le0.05$. So $k = 29$: reject if $S\ge29$. Its **exact size is 0.0343**, below 0.05 because $S$ is discrete (no $k$ gives exactly 0.05 without randomization).

**Decision.** $S = 29\ge29$: **reject $H_0$** at level 0.05.` },
    { k: 'b', pts: 5, topic: '10.3', q: R`Compute the exact p-value. Interpret it in one sentence, and say what it is **not**. The company runs the same test in 8 cities (this is one of them). Using the Bonferroni method at family-wise level 0.05, is this city still declared significant?`,
      h: [R`p-value $= P_{\lambda = 2}(S\ge s_{\text{obs}})$: the probability, under the boundary of $H_0$, of a result at least as extreme as observed.`, R`Bonferroni: reject $H_{0,j}$ when $p_j<\alpha/m$.`],
      a: [['p-value', '0.03433'], ['Bonferroni threshold', '0.05/8'], ['still significant?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**p-value.** $p = \sup_{\lambda\le2}P_\lambda(S\ge29) = P(N\ge29) = 0.0343$.

**Interpretation.** If demand were at the planned level $\lambda = 2$, a count of 29 or more calls in 10 hours would occur only about 3.4% of the time: moderate evidence (between 0.01 and 0.05) against $H_0$. It is **not** the probability that $H_0$ is true, and it does not measure how large the increase is.

**Bonferroni.** With $m = 8$ tests, reject only if $p<0.05/8 = 0.00625$. Since $0.0343>0.00625$, this city is **not** significant once we control the family-wise error rate (the probability of at least one false rejection among the 8 cities is then $\le0.05$).` },
    { k: 'c', pts: 5, topic: '10.2', q: R`Carry out the one-sided Wald test at level 0.05 (with the estimated standard error $\sqrt{\hat\lambda/n}$) and give its approximate p-value. Compare with the version that uses the standard error under $H_0$, $\sqrt{2/n}$.`,
      h: [R`$W = \frac{\hat\lambda - 2}{\sqrt{\hat\lambda/n}}$; reject if $W>z_{0.05} = 1.645$; p-value $= 1 - \Phi(W)$.`],
      a: [['W', '0.9/sqrt(0.29)'], ['p-value', '0.04734'], [R`$Z$ with the null se`, '0.9/sqrt(0.2)']],
      s: R`**Wald statistic.** The MLE is $\hat\lambda = \bar X = 2.9$ with $\widehat{\text{se}} = \sqrt{\hat\lambda/n} = \sqrt{0.29} = 0.5385$ (inverse Fisher information $\lambda/n$, plugged in):
$$W = \frac{\hat\lambda - 2}{\widehat{\text{se}}} = \frac{0.9}{0.5385} = 1.671.$$
At $\lambda = 2$, $W\xrightarrow{D}N(0,1)$ (CLT + Slutsky). $W = 1.671>1.645$: **reject** at level 0.05 (just). p-value $\approx1 - \Phi(1.671) = 0.0473$.

**Null se.** With $\text{se}_0 = \sqrt{2/10} = 0.4472$: $Z = 0.9/0.4472 = 2.012$, p-value $\approx0.022$. Both are asymptotically valid; they disagree here because $n = 10$ is small and $\hat\lambda$ is far from 2, which inflates $\widehat{\text{se}}$. The exact test of (a)–(b) gives $p = 0.034$, in between.` },
    { k: 'd', pts: 5, topic: '10.6', q: R`For the **two-sided** problem $H_0:\lambda = 2$ vs $H_1:\lambda\ne2$, derive the likelihood ratio statistic, compute it, and give the approximate p-value from Wilks' theorem. Do you reject at 0.05? Why can a one-sided test reject when the two-sided one does not?`,
      h: [R`$\ell(\lambda) = S\log\lambda - n\lambda + \text{const}$, so $\lambda_{\text{LR}} = 2\{S\log(\hat\lambda/2) - n(\hat\lambda - 2)\}$.`, R`Wilks: $\chi^2_1$ ($\dim\Theta - \dim\Theta_0 = 1 - 0$). $P(\chi^2_1>x) = 2\{1 - \Phi(\sqrt x)\}$.`],
      a: [['LRT statistic', '2*(29*log(1.45)-9)'], ['p-value', '0.05952'], ['reject at 0.05?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Statistic.** By independence, $\ell(\lambda) = S\log\lambda - n\lambda - \sum_i\log X_i!$, maximized at $\hat\lambda = S/n$. Under $H_0$ there is nothing to estimate ($\lambda = 2$), so
$$\lambda_{\text{LR}} = 2\{\ell(\hat\lambda) - \ell(2)\} = 2\left\{S\log\frac{\hat\lambda}2 - n(\hat\lambda - 2)\right\} = 2\{29\log1.45 - 9\} = 2\{10.776 - 9\} = 3.551.$$
**Wilks' theorem.** Under $H_0$, $\lambda_{\text{LR}}\xrightarrow{D}\chi^2_1$ ($r = \dim\Theta - \dim\Theta_0 = 1 - 0 = 1$). p-value $= P(\chi^2_1>3.551) = 2\{1 - \Phi(\sqrt{3.551})\} = 2\{1 - \Phi(1.884)\} = 0.0595$. Since $3.551<3.841$, we **do not reject** at level 0.05.

**One- vs two-sided.** The two-sided test spends its 5% in both tails (2.5% each, roughly), so it needs stronger evidence in the upward direction. A one-sided test puts all 5% on the side of $H_1$; the signed root $\sqrt{3.551} = 1.884$ gives a one-sided p-value of about $0.030$, close to the exact $0.034$. The direction of the alternative must be fixed **before** seeing the data.` },
    { k: 'e', pts: 5, topic: '10.1', q: R`Use the normal approximation for the test that rejects when $Z = \frac{\hat\lambda - 2}{\sqrt{2/n}}>1.645$. Write its approximate power function, compute the power at $\lambda = 3$ when $n = 10$, and find the smallest $n$ giving power at least 0.90 at $\lambda = 3$.`,
      h: [R`Reject iff $\hat\lambda>2 + 1.645\sqrt{2/n}$. Under $\lambda$, $\hat\lambda\overset{\text{approx}}{\sim}N(\lambda,\lambda/n)$.`, R`Power $\ge0.90$ iff $\frac{\lambda - 2 - 1.645\sqrt{2/n}}{\sqrt{\lambda/n}}\ge1.2816$. Solve for $\sqrt n$.`],
      a: [[R`power at $\lambda = 3$, $n = 10$`, '0.6853'], ['smallest n', '21']],
      s: R`**Power function.** The test rejects iff $\hat\lambda>2 + 1.645\sqrt{2/n}$. By the **CLT**, $\hat\lambda\overset{\text{approx}}{\sim}N(\lambda,\lambda/n)$ under $\lambda$, so
$$\beta(\lambda)\approx1 - \Phi\left(\frac{2 + 1.645\sqrt{2/n} - \lambda}{\sqrt{\lambda/n}}\right) = \Phi\left(\frac{\sqrt n(\lambda - 2) - 1.645\sqrt2}{\sqrt\lambda}\right).$$
At $\lambda = 2$ it equals $\Phi(-1.645) = 0.05$, and it increases with $\lambda$ and with $n$.

**At $\lambda = 3$, $n = 10$.** The cut-off is $2 + 1.645(0.4472) = 2.736$, and
$$\beta(3)\approx1 - \Phi\left(\frac{2.736 - 3}{\sqrt{0.3}}\right) = 1 - \Phi(-0.4827) = \Phi(0.4827) = 0.685.$$
(Monte Carlo with the exact $\Pois(30)$ distribution of $S$ gives $0.666$; the normal approximation is rough at $n = 10$.)

**Sample size.** Power $\ge0.90$ iff $\frac{\sqrt n(3 - 2) - 1.645\sqrt2}{\sqrt3}\ge1.2816$, i.e.
$$\sqrt n\ge1.645\sqrt2 + 1.2816\sqrt3 = 2.326 + 2.220 = 4.546\quad\Longrightarrow\quad n\ge20.67.$$
So $n = 21$ hours of data are needed: with 10 hours the manager detects a 50% increase in demand only about two times out of three.` },
  ] },
]);
