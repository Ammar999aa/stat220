EXAM({ id: 'quizmom', quiz: true, minutes: 45, title: 'Quiz: method of moments', summary: 'Method of moments in exam style, easy to hard: a first-moment estimator with exact MSE and its CLT; a symmetric model that needs the second moment (Jensen bias, delta method); a two-parameter Uniform(a, b) whose estimate can contradict the data.',
  intro: R`Original questions in the style of the instructor's midterms, for the final (Sun Dec 13). 45 minutes, paper, simple calculator. 3 exercises, 70 points, every part 10 points, ordered from easier to exam-hard. Justify each step by name ("linearity", "independence", "LLN", "CLT", "CMT", "delta method").` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 20, intro: R`(Suggested time: about 12 min.) Let $X_1,\dots,X_n$ be iid with density
$$f(x;\theta) = \frac{2(\theta - x)}{\theta^2},\qquad0<x<\theta,$$
where $\theta>0$ is unknown. Write $\bar X_n = n^{-1}\sum_{i=1}^nX_i$.`, parts: [
    { k: 'a', pts: 10, topic: '9.1', q: R`Show that $\E(X_1) = \theta/3$ and derive the method-of-moments estimator $\tilde\theta$. Is it unbiased? Find its mean squared error. *Hint:* $\E(X_1^2) = \theta^2/6$.`,
      h: [R`$\E(X_1) = \int_0^\theta x\cdot\frac{2(\theta - x)}{\theta^2}\dd x$. Expand $x(\theta - x) = \theta x - x^2$.`, R`Set $\bar X_n = \theta/3$ and solve. For the MSE: unbiased, so $\text{MSE} = \var(\tilde\theta) = 9\var(\bar X_n)$, and $\var(X_1) = \E(X_1^2) - \{\E(X_1)\}^2$.`],
      a: [[R`$\E(X_1)$ (use theta)`, 'theta/3', { theta: [0.5, 5] }], [R`$\text{MSE}(\tilde\theta)$ (use theta, n)`, 'theta^2/(2*n)', { theta: [0.5, 5], n: [1, 50, 'int'] }]],
      s: R`**First moment.**
$$\E(X_1) = \int_0^\theta x\,\frac{2(\theta - x)}{\theta^2}\dd x = \frac2{\theta^2}\left[\frac{\theta x^2}2 - \frac{x^3}3\right]_0^\theta = \frac2{\theta^2}\cdot\frac{\theta^3}6 = \frac\theta3.$$
**MoM.** Equate the first theoretical moment with the first sample moment: $\bar X_n = \tilde\theta/3$, so
$$\tilde\theta = 3\bar X_n.$$
**Unbiased.** By linearity, $\E(\tilde\theta) = 3\E(X_1) = \theta$.

**MSE.** $\var(X_1) = \E(X_1^2) - \{\E(X_1)\}^2 = \frac{\theta^2}6 - \frac{\theta^2}9 = \frac{\theta^2}{18}$. By independence, $\var(\bar X_n) = \frac{\theta^2}{18n}$, so
$$\text{MSE}(\tilde\theta) = \underbrace{\text{bias}^2}_{=0} + \var(\tilde\theta) = 9\cdot\frac{\theta^2}{18n} = \frac{\theta^2}{2n}.$$` },
    { k: 'b', pts: 10, topic: '5.3', q: R`Show that $\tilde\theta$ is consistent, and derive the limiting distribution of $\sqrt n(\tilde\theta - \theta)$. State the theorems you use and their assumptions.`,
      h: [R`LLN for $\bar X_n$ (iid, finite mean), then multiply by 3 (CMT, or linearity of the limit).`, R`CLT for $\bar X_n$ with $\sigma^2 = \theta^2/18$; multiplying by 3 multiplies the variance by 9.`],
      a: [[R`asymptotic variance of $\sqrt n(\tilde\theta - \theta)$ (use theta)`, 'theta^2/2', { theta: [0.5, 5] }]],
      s: R`**Consistency.** The $X_i$ are iid with finite mean $\theta/3$, so by the **Law of Large Numbers** $\bar X_n\xrightarrow{P}\theta/3$. The map $g(x) = 3x$ is continuous, so by the **Continuous Mapping Theorem** $\tilde\theta = 3\bar X_n\xrightarrow{P}\theta$. (Alternatively: $\text{MSE}(\tilde\theta) = \theta^2/(2n)\to0$, so $\tilde\theta\to\theta$ in quadratic mean, hence in probability.)

**Asymptotic distribution.** The $X_i$ are iid with finite variance $\sigma^2 = \theta^2/18$, so by the **Central Limit Theorem**
$$\sqrt n\left(\bar X_n - \frac\theta3\right)\xrightarrow{D}N\left(0,\frac{\theta^2}{18}\right).$$
Multiplying by 3 (CMT with $g(x) = 3x$, or the delta method with $g'(x) = 3$):
$$\sqrt n(\tilde\theta - \theta) = 3\sqrt n\left(\bar X_n - \frac\theta3\right)\xrightarrow{D}N\left(0, 9\cdot\frac{\theta^2}{18}\right) = N\left(0,\frac{\theta^2}2\right).$$` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 15 min.) Let $X_1,\dots,X_n\iid\Unif(-\theta,\theta)$, with $\theta>0$ unknown. Write $m_2 = n^{-1}\sum_{i=1}^nX_i^2$ for the second sample moment.`, parts: [
    { k: 'a', pts: 10, topic: '9.1', q: R`Explain why the first moment cannot be used here. Show that the method-of-moments estimator based on the second moment is $\tilde\theta = \sqrt{3m_2}$. Is $\tilde\theta$ unbiased? Justify your answer.`,
      h: [R`$\E(X_1) = 0$ for every $\theta$: the equation $\bar X_n = 0$ has no $\theta$ in it. Use $\E(X_1^2) = \var(X_1) = \frac{(2\theta)^2}{12}$.`, R`$\E(m_2) = \theta^2/3$ exactly, but $\sqrt{\cdot}$ is strictly concave: use **Jensen's inequality** on $\E\sqrt{3m_2}$.`],
      a: [[R`$\E(X_1^2)$ (use theta)`, 'theta^2/3', { theta: [0.5, 5] }], [R`$\E(\tilde\theta)$ is`, { choice: ['< θ (biased down)', '= θ (unbiased)', '> θ (biased up)'], v: 0 }]],
      s: R`**First moment fails.** The density is symmetric about 0, so $\E(X_1) = 0$ for every $\theta$. The moment equation $\bar X_n = 0$ does not involve $\theta$, so it cannot be solved for $\theta$.

**Second moment.** $\E(X_1^2) = \var(X_1) + 0^2 = \frac{(2\theta)^2}{12} = \frac{\theta^2}3$. Equating with the second sample moment, $m_2 = \tilde\theta^2/3$, and keeping the positive root ($\theta>0$):
$$\tilde\theta = \sqrt{3m_2}.$$
**Bias.** By linearity, $\E(3m_2) = 3\E(X_1^2) = \theta^2$, so $3m_2$ is unbiased for $\theta^2$. The map $x\mapsto\sqrt x$ is strictly concave and $3m_2$ is not almost surely constant, so by **Jensen's inequality**
$$\E(\tilde\theta) = \E\sqrt{3m_2}<\sqrt{\E(3m_2)} = \theta.$$
So $\tilde\theta$ is biased (downwards). Unbiasedness is not preserved by nonlinear maps.` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Show that $\tilde\theta\xrightarrow{P}\theta$ and that
$$\sqrt n(\tilde\theta - \theta)\xrightarrow{D}N\left(0,\frac{\theta^2}5\right).$$
*Hint:* $\E(X_1^4) = \theta^4/5$.`,
      h: [R`Apply the LLN and the CLT to the iid variables $Y_i = X_i^2$, with mean $\theta^2/3$ and variance $\E(X_1^4) - (\theta^2/3)^2$.`, R`Delta method with $g(m) = \sqrt{3m}$: $g'(m) = \frac{3}{2\sqrt{3m}}$, so $g'(\theta^2/3) = \frac{3}{2\theta}$.`],
      a: [[R`$\var(X_1^2)$ (use theta)`, '4*theta^4/45', { theta: [0.5, 5] }]],
      s: R`Let $Y_i = X_i^2$, iid with $\E(Y_1) = \theta^2/3$ and
$$\var(Y_1) = \E(X_1^4) - \{\E(X_1^2)\}^2 = \frac{\theta^4}5 - \frac{\theta^4}9 = \frac{4\theta^4}{45}<\infty.$$
**Consistency.** By the **LLN**, $m_2 = \bar Y_n\xrightarrow{P}\theta^2/3$. The map $g(m) = \sqrt{3m}$ is continuous on $[0,\infty)$, so by the **CMT** $\tilde\theta = g(m_2)\xrightarrow{P}g(\theta^2/3) = \theta$.

**Asymptotic distribution.** By the **CLT**, $\sqrt n(m_2 - \theta^2/3)\xrightarrow{D}N(0, 4\theta^4/45)$. Now $g'(m) = \frac3{2\sqrt{3m}}$, so $g'(\theta^2/3) = \frac3{2\theta}\ne0$. By the **delta method**,
$$\sqrt n(\tilde\theta - \theta)\xrightarrow{D}N\left(0,\ \frac{9}{4\theta^2}\cdot\frac{4\theta^4}{45}\right) = N\left(0,\frac{\theta^2}5\right).$$
**Remark.** The MLE here is $\max_i|X_i|$ (a boundary estimator, as for $\Unif(0,\theta)$). Its error is of order $1/n$, much faster than the $1/\sqrt n$ of $\tilde\theta$: for models whose support depends on $\theta$, the MoM is typically far less efficient than the MLE.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 18 min.) Let $X_1,\dots,X_n\iid\Unif(a,b)$ with $a<b$ both unknown. Write $\bar X_n = n^{-1}\sum_iX_i$ and $\hat\sigma^2 = n^{-1}\sum_i(X_i - \bar X_n)^2 = m_2 - \bar X_n^2$, and let $\hat\sigma = \sqrt{\hat\sigma^2}$.`, parts: [
    { k: 'a', pts: 10, topic: '9.1', q: R`Show that the method-of-moments estimators are
$$\tilde a = \bar X_n - \sqrt3\,\hat\sigma,\qquad\tilde b = \bar X_n + \sqrt3\,\hat\sigma.$$`,
      h: [R`$\E(X_1) = \frac{a+b}2$, $\var(X_1) = \frac{(b-a)^2}{12}$. Matching the first two moments is the same as matching the mean and the variance: $\bar X_n = \frac{a+b}2$, $\hat\sigma^2 = \frac{(b-a)^2}{12}$.`, R`From the second equation, $b - a = \sqrt{12}\,\hat\sigma = 2\sqrt3\,\hat\sigma$ (take the positive root since $b>a$). Then solve for $a$ and $b$ from the sum and the difference.`],
      a: [[R`$\tilde a$ (use xbar, s $=\hat\sigma$)`, 'xbar - sqrt(3)*s', { xbar: [-3, 3], s: [0.1, 3] }], [R`$\tilde b$ (use xbar, s)`, 'xbar + sqrt(3)*s', { xbar: [-3, 3], s: [0.1, 3] }]],
      s: R`**Moments.** $\E(X_1) = \frac{a+b}2$ and $\var(X_1) = \frac{(b-a)^2}{12}$, so $\E(X_1^2) = \frac{(b-a)^2}{12} + \frac{(a+b)^2}4$.

**Moment equations.** $\bar X_n = \frac{a+b}2$ and $m_2 = \frac{(b-a)^2}{12} + \frac{(a+b)^2}4$. Substituting the first into the second gives $m_2 - \bar X_n^2 = \hat\sigma^2 = \frac{(b-a)^2}{12}$. Since $b>a$,
$$a + b = 2\bar X_n,\qquad b - a = \sqrt{12}\,\hat\sigma = 2\sqrt3\,\hat\sigma.$$
Adding and subtracting:
$$\tilde b = \bar X_n + \sqrt3\,\hat\sigma,\qquad\tilde a = \bar X_n - \sqrt3\,\hat\sigma.$$` },
    { k: 'b', pts: 10, topic: '9.1', q: R`For the data $0.1,\ 0.2,\ 0.3,\ 0.4,\ 2.0$, compute $\tilde a$ and $\tilde b$. Are these estimates admissible, i.e. consistent with the observed data? Justify your answer, and explain what this says about the method of moments for this model.`,
      h: [R`$\bar x = 0.6$, $m_2 = 0.86$, so $\hat\sigma^2 = 0.86 - 0.36$.`, R`Every observation must lie in $[a,b]$. Compare $\tilde b$ with $x_{(5)} = 2.0$.`],
      a: [[R`$\tilde a$`, '0.6-sqrt(1.5)'], [R`$\tilde b$`, '0.6+sqrt(1.5)'], ['admissible?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**Numbers.** $\bar x = 3/5 = 0.6$, $m_2 = \frac{0.01 + 0.04 + 0.09 + 0.16 + 4}5 = \frac{4.3}5 = 0.86$, so $\hat\sigma^2 = 0.86 - 0.36 = 0.5$ and $\sqrt3\,\hat\sigma = \sqrt{1.5}\approx1.2247$:
$$\tilde a = 0.6 - 1.2247\approx-0.625,\qquad\tilde b = 0.6 + 1.2247\approx1.825.$$
**Not admissible.** Under $\Unif(a,b)$ every observation lies in $[a,b]$, so any sensible estimate must satisfy $\tilde a\le x_{(1)}$ and $\tilde b\ge x_{(n)}$. Here $\tilde b\approx1.825<2.0 = x_{(5)}$: the estimated model says the observation $2.0$ was **impossible**.

**Lesson.** The method of moments only matches averages ($\bar X_n$ and $m_2$); it ignores the constraint that the support $[a,b]$ must contain the data. The MLE, $(\hat a,\hat b) = (X_{(1)}, X_{(n)})$, always respects it. (A second kind of inadmissibility, as in HW10 B1 for the Binomial, is a MoM estimate outside the parameter space.)` },
    { k: 'c', pts: 10, topic: '5.2', q: R`Show that $\tilde a\xrightarrow{P}a$ and $\tilde b\xrightarrow{P}b$ as $n\to\infty$. State the theorems you use and their assumptions.`,
      h: [R`LLN twice: for $\bar X_n$ and for $m_2$ (the $X_i^2$ are iid with finite mean because $X_i$ is bounded).`, R`Then CMT with the continuous map $(u,v)\mapsto u\pm\sqrt3\sqrt{v - u^2}$, evaluated at the limits $\big(\frac{a+b}2,\ \E(X_1^2)\big)$.`],
      s: R`**LLN.** The $X_i$ are iid and bounded, so $\E|X_1|<\infty$ and $\E(X_1^2)<\infty$. By the **Law of Large Numbers** applied to $X_i$ and to $X_i^2$,
$$\bar X_n\xrightarrow{P}\mu = \frac{a+b}2,\qquad m_2\xrightarrow{P}\E(X_1^2) = \sigma^2 + \mu^2,\quad\sigma^2 = \frac{(b-a)^2}{12}.$$
**CMT.** Convergence in probability of each coordinate gives joint convergence $(\bar X_n, m_2)\xrightarrow{P}(\mu, \sigma^2 + \mu^2)$. The map $h(u,v) = u + \sqrt3\sqrt{v - u^2}$ is continuous where $v\ge u^2$ (and $m_2\ge\bar X_n^2$ always), so by the **Continuous Mapping Theorem**
$$\tilde b = h(\bar X_n, m_2)\xrightarrow{P}\mu + \sqrt3\sqrt{\sigma^2} = \frac{a+b}2 + \sqrt3\cdot\frac{b-a}{2\sqrt3} = b.$$
In the same way, with $u - \sqrt3\sqrt{v - u^2}$, $\tilde a\xrightarrow{P}\frac{a+b}2 - \frac{b-a}2 = a$. ∎

So the problem in (b) is a small-sample one: for large $n$, $\tilde a$ and $\tilde b$ are close to $a$ and $b$ (but $X_{(1)}$ and $X_{(n)}$ get there much faster).` },
  ] },
]);
