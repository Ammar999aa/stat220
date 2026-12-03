EXAM({ id: 'final4', title: 'Final Mock 4', summary: 'Original cumulative 3-hour mock final, slightly heavier on post-Midterm 2 material: minimum and spacing of two exponentials; 2X̄ vs the maximum for Unif(0, θ), CLT and exact bootstrap standard error; Normal MLE, Fisher matrix and a delta-method Wald CI for the coefficient of variation; Bernoulli sufficiency, Rao–Blackwell for p(1 − p) and the Cramér–Rao bound; two-proportion Wald test, power and sample size, an exact permutation test and Bonferroni vs Benjamini–Hochberg.',
  minutes: 180, original: true,
  intro: R`Original mock final (STAT 220, Fall 2026). **Assumptions:** the length of the final has not been announced, so this paper assumes **3 hours (180 min)**, with **3 double-sided A4 sheets** of handwritten formulae and a **simple calculator**. It is cumulative over Chapters 1–10 and **slightly heavier on material taught after Midterm 2: the end of Ch.9 and Ch.10** (about 40% of the points): 15% Chapters 1–4, 20% Chapters 5–8, 25% Chapter 9 (MLE, Fisher information, delta method), 15% end of Chapter 9 (sufficiency, Rao–Blackwell, Cramér–Rao), 25% Chapter 10. Points: **15 / 20 / 25 / 15 / 25 = 100**, in 5- and 10-point parts. Justify every step and label it the way the instructor does ("by independence", "by the LLN", "by the CLT", "by the CMT", "score equation", "factorization theorem", ...).

**Suggested time budget** (155 min of work + 25 min to check):
<ol>
<li>Exercise 1 (15 pts, Ch. 2–4): about **20 min**.</li>
<li>Exercise 2 (20 pts, Ch. 5–8): about **30 min**.</li>
<li>Exercise 3 (25 pts, Ch. 9): about **40 min**.</li>
<li>Exercise 4 (15 pts, Ch. 9, end): about **25 min**.</li>
<li>Exercise 5 (25 pts, Ch. 10): about **40 min** (numerical work).</li>
</ol>
Useful values: $\Phi(1.96) = 0.975$, $\Phi(1.645) = 0.95$, $\Phi(0.8416) = 0.80$, $\Phi(2.02) = 0.9783$, $\Phi(0.06) = 0.524$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point). Notation: $\Exp(\beta)$ has **mean** $\beta$, density $\frac1\beta e^{-x/\beta}$. If you are stuck on a part, take its result as given and move on.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 15, intro: R`(Suggested time: about 20 min.) Two components work in parallel. Their lifetimes $X$ and $Y$ are independent, $X\sim\Exp(\beta_1)$ and $Y\sim\Exp(\beta_2)$ (means $\beta_1$, $\beta_2$). Let
$$M = \min(X,Y)\ \ (\text{first failure}),\qquad D = \max(X,Y) - \min(X,Y) = |X - Y|.$$`, parts: [
    { k: 'a', pts: 5, topic: '2.9', q: R`Find the distribution of $M$ and compute $P(X<Y)$.`,
      h: [R`$P(M>m) = P(X>m, Y>m)$, then use independence. Survival function of $\Exp(\beta)$: $P(X>x) = e^{-x/\beta}$.`, R`$P(X<Y) = \int_0^\infty f_X(x)P(Y>x)\dd x$ (law of total probability, conditioning on $X$).`],
      a: [[R`$\E(M)$ (use b1, b2)`, 'b1*b2/(b1+b2)', { b1: [0.2, 5], b2: [0.2, 5] }], [R`$P(X<Y)$ (use b1, b2)`, 'b2/(b1+b2)', { b1: [0.2, 5], b2: [0.2, 5] }]],
      s: R`**Distribution of $M$.** For $m>0$, by **independence**,
$$P(M>m) = P(X>m,\,Y>m) \overset{\indep}{=} P(X>m)P(Y>m) = e^{-m/\beta_1}e^{-m/\beta_2} = \exp\left\{-m\left(\frac1{\beta_1} + \frac1{\beta_2}\right)\right\}.$$
This is the survival function of an exponential, so
$$M\sim\Exp\left(\frac{\beta_1\beta_2}{\beta_1 + \beta_2}\right),\qquad\E(M) = \frac{\beta_1\beta_2}{\beta_1+\beta_2}.$$
(The **rates** add: $1/\beta_M = 1/\beta_1 + 1/\beta_2$.)

**$P(X<Y)$.** By the **law of total probability** (conditioning on $X = x$) and independence,
$$P(X<Y) = \int_0^\infty\frac1{\beta_1}e^{-x/\beta_1}\,P(Y>x)\dd x = \frac1{\beta_1}\int_0^\infty e^{-x(1/\beta_1 + 1/\beta_2)}\dd x = \frac{1/\beta_1}{1/\beta_1 + 1/\beta_2} = \frac{\beta_2}{\beta_1+\beta_2}.$$
Check: if $\beta_2\gg\beta_1$ ($Y$ lives much longer), $P(X<Y)\to1$. With equal means it is $1/2$.` },
    { k: 'b', pts: 5, topic: '2.10', q: R`From now on $\beta_1 = \beta_2 = \beta$. State the memoryless property of $X$. Compute $P(M>m,\,D>d)$ for $m,d>0$, and deduce that $M$ and $D$ are independent. Identify the distribution of $D$.`,
      h: [R`Memoryless: $P(X>s+t\mid X>s) = P(X>t)$.`, R`By symmetry, $P(M>m, D>d) = 2P(X<Y,\ X>m,\ Y>X+d)$. Condition on $X = x$ and integrate over $x>m$.`],
      a: [[R`$D\sim$`, { choice: ['Exp(β)', 'Exp(β/2)', 'Gamma(2, β)', 'Exp(2β)'], v: 0 }], [R`$P(M>m, D>d)$ (use m, d, b)`, 'exp(-2*m/b)*exp(-d/b)', { m: [0.1, 3], d: [0.1, 3], b: [0.3, 4] }]],
      s: R`**Memoryless.** For $s,t>0$, $P(X>s+t\mid X>s) = \frac{e^{-(s+t)/\beta}}{e^{-s/\beta}} = e^{-t/\beta} = P(X>t)$: a component that has survived to time $s$ is "as good as new".

**Joint survival function.** The events $\{X<Y\}$ and $\{Y<X\}$ are symmetric (iid) and $P(X = Y) = 0$, so
$$P(M>m,\,D>d) = 2P(X<Y,\ X>m,\ Y - X>d) = 2\int_m^\infty\frac1\beta e^{-x/\beta}\,P(Y>x+d)\dd x$$
(conditioning on $X = x$, **independence**). Since $P(Y>x+d) = e^{-(x+d)/\beta}$,
$$P(M>m,\,D>d) = \frac2\beta e^{-d/\beta}\int_m^\infty e^{-2x/\beta}\dd x = \frac2\beta e^{-d/\beta}\cdot\frac\beta2e^{-2m/\beta} = \underbrace{e^{-2m/\beta}}_{P(M>m)}\cdot\underbrace{e^{-d/\beta}}_{P(D>d)}.$$
Taking $d\downarrow0$ gives $P(M>m) = e^{-2m/\beta}$ (consistent with (a)), and $m\downarrow0$ gives $P(D>d) = e^{-d/\beta}$. The joint survival function **factorizes** for all $m,d>0$, so the joint CDF factorizes and $M\indep D$, with
$$M\sim\Exp(\beta/2),\qquad D\sim\Exp(\beta).$$
**Interpretation (memorylessness):** at the first failure time $M$ the surviving component is as good as new, so the extra time $D$ it lives is a fresh $\Exp(\beta)$, whatever $M$ was.` },
    { k: 'c', pts: 5, topic: '3.3', q: R`The system fails at $\max(X,Y) = M + D$. Use (b) to compute $\E\{\max(X,Y)\}$ and $\var\{\max(X,Y)\}$, without computing the distribution of the maximum.`,
      h: [R`Linearity for the mean; for the variance, $\var(M+D) = \var(M) + \var(D)$ needs independence (or zero covariance). $\var\{\Exp(\beta)\} = \beta^2$.`],
      a: [[R`$\E\{\max(X,Y)\}$ (use b)`, '3*b/2', { b: [0.2, 5] }], [R`$\var\{\max(X,Y)\}$ (use b)`, '5*b^2/4', { b: [0.2, 5] }]],
      s: R`$\max(X,Y) = M + D$. By **linearity** of $\E(\cdot)$,
$$\E\{\max(X,Y)\} = \E(M) + \E(D) = \frac\beta2 + \beta = \frac{3\beta}2.$$
By **independence** of $M$ and $D$ (part (b)), $\cov(M,D) = 0$, so
$$\var\{\max(X,Y)\} = \var(M) + \var(D) = \frac{\beta^2}4 + \beta^2 = \frac{5\beta^2}{4}.$$
Check of the mean: $\E(\max) = \E(X) + \E(Y) - \E(\min) = 2\beta - \beta/2 = 3\beta/2$. (Simulation with $\beta = 2$, $2\times10^5$ draws: mean $3.003$, variance $5.01$; exact $3$ and $5$.) Running two components in parallel raises the expected lifetime by 50%, not 100%.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 30 min.) Let $X_1,\dots,X_n\iid\Unif(0,\theta)$ with unknown $\theta>0$. Consider
$$T_1 = 2\bar X_n\quad(\text{method of moments}),\qquad T_2 = X_{(n)} = \max_iX_i.$$
You may use: $X_{(n)}$ has density $f(x) = n x^{n-1}/\theta^n$ on $(0,\theta)$, $\E(X_{(n)}) = \frac{n\theta}{n+1}$ and $\E(X_{(n)}^2) = \frac{n\theta^2}{n+2}$.`, parts: [
    { k: 'a', pts: 5, topic: '6.2', q: R`Compute the bias, variance and MSE of $T_1$ and of $T_2$.`,
      h: [R`$\var(X_1) = \theta^2/12$, and $\var(\bar X_n) = \var(X_1)/n$ by independence.`, R`$\text{MSE} = \text{bias}^2 + \var$. For $T_2$: $\var = \E(X_{(n)}^2) - \{\E X_{(n)}\}^2$.`],
      a: [[R`$\text{MSE}(T_1)$ (use theta, n)`, 'theta^2/(3*n)', { theta: [0.5, 5], n: [1, 50, 'int'] }], [R`bias of $T_2$ (use theta, n)`, '-theta/(n+1)', { theta: [0.5, 5], n: [1, 50, 'int'] }], [R`$\text{MSE}(T_2)$ (use theta, n)`, '2*theta^2/((n+1)*(n+2))', { theta: [0.5, 5], n: [1, 50, 'int'] }]],
      s: R`**$T_1$.** By **linearity**, $\E(T_1) = 2\E(X_1) = 2\cdot\frac\theta2 = \theta$: unbiased. By **independence**,
$$\var(T_1) = 4\var(\bar X_n) = \frac{4}{n}\cdot\frac{\theta^2}{12} = \frac{\theta^2}{3n},\qquad\text{MSE}(T_1) = \frac{\theta^2}{3n}.$$
**$T_2$.** $\operatorname{bias}(T_2) = \frac{n\theta}{n+1} - \theta = -\frac{\theta}{n+1}$ (it always underestimates: $X_{(n)}<\theta$). Variance:
$$\var(T_2) = \frac{n\theta^2}{n+2} - \frac{n^2\theta^2}{(n+1)^2} = \frac{n\theta^2}{(n+1)^2(n+2)}.$$
Hence
$$\text{MSE}(T_2) = \frac{\theta^2}{(n+1)^2} + \frac{n\theta^2}{(n+1)^2(n+2)} = \frac{\theta^2\{(n+2) + n\}}{(n+1)^2(n+2)} = \frac{2\theta^2}{(n+1)(n+2)}.$$
(Simulation, $\theta = 1$, $n = 5$: $\text{MSE}(T_1)\approx0.0670$ vs $1/15 = 0.0667$; $\text{MSE}(T_2)\approx0.0479$ vs $1/21 = 0.0476$.)` },
    { k: 'b', pts: 5, topic: '6.3', q: R`Show that both estimators are consistent. Which has the smaller MSE, and for which $n$? What does this say about the **rate** at which each estimator approaches $\theta$?`,
      h: [R`$\text{MSE}\to0$ means convergence in quadratic mean, which implies convergence in probability (Markov/Chebyshev).`, R`Compare $\frac1{3n}$ with $\frac2{(n+1)(n+2)}$: reduce to a quadratic inequality in $n$.`],
      a: [[R`smallest $n$ with $\text{MSE}(T_2)<\text{MSE}(T_1)$`, '3']],
      s: R`**Consistency.** Both MSEs tend to 0 as $n\to\infty$, so $T_j\xrightarrow{\text{qm}}\theta$. Convergence in quadratic mean implies convergence in probability: by **Markov's inequality**,
$$P(|T_j - \theta|>\varepsilon)\le\frac{\E(T_j - \theta)^2}{\varepsilon^2} = \frac{\text{MSE}(T_j)}{\varepsilon^2}\to0.$$
So both are **consistent**.

**Comparison.**
$$\text{MSE}(T_2)<\text{MSE}(T_1)\iff\frac{2}{(n+1)(n+2)}<\frac1{3n}\iff6n<n^2 + 3n + 2\iff(n-1)(n-2)>0\iff n\ge3.$$
For $n = 1, 2$ they are equal (for $n = 1$, $T_1 = 2X_1$ and $T_2 = X_1$ are different but have the same MSE); for every $n\ge3$ the maximum wins.

**Rates.** $\text{MSE}(T_1)\asymp1/n$, so $T_1 - \theta = O_P(n^{-1/2})$, while $\text{MSE}(T_2)\asymp2/n^2$, so $T_2 - \theta = O_P(n^{-1})$: the maximum converges an order of magnitude faster. (Indeed $n(\theta - X_{(n)})\xrightarrow{D}\Exp(\theta)$, not a $\sqrt n$ normal limit.) Here the support depends on $\theta$, so the usual "$\sqrt n$, Fisher information" theory does not apply.` },
    { k: 'c', pts: 5, topic: '6.4', q: R`Use the CLT to derive the limiting distribution of $\sqrt n(T_1 - \theta)$, and give an approximate 95% confidence interval for $\theta$ based on $T_1$. Compute it for $n = 48$, $\bar x = 5$.`,
      h: [R`CLT for $\bar X_n$, then multiply by 2. Plug $T_1$ into the standard error (Slutsky).`],
      a: [['CI lower', '10-1.96*10/12'], ['CI upper', '10+1.96*10/12']],
      s: R`**CLT** (iid, finite variance $\theta^2/12$): $\sqrt n(\bar X_n - \theta/2)\xrightarrow{D}N(0,\theta^2/12)$. Multiplying by 2 (continuous mapping, $x\mapsto2x$):
$$\sqrt n(T_1 - \theta)\xrightarrow{D}N\left(0, \frac{\theta^2}{3}\right).$$
**CI.** $\text{se}(T_1) = \theta/\sqrt{3n}$, estimated by $\widehat{\text{se}} = T_1/\sqrt{3n}$ (consistent by the LLN and the CMT, so **Slutsky** keeps the $N(0,1)$ limit of the studentized statistic). Approximate 95% CI:
$$T_1\pm1.96\,\frac{T_1}{\sqrt{3n}}.$$
**Numbers.** $T_1 = 2\bar x = 10$, $\sqrt{3n} = \sqrt{144} = 12$, $\widehat{\text{se}} = 0.833$:
$$10\pm1.96(0.833) = [8.37,\ 11.63].$$
(Remark: if the observed maximum were, say, $10.9$, every $\theta<10.9$ would be impossible, so the left part of this interval would be silly. This is another sign that $T_1$ throws information away.)` },
    { k: 'd', pts: 5, topic: '8.1', q: R`Let $T_1^* = 2\bar X_n^*$ where $X_1^*,\dots,X_n^*$ is a nonparametric bootstrap sample. Compute the bootstrap variance $\var^*(T_1^*)$ **exactly** (no simulation) in terms of $\hat\sigma^2 = \frac1n\sum_i(X_i - \bar X_n)^2$. For the data of (c), with $\hat\sigma^2 = 8.4$, give the bootstrap standard error and the normal-based bootstrap 95% CI. What would Monte Carlo resampling with $B$ replicates add?`,
      h: [R`Conditional on the data, $X_i^*$ are iid from $\hat F_n$, whose variance is $\hat\sigma^2$ (the plug-in variance, divisor $n$).`],
      a: [[R`$\var^*(T_1^*)$ (use s2 $=\hat\sigma^2$, n)`, '4*s2/n', { s2: [0.5, 10], n: [2, 60, 'int'] }], [R`bootstrap se`, '2*sqrt(8.4/48)'], ['CI lower', '10-1.96*2*sqrt(8.4/48)'], ['CI upper', '10+1.96*2*sqrt(8.4/48)']],
      s: R`Conditional on the data, $X_1^*,\dots,X_n^*$ are **iid from $\hat F_n$**, which puts mass $1/n$ on each $X_j$ and has variance $\var^*(X_1^*) = \frac1n\sum_j(X_j - \bar X_n)^2 = \hat\sigma^2$. By (conditional) **independence**,
$$\var^*(T_1^*) = 4\var^*(\bar X_n^*) = \frac{4\hat\sigma^2}{n}.$$
**Numbers.** $\widehat{\text{se}}_{\text{boot}} = 2\sqrt{8.4/48} = 2\sqrt{0.175} = 0.837$, and the normal bootstrap CI is
$$T_1\pm1.96\,\widehat{\text{se}}_{\text{boot}} = 10\pm1.64 = [8.36,\ 11.64],$$
very close to (c): there the se used the model ($\var X = \theta^2/12$ with $\theta = 10$ gives $8.33$), here the nonparametric plug-in $\hat\sigma^2 = 8.4$.

**Monte Carlo.** Drawing $B$ bootstrap samples and taking the sample variance of $T_{1,1}^*,\dots,T_{1,B}^*$ only *approximates* $4\hat\sigma^2/n$; the error vanishes as $B\to\infty$ (by the LLN, conditionally on the data). For a linear statistic like $\bar X_n$ the exact answer is available, so simulation adds nothing; it is needed for statistics (median, ratio, ...) whose bootstrap variance has no closed form.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 25, intro: R`(Suggested time: about 40 min.) A lab measures a quantity repeatedly; the measurements are $X_1,\dots,X_n\iid N(\mu,\sigma^2)$ with both $\mu\ne0$ and $\sigma>0$ unknown. The precision of the method is summarized by the **coefficient of variation**
$$\tau = g(\mu,\sigma) = \frac\sigma\mu.$$
Data: $n = 50$, $\sum_ix_i = 500$, $\sum_ix_i^2 = 5128$.`, parts: [
    { k: 'a', pts: 5, topic: '9.2', q: R`Write the log-likelihood $\ell_n(\mu,\sigma)$ and derive the MLE $(\hat\mu,\hat\sigma)$. Compute it for the data.`,
      h: [R`$\ell_n = -n\log\sigma - \frac1{2\sigma^2}\sum_i(X_i - \mu)^2 + \text{const}$. Solve $\partial_\mu\ell_n = 0$ first; it does not involve $\sigma$.`, R`$\frac1n\sum x_i^2 - \bar x^2 = \hat\sigma^2$.`],
      a: [[R`$\hat\mu$`, '10'], [R`$\hat\sigma$`, '1.6']],
      s: R`**Log-likelihood** (independence):
$$\ell_n(\mu,\sigma) = \sum_{i=1}^n\left\{-\log\sigma - \frac12\log(2\pi) - \frac{(X_i-\mu)^2}{2\sigma^2}\right\} = -n\log\sigma - \frac{1}{2\sigma^2}\sum_i(X_i - \mu)^2 + \text{const}.$$
**Score equations.**
$$\frac{\partial\ell_n}{\partial\mu} = \frac1{\sigma^2}\sum_i(X_i - \mu) = 0\ \Rightarrow\ \hat\mu = \bar X_n;\qquad\frac{\partial\ell_n}{\partial\sigma} = -\frac n\sigma + \frac1{\sigma^3}\sum_i(X_i - \mu)^2 = 0\ \Rightarrow\ \hat\sigma^2 = \frac1n\sum_i(X_i - \bar X_n)^2.$$
It is the global maximum: for any fixed $\sigma$, $\sum_i(X_i - \mu)^2$ is minimized at $\mu = \bar X_n$; then the profile $-n\log\sigma - n\hat\sigma^2/(2\sigma^2)$ increases for $\sigma<\hat\sigma$ and decreases after.

**Numbers.** $\hat\mu = 500/50 = 10$; $\hat\sigma^2 = \frac{5128}{50} - 10^2 = 102.56 - 100 = 2.56$, so $\hat\sigma = 1.6$.` },
    { k: 'b', pts: 5, topic: '9.3', q: R`Compute the Fisher information matrix $I_1(\mu,\sigma)$ of one observation (parametrized by $\sigma$, not $\sigma^2$) and its inverse. What are the asymptotic variances of $\hat\mu$ and $\hat\sigma$, and are they asymptotically correlated?`,
      h: [R`Second derivatives of $\log f = -\log\sigma - (x-\mu)^2/(2\sigma^2)$: $\partial^2_\mu = -1/\sigma^2$, $\partial_\mu\partial_\sigma = -2(x-\mu)/\sigma^3$, $\partial^2_\sigma = 1/\sigma^2 - 3(x-\mu)^2/\sigma^4$.`],
      a: [[R`$I_1$ entry $(\sigma,\sigma)$ (use sigma)`, '2/sigma^2', { sigma: [0.2, 5] }], [R`asymptotic variance of $\sqrt n(\hat\sigma - \sigma)$ (use sigma)`, 'sigma^2/2', { sigma: [0.2, 5] }]],
      s: R`For one observation, $\log f(x;\mu,\sigma) = -\log\sigma - \frac{(x-\mu)^2}{2\sigma^2} + c$, and
$$\frac{\partial^2\log f}{\partial\mu^2} = -\frac1{\sigma^2},\qquad\frac{\partial^2\log f}{\partial\mu\,\partial\sigma} = -\frac{2(x-\mu)}{\sigma^3},\qquad\frac{\partial^2\log f}{\partial\sigma^2} = \frac1{\sigma^2} - \frac{3(x-\mu)^2}{\sigma^4}.$$
Taking $-\E(\cdot)$ with $\E(X - \mu) = 0$ and $\E(X-\mu)^2 = \sigma^2$:
$$I_1(\mu,\sigma) = \begin{pmatrix}1/\sigma^2 & 0\\ 0 & 2/\sigma^2\end{pmatrix},\qquad I_1(\mu,\sigma)^{-1} = \begin{pmatrix}\sigma^2 & 0\\ 0 & \sigma^2/2\end{pmatrix}.$$
By asymptotic normality of the MLE, $\sqrt n\big((\hat\mu,\hat\sigma) - (\mu,\sigma)\big)\xrightarrow{D}N_2\big(0, I_1^{-1}\big)$: so $\hat\mu$ has asymptotic variance $\sigma^2/n$ (exact here), $\hat\sigma$ has asymptotic variance $\sigma^2/(2n)$, and the off-diagonal 0 says they are asymptotically **uncorrelated** (for the normal, $\bar X_n\indep S_n^2$ even exactly).` },
    { k: 'c', pts: 10, topic: '9.4', q: R`Give the MLE $\hat\tau$ of $\tau = \sigma/\mu$ and justify it. Use the multivariate delta method to show that
$$\sqrt n(\hat\tau - \tau)\xrightarrow{D}N\left(0,\ \tau^4 + \frac{\tau^2}2\right).$$
Where is the assumption $\mu\ne0$ needed?`,
      h: [R`Equivariance of the MLE: the MLE of $g(\mu,\sigma)$ is $g(\hat\mu,\hat\sigma)$.`, R`$\nabla g = \left(\partial_\mu g,\ \partial_\sigma g\right) = \left(-\frac\sigma{\mu^2},\ \frac1\mu\right)$. Asymptotic variance $= \nabla g^\top I_1^{-1}\nabla g$.`],
      a: [[R`asymptotic variance of $\sqrt n(\hat\tau - \tau)$ (use mu, sigma)`, '(sigma/mu)^4+(sigma/mu)^2/2', { mu: [0.5, 5], sigma: [0.2, 3] }]],
      s: R`**MLE.** By **equivariance** of the MLE, $\hat\tau = g(\hat\mu,\hat\sigma) = \hat\sigma/\hat\mu = \hat\sigma/\bar X_n$.

**Delta method.** $g(\mu,\sigma) = \sigma/\mu$ is differentiable wherever $\mu\ne0$, with gradient
$$\nabla g(\mu,\sigma) = \begin{pmatrix}-\sigma/\mu^2\\ 1/\mu\end{pmatrix}\ne0.$$
From (b), $\sqrt n\big((\hat\mu,\hat\sigma) - (\mu,\sigma)\big)\xrightarrow{D}N_2(0, I_1^{-1})$, so by the **multivariate delta method**
$$\sqrt n(\hat\tau - \tau)\xrightarrow{D}N\big(0,\ \nabla g^\top I_1^{-1}\nabla g\big),\qquad\nabla g^\top I_1^{-1}\nabla g = \frac{\sigma^2}{\mu^4}\cdot\sigma^2 + \frac1{\mu^2}\cdot\frac{\sigma^2}2 = \tau^4 + \frac{\tau^2}2.$$
(The cross term vanishes because $I_1^{-1}$ is diagonal.) The first term is the uncertainty coming from $\hat\mu$, the second from $\hat\sigma$.

**Where $\mu\ne0$ is used.** $g$ is not defined (let alone differentiable) at $\mu = 0$; the delta method needs $g$ differentiable at the true parameter. When $\mu$ is close to 0, $\tau^4$ explodes and $\hat\tau$ is very unstable.` },
    { k: 'd', pts: 5, topic: '6.4', q: R`Compute $\hat\tau$, its estimated standard error, and an approximate 95% Wald confidence interval for $\tau$ from the data.`,
      h: [R`$\widehat{\text{se}}(\hat\tau) = \sqrt{(\hat\tau^4 + \hat\tau^2/2)/n}$ (plug-in; Slutsky).`],
      a: [[R`$\hat\tau$`, '0.16'], [R`$\widehat{\text{se}}(\hat\tau)$`, 'sqrt((0.16^4+0.16^2/2)/50)'], ['CI lower', '0.16-1.96*sqrt((0.16^4+0.16^2/2)/50)'], ['CI upper', '0.16+1.96*sqrt((0.16^4+0.16^2/2)/50)']],
      s: R`$\hat\tau = 1.6/10 = 0.16$. Plugging $\hat\tau$ into the asymptotic variance (consistent by the CMT, so **Slutsky** applies):
$$\widehat{\text{se}}(\hat\tau) = \sqrt{\frac{\hat\tau^4 + \hat\tau^2/2}{n}} = \sqrt{\frac{0.000655 + 0.0128}{50}} = \sqrt{0.000269} = 0.0164.$$
**95% Wald CI:** $\hat\tau\pm1.96\,\widehat{\text{se}} = 0.16\pm0.0322 = [0.128,\ 0.192]$.

The coefficient of variation is estimated to within about $\pm3$ percentage points. (Simulation with $\mu = 10$, $\sigma = 1.6$, $n = 50$: the standard deviation of $\hat\tau$ over $5\times10^4$ samples is $0.0164$, matching the delta method.)` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 15, intro: R`(Suggested time: about 25 min.) Let $X_1,\dots,X_n\iid\Ber(p)$, $n\ge2$, $p\in(0,1)$, and $S = \sum_{i=1}^nX_i$, $\hat p = S/n$. The quantity of interest is the variance of one trial, $\vartheta = p(1-p)$.`, parts: [
    { k: 'a', pts: 5, topic: '9.7', q: R`Show that $S$ is sufficient for $p$ in two ways: (i) with the factorization theorem, (ii) by computing the conditional distribution of $(X_1,\dots,X_n)$ given $S = s$.`,
      h: [R`$f(x_1,\dots,x_n;p) = \prod_ip^{x_i}(1-p)^{1-x_i}$.`, R`$P(X = x\mid S = s) = P(X = x)/P(S = s)$ for $x$ with $\sum x_i = s$, and $S\sim\Bin(n,p)$.`],
      a: [[R`$P(X_1 = 1\mid S = s)$ (use s, n)`, 's/n', { s: [0, 10, 'int'], n: [10, 30, 'int'] }]],
      s: R`**(i) Factorization.** By **independence**,
$$f(x_1,\dots,x_n;p) = \prod_{i=1}^np^{x_i}(1-p)^{1-x_i} = \underbrace{p^{s}(1-p)^{n-s}}_{g(s;\,p)}\cdot\underbrace{1}_{h(x)},\qquad s = \sum_ix_i.$$
By the **factorization theorem**, $S$ is sufficient.

**(ii) Definition.** For $x\in\{0,1\}^n$ with $\sum_ix_i = s$, since $S\sim\Bin(n,p)$,
$$P(X = x\mid S = s) = \frac{P(X = x)}{P(S = s)} = \frac{p^s(1-p)^{n-s}}{\binom ns p^s(1-p)^{n-s}} = \frac1{\binom ns},$$
and $0$ if $\sum x_i\ne s$. This does not depend on $p$: given $S = s$, all $\binom ns$ arrangements of the successes are equally likely, so the data carry no further information about $p$. In particular $P(X_1 = 1\mid S = s) = s/n$.` },
    { k: 'b', pts: 5, topic: '9.7', q: R`Let $W = \1\{X_1 = 1, X_2 = 0\}$. Show that $W$ is unbiased for $\vartheta$. Compute its Rao–Blackwellization $\tilde W = \E(W\mid S)$, and show that $\tilde W = \frac{n}{n-1}\hat p(1-\hat p)$. Why is $\tilde W$ better than $W$?`,
      h: [R`$\E(W\mid S = s) = P(X_1 = 1, X_2 = 0\mid S = s)$: count the arrangements with a 1 in position 1, a 0 in position 2, and $s-1$ ones among the remaining $n - 2$ positions.`],
      a: [[R`$\E(W\mid S = s)$ (use s, n)`, 's*(n-s)/(n*(n-1))', { s: [0, 10, 'int'], n: [11, 30, 'int'] }]],
      s: R`**Unbiased.** By **independence**, $\E(W) = P(X_1 = 1)P(X_2 = 0) = p(1-p) = \vartheta$.

**Rao–Blackwellization.** Because $S$ is sufficient, $\E(W\mid S)$ does not depend on $p$, so it is a genuine estimator. By (a)(ii), given $S = s$ the $\binom ns$ arrangements are equally likely, and those with $X_1 = 1$, $X_2 = 0$ number $\binom{n-2}{s-1}$:
$$\E(W\mid S = s) = \frac{\binom{n-2}{s-1}}{\binom ns} = \frac{(n-2)!}{(s-1)!\,(n-s-1)!}\cdot\frac{s!\,(n-s)!}{n!} = \frac{s(n-s)}{n(n-1)}.$$
Hence
$$\tilde W = \frac{S(n-S)}{n(n-1)} = \frac{n}{n-1}\cdot\frac Sn\left(1 - \frac Sn\right) = \frac{n}{n-1}\hat p(1-\hat p).$$
**Why better.** By the **Rao–Blackwell theorem**, $\E(\tilde W) = \E(W) = \vartheta$ (tower property) and $\var(\tilde W) = \var(W) - \E\{\var(W\mid S)\}\le\var(W)$, strictly here since $W$ is not a function of $S$. ($W$ only takes values 0 and 1 and uses two observations!) Note also that the plug-in $\hat p(1-\hat p)$ is biased: $\E\{\hat p(1-\hat p)\} = \frac{n-1}n\vartheta$, and the factor $\frac n{n-1}$ is the same correction as in $S_n^2$.` },
    { k: 'c', pts: 5, topic: '9.6', q: R`Compute the Cramér–Rao lower bound for unbiased estimators of $\vartheta = p(1-p)$. What happens at $p = 1/2$, and can $\tilde W$ attain the bound? Finally, give the delta-method limit of $\sqrt n\{\hat p(1-\hat p) - \vartheta\}$ and explain why it fails at $p = 1/2$; what is the limit of $n\{\hat p(1-\hat p) - \tfrac14\}$ there?`,
      h: [R`$I_n(p) = \frac{n}{p(1-p)}$; CRLB for $g(p)$: $\frac{g'(p)^2}{I_n(p)}$ with $g'(p) = 1 - 2p$.`, R`At $p = 1/2$: $\hat p(1-\hat p) - \frac14 = -(\hat p - \tfrac12)^2$. Then CLT + CMT.`],
      a: [['CRLB (use p, n)', '(1-2*p)^2*p*(1-p)/n', { p: [0.05, 0.95], n: [2, 50, 'int'] }], [R`can $\tilde W$ attain it?`, { choice: ['Yes, for every p', 'Only at p = 1/2', 'No'], v: 2 }], [R`limit of $n\{\hat p(1-\hat p) - 1/4\}$`, { choice: ['N(0, 1/4)', '−¼ χ²₁', 'point mass at 0', '¼ χ²₁'], v: 1 }]],
      s: R`**Fisher information.** $\log f(x;p) = x\log p + (1-x)\log(1-p)$, $\frac{\partial^2}{\partial p^2}\log f = -\frac x{p^2} - \frac{1-x}{(1-p)^2}$, so $I_1(p) = \frac1p + \frac1{1-p} = \frac1{p(1-p)}$ and $I_n(p) = \frac n{p(1-p)}$.

**CRLB.** For unbiased estimators of $g(p) = p(1-p)$, $g'(p) = 1 - 2p$:
$$\var(T)\ge\frac{g'(p)^2}{I_n(p)} = \frac{(1-2p)^2p(1-p)}{n}.$$
**At $p = 1/2$** the bound is $0$. No unbiased estimator has zero variance (it would be constant, equal to $1/4$, and could not be unbiased for other $p$), so the bound is not attained there. More generally the bound is attained only by estimators that are affine in the score $\frac{S - np}{p(1-p)}$, i.e. affine in $S$; $\tilde W$ is quadratic in $S$, so it **never attains it** (its variance is strictly above the bound; e.g. $n = 6$, $p = 0.3$: simulated $\var(\tilde W)\approx0.0085$ vs CRLB $0.0056$). It is still the best unbiased estimator (it is an unbiased function of the complete sufficient statistic $S$): the bound is simply not sharp here.

**Delta method.** By the **CLT**, $\sqrt n(\hat p - p)\xrightarrow{D}N(0, p(1-p))$, so for $p\ne1/2$ (where $g'(p)\ne0$)
$$\sqrt n\{\hat p(1-\hat p) - p(1-p)\}\xrightarrow{D}N\big(0, (1-2p)^2p(1-p)\big)$$
(the asymptotic variance equals the CRLB: the MLE is asymptotically efficient). At $p = 1/2$, $g'(1/2) = 0$ and the limit is a point mass at 0: wrong scaling. Exactly,
$$\hat p(1-\hat p) - \tfrac14 = -\left(\hat p - \tfrac12\right)^2\ \Rightarrow\ n\left\{\hat p(1-\hat p) - \tfrac14\right\} = -\left\{\sqrt n\left(\hat p - \tfrac12\right)\right\}^2\xrightarrow{D}-\tfrac14\chi^2_1,$$
by the CLT ($\sqrt n(\hat p - \frac12)\xrightarrow{D}N(0,\frac14)$, i.e. $\frac12Z$) and the **CMT** with $z\mapsto-z^2$.` },
  ] },
  // ---------------- Exercise 5 ----------------
  { k: '5', pts: 25, intro: R`(Suggested time: about 40 min.) A clinical trial compares a new treatment (A) with the standard one (B). Out of $n_1 = 200$ patients on A, $X = 120$ recover; out of $n_2 = 200$ patients on B, $Y = 100$ recover. Model: $X\sim\Bin(n_1,p_1)\indep Y\sim\Bin(n_2,p_2)$. Let $\delta = p_1 - p_2$.`, parts: [
    { k: 'a', pts: 10, topic: '10.2', q: R`Test $H_0:\delta = 0$ versus $H_1:\delta\ne0$ with the size-$0.05$ Wald test (unpooled standard error). Give the statistic, your decision, the p-value, and the 95% Wald confidence interval for $\delta$. Explain the relation between the test and the interval.`,
      h: [R`$\hat\delta = \hat p_1 - \hat p_2$, $\widehat{\text{se}} = \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}}$ (independence of the samples).`, R`p-value $= 2\Phi(-|W|)$; reject when $0$ is outside $\hat\delta\pm1.96\,\widehat{\text{se}}$.`],
      a: [['W', '0.1/sqrt(0.6*0.4/200+0.25/200)'], ['p-value', '0.04335'], ['CI lower', '0.1-1.96*sqrt(0.00245)'], ['CI upper', '0.1+1.96*sqrt(0.00245)']],
      s: R`**Estimates.** $\hat p_1 = 0.6$, $\hat p_2 = 0.5$, $\hat\delta = 0.1$. By **independence** of the two samples, $\var(\hat\delta) = \frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}$, estimated by
$$\widehat{\text{se}} = \sqrt{\frac{0.6\cdot0.4}{200} + \frac{0.5\cdot0.5}{200}} = \sqrt{0.0012 + 0.00125} = \sqrt{0.00245} = 0.0495.$$
**Wald statistic.** $W = \frac{\hat\delta - 0}{\widehat{\text{se}}} = \frac{0.1}{0.0495} = 2.02$. Under $H_0$, $W\xrightarrow{D}N(0,1)$ (CLT for each $\hat p_j$, independence, **Slutsky** for the estimated se). Since $|W| = 2.02>1.96$, **reject $H_0$** at size $0.05$.

**p-value:** $2\Phi(-2.02) = 2(1 - 0.9783)\approx0.043$: moderate evidence against $H_0$ (between 0.01 and 0.05).

**95% CI:** $0.1\pm1.96(0.0495) = 0.1\pm0.097 = [0.003,\ 0.197]$.

**Duality.** The size-$\alpha$ Wald test rejects $\delta = \delta_0$ iff $|\hat\delta - \delta_0|>z_{\alpha/2}\widehat{\text{se}}$ iff $\delta_0\notin\hat\delta\pm z_{\alpha/2}\widehat{\text{se}}$. Here $0\notin[0.003, 0.197]$, but only just, matching a p-value just below $0.05$.` },
    { k: 'b', pts: 5, topic: '10.2', q: R`Suppose the true values are $p_1 = 0.6$, $p_2 = 0.5$, with $n$ patients per group. Using the approximation $\text{se}\approx\sqrt{\{p_1(1-p_1) + p_2(1-p_2)\}/n}$, write the power of the size-$0.05$ Wald test. Evaluate it at $n = 200$, and find the smallest $n$ per group giving power at least $0.80$ (neglect the tiny opposite-side term).`,
      h: [R`Power $= P(|W|>1.96)\approx\Phi\left(\frac\delta{\text{se}} - 1.96\right) + \Phi\left(-\frac\delta{\text{se}} - 1.96\right)$.`, R`Power $0.80$ needs $\frac\delta{\text{se}} - 1.96 = 0.8416$, i.e. $\sqrt n = (1.96 + 0.8416)\sqrt{0.49}/0.1$.`],
      a: [['power at n = 200', '0.5241'], ['smallest n per group', '385']],
      s: R`Under the alternative, $W\approx N(\delta/\text{se}, 1)$ (the estimated se is consistent, **Slutsky**), so
$$\beta(\delta) = P(|W|>1.96)\approx\Phi\left(\frac{\delta}{\text{se}} - 1.96\right) + \Phi\left(-\frac{\delta}{\text{se}} - 1.96\right),\qquad\text{se} = \sqrt{\frac{0.24 + 0.25}{n}} = \frac{0.7}{\sqrt n}.$$
**At $n = 200$:** $\delta/\text{se} = 0.1\sqrt{200}/0.7 = 2.02$, so $\beta\approx\Phi(0.06) + \Phi(-3.98)\approx0.524 + 0.00003\approx0.524$. A real 10-point improvement is detected only about half the time: the trial in (a) was lucky to reject. (Simulation with $2\times10^5$ trials: $0.520$.)

**Sample size.** Neglecting the second term, power $\ge0.80$ iff $\frac{0.1\sqrt n}{0.7} - 1.96\ge0.8416$ iff
$$\sqrt n\ge\frac{0.7(1.96 + 0.8416)}{0.1} = 19.61\ \Rightarrow\ n\ge384.6,$$
so **$n = 385$ patients per group** (simulated power at $n = 385$: $0.799$).` },
    { k: 'c', pts: 5, topic: '10.5', q: R`A small pilot study measured recovery times (days): A: $3, 5, 8$; B: $6, 9, 10$. Using $T = \bar y_B - \bar x_A$ and the exact permutation distribution, compute the one-sided p-value for $H_0$: "the two groups have the same distribution" against "B takes longer". What is the smallest p-value this design can ever produce?`,
      h: [R`There are $\binom63 = 20$ ways to choose which 3 of the pooled values $\{3,5,6,8,9,10\}$ (total 41) are labelled B. $T = \frac{2\,(\text{sum of B}) - 41}{3}$ is increasing in the B-sum.`],
      a: [['observed T', '3'], ['p-value', '2/20'], ['smallest possible p-value', '1/20']],
      s: R`**Observed statistic.** $\bar y_B = 25/3$, $\bar x_A = 16/3$, $t_{\text{obs}} = 3$.

**Permutation distribution.** Under $H_0$ the labels are exchangeable: each of the $\binom63 = 20$ choices of the three "B" values from the pooled data $\{3,5,6,8,9,10\}$ is equally likely. Since the total is $41$, $T = \frac{\text{B-sum} - (41 - \text{B-sum})}{3} = \frac{2\,\text{B-sum} - 41}{3}$, increasing in the B-sum, so $T\ge3\iff\text{B-sum}\ge25$. The triples with sum $\ge25$ are $\{8,9,10\}$ (27) and $\{6,9,10\}$ (25, observed): 2 of 20.
$$\text{p-value} = P_{H_0}(T\ge t_{\text{obs}}) = \frac{2}{20} = 0.10.$$
No rejection at level $0.05$. The p-value is **exact** (no normal approximation, no distributional assumption). The smallest possible p-value is $1/20 = 0.05$ (when the three B values are the three largest): with 3 vs 3 observations this test can never reject at level $0.01$.` },
    { k: 'd', pts: 5, topic: '10.7', q: R`Besides recovery, the trial tested $m = 5$ secondary endpoints, with p-values $0.004,\ 0.011,\ 0.020,\ 0.031,\ 0.240$. How many hypotheses are rejected by (i) the Bonferroni method at family-wise level $0.05$, (ii) the Benjamini–Hochberg procedure at FDR level $0.05$? What does each method control?`,
      h: [R`Bonferroni: reject $H_{0i}$ if $p_i<\alpha/m$. BH: sort $p_{(1)}\le\dots\le p_{(m)}$, find the largest $j$ with $p_{(j)}\le j\alpha/m$, reject $p_{(1)},\dots,p_{(j)}$.`],
      a: [['Bonferroni rejections', '1'], ['BH rejections', '4']],
      s: R`**(i) Bonferroni.** Threshold $\alpha/m = 0.05/5 = 0.01$. Only $0.004<0.01$: **1 rejection**. It controls the **family-wise error rate** $P(\text{at least one false rejection})\le\alpha$, by the union bound: $P\left(\bigcup_{i\in\text{true nulls}}\{p_i<\alpha/m\}\right)\le m\cdot\frac\alpha m = \alpha$.

**(ii) Benjamini–Hochberg.** Compare the sorted p-values with $j\alpha/m = 0.01, 0.02, 0.03, 0.04, 0.05$:
$$0.004\le0.01\ \checkmark,\quad0.011\le0.02\ \checkmark,\quad0.020\le0.03\ \checkmark,\quad0.031\le0.04\ \checkmark,\quad0.240>0.05.$$
The largest $j$ with $p_{(j)}\le j\alpha/m$ is $j = 4$: **4 rejections**. BH controls the **false discovery rate**, $\E(\text{false rejections}/\text{rejections})\le\alpha$ (for independent tests), a weaker requirement than the FWER, hence more rejections and more power.` },
  ] },
]);
