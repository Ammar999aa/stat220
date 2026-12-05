EXAM({ id: 'final6', title: 'Final Mock 6 (midterm style)', summary: 'Original mock final written like the instructor\'s midterms (4 exercises, every part 10 points, 140 points): a discrete joint PMF table (marginals, independence, covariance, iterated expectation); the geometric mean of uniforms (LLN + CMT, CLT + delta method, exact mean and quadratic-mean convergence); the inverse-exponential model (MLE, Fisher information, CI, sufficiency, unbiased estimator vs the Cramér–Rao bound); a one-sided z-test (power function, size, p-value, sample size) and the two-sided LRT.',
  minutes: 180, original: true,
  intro: R`Original mock final in the style of the instructor's midterms. **Assumptions:** 180 minutes (the length of the final has not been announced), three double-sided A4 handwritten sheets, simple calculator. **4 exercises, 140 points, every part 10 points** as on the midterms. Slightly heavier on material after Midterm 2 (end of Ch.9 and Ch.10). Justify every step ("by independence", "by the LLN", "by the CMT", "score equation", ...).

Useful values: $\Phi(0.842) = 0.80$, $\Phi(1.645) = 0.95$, $\Phi(1.75) = 0.9599$, $\Phi(1.96) = 0.975$; upper 5% point of $\chi^2_1$: $3.841$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 30, intro: R`(Suggested time: about 30 min.) Let $X\in\{0,1,2\}$ and $Y\in\{0,1\}$ be two discrete random variables with joint probability mass function
$$f_{X,Y}(x,y) = P(X = x, Y = y) = c\,(x + 2y),\qquad x\in\{0,1,2\},\ y\in\{0,1\},$$
where $c>0$ is a constant. In table form:
$$\begin{array}{c|ccc} & x = 0 & x = 1 & x = 2\\ \hline y = 0 & 0 & c & 2c\\ y = 1 & 2c & 3c & 4c\end{array}$$`, parts: [
    { k: 'a', pts: 10, topic: '2.6', q: R`Find $c$ such that $f_{X,Y}$ is a valid joint PMF, and derive the marginal PMFs $f_X$ and $f_Y$.`,
      h: [R`A valid PMF is nonnegative and sums to 1 over all $(x,y)$.`, R`Marginals: sum the table over the other variable, $f_X(x) = \sum_yf_{X,Y}(x,y)$ (column sums) and $f_Y(y) = \sum_xf_{X,Y}(x,y)$ (row sums).`],
      a: [['c', '1/12'], [R`$P(X = 2)$`, '1/2'], [R`$P(Y = 1)$`, '3/4']],
      s: R`**Validity.** $f_{X,Y}\ge0$ for $c>0$, and
$$\sum_{x=0}^2\sum_{y=0}^1c(x + 2y) = c(0 + 1 + 2) + c(2 + 3 + 4) = 12c = 1\iff c = \frac1{12}.$$
**Marginal of $X$** (column sums): $f_X(x) = c\,x + c(x+2) = \frac{2x+2}{12} = \frac{x+1}6$, i.e.
$$f_X(0) = \frac16,\qquad f_X(1) = \frac13,\qquad f_X(2) = \frac12.$$
**Marginal of $Y$** (row sums): $f_Y(0) = \frac{0+1+2}{12} = \frac14$, $f_Y(1) = \frac{2+3+4}{12} = \frac34$, i.e. $Y\sim\Ber(3/4)$.` },
    { k: 'b', pts: 10, topic: '3.5', q: R`Are $X$ and $Y$ independent? Justify your answer. Compute $\cov(X,Y)$.`,
      h: [R`Independence requires $f_{X,Y}(x,y) = f_X(x)f_Y(y)$ for **every** pair $(x,y)$: one failing cell is enough to say no.`, R`$\cov(X,Y) = \E(XY) - \E(X)\E(Y)$, with $\E(XY) = \sum_{x,y}xy\,f_{X,Y}(x,y)$: only the cells with $y = 1$ contribute.`],
      a: [['independent?', { choice: ['Yes', 'No'], v: 1 }], [R`$\cov(X,Y)$`, '-1/12']],
      s: R`**Not independent.** $f_{X,Y}(0,0) = 0$, but $f_X(0)f_Y(0) = \frac16\cdot\frac14 = \frac1{24}\ne0$. So $f_{X,Y}\ne f_Xf_Y$, and $X$ and $Y$ are **not independent**.

**Covariance.** From (a),
$$\E(X) = 0\cdot\frac16 + 1\cdot\frac13 + 2\cdot\frac12 = \frac43,\qquad\E(Y) = P(Y = 1) = \frac34,$$
$$\E(XY) = \sum_{x,y}xy\,f_{X,Y}(x,y) = 1\cdot1\cdot\frac3{12} + 2\cdot1\cdot\frac4{12} = \frac{11}{12}.$$
Hence
$$\cov(X,Y) = \E(XY) - \E(X)\E(Y) = \frac{11}{12} - \frac43\cdot\frac34 = \frac{11}{12} - 1 = -\frac1{12}.$$
(A nonzero covariance is another proof of dependence; note that $\cov = 0$ alone would **not** prove independence.)` },
    { k: 'c', pts: 10, topic: '3.6', q: R`Derive the conditional PMF of $Y$ given $X = x$ and show that
$$\E(Y\mid X = x) = \frac{x+2}{2x+2},\qquad x\in\{0,1,2\}.$$
Use the law of iterated expectations to recover $\E(Y)$.`,
      h: [R`$f_{Y|X}(y\mid x) = f_{X,Y}(x,y)/f_X(x)$; for fixed $x$ it is a Bernoulli PMF in $y$.`, R`$\E(Y) = \E\{\E(Y\mid X)\} = \sum_x\E(Y\mid X = x)f_X(x)$.`],
      a: [[R`$\E(Y\mid X = 2)$`, '2/3'], [R`$\E(Y)$ via iterated expectations`, '3/4']],
      s: R`**Conditional PMF.** For $x\in\{0,1,2\}$, $f_X(x) = \frac{2x+2}{12}>0$ and
$$f_{Y|X}(1\mid x) = \frac{f_{X,Y}(x,1)}{f_X(x)} = \frac{(x+2)/12}{(2x+2)/12} = \frac{x+2}{2x+2},\qquad f_{Y|X}(0\mid x) = \frac{x}{2x+2}.$$
So $Y\mid X = x\sim\Ber\!\left(\frac{x+2}{2x+2}\right)$ and
$$\E(Y\mid X = x) = P(Y = 1\mid X = x) = \frac{x+2}{2x+2}:\qquad\E(Y\mid X = 0) = 1,\ \ \E(Y\mid X = 1) = \frac34,\ \ \E(Y\mid X = 2) = \frac23.$$
**Law of iterated expectations.**
$$\E(Y) = \E\{\E(Y\mid X)\} = \sum_{x=0}^2\E(Y\mid X = x)f_X(x) = 1\cdot\frac16 + \frac34\cdot\frac13 + \frac23\cdot\frac12 = \frac{2 + 3 + 4}{12} = \frac34,$$
in agreement with (a). ($\E(Y\mid X = x)$ decreases in $x$, consistent with $\cov(X,Y)<0$ in (b).)` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 30, intro: R`(Suggested time: about 35 min.) Let $X_1, X_2,\dots$ be independent and identically distributed $\Unif(0,1)$ random variables, and consider their geometric mean
$$G_n = \Big(\prod_{i=1}^nX_i\Big)^{1/n} = \exp\Big\{\frac1n\sum_{i=1}^n\log X_i\Big\}.$$
*Hint:* you may use without proof that $Y_i = -\log X_i\sim\Exp(1)$, so that $\E(Y_i) = \var(Y_i) = 1$.`, parts: [
    { k: 'a', pts: 10, topic: '5.2', q: R`Show that $G_n\xrightarrow{P}e^{-1}$ as $n\to\infty$. State the theorems you use and their assumptions.`,
      h: [R`$\log G_n = -\bar Y_n$ with $\bar Y_n = \frac1n\sum_iY_i$. Apply the LLN to $\bar Y_n$.`, R`Then push the limit through the continuous map $g(t) = e^{-t}$.`],
      s: R`Write $\log G_n = \frac1n\sum_{i=1}^n\log X_i = -\bar Y_n$, with $Y_i = -\log X_i$.

**Law of Large Numbers.** The $Y_i$ are iid (functions of iid variables) with finite mean $\E(Y_1) = 1<\infty$. Hence $\bar Y_n\xrightarrow{P}1$ as $n\to\infty$.

**Continuous Mapping Theorem.** $g(t) = e^{-t}$ is continuous, so
$$G_n = e^{-\bar Y_n} = g(\bar Y_n)\xrightarrow{P}g(1) = e^{-1},\qquad n\to\infty.\ \ \blacksquare$$
(Note $e^{-1}\approx0.368<\E(X_1) = 0.5$: the geometric mean is below the arithmetic mean, as Jensen's inequality predicts.)` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Derive the limiting distribution of $\sqrt n\,(G_n - e^{-1})$.`,
      h: [R`CLT for $\bar Y_n$: $\sqrt n(\bar Y_n - 1)\xrightarrow{D}N(0,1)$ (finite variance).`, R`Delta method with $g(t) = e^{-t}$: check that $g'(1)\ne0$.`],
      a: [[R`asymptotic variance of $\sqrt n(G_n - e^{-1})$`, 'exp(-2)']],
      s: R`**Central Limit Theorem.** The $Y_i$ are iid with $\E(Y_1) = 1$ and $\var(Y_1) = 1<\infty$, so
$$\sqrt n(\bar Y_n - 1)\xrightarrow{D}N(0,1),\qquad n\to\infty.$$
**Delta method.** With $g(t) = e^{-t}$, $g'(t) = -e^{-t}$ and $g'(1) = -e^{-1}\ne0$. Hence
$$\sqrt n\big(g(\bar Y_n) - g(1)\big)\xrightarrow{D}N\big(0, 1\cdot g'(1)^2\big),\quad\text{i.e.}\quad\sqrt n\,(G_n - e^{-1})\xrightarrow{D}N\big(0, e^{-2}\big).$$
So $G_n\overset{\text{approx}}{\sim}N\left(e^{-1}, \frac{e^{-2}}n\right)$ for large $n$. (Simulation, $n = 400$: $n\var(G_n)\approx0.1355$ vs $e^{-2} = 0.1353$.)` },
    { k: 'c', pts: 10, topic: '5.1', q: R`Show that $\E(G_n) = \left(\frac n{n+1}\right)^n$. Is $G_n$ unbiased for $e^{-1}$? Show that $G_n\to e^{-1}$ in quadratic mean.
<br>Does convergence in quadratic mean always imply convergence in probability (Yes/No)? Does the converse always hold? Justify both answers (for the converse, consider $W_n = \sqrt n\,I(U\le1/n)$ with $U\sim\Unif(0,1)$).`,
      h: [R`By independence, $\E(G_n) = \prod_i\E(X_i^{1/n}) = \{\E(X_1^{1/n})\}^n$, and $\E(X_1^a) = \int_0^1x^a\dd x = \frac1{a+1}$. Similarly $\E(G_n^2) = \left(\frac n{n+2}\right)^n$.`, R`Recall $\left(1 + \frac an\right)^{-n}\to e^{-a}$. Expand $\E(G_n - e^{-1})^2 = \E(G_n^2) - 2e^{-1}\E(G_n) + e^{-2}$.`, R`qm ⇒ P: Markov/Chebyshev, $P(|Z_n - Z|>\varepsilon)\le\E(Z_n - Z)^2/\varepsilon^2$. For $W_n$: compute $P(|W_n|>\varepsilon)$ and $\E(W_n^2)$.`],
      a: [[R`$\E(G_2)$`, '4/9'], ['unbiased?', { choice: ['Yes', 'No'], v: 1 }], ['qm ⇒ P?', { choice: ['Yes, always', 'No'], v: 0 }], ['P ⇒ qm?', { choice: ['Yes, always', 'No'], v: 1 }]],
      s: R`**Exact mean.** For $a>-1$, $\E(X_1^a) = \int_0^1x^a\dd x = \frac1{a+1}$. By **independence**,
$$\E(G_n) = \E\Big(\prod_{i=1}^nX_i^{1/n}\Big) = \prod_{i=1}^n\E\big(X_i^{1/n}\big) = \left(\frac1{1 + 1/n}\right)^n = \left(\frac n{n+1}\right)^n.$$
**Not unbiased**: e.g. $\E(G_1) = \frac12$, $\E(G_2) = \frac49$, while $e^{-1}\approx0.368$. But $\E(G_n) = (1 + 1/n)^{-n}\to e^{-1}$: $G_n$ is **asymptotically unbiased**.

**Quadratic mean.** In the same way $\E(G_n^2) = \prod_i\E(X_i^{2/n}) = \left(\frac n{n+2}\right)^n = (1 + 2/n)^{-n}\to e^{-2}$. Hence
$$\E\big(G_n - e^{-1}\big)^2 = \E(G_n^2) - 2e^{-1}\E(G_n) + e^{-2}\ \longrightarrow\ e^{-2} - 2e^{-2} + e^{-2} = 0,$$
i.e. $G_n\xrightarrow{qm}e^{-1}$.

**qm ⇒ P: Yes.** By Markov's (Chebyshev's) inequality, for every $\varepsilon>0$,
$$P(|Z_n - Z|>\varepsilon)\le\frac{\E(Z_n - Z)^2}{\varepsilon^2}\to0.$$
(This gives a second proof of (a).)

**P ⇒ qm: No.** Let $W_n = \sqrt n\,I(U\le1/n)$. For every $\varepsilon>0$, $P(|W_n|>\varepsilon)\le P(U\le1/n) = \frac1n\to0$, so $W_n\xrightarrow{P}0$. But
$$\E(W_n - 0)^2 = n\,P(U\le1/n) = n\cdot\frac1n = 1\not\to0,$$
so $W_n$ does **not** converge to 0 in quadratic mean: a rare but large value keeps the second moment away from 0.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 40, intro: R`(Suggested time: about 50 min.) Let $X_1,\dots,X_n$ be iid with the "inverse exponential" density
$$f(x;\theta) = \frac\theta{x^2}\exp\left(-\frac\theta x\right),\qquad x>0,\ \theta>0,$$
and write $T = \sum_{i=1}^n\frac1{X_i}$.`, parts: [
    { k: 'a', pts: 10, topic: '9.2', q: R`Write down the likelihood and derive the maximum likelihood estimator $\hat\theta_{\text{ML}} = n/T$. Explain why it is the unique maximizer. Compute it for a sample with $n = 10$ and $\sum_{i=1}^{10}1/x_i = 4$.`,
      h: [R`$\ell_n(\theta) = n\log\theta - 2\sum_i\log x_i - \theta T$. The middle term is free of $\theta$.`, R`Score equation $\ell_n'(\theta) = n/\theta - T = 0$. Look at the sign of $\ell_n''$.`],
      a: [[R`$\hat\theta_{\text{ML}}$ (data)`, '2.5']],
      s: R`**Likelihood** (independence):
$$L_n(\theta) = \prod_{i=1}^n\frac\theta{x_i^2}e^{-\theta/x_i} = \theta^n\exp(-\theta T)\prod_{i=1}^nx_i^{-2},\qquad\ell_n(\theta) = n\log\theta - \theta T - 2\sum_{i=1}^n\log x_i.$$
**Score equation:**
$$\ell_n'(\theta) = \frac n\theta - T = 0\iff\hat\theta_{\text{ML}} = \frac nT = \frac n{\sum_{i=1}^n1/X_i}.$$
**Unique maximizer.** $\ell_n''(\theta) = -n/\theta^2<0$ for all $\theta>0$, so $\ell_n$ is strictly concave and its unique stationary point is the global maximum. (Equivalently: $\ell_n'>0$ for $\theta<n/T$ and $<0$ after.)

**Data:** $\hat\theta_{\text{ML}} = 10/4 = 2.5$.` },
    { k: 'b', pts: 10, topic: '9.3', q: R`Find the Fisher information $I_n(\theta)$ and the asymptotic distribution of $\hat\theta_{\text{ML}}$. Deduce an approximate 95% confidence interval for $\theta$ and evaluate it for the data in (a).`,
      h: [R`$\frac{\partial^2}{\partial\theta^2}\log f(x;\theta) = -\frac1{\theta^2}$ does not depend on $x$.`, R`Asymptotic normality of the MLE: $\hat\theta\overset{\text{approx}}{\sim}N(\theta, 1/I_n(\theta))$; plug in $\hat\theta$ for the standard error.`],
      a: [[R`$I_n(\theta)$ (use n, theta)`, 'n/theta^2', { n: [1, 50, 'int'], theta: [0.2, 5] }], ['CI lower', '2.5-1.96*2.5/sqrt(10)'], ['CI upper', '2.5+1.96*2.5/sqrt(10)']],
      s: R`**Fisher information.** $\log f(x;\theta) = \log\theta - 2\log x - \theta/x$, so
$$\frac{\partial}{\partial\theta}\log f = \frac1\theta - \frac1x,\qquad\frac{\partial^2}{\partial\theta^2}\log f = -\frac1{\theta^2},\qquad I_1(\theta) = -\E\left(-\frac1{\theta^2}\right) = \frac1{\theta^2},\qquad I_n(\theta) = \frac n{\theta^2}.$$
**Asymptotic distribution.** The model is regular (smooth in $\theta$, support $(0,\infty)$ free of $\theta$), so
$$\sqrt n(\hat\theta_{\text{ML}} - \theta)\xrightarrow{D}N\big(0, 1/I_1(\theta)\big) = N(0,\theta^2),\quad\text{i.e.}\quad\hat\theta_{\text{ML}}\overset{\text{approx}}{\sim}N\left(\theta, \frac{\theta^2}n\right).$$
**95% CI.** $\widehat{\text{se}} = \hat\theta/\sqrt n$ (plug-in; valid by **Slutsky** since $\hat\theta\xrightarrow{P}\theta$), so
$$\hat\theta\pm1.96\frac{\hat\theta}{\sqrt n} = 2.5\pm1.96\cdot\frac{2.5}{\sqrt{10}} = 2.5\pm1.55 = [0.95,\ 4.05].$$` },
    { k: 'c', pts: 10, topic: '9.7', q: R`Show that the CDF of $X_1$ is $F(x;\theta) = e^{-\theta/x}$, $x>0$, and deduce that $W_i = 1/X_i$ has an exponential distribution with rate $\theta$. Use the factorization theorem to show that $T$ is sufficient for $\theta$. Is $\hat\theta_{\text{ML}}$ a function of $T$?`,
      h: [R`$\frac{\dd}{\dd x}e^{-\theta/x} = \frac\theta{x^2}e^{-\theta/x}$, and $e^{-\theta/x}\to0$ as $x\downarrow0$.`, R`3-step method: $P(W_1\le w) = P(X_1\ge1/w)$ for $w>0$.`, R`Factorization: $L_n(\theta) = g(T;\theta)\,h(x_1,\dots,x_n)$, see (a).`],
      a: [[R`$P(1/X_1\le w)$ (use w, theta)`, '1-exp(-theta*w)', { w: [0.1, 5], theta: [0.2, 5] }]],
      s: R`**CDF.** For $x>0$, since $\frac{\dd}{\dd s}e^{-\theta/s} = \frac\theta{s^2}e^{-\theta/s}$ and $e^{-\theta/s}\to0$ as $s\downarrow0$,
$$F(x;\theta) = \int_0^x\frac\theta{s^2}e^{-\theta/s}\dd s = \big[e^{-\theta/s}\big]_0^x = e^{-\theta/x}.$$
**Distribution of $W_1 = 1/X_1$** (3-step method). $W_1>0$, and for $w>0$,
$$P(W_1\le w) = P\left(\frac1{X_1}\le w\right) = P\left(X_1\ge\frac1w\right) = 1 - F(1/w;\theta) = 1 - e^{-\theta w}.$$
This is the CDF of the exponential distribution with **rate** $\theta$ (mean $1/\theta$; in the course's scale notation $\Exp(1/\theta)$).

**Sufficiency.** From (a),
$$L_n(\theta) = \underbrace{\theta^n\exp(-\theta T)}_{g(T;\,\theta)}\cdot\underbrace{\prod_{i=1}^nx_i^{-2}}_{h(x_1,\dots,x_n)},$$
so by the **factorization theorem** $T = \sum_i1/X_i$ is sufficient for $\theta$. Yes, $\hat\theta_{\text{ML}} = n/T$ is a function of $T$ (as it must be: $\ell_n$ depends on the data only through $T$, up to a term free of $\theta$).` },
    { k: 'd', pts: 10, topic: '9.6', q: R`Assume $n\ge3$. Show that $\tilde\theta = (n-1)/T$ is unbiased for $\theta$ and that $\var(\tilde\theta) = \theta^2/(n-2)$. Derive the Cramér–Rao lower bound for unbiased estimators of $\theta$. Does $\tilde\theta$ attain it? Is it asymptotically efficient? Justify.
<br>*You may use without proof:* $T\sim\Gam(n,\text{rate} = \theta)$, $\E(T^{-1}) = \frac\theta{n-1}$, $\E(T^{-2}) = \frac{\theta^2}{(n-1)(n-2)}$.`,
      h: [R`$\var(\tilde\theta) = (n-1)^2\{\E(T^{-2}) - [\E(T^{-1})]^2\}$.`, R`CRLB $= 1/I_n(\theta)$ from (b). Compare $\frac{\theta^2}{n-2}$ with $\frac{\theta^2}{n}$, and look at their ratio as $n\to\infty$.`],
      a: [['CRLB (use theta, n)', 'theta^2/n', { theta: [0.2, 5], n: [3, 50, 'int'] }], ['attains the bound?', { choice: ['Yes', 'No'], v: 1 }], [R`efficiency $\text{CRLB}/\var(\tilde\theta)$ (use n)`, '(n-2)/n', { n: [3, 50, 'int'] }]],
      s: R`**Unbiased.** By linearity and the given identity, $\E(\tilde\theta) = (n-1)\E(T^{-1}) = (n-1)\frac\theta{n-1} = \theta$. (In contrast, $\E(\hat\theta_{\text{ML}}) = n\E(T^{-1}) = \frac n{n-1}\theta$: the MLE is biased upward.)

**Variance.**
$$\var(\tilde\theta) = (n-1)^2\big\{\E(T^{-2}) - [\E(T^{-1})]^2\big\} = (n-1)^2\left\{\frac{\theta^2}{(n-1)(n-2)} - \frac{\theta^2}{(n-1)^2}\right\} = \theta^2\left(\frac{n-1}{n-2} - 1\right) = \frac{\theta^2}{n-2}.$$
**Cramér–Rao bound.** The model is regular and, from (b), $I_n(\theta) = n/\theta^2$. For any unbiased estimator $W$ of $\theta$,
$$\var(W)\ge\frac1{I_n(\theta)} = \frac{\theta^2}n.$$
**Not attained:** $\var(\tilde\theta) = \frac{\theta^2}{n-2}>\frac{\theta^2}n$ for every $n\ge3$; its efficiency is $\frac{\theta^2/n}{\theta^2/(n-2)} = \frac{n-2}n<1$.

**Asymptotically efficient: yes.** $\frac{n-2}n\to1$; equivalently $n\var(\tilde\theta) = \frac{n}{n-2}\theta^2\to\theta^2 = 1/I_1(\theta)$, the asymptotic variance of the MLE. (Simulation with $\theta = 2$, $n = 10$: mean $1.999$, variance $0.496$ vs $\theta^2/(n-2) = 0.5$ and CRLB $0.4$.)` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 40, intro: R`(Suggested time: about 40 min.) Let $X_1,\dots,X_n\iid N(\mu,\sigma^2)$, where $\sigma>0$ is **known** and $\mu$ is unknown. For a fixed $\mu_0$ we test
$$H_0:\mu\le\mu_0\quad\text{versus}\quad H_1:\mu>\mu_0$$
with the test that rejects $H_0$ when $Z_n = \frac{\sqrt n(\bar X_n - \mu_0)}{\sigma}>c$.`, parts: [
    { k: 'a', pts: 10, topic: '10.1', q: R`Derive the power function $\beta(\mu)$ of this test and show that it is increasing in $\mu$. Deduce the value of $c$ for which the test has size $\alpha$, and give it for $\alpha = 0.05$.`,
      h: [R`Under $\mu$, $\bar X_n\sim N(\mu,\sigma^2/n)$, so $Z_n = \frac{\sqrt n(\bar X_n - \mu)}\sigma + \frac{\sqrt n(\mu - \mu_0)}\sigma$ with the first term $N(0,1)$.`, R`Size $= \sup_{\mu\le\mu_0}\beta(\mu)$. Where is this supremum attained if $\beta$ is increasing?`],
      a: [['c for α = 0.05', '1.645']],
      s: R`**Power function.** Under $\mu$, $\bar X_n\sim N(\mu,\sigma^2/n)$ (sum of independent normals), so $\frac{\sqrt n(\bar X_n - \mu)}\sigma\sim N(0,1)$ and
$$\beta(\mu) = P_\mu(Z_n>c) = P_\mu\left(\frac{\sqrt n(\bar X_n - \mu)}\sigma>c - \frac{\sqrt n(\mu - \mu_0)}\sigma\right) = 1 - \Phi\left(c - \frac{\sqrt n(\mu - \mu_0)}\sigma\right).$$
**Increasing:** $\Phi$ is increasing and its argument decreases in $\mu$, so $\beta$ increases in $\mu$.

**Size.** Hence
$$\alpha = \sup_{\mu\le\mu_0}\beta(\mu) = \beta(\mu_0) = 1 - \Phi(c)\iff c = z_\alpha = \Phi^{-1}(1 - \alpha).$$
For $\alpha = 0.05$: $c = z_{0.05} = 1.645$. Reject $H_0$ when $Z_n>1.645$.` },
    { k: 'b', pts: 10, topic: '10.3', q: R`Take $\mu_0 = 10$, $\sigma = 2$, $n = 25$, and suppose we observe $\bar x_n = 10.7$. Compute the observed test statistic and the p-value. What do you conclude at levels $0.05$ and $0.01$?`,
      h: [R`For a test rejecting for large $Z_n$, p-value $= \sup_{\mu\le\mu_0}P_\mu(Z_n\ge z_{\text{obs}}) = 1 - \Phi(z_{\text{obs}})$.`],
      a: [[R`$z_{\text{obs}}$`, '1.75'], ['p-value', '0.0401']],
      s: R`**Statistic:** $z_{\text{obs}} = \frac{\sqrt{25}(10.7 - 10)}2 = \frac{5\times0.7}2 = 1.75$.

**p-value.** By the monotonicity in (a), the supremum over $H_0$ is attained at $\mu = \mu_0$, where $Z_n\sim N(0,1)$:
$$p = P_{\mu_0}(Z_n\ge1.75) = 1 - \Phi(1.75) = 1 - 0.9599 = 0.0401.$$
**Conclusion.** $p = 0.040<0.05$: reject $H_0$ at level 5% (equivalently $1.75>1.645$). $p>0.01$: do not reject at level 1%. Strong-ish evidence that $\mu>10$.` },
    { k: 'c', pts: 10, topic: '10.1', q: R`With $\mu_0 = 10$, $\sigma = 2$ and $\alpha = 0.05$, find the smallest sample size $n$ such that the power at $\mu = 11$ is at least $0.80$.`,
      h: [R`From (a), $\beta(11)\ge0.80\iff z_{0.05} - \frac{\sqrt n(11 - 10)}2\le-z_{0.20}$, with $z_{0.20} = 0.842$.`],
      a: [['n', '25']],
      s: R`From (a), with $\mu - \mu_0 = 1$, $\sigma = 2$, $c = 1.645$,
$$\beta(11) = 1 - \Phi\left(1.645 - \frac{\sqrt n}2\right)\ge0.80\iff\Phi\left(1.645 - \frac{\sqrt n}2\right)\le0.20\iff1.645 - \frac{\sqrt n}2\le-0.842.$$
So $\sqrt n\ge2(1.645 + 0.842) = 4.974$, i.e. $n\ge24.74$. The smallest integer is $n = 25$. (General formula: $n\ge\left\{\frac{(z_\alpha + z_\beta)\sigma}{\mu_1 - \mu_0}\right\}^2$. Check: at $n = 25$, $\beta(11) = \Phi(2.5 - 1.645) = \Phi(0.855)\approx0.80$.)` },
    { k: 'd', pts: 10, topic: '10.6', q: R`Now test $H_0:\mu = \mu_0$ versus $H_1:\mu\ne\mu_0$. Show that the likelihood ratio statistic is
$$\lambda = 2\log\frac{\sup_{\mu}L_n(\mu)}{L_n(\mu_0)} = \frac{n(\bar X_n - \mu_0)^2}{\sigma^2} = Z_n^2,$$
and deduce that the size-$\alpha$ LRT is the two-sided Wald ($z$-) test. Apply it to the data of (b) at level $0.05$ and compare with (b).`,
      h: [R`The unrestricted MLE is $\hat\mu = \bar X_n$. Use $\sum_i(x_i - \mu_0)^2 = \sum_i(x_i - \bar x_n)^2 + n(\bar x_n - \mu_0)^2$.`, R`Under $H_0$, $Z_n\sim N(0,1)$ **exactly**, so $\lambda\sim\chi^2_1$ exactly (Wilks is not even needed). $\lambda>\chi^2_{1,\alpha}\iff|Z_n|>z_{\alpha/2}$.`],
      a: [[R`$\lambda$ (data)`, '3.0625'], ['reject at 5%?', { choice: ['Yes', 'No'], v: 1 }], ['two-sided p-value', '0.0801']],
      s: R`**LRT statistic.** $\ell_n(\mu) = -\frac1{2\sigma^2}\sum_i(x_i - \mu)^2 + \text{const}$. The unrestricted MLE is $\hat\mu = \bar x_n$ (score equation $\sum_i(x_i - \mu) = 0$). Using $\sum_i(x_i - \mu_0)^2 = \sum_i(x_i - \bar x_n)^2 + n(\bar x_n - \mu_0)^2$,
$$\lambda = 2\big\{\ell_n(\bar x_n) - \ell_n(\mu_0)\big\} = \frac1{\sigma^2}\Big\{\sum_i(x_i - \mu_0)^2 - \sum_i(x_i - \bar x_n)^2\Big\} = \frac{n(\bar x_n - \mu_0)^2}{\sigma^2} = Z_n^2.$$
**Same as the Wald test.** Under $H_0$, $Z_n\sim N(0,1)$ exactly, so $\lambda = Z_n^2\sim\chi^2_1$ exactly (consistent with **Wilks**, $r = 1 - 0 = 1$). The size-$\alpha$ LRT rejects when $\lambda>\chi^2_{1,\alpha}$, i.e. $|Z_n|>\sqrt{\chi^2_{1,\alpha}} = z_{\alpha/2}$: this is exactly the two-sided Wald test with $\widehat{\text{se}} = \sigma/\sqrt n$.

**Data.** $\lambda = 1.75^2 = 3.0625<3.841$: **do not reject** $H_0:\mu = 10$ at level 5%; the p-value is $P(\chi^2_1>3.0625) = 2\{1 - \Phi(1.75)\} = 0.0801$.

**Comparison with (b).** Same data, but the one-sided test rejected ($p = 0.040$) and the two-sided one does not ($p = 0.080$): the two-sided p-value is twice the one-sided one, because deviations in both directions count as evidence against $H_0$. The choice of $H_1$ must be made before seeing the data.` },
  ] },
]);
