EXAM({ id: 'final8', title: 'Final Mock 8 (midterm style)', summary: 'Mock final written like the real midterms (4 exercises, every part 10 points): −log of uniforms, their sum by the 3-step method, Markov vs Chebyshev; the exponential minimum, Slutsky and a studentized CI; a Maxwell-type model (MoM = MLE, Fisher information, Cramér–Rao efficiency, sufficiency, √θ by the delta method); a Bernoulli test (Wald, LRT, exact size, Neyman–Pearson).',
  minutes: 180, original: true,
  intro: R`Original mock final in the style of the instructor's midterms. **180 minutes** assumed (the length of the final has not been announced), three double-sided A4 handwritten sheets, simple calculator. **4 exercises, 140 points, every part 10 points** as on the midterms (30 / 30 / 40 / 40). Slightly heavier on material after Midterm 2 (end of Ch.9 and Ch.10). Justify every step ("by independence", "by the LLN", "by Slutsky's theorem", "score equation", "by Wilks' theorem", ...).

Useful values: $\Phi(1.645) = 0.95$, $\Phi(1.96) = 0.975$, $\Phi(2.21) = 0.9864$, $\Phi(2.26) = 0.9881$, $\Phi(2.57) = 0.9949$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point), $\log1.22 = 0.1989$, $\log0.78 = -0.2485$, $e^{-6} = 0.00248$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 30, intro: R`(Suggested time: about 30 min.) Let $U_1, U_2\iid\Unif(0,1)$ and define
$$Y_i = -\log U_i,\quad i = 1,2,\qquad Z = Y_1 + Y_2.$$`, parts: [
    { k: 'a', pts: 10, topic: '2.9', q: R`Derive the CDF and the PDF of $Y_1$. Identify its distribution, and give $\E(Y_1)$ and $\var(Y_1)$.`,
      h: [R`$Y_1\le y\iff-\log U_1\le y\iff U_1\ge e^{-y}$ (the map $u\mapsto-\log u$ is decreasing).`],
      a: [[R`$F_{Y_1}(y)$ for $y>0$ (use y)`, '1-exp(-y)', { y: [0.1, 5] }], [R`$Y_1\sim$`, { choice: ['Exp(1)', 'Unif(0, 1)', 'Gamma(2, 1)', 'N(0, 1)'], v: 0 }]],
      s: R`$Y_1 = -\log U_1$ takes values in $(0,\infty)$. For $y>0$, since $u\mapsto-\log u$ is **decreasing**,
$$F_{Y_1}(y) = P(-\log U_1\le y) = P(U_1\ge e^{-y}) = 1 - e^{-y},$$
using $P(U_1\ge a) = 1 - a$ for $a\in(0,1)$. So $f_{Y_1}(y) = \frac{\dd}{\dd y}F_{Y_1}(y) = e^{-y}$, $y>0$: $Y_1\sim\Exp(1)$, with $\E(Y_1) = 1$, $\var(Y_1) = 1$.` },
    { k: 'b', pts: 10, topic: '2.10', q: R`Use the 3-step method to show that $Z$ has PDF $f_Z(z) = z e^{-z}$, $z>0$, i.e. $Z\sim\Gam(2,1)$. Check your result with moment generating functions.`,
      h: [R`Step 1: $\{Z\le z\} = \{Y_1\le z - Y_2\}$. Step 2: condition on $Y_2 = y$ (law of total probability): $F_Z(z) = \int_0^zF_{Y_1}(z - y)f_{Y_2}(y)\dd y$.`, R`MGF: $\psi_{Y_1}(t) = (1-t)^{-1}$ for $t<1$, and by independence $\psi_Z = \psi_{Y_1}\psi_{Y_2}$. $\Gam(\alpha,\beta)$ has MGF $(1-\beta t)^{-\alpha}$.`],
      a: [[R`$F_Z(z)$ for $z>0$ (use z)`, '1-exp(-z)-z*exp(-z)', { z: [0.1, 6] }], [R`$\psi_Z(t)$ (use t)`, '(1-t)^(-2)', { t: [-2, 0.8] }]],
      s: R`$Y_1, Y_2$ are **independent** (functions of the independent $U_1, U_2$), both $\Exp(1)$ by (a), and $Z>0$.

**Step 1.** For $z>0$: $A_z = \{(y_1,y_2): y_1 + y_2\le z\}$.

**Step 2.** By the **law of total probability** (conditioning on $Y_2 = y$) and **independence**, only $0<y<z$ contributes:
$$F_Z(z) = \int_0^zP(Y_1\le z - y)\,f_{Y_2}(y)\dd y = \int_0^z\big(1 - e^{-(z-y)}\big)e^{-y}\dd y = (1 - e^{-z}) - ze^{-z}.$$
**Step 3.**
$$f_Z(z) = \frac{\dd}{\dd z}F_Z(z) = e^{-z} - e^{-z} + ze^{-z} = ze^{-z},\qquad z>0,$$
the $\Gam(2,1)$ density.

**MGF check.** $\psi_{Y_1}(t) = \int_0^\infty e^{ty}e^{-y}\dd y = (1-t)^{-1}$, $t<1$. By **independence**, $\psi_Z(t) = \psi_{Y_1}(t)\psi_{Y_2}(t) = (1-t)^{-2}$, which is the MGF of $\Gam(2,1)$; the MGF determines the distribution. ∎` },
    { k: 'c', pts: 10, topic: '4.1', q: R`Bound $P(Z\ge6)$ using (i) Markov's inequality and (ii) Chebyshev's inequality. Compute the exact probability and compare.
<br>*Hint:* for $Z\sim\Gam(2,1)$, $P(Z>z) = e^{-z}(1+z)$.`,
      h: [R`$\E(Z) = 2$, $\var(Z) = 2$. Markov: $P(Z\ge a)\le\E(Z)/a$ for $Z\ge0$. Chebyshev: $\{Z\ge6\}\subset\{|Z - 2|\ge4\}$.`],
      a: [['Markov bound', '1/3'], ['Chebyshev bound', '1/8'], ['exact probability', '7*exp(-6)']],
      s: R`From (b), $\E(Z) = \alpha\beta = 2$ and $\var(Z) = \alpha\beta^2 = 2$.

**(i) Markov** ($Z\ge0$): $P(Z\ge6)\le\frac{\E(Z)}6 = \frac13$.

**(ii) Chebyshev.** $\{Z\ge6\}\subset\{|Z - 2|\ge4\}$, so $P(Z\ge6)\le P(|Z - 2|\ge4)\le\frac{\var(Z)}{4^2} = \frac2{16} = \frac18$.

**Exact.** $P(Z\ge6) = e^{-6}(1 + 6) = 7e^{-6}\approx0.0174$.

**Comparison.** Both bounds are valid but far from sharp: Markov uses only the mean, Chebyshev also the variance (so it is tighter), and neither uses the exponentially light tail of the Gamma distribution.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 30, intro: R`(Suggested time: about 35 min.) Let $X_1,\dots,X_n$ be iid $\Exp(\beta)$ with CDF $F(x) = 1 - e^{-x/\beta}$, $x>0$, $\beta>0$. Let $X_{(1)} = \min(X_1,\dots,X_n)$ and $\bar X_n = n^{-1}\sum_{i=1}^nX_i$.`, parts: [
    { k: 'a', pts: 10, topic: '5.1', q: R`Show that $nX_{(1)}\sim\Exp(\beta)$ for every $n$. Deduce that $X_{(1)}\to0$ in quadratic mean and in probability.`,
      h: [R`$P(X_{(1)}>x) = P(X_1>x,\dots,X_n>x)$, then independence.`, R`$\E(X_{(1)}^2) = \var(X_{(1)}) + \{\E(X_{(1)})\}^2$. Quadratic mean implies probability (Markov/Chebyshev).`],
      a: [[R`$\E(X_{(1)}^2)$ (use beta, n)`, '2*beta^2/n^2', { beta: [0.2, 3], n: [1, 50, 'int'] }]],
      s: R`For $x>0$, by **independence**,
$$P(X_{(1)}>x) = P(X_1>x,\dots,X_n>x) = \prod_{i=1}^nP(X_i>x) = e^{-nx/\beta},$$
so $X_{(1)}\sim\Exp(\beta/n)$ and $P(nX_{(1)}>y) = P(X_{(1)}>y/n) = e^{-y/\beta}$: $nX_{(1)}\sim\Exp(\beta)$. ∎

**Quadratic mean.** $\E(X_{(1)}^2) = \var(X_{(1)}) + \{\E(X_{(1)})\}^2 = \frac{\beta^2}{n^2} + \frac{\beta^2}{n^2} = \frac{2\beta^2}{n^2}\to0$, so $X_{(1)}\xrightarrow{\text{qm}}0$.

**Probability.** By **Markov's inequality**, for every $\varepsilon>0$, $P(|X_{(1)}|>\varepsilon)\le\E(X_{(1)}^2)/\varepsilon^2 = 2\beta^2/(n\varepsilon)^2\to0$, so $X_{(1)}\xrightarrow{P}0$.` },
    { k: 'b', pts: 10, topic: '5.3', q: R`State the LLN and the CLT for $\bar X_n$, with their assumptions. Show that
$$\frac{\sqrt n(\bar X_n - \beta)}{\bar X_n}\xrightarrow{D}N(0,1),$$
and deduce an approximate 95% confidence interval for $\beta$. Evaluate it for $n = 100$, $\bar x_n = 2.5$.`,
      h: [R`$\var(X_1) = \beta^2$. Write the ratio as $\frac{\sqrt n(\bar X_n - \beta)}{\beta}\cdot\frac\beta{\bar X_n}$: CLT for the first factor, LLN + CMT for the second, then Slutsky.`],
      a: [['CI lower', '2.5*(1-1.96/10)'], ['CI upper', '2.5*(1+1.96/10)']],
      s: R`**LLN:** iid with finite mean $\Rightarrow\bar X_n\xrightarrow{P}\E(X_1) = \beta$. **CLT:** iid with finite variance $\Rightarrow\sqrt n(\bar X_n - \beta)\xrightarrow{D}N(0,\beta^2)$. Both hold since $\E(X_1) = \beta$, $\var(X_1) = \beta^2<\infty$.

Write
$$\frac{\sqrt n(\bar X_n - \beta)}{\bar X_n} = \underbrace{\frac{\sqrt n(\bar X_n - \beta)}{\beta}}_{\xrightarrow{D}N(0,1)\ \text{(CLT)}}\cdot\underbrace{\frac\beta{\bar X_n}}_{\xrightarrow{P}1}.$$
The second factor converges to 1 by the **LLN** and the **CMT** ($g(x) = \beta/x$ is continuous at $\beta>0$). By **Slutsky's theorem** the product converges in distribution to $1\cdot N(0,1) = N(0,1)$. ∎

**CI.** $P\left(-1.96\le\frac{\sqrt n(\bar X_n - \beta)}{\bar X_n}\le1.96\right)\to0.95$, i.e. $\beta\in\bar X_n\left(1\pm\frac{1.96}{\sqrt n}\right)$ with probability $\to0.95$. For the data: $2.5(1\pm0.196) = [2.01,\ 2.99]$.` },
    { k: 'c', pts: 10, topic: '5.1', q: R`If $W_n\xrightarrow{D}c$ for a constant $c$, does it follow that $W_n\xrightarrow{P}c$ (Yes/No)? Prove your answer. Is $nX_{(1)}$ a consistent estimator of anything constant? Justify.`,
      h: [R`The limit CDF is $F(w) = I(w\ge c)$, continuous everywhere except at $c$. Bound $P(|W_n - c|>\varepsilon)\le P(W_n\le c - \varepsilon) + P(W_n>c + \varepsilon)$.`],
      a: [['Does →D c imply →P c?', { choice: ['Yes', 'No'], v: 0 }]],
      s: R`**Yes.** The limit is the point mass at $c$, with CDF $F(w) = I(w\ge c)$, continuous at every $w\ne c$. For $\varepsilon>0$,
$$P(|W_n - c|>\varepsilon)\le P(W_n\le c - \varepsilon) + P(W_n>c + \varepsilon) = F_n(c - \varepsilon) + 1 - F_n(c + \varepsilon).$$
Since $c\pm\varepsilon$ are continuity points of $F$, convergence in distribution gives $F_n(c - \varepsilon)\to F(c - \varepsilon) = 0$ and $F_n(c + \varepsilon)\to F(c+\varepsilon) = 1$. Hence $P(|W_n - c|>\varepsilon)\to0$: $W_n\xrightarrow{P}c$. ∎ (In general, $\xrightarrow{P}$ implies $\xrightarrow{D}$, and the converse holds only for constant limits.)

**$nX_{(1)}$.** By (a), $nX_{(1)}\sim\Exp(\beta)$ for **every** $n$: its distribution does not concentrate as $n$ grows, so it converges in distribution to $\Exp(\beta)$, which is not a point mass. It does not converge in probability to any constant, so it is not consistent for anything (even though $\E(nX_{(1)}) = \beta$: it is unbiased for $\beta$ but useless as $n\to\infty$).` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 40, intro: R`(Suggested time: about 50 min.) The speed of a gas molecule is modelled by the Maxwell-type density
$$f(x;\theta) = \sqrt{\frac2\pi}\,\theta^{-3/2}\,x^2\exp\left(-\frac{x^2}{2\theta}\right),\qquad x>0,\ \theta>0.$$
Let $X_1,\dots,X_n$ be iid with density $f(\cdot;\theta)$. You may use without proof that $X_1^2/\theta\sim\chi^2_3$, so that $\E(X_1^2) = 3\theta$ and $\var(X_1^2) = 6\theta^2$.`, parts: [
    { k: 'a', pts: 10, topic: '9.1', q: R`Using the **second** moment, derive the method-of-moments estimator $\tilde\theta$. Show that it is unbiased and compute its variance.`,
      h: [R`Set $\E(X_1^2) = 3\theta$ equal to $m_2 = n^{-1}\sum_iX_i^2$.`],
      a: [[R`$\var(\tilde\theta)$ (use theta, n)`, '2*theta^2/(3*n)', { theta: [0.2, 5], n: [1, 50, 'int'] }]],
      s: R`Equating $\E(X_1^2) = 3\theta$ with $m_2 = \frac1n\sum_iX_i^2$:
$$\tilde\theta = \frac{m_2}3 = \frac1{3n}\sum_{i=1}^nX_i^2.$$
**Unbiased** (linearity): $\E(\tilde\theta) = \frac{1}{3n}\cdot n\cdot3\theta = \theta$.
**Variance** (independence): $\var(\tilde\theta) = \frac1{9n^2}\cdot n\var(X_1^2) = \frac{6\theta^2}{9n} = \frac{2\theta^2}{3n}$.` },
    { k: 'b', pts: 10, topic: '9.2', q: R`Write down the log-likelihood and show that the MLE is $\hat\theta = \frac1{3n}\sum_{i=1}^nX_i^2$. Explain why it is the unique maximizer.`,
      h: [R`$\ell_n(\theta) = -\frac{3n}2\log\theta - \frac{\sum_iX_i^2}{2\theta} + \text{const}$.`, R`Look at the sign of the score on each side of the root.`],
      s: R`**Log-likelihood** (independence):
$$\ell_n(\theta) = \sum_{i=1}^n\log f(X_i;\theta) = -\frac{3n}2\log\theta - \frac{\sum_iX_i^2}{2\theta} + \underbrace{\sum_i\log\Big(\sqrt{2/\pi}\,X_i^2\Big)}_{\text{free of }\theta}.$$
**Score:**
$$\ell_n'(\theta) = -\frac{3n}{2\theta} + \frac{\sum_iX_i^2}{2\theta^2} = \frac{3n}{2\theta^2}\left(\frac{\sum_iX_i^2}{3n} - \theta\right).$$
**Score equation** $\ell_n'(\theta) = 0\iff\hat\theta = \frac1{3n}\sum_iX_i^2$ (the same as the MoM estimator).

**Unique maximizer.** $\ell_n'(\theta)>0$ for $\theta<\hat\theta$ and $<0$ for $\theta>\hat\theta$, so $\ell_n$ increases then decreases: $\hat\theta$ is the unique global maximizer.` },
    { k: 'c', pts: 10, topic: '9.6', q: R`Compute the Fisher information $I_n(\theta)$ and give the asymptotic distribution of $\hat\theta$. Is $\hat\theta$ efficient, i.e. does it attain the Cramér–Rao lower bound for unbiased estimators of $\theta$? Justify.`,
      h: [R`$\frac{\partial^2}{\partial\theta^2}\log f(x;\theta) = \frac3{2\theta^2} - \frac{x^2}{\theta^3}$; use $\E(X^2) = 3\theta$.`, R`Compare $\var(\hat\theta)$ from (a) with $1/I_n(\theta)$.`],
      a: [[R`$I_1(\theta)$ (use theta)`, '3/(2*theta^2)', { theta: [0.2, 5] }], [R`efficient?`, { choice: ['Yes', 'No'], v: 0 }]],
      s: R`Per observation, $\log f(x;\theta) = -\frac32\log\theta - \frac{x^2}{2\theta} + c(x)$, so
$$\frac{\partial^2}{\partial\theta^2}\log f(x;\theta) = \frac3{2\theta^2} - \frac{x^2}{\theta^3},\qquad I_1(\theta) = -\E\left(\frac3{2\theta^2} - \frac{X^2}{\theta^3}\right) = -\frac3{2\theta^2} + \frac{3\theta}{\theta^3} = \frac3{2\theta^2},$$
and $I_n(\theta) = nI_1(\theta) = \frac{3n}{2\theta^2}$.

**Asymptotic distribution** (regular model: smooth in $\theta$, support free of $\theta$):
$$\sqrt n(\hat\theta - \theta)\xrightarrow{D}N\left(0, \frac{2\theta^2}3\right),\quad\text{i.e.}\quad\hat\theta\overset{\text{approx}}{\sim}N\left(\theta, \frac{2\theta^2}{3n}\right).$$
**Efficiency: Yes.** $\hat\theta$ is unbiased (a), and the **Cramér–Rao bound** for unbiased estimators of $\theta$ is $1/I_n(\theta) = \frac{2\theta^2}{3n}$. By (a), $\var(\hat\theta) = \frac{2\theta^2}{3n}$ exactly, for every $n$: $\hat\theta$ attains the bound, so it is efficient (best unbiased).` },
    { k: 'd', pts: 10, topic: '9.7', q: R`Use the factorization theorem to show that $T = \sum_{i=1}^nX_i^2$ is sufficient for $\theta$. Then find the MLE of $\sigma = \sqrt\theta$ and its asymptotic distribution, and evaluate the estimate and its estimated standard error for $n = 60$, $\sum_ix_i^2 = 360$.`,
      h: [R`Equivariance of the MLE: $\hat\sigma = \sqrt{\hat\theta}$. Delta method with $g(\theta) = \sqrt\theta$, $g'(\theta) = \frac1{2\sqrt\theta}$.`],
      a: [[R`$\hat\sigma$`, 'sqrt(2)'], [R`asymptotic variance of $\sqrt n(\hat\sigma - \sigma)$ (use theta)`, 'theta/6', { theta: [0.2, 5] }], [R`$\widehat{\text{se}}(\hat\sigma)$`, 'sqrt(2/360)']],
      s: R`**Sufficiency.** The joint density is
$$f(x_1,\dots,x_n;\theta) = \underbrace{\theta^{-3n/2}\exp\left(-\frac{\sum_ix_i^2}{2\theta}\right)}_{g(T;\,\theta)}\cdot\underbrace{\left(\frac2\pi\right)^{n/2}\prod_ix_i^2}_{h(x_1,\dots,x_n)},$$
so by the **factorization theorem** $T = \sum_iX_i^2$ is sufficient. (Consistent with (b)–(c): $\hat\theta = T/(3n)$ is a function of $T$.)

**MLE of $\sigma$.** By **equivariance** of the MLE, $\hat\sigma = \sqrt{\hat\theta}$. With $g(\theta) = \sqrt\theta$, $g'(\theta) = \frac1{2\sqrt\theta}\ne0$, the **delta method** and (c) give
$$\sqrt n(\hat\sigma - \sigma)\xrightarrow{D}N\left(0,\ \frac{2\theta^2}3\cdot\frac1{4\theta}\right) = N\left(0, \frac\theta6\right).$$
**Data.** $\hat\theta = \frac{360}{3\cdot60} = 2$, $\hat\sigma = \sqrt2\approx1.414$, $\widehat{\text{se}}(\hat\sigma) = \sqrt{\frac{\hat\theta}{6n}} = \sqrt{\frac2{360}}\approx0.0745$.` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 40, intro: R`(Suggested time: about 45 min.) A coin is tossed $n$ times: $X_1,\dots,X_n\iid\Ber(p)$, $0<p<1$, $S = \sum_{i=1}^nX_i$, $\hat p = S/n$. We test
$$H_0: p = 0.5\quad\text{versus}\quad H_1: p\ne0.5.$$
In parts (a)–(b), $n = 100$ and $S = 61$ heads were observed.`, parts: [
    { k: 'a', pts: 10, topic: '10.2', q: R`Carry out the size-$0.05$ Wald test. Give the observed statistic $W$, the p-value and your conclusion.`,
      h: [R`$\widehat{\text{se}}(\hat p) = \sqrt{\hat p(1-\hat p)/n}$; $W = (\hat p - 0.5)/\widehat{\text{se}}$; reject if $|W|>1.96$; p-value $= 2\Phi(-|W|)$.`],
      a: [['W', '0.11/sqrt(0.61*0.39/100)'], ['p-value', '0.0241']],
      s: R`$\hat p = 0.61$ is the MLE, with $\widehat{\text{se}}(\hat p) = \sqrt{\frac{0.61\times0.39}{100}} = 0.0488$. **Wald statistic:**
$$W = \frac{\hat p - 0.5}{\widehat{\text{se}}(\hat p)} = \frac{0.11}{0.0488} = 2.26.$$
Under $H_0$, $W\xrightarrow{D}N(0,1)$ (CLT + Slutsky). $|W| = 2.26>1.96$: **reject $H_0$** at size 0.05. p-value $= 2\Phi(-2.26) = 2(1 - 0.9881)\approx0.024$.` },
    { k: 'b', pts: 10, topic: '10.6', q: R`Derive the likelihood ratio statistic $\lambda = 2\log\frac{L(\hat p)}{L(0.5)}$, evaluate it, and give the approximate p-value using Wilks' theorem (state the degrees of freedom). Compare with (a).`,
      h: [R`$\ell(p) = S\log p + (n - S)\log(1-p)$, so $\lambda = 2\left[S\log\frac{\hat p}{0.5} + (n-S)\log\frac{1-\hat p}{0.5}\right]$.`, R`p-value $= P(\chi^2_1>\lambda) = 2\Phi(-\sqrt\lambda)$.`],
      a: [[R`$\lambda$`, '2*(61*log(1.22)+39*log(0.78))'], ['p-value', '0.0272']],
      s: R`$\ell(p) = S\log p + (n - S)\log(1-p)$ (independence). The unrestricted MLE is $\hat p = 0.61$; under $H_0$ there is nothing to estimate ($p = 0.5$). So
$$\lambda = 2[\ell(\hat p) - \ell(0.5)] = 2\left[61\log\frac{0.61}{0.5} + 39\log\frac{0.39}{0.5}\right] = 2[61(0.1989) + 39(-0.2485)] = 4.88.$$
**Wilks:** under $H_0$, $\lambda\xrightarrow{D}\chi^2_r$ with $r = \dim\Theta - \dim\Theta_0 = 1 - 0 = 1$. Since $4.88>3.841$, reject at 0.05; p-value $= P(\chi^2_1>4.88) = 2\Phi(-\sqrt{4.88}) = 2\Phi(-2.21)\approx0.027$, close to the Wald p-value $0.024$: the two tests are asymptotically equivalent under $H_0$.` },
    { k: 'c', pts: 10, topic: '10.1', q: R`Now $n = 10$ and we use the exact test that rejects $H_0$ when $S\in\{0, 1, 9, 10\}$. Compute its exact size. Can a test of this form (reject when $|S - 5|\ge k$) have size exactly $0.05$? Compute its power at $p = 0.8$.`,
      h: [R`Under $H_0$, $S\sim\Bin(10, 0.5)$ and $P(S = k) = \binom{10}k/1024$.`, R`Power: $\beta(0.8) = P_{0.8}(S\in\{0,1,9,10\})$.`],
      a: [['exact size', '22/1024'], [R`power $\beta(0.8)$`, '0.3758']],
      s: R`**Size.** Under $H_0$, $S\sim\Bin(10, 0.5)$, so
$$\alpha = P(S\in\{0,1,9,10\}) = \frac{1 + 10 + 10 + 1}{1024} = \frac{22}{1024}\approx0.0215.$$
**Exactly 0.05?** No. $S$ is discrete: the possible sizes of "reject if $|S - 5|\ge k$" jump from $\frac{22}{1024} = 0.0215$ ($k = 4$) to $\frac{2(1 + 10 + 45)}{1024} = \frac{112}{1024} = 0.109$ ($k = 3$). The largest size $\le0.05$ is $0.0215$, so this test has level 0.05 but size below it (exact size $0.05$ would need randomization).

**Power at $p = 0.8$:**
$$\beta(0.8) = 0.2^{10} + 10(0.8)(0.2)^9 + 10(0.8)^9(0.2) + 0.8^{10}\approx0.0000 + 0.0000 + 0.2684 + 0.1074 = 0.376.$$
With only 10 tosses, even a strongly biased coin is detected about 38% of the time.` },
    { k: 'd', pts: 10, topic: '10.7', q: R`Back to $n = 100$. Use the Neyman–Pearson lemma to find the most powerful size-$0.05$ test of $H_0: p = 0.5$ against the simple alternative $H_1: p = 0.7$ (use the normal approximation to set the cutoff). Compute its power, and apply it to $S = 61$.`,
      h: [R`$\frac{L(0.7)}{L(0.5)} = 1.4^S\,0.6^{n - S} = 0.6^n\left(\frac{1.4}{0.6}\right)^S$: increasing in $S$.`, R`Under $H_0$, $S\overset{\text{approx}}{\sim}N(50, 25)$; under $p = 0.7$, $S\overset{\text{approx}}{\sim}N(70, 21)$.`],
      a: [['cutoff c', '50+1.645*5'], ['power', '0.9949']],
      s: R`**Likelihood ratio.**
$$\frac{L(0.7)}{L(0.5)} = \frac{0.7^S0.3^{n-S}}{0.5^n} = 1.4^S\,0.6^{n-S} = 0.6^n\left(\frac{1.4}{0.6}\right)^S,$$
**strictly increasing** in $S$ (since $1.4/0.6>1$). By the **Neyman–Pearson lemma**, the most powerful test rejects when this ratio is large, i.e. when $S\ge c$, with $P_{0.5}(S\ge c) = 0.05$.

**Cutoff** (CLT: under $H_0$, $S\overset{\text{approx}}{\sim}N(50, 25)$): $c = 50 + 1.645\times5 = 58.2$. Reject if $S\ge58.2$ (i.e. $S\ge59$).

**Power** (under $p = 0.7$, $S\overset{\text{approx}}{\sim}N(70, 100\times0.7\times0.3 = 21)$):
$$\beta(0.7) = P(S\ge58.2)\approx1 - \Phi\left(\frac{58.2 - 70}{\sqrt{21}}\right) = \Phi(2.57) = 0.995.$$
**Data.** $S = 61\ge58.2$: reject $H_0$ in favour of $p = 0.7$. (The rejection region does not depend on which $p_1>0.5$ we chose, so this test is UMP against $p>0.5$; it is one-sided, unlike the two-sided tests of (a)–(b).)` },
  ] },
]);
