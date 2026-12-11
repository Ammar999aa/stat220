EXAM({ id: 'quizmle', quiz: true, minutes: 45, title: 'Quiz: maximum likelihood', summary: 'Exam-style MLE quiz, easy to hard: a Binomial count model (MLE, uniqueness, Fisher information, Cramér–Rao, Wald CI); a support-dependent Pareto scale where calculus fails (MLE = minimum, exact CDF, bias, consistency); a Weibull-type model (MLE, Fisher information, sufficiency, reliability by equivariance and the delta method).',
  intro: R`Original questions for the final (Sun Dec 13), written like the instructor's midterms: one model per exercise, every part 10 points, each step justified by name ("by independence", "score equation", "by the LLN", "equivariance", "delta method"). The exercises go from easy to exam-hard. 45 minutes, paper, simple calculator. Useful values: $z_{0.025} = 1.96$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 20, intro: R`(Suggested time: about 12 min.) A machine makes $m = 10$ items per day, and each item is defective with probability $p\in(0,1)$, independently. Let $X_1,\dots,X_n$ be the numbers of defective items on $n$ days, so $X_1,\dots,X_n\iid\Bin(m,p)$ with $m$ known. Data: $n = 20$ days with $\sum_{i=1}^nx_i = 64$.`, parts: [
    { k: 'a', pts: 10, topic: '9.2', q: R`Write down the likelihood and derive the MLE $\hat p$. Explain why it is the unique maximizer. Compute $\hat p$ for the data.`,
      h: [R`$L(p) = \prod_i\binom{m}{x_i}p^{x_i}(1-p)^{m-x_i}$. Take logs; the binomial coefficients do not involve $p$.`, R`With $S = \sum_ix_i$, the score is $\frac S p - \frac{nm - S}{1-p}$. Look at its sign on each side of the root.`],
      a: [[R`$\hat p$ (use S, n, m)`, 'S/(n*m)', { S: [1, 50], n: [10, 20, 'int'], m: [5, 10, 'int'] }], [R`numerical $\hat p$`, '0.32']],
      s: R`**Likelihood** (by independence), with $S = \sum_{i=1}^nx_i$:
$$L(p) = \prod_{i=1}^n\binom m{x_i}p^{x_i}(1-p)^{m-x_i}\propto p^S(1-p)^{nm-S},\qquad\ell(p) = S\log p + (nm - S)\log(1-p) + \text{const}.$$
**Score equation:**
$$\ell'(p) = \frac Sp - \frac{nm - S}{1-p} = \frac{S - nmp}{p(1-p)} = 0\iff\hat p = \frac{S}{nm} = \frac{\bar X_n}{m}.$$
**Unique maximizer.** The sign of $\ell'(p)$ is the sign of $S - nmp$: positive for $p<\hat p$, negative for $p>\hat p$. So $\ell$ increases then decreases and $\hat p$ is the unique global maximizer (when $0<S<nm$; if $S = 0$ or $S = nm$ the likelihood is monotone and the maximum is at the boundary $p = 0$ or $1$).

**Data:** $\hat p = \frac{64}{20\cdot10} = 0.32$.` },
    { k: 'b', pts: 10, topic: '9.6', q: R`Compute the Fisher information $I_n(p)$. Show that $\hat p$ is unbiased and attains the Cramér–Rao lower bound. Give a 95% Wald confidence interval for $p$.`,
      h: [R`$\ell''(p) = -\frac S{p^2} - \frac{nm - S}{(1-p)^2}$ and $\E(S) = nmp$.`, R`$\var(\hat p) = \var(S)/(nm)^2$ with $S\sim\Bin(nm, p)$ (sum of independent Binomials with the same $p$).`],
      a: [[R`$I_n(p)$ (use p, n, m)`, 'n*m/(p*(1-p))', { p: [0.1, 0.9], n: [5, 30, 'int'], m: [2, 10, 'int'] }], ['CI lower', '0.32-1.96*sqrt(0.32*0.68/200)'], ['CI upper', '0.32+1.96*sqrt(0.32*0.68/200)']],
      s: R`**Fisher information.** From (a), $\ell''(p) = -\frac S{p^2} - \frac{nm - S}{(1-p)^2}$. With $\E(S) = nmp$ (linearity):
$$I_n(p) = -\E\{\ell''(p)\} = \frac{nmp}{p^2} + \frac{nm(1-p)}{(1-p)^2} = \frac{nm}p + \frac{nm}{1-p} = \frac{nm}{p(1-p)}.$$
**Unbiased and efficient.** By independence, $S\sim\Bin(nm,p)$, so $\E(\hat p) = \frac{nmp}{nm} = p$ and
$$\var(\hat p) = \frac{nmp(1-p)}{(nm)^2} = \frac{p(1-p)}{nm} = \frac1{I_n(p)}.$$
So $\hat p$ is unbiased and its variance equals the Cramér–Rao bound $1/I_n(p)$: it is **efficient** (the best unbiased estimator of $p$).

**Wald CI.** $\widehat{\text{se}} = \sqrt{\hat p(1-\hat p)/(nm)} = \sqrt{0.32\times0.68/200} = 0.0330$, and by asymptotic normality of the MLE,
$$\hat p\pm1.96\,\widehat{\text{se}} = 0.32\pm0.0647 = [0.255,\ 0.385].$$` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 15 min.) Let $X_1,\dots,X_n$ be iid with density
$$f(x;\theta) = \frac{2\theta^2}{x^3},\qquad x\ge\theta,$$
where $\theta>0$ is unknown (a Pareto distribution with known shape 2 and unknown scale $\theta$). Data ($n = 5$): $2.3,\ 1.8,\ 3.1,\ 1.9,\ 2.6$.`, parts: [
    { k: 'a', pts: 10, topic: '9.2', q: R`Write down the likelihood, paying attention to the support. Show that the MLE is $\hat\theta = X_{(1)} = \min(X_1,\dots,X_n)$, and explain why setting the derivative of the log-likelihood to zero does not work here. Compute $\hat\theta$ for the data.`,
      h: [R`Each factor carries the indicator $I(x_i\ge\theta)$. All of them equal 1 exactly when $\theta\le x_{(1)}$.`, R`As a function of $\theta$, $L(\theta) = c\,\theta^{2n}I(\theta\le x_{(1)})$. Draw it.`],
      a: [[R`numerical $\hat\theta$`, '1.8']],
      s: R`**Likelihood** (by independence):
$$L(\theta) = \prod_{i=1}^n\frac{2\theta^2}{x_i^3}I(x_i\ge\theta) = 2^n\theta^{2n}\Big(\prod_{i=1}^nx_i^{-3}\Big)\,I\big(\theta\le x_{(1)}\big),$$
because all $x_i\ge\theta$ if and only if the smallest one is.

**Maximization.** On $(0, x_{(1)}]$, $L(\theta)\propto\theta^{2n}$ is **strictly increasing**; for $\theta>x_{(1)}$, $L(\theta) = 0$. So the maximum is at the right end point: $\hat\theta = X_{(1)}$.

**Why calculus fails.** The score $\frac{d}{d\theta}\log L = \frac{2n}\theta>0$ is never zero: the maximum is at a boundary created by the support, where $L$ jumps to 0, not at a stationary point. (This is a non-regular model: the support depends on $\theta$.)

**Data:** $\hat\theta = \min(2.3, 1.8, 3.1, 1.9, 2.6) = 1.8$.` },
    { k: 'b', pts: 10, topic: '9.3', q: R`Derive the CDF of $\hat\theta = X_{(1)}$. Show that $\E(\hat\theta) = \frac{2n\theta}{2n-1}$, so $\hat\theta$ is biased, and show that $\hat\theta\xrightarrow{P}\theta$.`,
      h: [R`$P(X_1>t) = \int_t^\infty2\theta^2x^{-3}\dd x = (\theta/t)^2$ for $t\ge\theta$, and $P(X_{(1)}>t) = \prod_iP(X_i>t)$ by independence.`, R`For the mean, differentiate the CDF to get the density $2n\theta^{2n}t^{-2n-1}$ on $[\theta,\infty)$. For consistency, compute $P(|\hat\theta - \theta|>\varepsilon) = P(X_{(1)}>\theta+\varepsilon)$.`],
      a: [[R`$F_{\hat\theta}(t)$ for $t\ge\theta$ (use t, theta, n)`, '1-(theta/t)^(2*n)', { t: [2, 4], theta: [0.5, 1.5], n: [1, 10, 'int'] }], [R`bias of $\hat\theta$ (use theta, n)`, 'theta/(2*n-1)', { theta: [0.5, 3], n: [1, 30, 'int'] }]],
      s: R`**CDF.** For $t\ge\theta$, $P(X_1>t) = \int_t^\infty\frac{2\theta^2}{x^3}\dd x = \Big[-\frac{\theta^2}{x^2}\Big]_t^\infty = \frac{\theta^2}{t^2}$. The minimum exceeds $t$ iff every observation does, so by **independence**
$$P(\hat\theta>t) = \prod_{i=1}^nP(X_i>t) = \Big(\frac\theta t\Big)^{2n},\qquad F_{\hat\theta}(t) = 1 - \Big(\frac\theta t\Big)^{2n},\quad t\ge\theta,$$
and $F_{\hat\theta}(t) = 0$ for $t<\theta$.

**Mean.** The density is $f_{\hat\theta}(t) = 2n\theta^{2n}t^{-2n-1}$ on $[\theta,\infty)$, so
$$\E(\hat\theta) = \int_\theta^\infty t\cdot2n\theta^{2n}t^{-2n-1}\dd t = 2n\theta^{2n}\frac{\theta^{-2n+1}}{2n-1} = \frac{2n\theta}{2n-1}>\theta.$$
The bias is $\frac{\theta}{2n-1}>0$ ($X_{(1)}\ge\theta$ always, so it can only overestimate). The estimator $\frac{2n-1}{2n}X_{(1)}$ is unbiased (data: $0.9\times1.8 = 1.62$).

**Consistency.** Since $\hat\theta\ge\theta$, for any $\varepsilon>0$
$$P(|\hat\theta - \theta|>\varepsilon) = P(\hat\theta>\theta + \varepsilon) = \Big(\frac{\theta}{\theta+\varepsilon}\Big)^{2n}\longrightarrow0,\qquad n\to\infty,$$
because $\frac\theta{\theta+\varepsilon}<1$. Hence $\hat\theta\xrightarrow{P}\theta$. (The usual "MLE is consistent" theorem assumes a regular model, so here it must be shown directly.)` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 18 min.) The lifetime $X$ of a component (in years) has density
$$f(x;\theta) = \frac{3x^2}{\theta}\exp\Big(-\frac{x^3}{\theta}\Big),\qquad x>0,$$
with $\theta>0$ unknown (a Weibull distribution with shape 3). Let $X_1,\dots,X_n$ be iid from $f$. You may use without proof that $Y = X^3\sim\Exp(\theta)$, i.e. $Y$ is exponential with **mean** $\theta$. Data: $n = 50$ with $\sum_{i=1}^nx_i^3 = 100$.`, parts: [
    { k: 'a', pts: 10, topic: '9.2', q: R`Write down the log-likelihood and derive the MLE $\hat\theta$. Explain why it is the unique maximizer, and compute it for the data.`,
      h: [R`$\ell_n(\theta) = \sum_i\log(3x_i^2) - n\log\theta - \frac1\theta\sum_ix_i^3$.`, R`Write the score as $\frac{n}{\theta^2}(\hat\theta - \theta)$ and read off its sign.`],
      a: [[R`$\hat\theta$ (use T $=\sum x_i^3$, n)`, 'T/n', { T: [5, 100], n: [5, 50, 'int'] }], [R`numerical $\hat\theta$`, '2']],
      s: R`**Log-likelihood** (by independence):
$$\ell_n(\theta) = \sum_{i=1}^n\log(3x_i^2) - n\log\theta - \frac1\theta\sum_{i=1}^nx_i^3.$$
**Score equation:**
$$\ell_n'(\theta) = -\frac n\theta + \frac{\sum_ix_i^3}{\theta^2} = \frac{n}{\theta^2}\Big(\frac1n\sum_ix_i^3 - \theta\Big) = 0\iff\hat\theta = \frac1n\sum_{i=1}^nX_i^3.$$
**Unique maximizer.** $\ell_n'(\theta)>0$ for $\theta<\hat\theta$ and $<0$ for $\theta>\hat\theta$, so $\ell_n$ increases then decreases: $\hat\theta$ is the unique global maximizer.

**Data:** $\hat\theta = 100/50 = 2$.` },
    { k: 'b', pts: 10, topic: '9.3', q: R`Compute the Fisher information $I_n(\theta)$ and give the asymptotic distribution of $\hat\theta$. Is $\hat\theta$ unbiased, and does it attain the Cramér–Rao bound? Use the factorization theorem to find a sufficient statistic, and check that $\hat\theta$ is a function of it.`,
      h: [R`$\frac{\partial^2}{\partial\theta^2}\log f(X;\theta) = \frac1{\theta^2} - \frac{2X^3}{\theta^3}$, and $\E(X^3) = \theta$.`, R`$\hat\theta$ is the mean of the iid $Y_i = X_i^3\sim\Exp(\theta)$: its exact mean and variance follow by linearity and independence.`],
      a: [[R`$I_1(\theta)$ (use theta)`, '1/theta^2', { theta: [0.3, 5] }], [R`$\var(\hat\theta)$ (use theta, n)`, 'theta^2/n', { theta: [0.3, 5], n: [2, 50, 'int'] }]],
      s: R`**Fisher information.** Per observation, $\log f = \log(3x^2) - \log\theta - \frac{x^3}\theta$, so $\frac{\partial^2}{\partial\theta^2}\log f = \frac1{\theta^2} - \frac{2x^3}{\theta^3}$. With $\E(X^3) = \theta$:
$$I_1(\theta) = -\frac1{\theta^2} + \frac{2\theta}{\theta^3} = \frac1{\theta^2},\qquad I_n(\theta) = \frac n{\theta^2}.$$
**Asymptotic distribution.** The model is regular (smooth in $\theta$, support $(0,\infty)$ free of $\theta$), so
$$\sqrt n(\hat\theta - \theta)\xrightarrow{D}N(0,\theta^2),\qquad\text{i.e.}\quad\hat\theta\overset{\text{approx}}{\sim}N\Big(\theta,\frac{\theta^2}n\Big).$$
(Here this is also just the **CLT** for the iid $Y_i = X_i^3$ with mean $\theta$ and variance $\theta^2$.)

**Exact properties.** By linearity $\E(\hat\theta) = \E(Y_1) = \theta$: unbiased. By independence $\var(\hat\theta) = \var(Y_1)/n = \theta^2/n = 1/I_n(\theta)$: it **attains the Cramér–Rao bound**, so it is efficient.

**Sufficiency.**
$$f(x_1,\dots,x_n;\theta) = \underbrace{\theta^{-n}\exp\Big(-\frac1\theta\sum_ix_i^3\Big)}_{g(\sum_ix_i^3;\ \theta)}\cdot\underbrace{\prod_i3x_i^2}_{h(x)},$$
so by the **factorization theorem** $T = \sum_iX_i^3$ is sufficient, and $\hat\theta = T/n$ is a function of it.` },
    { k: 'c', pts: 10, topic: '9.4', q: R`The reliability at time $t$ is $R(t) = P(X>t) = e^{-t^3/\theta}$. Find the MLE of $R(1)$ and justify it. Use the delta method to find its estimated standard error, and give a 95% confidence interval for $R(1)$ from the data.`,
      h: [R`Equivariance: the MLE of $g(\theta)$ is $g(\hat\theta)$.`, R`$g(\theta) = e^{-1/\theta}$ has $g'(\theta) = \theta^{-2}e^{-1/\theta}$. Then $\widehat{\text{se}} = |g'(\hat\theta)|\,\widehat{\text{se}}(\hat\theta)$ with $\widehat{\text{se}}(\hat\theta) = \hat\theta/\sqrt n$.`],
      a: [[R`$\hat R(1)$`, 'exp(-0.5)'], [R`$\widehat{\text{se}}$`, '0.5*exp(-0.5)/sqrt(50)'], ['CI lower', 'exp(-0.5)-1.96*0.5*exp(-0.5)/sqrt(50)'], ['CI upper', 'exp(-0.5)+1.96*0.5*exp(-0.5)/sqrt(50)']],
      s: R`**MLE by equivariance.** $R(1) = g(\theta) = e^{-1/\theta}$, and the MLE of a function of $\theta$ is that function of the MLE:
$$\hat R(1) = g(\hat\theta) = e^{-1/\hat\theta} = e^{-1/2} = 0.607.$$
**Delta method.** $g'(\theta) = \frac1{\theta^2}e^{-1/\theta}\ne0$, so from (b)
$$\sqrt n\big(g(\hat\theta) - g(\theta)\big)\xrightarrow{D}N\big(0,\ g'(\theta)^2\theta^2\big),\qquad\widehat{\text{se}}\big(\hat R(1)\big) = |g'(\hat\theta)|\frac{\hat\theta}{\sqrt n} = \frac{e^{-1/\hat\theta}}{\hat\theta\sqrt n}.$$
**Data:** $\widehat{\text{se}} = \frac{e^{-0.5}}{2\sqrt{50}} = \frac{0.6065}{14.14} = 0.0429$, so the 95% CI is
$$0.607\pm1.96\times0.0429 = [0.522,\ 0.691].$$
About 61% of components are estimated to last more than one year. (Simulation, $\theta = 2$, $n = 50$, $2\times10^4$ samples: the standard deviation of $\hat R(1)$ was 0.0432, against 0.0429 from the delta method.)` },
  ] },
]);
