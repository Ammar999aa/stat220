HW({ id: 'hw10', title: 'Homework 10', summary: 'Parametric inference (Ch.9): MoM, MLE, Fisher information (matrix), Cramér–Rao bound, efficiency, jackknife and sufficiency, boundary MLEs and misspecified models.',
  intro: R`Topics: Chapter 9 (method of moments, maximum likelihood, Fisher information, delta method, Cramér–Rao lower bound, sufficiency). The B problems were **due Dec 2, 8:30** on Blackboard.

**Where the solutions come from.** The **B solutions follow your own submitted solutions** (checked line by line; they are correct, and a few steps are written out more fully here in the instructor's labelled style). The **A and C solutions were written for this app** (there are no official solutions). A2(d) was computed in R with <code>set.seed(220)</code> and the code is shown.

"Textbook 9.14.6" means Wasserman, *All of Statistics*, Section 9.14 (Exercises), exercise 6.

**Why this set matters for the final:** B3 is exactly the shape of a midterm exercise (MLE, Fisher information, CRLB, exact bias via a Gamma identity, unbiased correction, asymptotic efficiency), and Midterm 2 (2026) Exercise 3 used the same Gamma trick. C1 and C2 show the two classic ways the "MLE is asymptotically $N(\theta, 1/I_n(\theta))$" theorem breaks: a parameter on the boundary, and a wrong model.` }, [
  // ---------------- A: practice ----------------
  { k: 'A1', topic: '9.3', lvl: 3, q: R`(Textbook 9.14.6) Let $X_1,\dots,X_n\iid N(\theta,1)$. Define $Y_i = 1$ if $X_i>0$ and $Y_i = 0$ if $X_i\le0$. Let $\psi = P(Y_1 = 1)$.
<ol type="a">
<li>Find the maximum likelihood estimator $\hat\psi$ of $\psi$.</li>
<li>Find an approximate 95 percent confidence interval for $\psi$.</li>
<li>Define $\tilde\psi = \frac1n\sum_iY_i$. Show that $\tilde\psi$ is a consistent estimator of $\psi$.</li>
<li>Compute the asymptotic relative efficiency of $\tilde\psi$ to $\hat\psi$. (Hint: use the delta method to get the standard error of the MLE, then compute the standard error of $\tilde\psi$.)</li>
<li>Suppose that the data are not really normal. Show that $\hat\psi$ is not consistent. What, if anything, does $\hat\psi$ converge to?</li>
</ol>
Answer boxes: the standard error in (b) using <code>xbar</code> and <code>n</code>, and the ARE in (d) at $\theta = 0$.`,
    h: [R`$\psi = P(X_1>0) = P(Z>-\theta) = \Phi(\theta)$. The MLE of $\theta$ is $\bar X_n$; then equivariance.`, R`Delta method with $g(\theta) = \Phi(\theta)$, $g'(\theta) = \phi(\theta)$, and $I_1(\theta) = 1$ for $N(\theta,1)$.`, R`$\tilde\psi$ is an average of iid $\Ber(\psi)$ variables: variance $\psi(1-\psi)/n$. The ARE is the ratio of asymptotic variances, MLE on top.`, R`(e): by the LLN, $\bar X_n\to\E(X)=\mu$ whatever the distribution is. Is $\Phi(\mu)$ equal to $P(X>0)$ for a non-normal distribution?`],
    a: [[R`(b) $\widehat{\operatorname{se}}(\hat\psi)$`, 'exp(-xbar^2/2)/sqrt(2*pi*n)', { xbar: [-2, 2], n: [5, 200, 'int'] }], [R`(d) ARE at $\theta = 0$`, '2/pi']],
    s: R`**(a)** $\psi = P(Y_1 = 1) = P(X_1>0) = P(X_1 - \theta>-\theta) = 1 - \Phi(-\theta) = \Phi(\theta)$. For $N(\theta,1)$ the MLE of $\theta$ is $\hat\theta = \bar X_n$ (score $\sum(X_i - \theta) = 0$). By **equivariance of the MLE**,
$$\hat\psi = \Phi(\bar X_n).$$
**(b)** $I_1(\theta) = 1$, so $\sqrt n(\bar X_n - \theta)\xrightarrow{D}N(0,1)$ (here even exactly normal). With $g(\theta) = \Phi(\theta)$, $g'(\theta) = \phi(\theta) = \frac1{\sqrt{2\pi}}e^{-\theta^2/2}\ne0$, the **delta method** gives
$$\sqrt n(\hat\psi - \psi)\xrightarrow{D}N\big(0,\phi(\theta)^2\big),\qquad\widehat{\operatorname{se}}(\hat\psi) = \frac{\phi(\bar X_n)}{\sqrt n} = \frac{e^{-\bar X_n^2/2}}{\sqrt{2\pi n}}.$$
An approximate 95% CI is
$$\Phi(\bar X_n)\pm1.96\,\frac{\phi(\bar X_n)}{\sqrt n}.$$
**(c)** The $Y_i$ are iid $\Ber(\psi)$ with $\E(Y_i) = \psi<\infty$. By the **law of large numbers**, $\tilde\psi = \bar Y_n\xrightarrow{P}\psi$. So $\tilde\psi$ is consistent.

**(d)** $\var(\tilde\psi) = \frac{\psi(1-\psi)}n = \frac{\Phi(\theta)(1 - \Phi(\theta))}n$, and by the CLT $\sqrt n(\tilde\psi - \psi)\xrightarrow{D}N(0,\Phi(\theta)(1-\Phi(\theta)))$. The MLE has asymptotic variance $\phi(\theta)^2/n$ from (b). So
$$\operatorname{ARE}(\tilde\psi,\hat\psi) = \frac{\phi(\theta)^2}{\Phi(\theta)\{1 - \Phi(\theta)\}}.$$
At $\theta = 0$: $\phi(0)^2 = \frac1{2\pi}$ and $\Phi(0)(1-\Phi(0)) = \frac14$, so $\operatorname{ARE} = \frac{4}{2\pi} = \frac2\pi\approx0.637$. Throwing away the values of $X_i$ and keeping only their signs costs about 36% of the efficiency (and the ARE is always $\le1$, as it must be when the model is right, since the MLE is asymptotically efficient).

**(e)** Suppose the $X_i$ are iid from some other distribution with mean $\mu$. By the **LLN**, $\bar X_n\xrightarrow{P}\mu$, and $\Phi$ is continuous, so by the **CMT**
$$\hat\psi = \Phi(\bar X_n)\xrightarrow{P}\Phi(\mu).$$
But the target is $\psi = P(X_1>0)$, which in general is not $\Phi(\mu)$ (example: $X_i\sim\Unif(-1,3)$ has $\mu = 1$, $\Phi(1)\approx0.841$, but $P(X_1>0) = 0.75$). So $\hat\psi$ is not consistent; it converges to $\Phi(\mu)$. The nonparametric $\tilde\psi$ still converges to $P(X_1>0)$ by the LLN: it is less efficient but **robust** to the model being wrong.`,
    src: 'HW10 A1 (Wasserman 9.14.6; solution written for this app)' },
  { k: 'A2', topic: '9.4', lvl: 3, q: R`(Textbook 9.14.7, comparing two treatments) $n_1$ people are given treatment 1 and $n_2$ people are given treatment 2. Let $X_1$ be the number of people on treatment 1 who respond favorably and $X_2$ the number on treatment 2. Assume $X_1\sim\Bin(n_1,p_1)$, $X_2\sim\Bin(n_2,p_2)$, independent. Let $\psi = p_1 - p_2$.
<ol type="a">
<li>Find the MLE $\hat\psi$ of $\psi$.</li>
<li>Find the Fisher information matrix $I(p_1,p_2)$.</li>
<li>Use the multiparameter delta method to find the asymptotic standard error of $\hat\psi$.</li>
<li>Suppose that $n_1 = n_2 = 200$, $X_1 = 160$ and $X_2 = 148$. Find $\hat\psi$. Find an approximate 90 percent confidence interval for $\psi$ using (i) the delta method and (ii) the parametric bootstrap.</li>
</ol>`,
    h: [R`Joint log-likelihood $\ell = X_1\log p_1 + (n_1 - X_1)\log(1-p_1) + X_2\log p_2 + (n_2 - X_2)\log(1-p_2)$ (+ const). It separates in $p_1$ and $p_2$.`, R`The cross derivative $\partial^2\ell/\partial p_1\partial p_2 = 0$, so the Fisher matrix is diagonal.`, R`$\nabla g = (1,-1)^T$ for $g(p_1,p_2) = p_1 - p_2$; $\widehat{\operatorname{se}}^2 = \nabla g^T I^{-1}\nabla g$ evaluated at $\hat p$.`, R`Parametric bootstrap: simulate $X_1^*\sim\Bin(200,\hat p_1)$, $X_2^*\sim\Bin(200,\hat p_2)$ many times, compute $\hat\psi^*$, take the sd.`],
    a: [[R`(d) $\hat\psi$`, '0.06'], [R`(d) $\widehat{\operatorname{se}}(\hat\psi)$ (delta)`, 'sqrt(0.8*0.2/200+0.74*0.26/200)']],
    s: R`**(a)** By independence the log-likelihood is
$$\ell(p_1,p_2) = X_1\log p_1 + (n_1 - X_1)\log(1-p_1) + X_2\log p_2 + (n_2 - X_2)\log(1-p_2) + \text{const}.$$
Score equations: $\frac{X_1}{p_1} - \frac{n_1 - X_1}{1-p_1} = 0\Rightarrow\hat p_1 = X_1/n_1$, and likewise $\hat p_2 = X_2/n_2$. By **equivariance**,
$$\hat\psi = \hat p_1 - \hat p_2 = \frac{X_1}{n_1} - \frac{X_2}{n_2}.$$
**(b)** $\frac{\partial^2\ell}{\partial p_1^2} = -\frac{X_1}{p_1^2} - \frac{n_1 - X_1}{(1-p_1)^2}$, with expectation $-\frac{n_1}{p_1} - \frac{n_1}{1-p_1} = -\frac{n_1}{p_1(1-p_1)}$. Same for $p_2$, and $\frac{\partial^2\ell}{\partial p_1\partial p_2} = 0$. So
$$I(p_1,p_2) = \begin{pmatrix}\frac{n_1}{p_1(1-p_1)} & 0\\ 0 & \frac{n_2}{p_2(1-p_2)}\end{pmatrix},\qquad I^{-1} = \begin{pmatrix}\frac{p_1(1-p_1)}{n_1} & 0\\ 0 & \frac{p_2(1-p_2)}{n_2}\end{pmatrix}.$$
**(c)** $g(p_1,p_2) = p_1 - p_2$, $\nabla g = (1,-1)^T$. **Multiparameter delta method:**
$$\widehat{\operatorname{se}}(\hat\psi) = \sqrt{\nabla g^T\hat I^{-1}\nabla g} = \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}}.$$
(Same as the direct computation $\var(\hat p_1 - \hat p_2) = \var\hat p_1 + \var\hat p_2$ by independence.)

**(d)** $\hat p_1 = 160/200 = 0.80$, $\hat p_2 = 148/200 = 0.74$, so $\hat\psi = 0.06$.

(i) **Delta method:** $\widehat{\operatorname{se}} = \sqrt{\frac{0.8\cdot0.2}{200} + \frac{0.74\cdot0.26}{200}} = \sqrt{0.000800 + 0.000962} = \sqrt{0.001762}\approx0.0420$. With $z_{0.05} = 1.645$:
$$0.06\pm1.645\times0.0420 = (-0.009,\ 0.129).$$
(ii) **Parametric bootstrap** ($B = 10000$):
<pre class="no-math"><code>set.seed(220)
n1 &lt;- 200; n2 &lt;- 200; x1 &lt;- 160; x2 &lt;- 148
p1 &lt;- x1/n1; p2 &lt;- x2/n2; psi &lt;- p1 - p2
B &lt;- 10000
psistar &lt;- rbinom(B, n1, p1)/n1 - rbinom(B, n2, p2)/n2
seboot &lt;- sd(psistar)                     # 0.04195
psi + c(-1, 1) * qnorm(0.95) * seboot     # -0.0090  0.1290
quantile(psistar, c(0.05, 0.95))          # -0.010   0.130 (percentile interval)</code></pre>
The bootstrap standard error is $0.0419$, essentially the delta-method value, so the 90% interval is again about $(-0.009, 0.129)$ (percentile version $(-0.010, 0.130)$). The interval contains 0: at the 10% level, the data do not show a difference between the treatments.`,
    src: 'HW10 A2 (Wasserman 9.14.7; solution written for this app)' },
  { k: 'A3', topic: '9.7', lvl: 4, q: R`**The jackknife.** Let $X_1,\dots,X_n$ be a random sample and $T_n = T_n(X_1,\dots,X_n)$ an estimator of $\theta$. Let $T_n^{(i)}$ be the same statistic computed on the $n-1$ observations with $X_i$ removed. The one-step **jackknife estimator** is
$$JK(T_n) = nT_n - \frac{n-1}n\sum_{i=1}^nT_n^{(i)}.$$
(In general $JK(T_n)$ has smaller bias than $T_n$; see Miller, 1974.) Now let $X_1,\dots,X_n\iid\Ber(\theta)$; the goal is to estimate $\theta^2$.
<ol type="a">
<li>Show that the MLE of $\theta^2$, $\big(\sum_iX_i/n\big)^2$, is a biased estimator of $\theta^2$.</li>
<li>Derive the one-step jackknife estimator based on the MLE.</li>
<li>Show that the one-step jackknife estimator is unbiased for $\theta^2$. (In general jackknifing only reduces bias; here it removes it entirely.)</li>
<li>Is this jackknife estimator the best unbiased estimator of $\theta^2$? If so, prove it. If not, find the best unbiased estimator. (Hint: use a sufficient statistic.)</li>
</ol>
Answer boxes: the bias in (a) (use <code>theta</code>, <code>n</code>) and the jackknife estimator in (b) as a function of $S = \sum_iX_i$ (use <code>S</code>, <code>n</code>).`,
    h: [R`(a) $\E(\bar X^2) = \var(\bar X) + (\E\bar X)^2$.`, R`(b) Let $S = \sum_iX_i$. Removing an $X_i = 1$ (there are $S$ of those) gives $T_n^{(i)} = \big(\frac{S-1}{n-1}\big)^2$; removing an $X_i = 0$ (there are $n - S$) gives $\big(\frac S{n-1}\big)^2$.`, R`(c) $\E(S^2) = \var S + (\E S)^2 = n\theta(1-\theta) + n^2\theta^2$.`, R`(d) $S$ is a complete sufficient statistic for the Bernoulli family. An unbiased function of a complete sufficient statistic is the UMVUE (Lehmann–Scheffé / Rao–Blackwell).`],
    a: [[R`(a) bias of $\bar X^2$`, 'theta*(1-theta)/n', { theta: [0.05, 0.95], n: [2, 100, 'int'] }], [R`(b) $JK(T_n)$`, 'S*(S-1)/(n*(n-1))', { S: [0, 30, 'int'], n: [31, 60, 'int'] }]],
    s: R`Write $S = \sum_{i=1}^nX_i\sim\Bin(n,\theta)$, so $T_n = \bar X^2 = S^2/n^2$.

**(a)** $\E(\bar X) = \theta$ and $\var(\bar X) = \frac{\theta(1-\theta)}n$, so
$$\E(\bar X^2) = \var(\bar X) + \{\E(\bar X)\}^2 = \theta^2 + \frac{\theta(1-\theta)}n\ne\theta^2\quad(0<\theta<1).$$
So the MLE (by equivariance, $\hat\theta^2 = \bar X^2$) is biased, with bias $\frac{\theta(1-\theta)}n>0$.

**(b)** Leaving out $X_i$: if $X_i = 1$ the remaining sum is $S - 1$, and if $X_i = 0$ it is $S$. There are $S$ ones and $n - S$ zeros, so
$$\sum_{i=1}^nT_n^{(i)} = \frac{S(S-1)^2 + (n-S)S^2}{(n-1)^2} = \frac{S^3 - 2S^2 + S + nS^2 - S^3}{(n-1)^2} = \frac{(n-2)S^2 + S}{(n-1)^2}.$$
Then
$$JK(T_n) = n\frac{S^2}{n^2} - \frac{n-1}n\cdot\frac{(n-2)S^2 + S}{(n-1)^2} = \frac{(n-1)S^2 - (n-2)S^2 - S}{n(n-1)} = \frac{S^2 - S}{n(n-1)} = \frac{S(S-1)}{n(n-1)}.$$
**(c)** $\E(S^2) = \var(S) + (\E S)^2 = n\theta(1-\theta) + n^2\theta^2$, so
$$\E\{S(S-1)\} = n\theta - n\theta^2 + n^2\theta^2 - n\theta = n(n-1)\theta^2\ \Rightarrow\ \E\{JK(T_n)\} = \frac{n(n-1)\theta^2}{n(n-1)} = \theta^2.$$
Unbiased. ∎ (Interpretation: $\frac{S(S-1)}{n(n-1)}$ is the fraction of ordered pairs $(i,j)$, $i\ne j$, with $X_i = X_j = 1$, and $\E(X_iX_j) = \theta^2$ for $i\ne j$ by independence.)

**(d)** **Yes.** By the factorization theorem, $f(x_1,\dots,x_n;\theta) = \theta^{S}(1-\theta)^{n-S}$, so $S$ is **sufficient**. It is also **complete**: if $\E_\theta\{h(S)\} = \sum_{s=0}^n h(s)\binom ns\theta^s(1-\theta)^{n-s} = 0$ for all $\theta\in(0,1)$, divide by $(1-\theta)^n$ and set $r = \theta/(1-\theta)$: the polynomial $\sum_sh(s)\binom nsr^s$ vanishes for all $r>0$, so every $h(s) = 0$.

$JK(T_n) = \frac{S(S-1)}{n(n-1)}$ is an unbiased estimator of $\theta^2$ that is a function of the complete sufficient statistic $S$. By **Lehmann–Scheffé** (Rao–Blackwell + completeness) it is the unique **UMVUE**: it has the smallest variance among all unbiased estimators of $\theta^2$, for every $\theta$. (Rao–Blackwell route: start from the crude unbiased estimator $X_1X_2$; then $\E(X_1X_2\mid S) = P(X_1 = X_2 = 1\mid S) = \frac{S(S-1)}{n(n-1)}$, the same estimator.)`,
    src: 'HW10 A3 (Casella & Berger-style jackknife exercise; solution written for this app)' },

  // ---------------- B: graded (follow the student's submission) ----------------
  { k: 'B1', topic: '9.1', lvl: 3, q: R`Let $X_1,\dots,X_n\iid\Bin(k,p)$, where both $k\in\{1,2,\dots\}$ and $p\in(0,1)$ are unknown (this arises with unreported occurrences). Let $\bar X = \frac1n\sum_iX_i$ and $\hat\sigma^2 = \frac1n\sum_i(X_i - \bar X)^2$.
<ol type="a">
<li>Find the method of moments estimators of $k$ and $p$ as functions of the sample mean and sample variance.</li>
<li>Do the MoM estimators always yield admissible parameter values? If yes, explain why. If not, explain under which circumstances they fail to do so.</li>
</ol>
Answer boxes use <code>xbar</code> $=\bar X$ and <code>s2</code> $=\hat\sigma^2$.`,
    h: [R`$\E(X) = kp$ and $\var(X) = kp(1-p)$. Match $\bar X = kp$ and $\hat\sigma^2 = kp(1-p)$ (two equations, two unknowns; matching the variance is equivalent to matching the second moment).`, R`Divide: $\hat\sigma^2/\bar X = 1 - p$.`, R`(b) Need $0<\hat p<1$ and $\hat k$ a positive integer. What happens if the sample variance exceeds the sample mean?`],
    a: [[R`$\hat p$`, '1 - s2/xbar', { xbar: [2, 10], s2: [0.1, 1.5] }], [R`$\hat k$`, 'xbar^2/(xbar - s2)', { xbar: [2, 10], s2: [0.1, 1.5] }]],
    s: R`**(a)** Since $\E[X_i] = kp$ and $\var(X_i) = kp(1-p)$, the moment equations are
$$\bar X = \hat k\hat p,\qquad\hat\sigma^2 = \hat k\hat p(1 - \hat p).$$
(Matching $\frac1n\sum X_i^2 = \E X^2 = \var X + (\E X)^2$ is the same as matching $\hat\sigma^2 = \var X$, since $\hat\sigma^2 = \frac1n\sum X_i^2 - \bar X^2$.) Substituting the first equation into the second gives $\hat\sigma^2 = \bar X(1 - \hat p)$. Solving for $p$ and then $k$:
$$\hat p = 1 - \frac{\hat\sigma^2}{\bar X},\qquad\hat k = \frac{\bar X}{\hat p} = \frac{\bar X^2}{\bar X - \hat\sigma^2}.$$
**(b)** **No**, the estimators do not always yield admissible values.
<ul>
<li>If $\bar X = 0$ (all observations are 0), the formulas are undefined.</li>
<li>For $\bar X>0$: $0<\hat p<1\iff0<\hat\sigma^2<\bar X$.
  <ul><li>If $\hat\sigma^2 = 0$ (all $X_i$ equal), then $\hat p = 1$, outside $(0,1)$.</li>
  <li>If $\hat\sigma^2 = \bar X$, then $\hat p = 0$ and $\hat k$ is undefined.</li>
  <li>If $\hat\sigma^2>\bar X$ (sample **overdispersed** relative to the binomial, which happens with positive probability, especially when $p$ is small and $k$ is large), then $\hat p<0$ and $\hat k<0$.</li></ul></li>
<li>Even if $0<\hat\sigma^2<\bar X$, the estimate $\hat k$ need not be an **integer**.</li>
</ul>
Thus the estimates are jointly admissible exactly when
$$0<\hat\sigma^2<\bar X\quad\text{and}\quad\frac{\bar X^2}{\bar X - \hat\sigma^2}\in\{1,2,\dots\}.$$
(In practice one rounds $\hat k$ and recomputes $\hat p = \bar X/\hat k$.)`,
    src: 'HW10 B1 (solution follows the student\'s submission)' },
  { k: 'B2(a)', topic: '9.2', lvl: 3, q: R`Let $Y_1,\dots,Y_n$ be independent with $Y_i\sim N(\mu,\delta a_i)$, $i = 1,\dots,n$, where $\mu\in\R$ and $\delta>0$ are unknown and $a_1,\dots,a_n$ are known positive constants. Compute the maximum likelihood estimators $\hat\mu$ and $\hat\delta$. Justify your answer in detail.`,
    h: [R`Write $A_n = \sum_i1/a_i$. The log-likelihood is $-\frac n2\log\delta - \frac1{2\delta}\sum_i\frac{(Y_i - \mu)^2}{a_i}$ + terms without parameters.`, R`$\partial\ell/\partial\mu = 0$ gives a **weighted** mean with weights $1/a_i$. Then plug $\hat\mu$ into $\partial\ell/\partial\delta = 0$.`, R`Justify the max: for fixed $\delta$, $\ell$ is concave in $\mu$; then study the sign of $\partial\ell(\hat\mu,\delta)/\partial\delta$.`],
    s: R`Write $A_n = \sum_{i=1}^n1/a_i$.

**Likelihood** (by independence):
$$L(\mu,\delta) = \prod_{i=1}^n\frac1{\sqrt{2\pi\delta a_i}}\exp\left(-\frac{(Y_i - \mu)^2}{2\delta a_i}\right),$$
$$\ell(\mu,\delta) = -\frac n2\log(2\pi) - \frac n2\log\delta - \frac12\sum_{i=1}^n\log a_i - \frac1{2\delta}\sum_{i=1}^n\frac{(Y_i - \mu)^2}{a_i}.$$
**Score equations:**
$$\frac{\partial\ell}{\partial\mu} = \frac1\delta\sum_{i=1}^n\frac{Y_i - \mu}{a_i} = 0,\qquad\frac{\partial\ell}{\partial\delta} = -\frac n{2\delta} + \frac1{2\delta^2}\sum_{i=1}^n\frac{(Y_i - \mu)^2}{a_i} = 0.$$
Solving gives
$$\hat\mu = \frac{\sum_{i=1}^nY_i/a_i}{A_n},\qquad\hat\delta = \frac1n\sum_{i=1}^n\frac{(Y_i - \hat\mu)^2}{a_i}.$$
**It is the maximum.** For every fixed $\delta>0$, $\partial^2\ell/\partial\mu^2 = -A_n/\delta<0$, so $\hat\mu$ (which does not depend on $\delta$) uniquely maximizes $\ell$ over $\mu$. Substituting $\hat\mu$ gives the profile score
$$\frac{\partial\ell(\hat\mu,\delta)}{\partial\delta} = \frac{n(\hat\delta - \delta)}{2\delta^2},$$
which is positive for $\delta<\hat\delta$ and negative for $\delta>\hat\delta$. Hence $(\hat\mu,\hat\delta)$ is the global maximum whenever $\hat\delta>0$, which holds almost surely for $n\ge2$. (If the residual sum is zero, always the case for $n = 1$, the likelihood is unbounded as $\delta\downarrow0$ and no MLE exists in the parameter space.)

Intuition: observations with a large $a_i$ are noisier, so they get less weight $1/a_i$ in $\hat\mu$.`,
    src: 'HW10 B2(a) (solution follows the student\'s submission)' },
  { k: 'B2(b)', topic: '9.2', lvl: 3, q: R`(Continuing B2, $Y_i\sim N(\mu,\delta a_i)$ independent, $A_n = \sum_i1/a_i$.) Are the maximum likelihood estimators $\hat\mu$ and $\hat\delta$ unbiased for finite $n$? Justify your answer in detail. Answer box: the bias of $\hat\delta$ (use <code>delta</code>, <code>n</code>).`,
    h: [R`$\hat\mu$: linearity of $\E$.`, R`$\hat\delta$: use $\sum_i(Y_i - \mu)/a_i = A_n(\hat\mu - \mu)$ to expand $\sum_i[(Y_i - \mu) - (\hat\mu - \mu)]^2/a_i$. You also need $\var(\hat\mu) = \delta/A_n$.`],
    a: [[R`bias of $\hat\delta$`, '-delta/n', { delta: [0.2, 5], n: [2, 50, 'int'] }]],
    s: R`**$\hat\mu$.** By linearity of expectation,
$$\E[\hat\mu] = \frac{\sum_{i=1}^n\E[Y_i]/a_i}{A_n} = \frac{\mu A_n}{A_n} = \mu.$$
So $\hat\mu$ is **unbiased**. By independence,
$$\var(\hat\mu) = \frac1{A_n^2}\sum_{i=1}^n\frac{\delta a_i}{a_i^2} = \frac{\delta}{A_n}.$$
**$\hat\delta$.** Since $\sum_{i=1}^n(Y_i - \mu)/a_i = A_n(\hat\mu - \mu)$, expanding the squared residuals yields
$$n\hat\delta = \sum_{i=1}^n\frac{[(Y_i - \mu) - (\hat\mu - \mu)]^2}{a_i} = \sum_{i=1}^n\frac{(Y_i - \mu)^2}{a_i} - 2(\hat\mu - \mu)A_n(\hat\mu - \mu) + A_n(\hat\mu - \mu)^2 = \sum_{i=1}^n\frac{(Y_i - \mu)^2}{a_i} - A_n(\hat\mu - \mu)^2.$$
Taking expectations and using the unbiasedness of $\hat\mu$ ($\E(\hat\mu - \mu)^2 = \var\hat\mu$),
$$n\E[\hat\delta] = \sum_{i=1}^n\frac{\delta a_i}{a_i} - A_n\var(\hat\mu) = n\delta - \delta.$$
Therefore $\E[\hat\delta] = \frac{(n-1)\delta}n$, so $\hat\delta$ is **biased** with bias $-\delta/n$ (it underestimates, exactly like $\hat\sigma^2$ with divisor $n$ in the iid normal case, which is $a_i\equiv1$). $\frac n{n-1}\hat\delta$ is unbiased.`,
    src: 'HW10 B2(b) (solution follows the student\'s submission)' },
  { k: 'B2(c)', topic: '9.3', lvl: 3, q: R`(Continuing B2.) Compute the Fisher information matrix for $(\mu,\delta)$. Answer boxes: the two diagonal entries (use <code>A</code> $= A_n = \sum_i1/a_i$, <code>delta</code>, <code>n</code>).`,
    h: [R`Second derivatives: $\ell_{\mu\mu}$, $\ell_{\mu\delta}$, $\ell_{\delta\delta}$. Then take $-\E$ using $\E[Y_i - \mu] = 0$ and $\E[(Y_i - \mu)^2] = \delta a_i$.`],
    a: [[R`$I_{\mu\mu}$`, 'A/delta', { A: [0.5, 20], delta: [0.2, 5] }], [R`$I_{\delta\delta}$`, 'n/(2*delta^2)', { n: [1, 50, 'int'], delta: [0.2, 5] }], [R`$I_{\mu\delta}$`, '0']],
    s: R`The second derivatives of the log-likelihood are
$$\ell_{\mu\mu} = -\frac{A_n}\delta,\qquad\ell_{\mu\delta} = -\frac1{\delta^2}\sum_{i=1}^n\frac{Y_i - \mu}{a_i},\qquad\ell_{\delta\delta} = \frac n{2\delta^2} - \frac1{\delta^3}\sum_{i=1}^n\frac{(Y_i - \mu)^2}{a_i}.$$
Since $\E[Y_i - \mu] = 0$ and $\E[(Y_i - \mu)^2] = \delta a_i$: $\E[\ell_{\mu\delta}] = 0$ and $\E[\ell_{\delta\delta}] = \frac n{2\delta^2} - \frac{n\delta}{\delta^3} = -\frac n{2\delta^2}$. The Fisher information matrix is
$$I_n(\mu,\delta) = -\E[\nabla^2\ell] = \begin{pmatrix}A_n/\delta & 0\\ 0 & n/(2\delta^2)\end{pmatrix}.$$
(Diagonal: $\mu$ and $\delta$ are "orthogonal" parameters, so not knowing $\delta$ costs nothing when estimating $\mu$.)`,
    src: 'HW10 B2(c) (solution follows the student\'s submission)' },
  { k: 'B2(d)', topic: '9.4', lvl: 3, q: R`(Continuing B2.) Compute the exact variance of $\hat\mu$ for finite $n$, as well as the asymptotic variance of $\hat\mu$. Answer box: the exact variance (use <code>A</code> $= A_n$, <code>delta</code>).`,
    h: [R`$\hat\mu$ is a linear combination of independent normals, so it is exactly normal.`, R`Compare with $[I_n^{-1}]_{\mu\mu}$. For a $\sqrt n$ limit you need to know how $A_n$ grows: assume $A_n/n\to c$.`],
    a: [[R`$\var(\hat\mu)$`, 'delta/A', { A: [0.5, 20], delta: [0.2, 5] }]],
    s: R`From (b), the exact variance is $\var(\hat\mu) = \delta/A_n$. Since $\hat\mu$ is a linear combination of independent normal variables,
$$\hat\mu\sim N\left(\mu,\frac\delta{A_n}\right),\qquad\sqrt{A_n}(\hat\mu - \mu)\sim N(0,\delta)\quad\text{exactly, for every }n.$$
The inverse Fisher information gives the asymptotic variance approximation $[I_n(\mu,\delta)^{-1}]_{\mu\mu} = \delta/A_n$, which here is also exact.

Under the usual $\sqrt n$ scaling: if $A_n/n\to c\in(0,\infty)$ (e.g. the $a_i$ are bounded away from 0 and $\infty$ and "settle down"), then
$$\sqrt n(\hat\mu - \mu)\xrightarrow{D}N(0,\delta/c).$$
Without a condition on the $a_i$, a nondegenerate $\sqrt n$ limit is not guaranteed; consistency holds whenever $A_n\to\infty$ (then $\var(\hat\mu)\to0$).`,
    src: 'HW10 B2(d) (solution follows the student\'s submission)' },
  { k: 'B2(e)', topic: '9.6', lvl: 3, q: R`(Continuing B2.) Explain why $\hat\mu$ has minimum variance among all unbiased estimators of $\mu$, for any finite $n$. Justify your answer in detail.`,
    h: [R`Cramér–Rao bound (multiparameter version): for unbiased $T$ of $\mu$, $\var(T)\ge[I_n^{-1}]_{\mu\mu}$.`, R`Compare with $\var(\hat\mu)$ from (b).`],
    s: R`The inverse Fisher information matrix is
$$I_n(\mu,\delta)^{-1} = \begin{pmatrix}\delta/A_n & 0\\ 0 & 2\delta^2/n\end{pmatrix}.$$
For any unbiased estimator $T$ of $\mu$, the multiparameter **Cramér–Rao inequality** gives
$$\var(T)\ge(1,0)\,I_n(\mu,\delta)^{-1}(1,0)^T = \frac\delta{A_n}.$$
Since $\hat\mu$ is unbiased (part (b)) and $\var(\hat\mu) = \delta/A_n$ (part (b)), it **attains the lower bound** for every finite $n$ (for which the MLE exists). Hence it has minimum variance among all unbiased estimators of $\mu$: it is efficient (and the UMVUE). ∎`,
    src: 'HW10 B2(e) (solution follows the student\'s submission)' },
  { k: 'B3(a)', topic: '9.2', lvl: 2, q: R`Let $X_1,\dots,X_n$ be iid exponential with **rate** $\lambda>0$, i.e. $f(x;\lambda) = \lambda e^{-\lambda x}$, $x\ge0$ (mean $1/\lambda$; in the course's scale notation $\Exp(1/\lambda)$). Assume $n>2$. Find the maximum likelihood estimator $\hat\lambda$ of $\lambda$. (Answer with <code>xbar</code>.)`,
    h: [R`$L(\lambda) = \lambda^ne^{-\lambda S}$ with $S = \sum_iX_i$.`],
    a: [[R`$\hat\lambda$`, '1/xbar', { xbar: [0.2, 5] }]],
    s: R`Write $S = \sum_{i=1}^nX_i$, so $S\sim\Gam(n,\text{rate }\lambda)$. The likelihood and log-likelihood are
$$L(\lambda) = \prod_{i=1}^n\lambda e^{-\lambda X_i} = \lambda^ne^{-\lambda S},\qquad\ell(\lambda) = n\log\lambda - \lambda S.$$
**Score equation:** $\ell'(\lambda) = \frac n\lambda - S = 0$ gives
$$\hat\lambda = \frac nS = \frac1{\bar X}.$$
Since $\ell''(\lambda) = -n/\lambda^2<0$, this is the unique maximum (almost surely $S>0$).`,
    src: 'HW10 B3(a) (solution follows the student\'s submission)' },
  { k: 'B3(b)', topic: '9.6', lvl: 2, q: R`(Continuing B3, rate-$\lambda$ exponential.) Compute the Fisher information $I_n(\lambda)$ and derive the Cramér–Rao lower bound for the variance of any unbiased estimator of $\lambda$.`,
    h: [R`$I_n(\lambda) = -\E[\ell''(\lambda)]$ and CRLB $= 1/I_n(\lambda)$.`],
    a: [[R`$I_n(\lambda)$`, 'n/lambda^2', { n: [3, 50, 'int'], lambda: [0.2, 5] }], ['CRLB', 'lambda^2/n', { n: [3, 50, 'int'], lambda: [0.2, 5] }]],
    s: R`$\ell''(\lambda) = -n/\lambda^2$ (not random), so the Fisher information is
$$I_n(\lambda) = -\E[\ell''(\lambda)] = \frac n{\lambda^2}.$$
Hence, by the **Cramér–Rao inequality**, for any unbiased estimator $T$ of $\lambda$,
$$\var(T)\ge I_n(\lambda)^{-1} = \frac{\lambda^2}n.$$`,
    src: 'HW10 B3(b) (solution follows the student\'s submission)' },
  { k: 'B3(c)', topic: '6.2', lvl: 3, q: R`(Continuing B3.) Show that $\hat\lambda$ is a biased estimator of $\lambda$ and compute its bias. Hint: $\sum_iX_i\sim\Gam(n,\lambda)$ with shape $n$ and **rate** $\lambda$.`,
    h: [R`$\E[\hat\lambda] = n\E[S^{-1}]$. Compute $\E[S^{-1}] = \int_0^\infty s^{-1}\frac{\lambda^n}{\Gamma(n)}s^{n-1}e^{-\lambda s}\dd s$ with the Gamma integral $\int_0^\infty s^{a-1}e^{-\lambda s}\dd s = \Gamma(a)/\lambda^a$.`, R`$\Gamma(n) = (n-1)\Gamma(n-1)$.`],
    a: [['bias', 'lambda/(n-1)', { n: [3, 50, 'int'], lambda: [0.2, 5] }]],
    s: R`Using the Gamma density and the **Gamma integral** $\int_0^\infty s^{a-1}e^{-\lambda s}\dd s = \Gamma(a)/\lambda^a$:
$$\E[\hat\lambda] = n\E[S^{-1}] = \frac{n\lambda^n}{\Gamma(n)}\int_0^\infty s^{n-2}e^{-\lambda s}\dd s = \frac{n\lambda^n}{\Gamma(n)}\cdot\frac{\Gamma(n-1)}{\lambda^{n-1}} = \frac{n\lambda}{n-1}.$$
(Using $\Gamma(n) = (n-1)\Gamma(n-1)$; the integral converges since $n>1$.) Thus $\hat\lambda$ is **biased**, with
$$\operatorname{Bias}(\hat\lambda) = \E[\hat\lambda] - \lambda = \frac{n\lambda}{n-1} - \lambda = \frac\lambda{n-1}>0.$$
(Also by Jensen: $1/x$ is strictly convex, so $\E[1/\bar X]>1/\E[\bar X] = \lambda$.)`,
    src: 'HW10 B3(c) (solution follows the student\'s submission)' },
  { k: 'B3(d)', topic: '6.2', lvl: 2, q: R`(Continuing B3.) Find a constant $c_n$ such that $\tilde\lambda = c_n\hat\lambda$ is an unbiased estimator of $\lambda$.`,
    h: [R`$\E[c_n\hat\lambda] = c_n\frac{n\lambda}{n-1}$; set it equal to $\lambda$.`],
    a: [[R`$c_n$`, '(n-1)/n', { n: [3, 50, 'int'] }]],
    s: R`We require $\E[c_n\hat\lambda] = c_n\frac{n\lambda}{n-1} = \lambda$. Hence
$$c_n = \frac{n-1}n,\qquad\tilde\lambda = \frac{n-1}n\hat\lambda = \frac{n-1}S.$$`,
    src: 'HW10 B3(d) (solution follows the student\'s submission)' },
  { k: 'B3(e)', topic: '9.6', lvl: 3, q: R`(Continuing B3.) Compute the exact variance of $\tilde\lambda$ and compare it with the Cramér–Rao lower bound from (b). Is $\tilde\lambda$ an efficient estimator of $\lambda$ for finite $n$? Justify your answer.`,
    h: [R`$\var(\tilde\lambda) = (n-1)^2\E[S^{-2}] - \lambda^2$ (since $\E\tilde\lambda = \lambda$).`, R`$\E[S^{-2}] = \frac{\lambda^n}{\Gamma(n)}\int_0^\infty s^{n-3}e^{-\lambda s}\dd s$; needs $n>2$.`],
    a: [[R`$\var(\tilde\lambda)$`, 'lambda^2/(n-2)', { n: [3, 50, 'int'], lambda: [0.2, 5] }]],
    s: R`Since $\tilde\lambda$ is unbiased,
$$\var(\tilde\lambda) = \E[\tilde\lambda^2] - \lambda^2 = (n-1)^2\E[S^{-2}] - \lambda^2.$$
Using the Gamma density again (the integral converges because $n>2$),
$$\E[S^{-2}] = \frac{\lambda^n}{\Gamma(n)}\int_0^\infty s^{n-3}e^{-\lambda s}\dd s = \frac{\lambda^n}{\Gamma(n)}\cdot\frac{\Gamma(n-2)}{\lambda^{n-2}} = \lambda^2\frac{\Gamma(n-2)}{\Gamma(n)} = \frac{\lambda^2}{(n-1)(n-2)}.$$
Therefore
$$\var(\tilde\lambda) = \frac{(n-1)\lambda^2}{n-2} - \lambda^2 = \frac{\lambda^2}{n-2}>\frac{\lambda^2}n = \text{CRLB}.$$
Thus $\tilde\lambda$ does **not** attain the Cramér–Rao lower bound and is **not efficient** for finite $n$. (It is still the best unbiased estimator, since it is an unbiased function of the complete sufficient statistic $S$: the CRLB simply cannot be attained here, because $\lambda$ is not a linear function of the natural sufficient statistic.)`,
    src: 'HW10 B3(e) (solution follows the student\'s submission)' },
  { k: 'B3(f)', topic: '9.3', lvl: 3, q: R`(Continuing B3.) Derive the asymptotic distribution of $\tilde\lambda$ and show that it is asymptotically efficient.`,
    h: [R`CLT for $\bar X$ ($\E X = 1/\lambda$, $\var X = 1/\lambda^2$), then the delta method with $g(x) = 1/x$ to get $\hat\lambda$.`, R`$\sqrt n(\tilde\lambda - \lambda) = \frac{n-1}n\sqrt n(\hat\lambda - \lambda) - \frac\lambda{\sqrt n}$: Slutsky.`, R`Asymptotic efficiency: $\text{CRLB}/\var(\tilde\lambda)\to1$.`],
    a: [[R`avar of $\sqrt n(\tilde\lambda-\lambda)$`, 'lambda^2', { lambda: [0.2, 5] }]],
    s: R`Since $\E[X_i] = 1/\lambda$ and $\var(X_i) = 1/\lambda^2$, the **CLT** gives
$$\sqrt n\left(\bar X - \frac1\lambda\right)\xrightarrow{D}N\left(0,\frac1{\lambda^2}\right).$$
Let $g(x) = 1/x$. Then $g'(x) = -1/x^2$, so $g'(1/\lambda) = -\lambda^2\ne0$. By the **delta method**,
$$\sqrt n(\hat\lambda - \lambda)\xrightarrow{D}N\left(0,\lambda^4\cdot\frac1{\lambda^2}\right) = N(0,\lambda^2).$$
Since $\tilde\lambda = \frac{n-1}n\hat\lambda$,
$$\sqrt n(\tilde\lambda - \lambda) = \frac{n-1}n\sqrt n(\hat\lambda - \lambda) - \frac\lambda{\sqrt n}.$$
By **Slutsky's theorem**, the coefficient $\frac{n-1}n\to1$ and the last term $\frac\lambda{\sqrt n}\to0$, so
$$\sqrt n(\tilde\lambda - \lambda)\xrightarrow{D}N(0,\lambda^2),\qquad\text{i.e. }\tilde\lambda\overset{\text{approx}}{\sim}N\left(\lambda,\frac{\lambda^2}n\right) = N\left(\lambda, I_n(\lambda)^{-1}\right).$$
Finally, the ratio of the Cramér–Rao bound to the exact variance satisfies
$$\lim_{n\to\infty}\frac{\lambda^2/n}{\lambda^2/(n-2)} = \lim_{n\to\infty}\frac{n-2}n = 1.$$
Hence $\tilde\lambda$ is **asymptotically efficient**: its asymptotic variance $\lambda^2$ equals $1/I_1(\lambda)$.`,
    src: 'HW10 B3(f) (solution follows the student\'s submission)' },

  // ---------------- C: going beyond ----------------
  { k: 'C1', topic: '9.3', lvl: 4, q: R`Let $X_1,\dots,X_n\iid\Ber(\theta)$ with $0\le\theta\le\frac12$. Recall that the MLE of $\theta$ is
$$\hat\theta_n = \min\left\{\bar X,\frac12\right\},\qquad\bar X = \frac1n\sum_{i=1}^nX_i.$$
<ol type="a">
<li>Show that $\hat\theta_n$ is a consistent estimator of $\theta$.</li>
<li>Derive the asymptotic distribution of $\sqrt n(\hat\theta_n - \theta)$ when $0<\theta<1/2$.</li>
<li>Derive the asymptotic distribution of $\sqrt n(\hat\theta_n - \frac12)$ when $\theta = 1/2$.</li>
<li>Is the limiting distribution in (c) normal? Does it have a probability mass at zero? Justify.</li>
<li>Explain why the standard asymptotic normality theorem for MLEs cannot be applied when $\theta = 1/2$.</li>
</ol>
Answer boxes: the asymptotic variance in (b) (use <code>theta</code>), and the probability mass at 0 in (d).`,
    h: [R`(a) LLN for $\bar X$, and $g(x) = \min\{x,1/2\}$ is continuous: CMT.`, R`(b) When $\theta<1/2$, $P(\hat\theta_n\ne\bar X) = P(\bar X>1/2)\to0$. So $\sqrt n(\hat\theta_n - \theta)$ and $\sqrt n(\bar X - \theta)$ differ by something $\xrightarrow{P}0$: Slutsky.`, R`(c) At $\theta = 1/2$: $\sqrt n(\hat\theta_n - \frac12) = \min\{\sqrt n(\bar X - \frac12), 0\}$ exactly. Apply the CLT and then the CMT with $h(z) = \min\{z,0\}$.`, R`(d) $P(\min\{Z,0\} = 0) = P(Z\ge0)$.`],
    a: [[R`(b) avar`, 'theta*(1-theta)', { theta: [0.05, 0.45] }], [R`(d) $P(\text{limit} = 0)$`, '0.5']],
    s: R`**(a)** By the **LLN**, $\bar X\xrightarrow{P}\theta$. The function $g(x) = \min\{x,\frac12\}$ is continuous, so by the **CMT**
$$\hat\theta_n = g(\bar X)\xrightarrow{P}g(\theta) = \min\left\{\theta,\frac12\right\} = \theta,$$
because $\theta\le\frac12$. So $\hat\theta_n$ is consistent (for every $\theta\in[0,\frac12]$).

**(b)** Let $0<\theta<\frac12$. Write
$$\sqrt n(\hat\theta_n - \theta) = \sqrt n(\bar X - \theta) + \sqrt n(\hat\theta_n - \bar X).$$
The second term is $0$ unless $\bar X>\frac12$, and $P(\bar X>\frac12)\to0$ by the LLN (since $\theta<\frac12$). So for any $\varepsilon>0$, $P(|\sqrt n(\hat\theta_n - \bar X)|>\varepsilon)\le P(\bar X>\frac12)\to0$: the second term $\xrightarrow{P}0$. By the **CLT** ($\var X_1 = \theta(1-\theta)$) and **Slutsky**,
$$\sqrt n(\hat\theta_n - \theta)\xrightarrow{D}N\big(0,\theta(1-\theta)\big) = N\big(0, 1/I_1(\theta)\big).$$
In the interior, the boundary is invisible for large $n$ and the usual MLE theory holds.

**(c)** Let $\theta = \frac12$. Then exactly
$$\sqrt n\left(\hat\theta_n - \frac12\right) = \sqrt n\left(\min\left\{\bar X,\frac12\right\} - \frac12\right) = \min\left\{\sqrt n\left(\bar X - \frac12\right), 0\right\}.$$
By the **CLT**, $\sqrt n(\bar X - \frac12)\xrightarrow{D}Z\sim N(0,\frac14)$. The map $h(z) = \min\{z,0\}$ is continuous, so by the **CMT**
$$\sqrt n\left(\hat\theta_n - \frac12\right)\xrightarrow{D}\min\{Z,0\},\qquad Z\sim N\left(0,\frac14\right).$$
Its CDF is $P(\min\{Z,0\}\le t) = \Phi(2t)$ for $t<0$ and $=1$ for $t\ge0$.

**(d)** **Not normal.** $P(\min\{Z,0\} = 0) = P(Z\ge0) = \frac12$: there is a **point mass of $1/2$ at zero**, and the other half of the mass is spread over $(-\infty,0)$ like the negative half of $N(0,\frac14)$. A normal distribution has no atoms and is not supported on a half-line, so the limit is not normal (it is a "half-normal + atom" mixture, with negative mean $-\frac1{2\sqrt{2\pi}}$).

**(e)** The theorem "$\sqrt n(\hat\theta - \theta)\xrightarrow{D}N(0, 1/I_1(\theta))$" needs regularity conditions, in particular that the **true $\theta$ is an interior point** of the parameter space, so that the MLE solves the score equation $\ell_n'(\hat\theta) = 0$ with probability $\to1$ and a Taylor expansion of the score around $\theta$ can be made on both sides. At $\theta = \frac12$ the true value sits on the **boundary** of $\Theta = [0,\frac12]$: about half the time $\bar X>\frac12$ and the MLE is stuck at the boundary $\frac12$ where $\ell_n'(\hat\theta)\ne0$. So the argument breaks down and the limit is the non-normal distribution of (c).`,
    src: 'HW10 C1 (solution written for this app)' },
  { k: 'C2', topic: '9.4', lvl: 4, q: R`Let $X_1,\dots,X_n$ be iid from an unknown distribution $G$ with $\E_G[X] = \mu>0$ and $\var_G(X) = v>0$. Assume $X_i>0$ almost surely and $G$ has a density. Although the true distribution is unknown, we fit an exponential model with **rate** $\lambda>0$: $f(x;\lambda) = \lambda e^{-\lambda x}$, $x\ge0$.
<ol type="a">
<li>Derive the MLE $\hat\lambda_n$ under the assumed exponential model.</li>
<li>Show that $\hat\lambda_n\xrightarrow{P}\lambda^*$ and determine $\lambda^*$.</li>
<li>Show that $\lambda^*$ maximizes the expected log-likelihood $Q(\lambda) = \E_G[\log f(X;\lambda)]$.</li>
<li>Using the CLT and the delta method, derive the limiting distribution of $\sqrt n(\hat\lambda_n - \lambda^*)$.</li>
<li>Compare this asymptotic variance with the one obtained from the Fisher information of the exponential model, evaluated at $\lambda^*$. Under what condition do they coincide?</li>
<li>Propose a consistent estimator of the asymptotic variance in (d).</li>
</ol>
Answer boxes use <code>mu</code> and <code>v</code>.`,
    h: [R`(a)–(b): same algebra as B3, $\hat\lambda_n = 1/\bar X$. The LLN still works under $G$.`, R`(c) $Q(\lambda) = \log\lambda - \lambda\mu$. Differentiate.`, R`(d) CLT under $G$: $\sqrt n(\bar X - \mu)\xrightarrow{D}N(0,v)$. Delta method with $g(x) = 1/x$.`, R`(e) Model-based: $1/I_1(\lambda^*) = (\lambda^*)^2 = 1/\mu^2$. When is $v/\mu^4 = 1/\mu^2$?`],
    a: [[R`$\lambda^*$`, '1/mu', { mu: [0.2, 5] }], [R`avar of $\sqrt n(\hat\lambda_n-\lambda^*)$`, 'v/mu^4', { mu: [0.2, 5], v: [0.1, 10] }]],
    s: R`**(a)** As in B3(a): $\ell_n(\lambda) = n\log\lambda - \lambda\sum_iX_i$, score $n/\lambda - \sum_iX_i = 0$, $\ell_n'' = -n/\lambda^2<0$, so
$$\hat\lambda_n = \frac1{\bar X}.$$
(This is just a formula; it does not care whether the model is true.)

**(b)** Under $G$, the $X_i$ are iid with finite mean $\mu$, so by the **LLN** $\bar X\xrightarrow{P}\mu>0$. The function $x\mapsto1/x$ is continuous at $\mu>0$, so by the **CMT**
$$\hat\lambda_n = \frac1{\bar X}\xrightarrow{P}\lambda^* = \frac1\mu.$$
**(c)** $\log f(X;\lambda) = \log\lambda - \lambda X$, so
$$Q(\lambda) = \E_G[\log\lambda - \lambda X] = \log\lambda - \lambda\mu,\qquad Q'(\lambda) = \frac1\lambda - \mu = 0\iff\lambda = \frac1\mu,\qquad Q''(\lambda) = -\frac1{\lambda^2}<0.$$
So $Q$ is strictly concave and $\lambda^* = 1/\mu$ is its unique maximizer. Interpretation: maximizing $Q$ is the same as minimizing the Kullback–Leibler divergence $\E_G[\log g(X) - \log f(X;\lambda)]$, so the MLE converges to the member of the (wrong) model **closest to the truth in KL**.

**(d)** **CLT** under $G$: $\sqrt n(\bar X - \mu)\xrightarrow{D}N(0,v)$. With $g(x) = 1/x$, $g'(\mu) = -1/\mu^2\ne0$, the **delta method** gives
$$\sqrt n(\hat\lambda_n - \lambda^*) = \sqrt n\big(g(\bar X) - g(\mu)\big)\xrightarrow{D}N\left(0,\frac v{\mu^4}\right).$$
**(e)** If we trusted the exponential model, we would use $1/I_1(\lambda^*) = (\lambda^*)^2 = \frac1{\mu^2}$. The true asymptotic variance is $\frac v{\mu^4}$. They coincide iff
$$\frac v{\mu^4} = \frac1{\mu^2}\iff v = \mu^2,$$
i.e. the variance equals the squared mean, which is what the exponential distribution has (but other distributions can satisfy it too). If $v>\mu^2$ (overdispersed data) the model-based standard error is **too small**, and confidence intervals undercover.

This is the **sandwich** formula $J^{-1}KJ^{-1}$: with $J = -\E_G[\partial^2_\lambda\log f(X;\lambda^*)] = 1/\lambda^{*2} = \mu^2$ and $K = \var_G[\partial_\lambda\log f(X;\lambda^*)] = \var_G(1/\lambda^* - X) = v$, we get $K/J^2 = v/\mu^4$. Under a correct model $K = J$ (information identity) and the sandwich collapses to $1/I_1$.

**(f)** Plug in: $\hat v = \frac1n\sum_i(X_i - \bar X)^2$ (or with $n-1$) and $\bar X$. By the **LLN** $\hat v\xrightarrow{P}v$ and $\bar X\xrightarrow{P}\mu$, so by the **CMT** (the map $(v,\mu)\mapsto v/\mu^4$ is continuous for $\mu>0$)
$$\widehat{\text{avar}} = \frac{\hat v}{\bar X^4}\xrightarrow{P}\frac v{\mu^4}.$$
Equivalently $\hat v\,\hat\lambda_n^4$: the "robust" or sandwich variance estimator.`,
    src: 'HW10 C2 (solution written for this app)' },
]);
