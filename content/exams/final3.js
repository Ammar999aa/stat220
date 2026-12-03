EXAM({ id: 'final3', title: 'Final Mock 3', summary: 'Original cumulative 3-hour mock final, slightly heavier on post-Midterm 2 material: a Poisson–Binomial hierarchy (iterated expectation, MGF, Bayes); the Uniform maximum (n-rate limit, MSE, why the bootstrap fails); Lognormal MoM, MLE, Fisher matrix and multivariate delta method; Rao–Blackwell and Cramér–Rao for an exponential survival probability; an exact χ² test for a normal variance with power, p-value, LRT and Bonferroni vs Benjamini–Hochberg.',
  minutes: 180, original: true,
  intro: R`Original mock final (STAT 220, Fall 2026). **Assumptions:** the length of the final has not been announced, so this paper assumes **3 hours (180 min)**, with **3 double-sided A4 sheets** of handwritten formulae and a **simple calculator**. It is cumulative over Chapters 1–10 but **slightly heavier on material taught after Midterm 2** (the end of Chapter 9 and Chapter 10): about 15% Chapters 1–4, 20% Chapters 5–8, 25% Chapter 9 up to the asymptotic variance recipe, and **40% post-Midterm 2** (15% Cramér–Rao / sufficiency / Rao–Blackwell, 25% hypothesis testing). Points: **15 / 20 / 25 / 15 / 25 = 100**, in 5- and 10-point parts. Justify every step and label it the way the instructor does ("by independence", "by the LLN", "by the CMT", "score equation", "by the factorization theorem", "by Wilks' theorem", ...).

**Suggested time budget** (155 min of work + 25 min to check):
<ol>
<li>Exercise 1 (15 pts, Ch. 2–3): about **20 min**.</li>
<li>Exercise 2 (20 pts, Ch. 5–8): about **30 min**.</li>
<li>Exercise 3 (25 pts, Ch. 9): about **40 min** (numerical work).</li>
<li>Exercise 4 (15 pts, Ch. 9, after Midterm 2): about **25 min**.</li>
<li>Exercise 5 (25 pts, Ch. 10): about **40 min**.</li>
</ol>
Useful values: $\Phi(1.96) = 0.975$, $\Phi(1.14) = 0.8729$, $\chi^2_{10,0.05} = 18.307$ (upper 5% point of $\chi^2_{10}$). If you are stuck on a part, take its result as given and move on: later parts never need the *method* of an earlier part, only its answer.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 15, intro: R`(Suggested time: about 20 min.) The number of customers entering a shop in one hour is $N\sim\Pois(\lambda)$. Each customer, independently of the others and of $N$, buys something with probability $p\in(0,1)$. Let $X$ be the number of buyers, so that
$$X\mid N = n\ \sim\ \Bin(n, p),\qquad n = 0, 1, 2,\dots$$`, parts: [
    { k: 'a', pts: 5, topic: '3.6', q: R`Use iterated expectations to compute $\E(X)$, and the law of total variance to compute $\var(X)$.`,
      h: [R`$\E(X\mid N) = Np$ and $\var(X\mid N) = Np(1-p)$. Then $\E(X) = \E\{\E(X\mid N)\}$ and $\var(X) = \E\{\var(X\mid N)\} + \var\{\E(X\mid N)\}$.`],
      a: [[R`$\E(X)$ (use lambda, p)`, 'lambda*p', { lambda: [0.5, 20], p: [0.05, 0.95] }], [R`$\var(X)$ (use lambda, p)`, 'lambda*p', { lambda: [0.5, 20], p: [0.05, 0.95] }]],
      s: R`Given $N$, $X$ is Binomial, so $\E(X\mid N) = Np$ and $\var(X\mid N) = Np(1-p)$.

**Iterated expectations:** $\E(X) = \E\{\E(X\mid N)\} = \E(Np) = p\,\E(N) = \lambda p$.

**Law of total variance:**
$$\var(X) = \E\{\var(X\mid N)\} + \var\{\E(X\mid N)\} = p(1-p)\E(N) + p^2\var(N) = \lambda p(1-p) + \lambda p^2 = \lambda p.$$
(Using $\E(N) = \var(N) = \lambda$ for the Poisson.) Mean equal to variance already suggests a Poisson distribution: part (b) confirms it.` },
    { k: 'b', pts: 5, topic: '3.7', q: R`Compute the moment generating function $\psi_X(t)$ by conditioning on $N$, and identify the distribution of $X$.`,
      h: [R`$\E(e^{tX}\mid N) = (1 - p + pe^t)^N$ (Binomial MGF). Then $\E(s^N) = e^{\lambda(s-1)}$ for the Poisson.`],
      a: [[R`$\psi_X(t)$ (use t, lambda, p)`, 'exp(lambda*p*(exp(t)-1))', { t: [-2, 2], lambda: [0.5, 10], p: [0.05, 0.95] }], [R`$X\sim$`, { choice: ['Poisson(λp)', 'Bin(λ, p)', 'Poisson(λ)', 'Geometric(p)'], v: 0 }]],
      s: R`**Conditional MGF.** Given $N = n$, $X$ is a sum of $n$ iid $\Ber(p)$ variables, so by **independence** $\E(e^{tX}\mid N = n) = (1 - p + pe^t)^n$.

**Iterated expectations.** With $s = 1 - p + pe^t$,
$$\psi_X(t) = \E\{\E(e^{tX}\mid N)\} = \E(s^N) = \sum_{n=0}^\infty s^n\frac{e^{-\lambda}\lambda^n}{n!} = e^{-\lambda}e^{\lambda s} = e^{\lambda(s-1)} = \exp\{\lambda p(e^t - 1)\},\quad t\in\R.$$
This is the MGF of $\Pois(\lambda p)$. Since the MGF exists on a neighbourhood of 0, it **determines the distribution**: $X\sim\Pois(\lambda p)$ ("Poisson thinning"), consistent with (a).` },
    { k: 'c', pts: 5, topic: '2.8', q: R`Find the conditional distribution of $N$ given $X = x$. With $\lambda = 10$, $p = 0.3$ and $x = 4$ observed buyers, compute $\E(N\mid X = 4)$ and $P(N = 4\mid X = 4)$.`,
      h: [R`Bayes: $P(N = n\mid X = x) = \frac{P(X = x\mid N = n)P(N = n)}{P(X = x)}$ for $n\ge x$, and $P(X = x)$ comes from (b).`, R`Simplify: what remains is a Poisson pmf in $n - x$.`],
      a: [[R`$\E(N\mid X = 4)$`, '11'], [R`$P(N = 4\mid X = 4)$`, 'exp(-7)']],
      s: R`**Bayes' theorem.** For $n\ge x$ (otherwise the probability is 0), using (b) for $P(X = x)$:
$$P(N = n\mid X = x) = \frac{\binom nx p^x(1-p)^{n-x}\cdot e^{-\lambda}\lambda^n/n!}{e^{-\lambda p}(\lambda p)^x/x!} = \frac{e^{-\lambda(1-p)}\{\lambda(1-p)\}^{n-x}}{(n-x)!}.$$
So, given $X = x$, $N - x\sim\Pois(\lambda(1-p))$: the non-buyers are Poisson and do not depend on how many bought.

**Numbers.** $\lambda(1-p) = 7$, so
$$\E(N\mid X = 4) = 4 + 7 = 11,\qquad P(N = 4\mid X = 4) = P(N - 4 = 0\mid X = 4) = e^{-7}\approx0.00091.$$
(Simulation with $10^6$ draws: $11.006$ and $0.00088$.)` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 30 min.) Let $X_1,\dots,X_n\iid\Unif(0,\theta)$ with $\theta>0$ unknown, and let $M_n = X_{(n)} = \max_iX_i$.`, parts: [
    { k: 'a', pts: 5, topic: '5.1', q: R`Find the CDF of $M_n$ and $\E(M_n)$. Show directly from the definition that $M_n\xrightarrow{P}\theta$.`,
      h: [R`$\{M_n\le x\} = \{X_1\le x,\dots,X_n\le x\}$, then independence.`, R`For $0<\varepsilon<\theta$: $P(|M_n - \theta|>\varepsilon) = P(M_n<\theta - \varepsilon)$.`],
      a: [[R`$\E(M_n)$ (use n, theta)`, 'n*theta/(n+1)', { n: [1, 50, 'int'], theta: [0.5, 5] }]],
      s: R`**CDF.** For $0\le x\le\theta$, by **independence**,
$$F_{M_n}(x) = P(X_1\le x,\dots,X_n\le x) = \prod_{i=1}^nP(X_i\le x) = \left(\frac x\theta\right)^n,$$
with $F_{M_n}(x) = 0$ for $x<0$ and $1$ for $x>\theta$. The density is $f_{M_n}(x) = nx^{n-1}/\theta^n$ on $(0,\theta)$, so
$$\E(M_n) = \int_0^\theta x\cdot\frac{nx^{n-1}}{\theta^n}\dd x = \frac{n}{n+1}\theta.$$
**Convergence in probability.** Since $M_n\le\theta$, for $0<\varepsilon<\theta$
$$P(|M_n - \theta|>\varepsilon) = P(M_n<\theta - \varepsilon) = \left(1 - \frac\varepsilon\theta\right)^n\to0,\qquad n\to\infty,$$
(and the probability is $0$ for $\varepsilon\ge\theta$). Hence $M_n\xrightarrow{P}\theta$: $M_n$ is consistent. ∎` },
    { k: 'b', pts: 5, topic: '5.1', q: R`Show that $n(\theta - M_n)\xrightarrow{D}\Exp(\theta)$ (mean $\theta$). What is unusual about this rate compared with the CLT?`,
      h: [R`For $y\ge0$, $P\{n(\theta - M_n)>y\} = P(M_n<\theta - y/n)$. Use (a), then $(1 + a/n)^n\to e^a$.`],
      a: [[R`$\lim_n P\{n(\theta - M_n)>y\}$ (use y, theta)`, 'exp(-y/theta)', { y: [0, 5], theta: [0.5, 5] }]],
      s: R`Let $Y_n = n(\theta - M_n)\ge0$. For $y\ge0$ and $n$ large enough that $y/n<\theta$, by (a)
$$P(Y_n>y) = P\left(M_n<\theta - \frac yn\right) = \left(1 - \frac{y}{n\theta}\right)^n\longrightarrow e^{-y/\theta},\qquad n\to\infty.$$
So $F_{Y_n}(y)\to1 - e^{-y/\theta}$ for every $y\ge0$ (and $F_{Y_n}(y) = 0$ for $y<0$): this is the CDF of $\Exp(\theta)$ at every point, so by the **definition of convergence in distribution**, $n(\theta - M_n)\xrightarrow{D}\Exp(\theta)$.

**Comment.** The scaling is $n$, not $\sqrt n$, and the limit is not normal: $M_n$ converges faster than a sample mean. The CLT does not apply because $M_n$ is not an average, and the support of $X_i$ depends on $\theta$ (a non-regular model).` },
    { k: 'c', pts: 5, topic: '6.2', q: R`Compute the bias and MSE of $M_n$. Find $c_n$ such that $T_n = c_nM_n$ is unbiased and give $\var(T_n)$. Compare with the MoM estimator $2\bar X_n$.`,
      h: [R`$\E(M_n^2) = \frac{n}{n+2}\theta^2$. $\operatorname{MSE} = \E\{(M_n - \theta)^2\}$.`, R`$\var(2\bar X_n) = 4\cdot\frac{\theta^2/12}n$.`],
      a: [[R`$\operatorname{MSE}(M_n)$ (use n, theta)`, '2*theta^2/((n+1)*(n+2))', { n: [1, 50, 'int'], theta: [0.5, 5] }], [R`$\var(T_n)$ (use n, theta)`, 'theta^2/(n*(n+2))', { n: [1, 50, 'int'], theta: [0.5, 5] }]],
      s: R`**Bias.** From (a), $\operatorname{bias}(M_n) = \frac n{n+1}\theta - \theta = -\frac{\theta}{n+1}$ (it always underestimates, since $M_n<\theta$).

**MSE.** $\E(M_n^2) = \int_0^\theta x^2\frac{nx^{n-1}}{\theta^n}\dd x = \frac n{n+2}\theta^2$, so
$$\operatorname{MSE}(M_n) = \E(M_n^2) - 2\theta\E(M_n) + \theta^2 = \theta^2\left(\frac n{n+2} - \frac{2n}{n+1} + 1\right) = \frac{2\theta^2}{(n+1)(n+2)}.$$
**Unbiased version.** $c_n = \frac{n+1}n$, $T_n = \frac{n+1}nM_n$. With $\var(M_n) = \frac n{n+2}\theta^2 - \frac{n^2}{(n+1)^2}\theta^2 = \frac{n\theta^2}{(n+1)^2(n+2)}$:
$$\var(T_n) = \frac{(n+1)^2}{n^2}\var(M_n) = \frac{\theta^2}{n(n+2)}.$$
**MoM.** $\E(X_1) = \theta/2$ gives $2\bar X_n$, unbiased with $\var(2\bar X_n) = \frac{4}{n}\cdot\frac{\theta^2}{12} = \frac{\theta^2}{3n}$. This decreases like $1/n$, while $\var(T_n)$ and $\operatorname{MSE}(M_n)$ decrease like $1/n^2$: for large $n$ the maximum is far better (rate $n$ from (b) vs rate $\sqrt n$).` },
    { k: 'd', pts: 5, topic: '8.1', q: R`Let $X_1^*,\dots,X_n^*$ be a nonparametric bootstrap sample and $M_n^* = \max_iX_i^*$. Compute $P^*(M_n^* = M_n)$ exactly (conditional on the data, with no ties), its value for $n = 20$, and its limit. Explain why the bootstrap distribution of $n(M_n - M_n^*)$ cannot approximate the distribution of $n(\theta - M_n)$.`,
      h: [R`$M_n^* = M_n$ iff at least one of the $n$ draws picks the largest data point. Each draw misses it with probability $1 - 1/n$.`, R`Compare with (b): the true $n(\theta - M_n)$ is continuous, so $P\{n(\theta - M_n) = 0\} = 0$.`],
      a: [[R`$P^*(M_n^* = M_n)$ for $n = 20$`, '1-(19/20)^20'], ['limit as n → ∞', '1-exp(-1)']],
      s: R`Conditional on the data, the $X_i^*$ are **iid from $\hat F_n$**: each picks any given data point with probability $1/n$. The bootstrap maximum equals $M_n$ iff at least one draw picks the largest observation, so by **independence** of the draws
$$P^*(M_n^* = M_n) = 1 - \left(1 - \frac1n\right)^n.$$
For $n = 20$: $1 - 0.95^{20} = 0.6415$. As $n\to\infty$, $(1 - 1/n)^n\to e^{-1}$, so $P^*(M_n^* = M_n)\to1 - e^{-1}\approx0.632$. (Simulation: $0.640$ for $n = 20$.)

**Why this is a failure.** $P^*\{n(M_n - M_n^*) = 0\}\approx0.632$ for every large $n$: the bootstrap distribution has an atom of mass about $0.63$ at $0$. The target $n(\theta - M_n)$ converges to $\Exp(\theta)$, a continuous law with no atom (and $P\{n(\theta - M_n) = 0\} = 0$ for every $n$). So the bootstrap distribution cannot converge to the right limit. The reason: $\hat F_n$ never puts mass above $M_n$, so it cannot mimic how far $M_n$ is below $\theta$; the maximum is not a smooth functional of $F$ (it depends on the edge of the support), unlike $\bar X_n$ or a quantile in the interior.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 25, intro: R`(Suggested time: about 40 min.) Incomes (in thousands) are modelled as **Lognormal**: $X = e^Y$ with $Y\sim N(\mu,\sigma^2)$, both parameters unknown. Equivalently $X$ has density
$$f(x;\mu,\sigma^2) = \frac1{x\sqrt{2\pi\sigma^2}}\exp\left\{-\frac{(\log x - \mu)^2}{2\sigma^2}\right\},\qquad x>0.$$
Let $X_1,\dots,X_n$ be iid from this model, $Y_i = \log X_i$, and write $v = \sigma^2$. The target is the mean income $\tau = \E(X_1)$.`, parts: [
    { k: 'a', pts: 5, topic: '9.1', q: R`Using the normal MGF, compute $\E(X)$ and $\E(X^2)$. Derive the method-of-moments estimators of $\mu$ and $\sigma^2$ in terms of $m_1 = \frac1n\sum_iX_i$ and $m_2 = \frac1n\sum_iX_i^2$.`,
      h: [R`$\E(X^k) = \E(e^{kY}) = \psi_Y(k)$ with $\psi_Y(t) = e^{\mu t + \sigma^2t^2/2}$.`, R`Take logs: $\log m_1 = \mu + \sigma^2/2$ and $\log m_2 = 2\mu + 2\sigma^2$. Solve the linear system.`],
      a: [[R`$\E(X)$ (use mu, sigma)`, 'exp(mu+sigma^2/2)', { mu: [-1, 2], sigma: [0.2, 1.5] }], [R`$\tilde\sigma^2$ (use m1, m2)`, 'log(m2/m1^2)', { m1: [1, 2], m2: [5, 10] }], [R`$\tilde\mu$ (use m1, m2)`, '2*log(m1)-log(m2)/2', { m1: [1, 2], m2: [5, 10] }]],
      s: R`**Moments.** $Y\sim N(\mu,\sigma^2)$ has MGF $\psi_Y(t) = \exp(\mu t + \sigma^2t^2/2)$, so
$$\E(X) = \E(e^Y) = \psi_Y(1) = e^{\mu + \sigma^2/2},\qquad\E(X^2) = \E(e^{2Y}) = \psi_Y(2) = e^{2\mu + 2\sigma^2}.$$
**MoM.** Equate with $m_1$, $m_2$ and take logs:
$$\log m_1 = \tilde\mu + \tfrac12\tilde\sigma^2,\qquad\log m_2 = 2\tilde\mu + 2\tilde\sigma^2.$$
Subtracting twice the first equation from the second: $\tilde\sigma^2 = \log m_2 - 2\log m_1 = \log(m_2/m_1^2)$, then $\tilde\mu = \log m_1 - \tfrac12\tilde\sigma^2 = 2\log m_1 - \tfrac12\log m_2$. ($\tilde\sigma^2\ge0$ because $m_2\ge m_1^2$ by Jensen / Cauchy–Schwarz.)` },
    { k: 'b', pts: 10, topic: '9.2', q: R`Write the log-likelihood of $(\mu, v)$, solve the score equations and show that
$$\hat\mu = \bar Y = \frac1n\sum_iY_i,\qquad\hat v = \frac1n\sum_i(Y_i - \bar Y)^2.$$
Deduce the MLE $\hat\tau$ of $\tau = \E(X_1)$, justifying the step. Compute $\hat\mu$, $\hat v$ and $\hat\tau$ for data with $n = 50$, $\sum_i\log x_i = 100$, $\sum_i(\log x_i)^2 = 212.5$.`,
      h: [R`$\ell_n(\mu,v) = -\sum_i\log x_i - \frac n2\log(2\pi v) - \frac1{2v}\sum_i(\log x_i - \mu)^2$. The first term does not involve the parameters.`, R`For $\hat\tau$: $\tau = g(\mu, v) = e^{\mu + v/2}$. Which property of the MLE lets you plug in?`, R`$\hat v = \frac1n\sum y_i^2 - \bar y^2$.`],
      a: [[R`$\hat\mu$`, '2'], [R`$\hat v$`, '0.25'], [R`$\hat\tau$`, 'exp(2.125)']],
      s: R`**Log-likelihood** (independence):
$$\ell_n(\mu,v) = \sum_{i=1}^n\log f(X_i;\mu,v) = -\sum_iY_i - \frac n2\log(2\pi v) - \frac1{2v}\sum_i(Y_i - \mu)^2.$$
The term $-\sum_iY_i$ (from the Jacobian $1/x$) does not involve $(\mu,v)$, so maximizing $\ell_n$ is the same as fitting $N(\mu,v)$ to the $Y_i$.

**Score equations:**
$$\frac{\partial\ell_n}{\partial\mu} = \frac1v\sum_i(Y_i - \mu) = 0\ \Rightarrow\ \hat\mu = \bar Y;\qquad\frac{\partial\ell_n}{\partial v} = -\frac n{2v} + \frac1{2v^2}\sum_i(Y_i - \mu)^2 = 0\ \Rightarrow\ \hat v = \frac1n\sum_i(Y_i - \hat\mu)^2.$$
(This is a maximum: for fixed $v$, $\ell_n$ is a concave quadratic in $\mu$ maximized at $\bar Y$; then $v\mapsto-\frac n2\log v - \frac{n\hat v}{2v}$ increases for $v<\hat v$ and decreases after.)

**Equivariance.** $\tau = \E(X_1) = g(\mu,v) = e^{\mu + v/2}$ from (a). By **equivariance of the MLE**, $\hat\tau = g(\hat\mu,\hat v) = e^{\hat\mu + \hat v/2}$.

**Numbers.** $\hat\mu = 100/50 = 2$, $\hat v = 212.5/50 - 2^2 = 4.25 - 4 = 0.25$, and $\hat\tau = e^{2 + 0.125} = e^{2.125}\approx8.373$.` },
    { k: 'c', pts: 5, topic: '9.3', q: R`Compute the Fisher information matrix $I_1(\mu, v)$ for one observation and its inverse.`,
      h: [R`Per observation, $\log f = -\log x - \frac12\log(2\pi v) - \frac{(y-\mu)^2}{2v}$ with $y = \log x$. Take all second derivatives, then $-\E$.`, R`$\E(Y - \mu) = 0$, $\E\{(Y - \mu)^2\} = v$.`],
      a: [[R`$\{I_1\}_{\mu\mu}$ (use v)`, '1/v', { v: [0.1, 4] }], [R`$\{I_1\}_{vv}$ (use v)`, '1/(2*v^2)', { v: [0.1, 4] }], [R`$\{I_1\}_{\mu v}$`, '0']],
      s: R`With $y = \log x$, $\log f(x;\mu,v) = -\log x - \frac12\log(2\pi v) - \frac{(y - \mu)^2}{2v}$. Second derivatives:
$$\frac{\partial^2\log f}{\partial\mu^2} = -\frac1v,\qquad\frac{\partial^2\log f}{\partial\mu\,\partial v} = -\frac{y - \mu}{v^2},\qquad\frac{\partial^2\log f}{\partial v^2} = \frac1{2v^2} - \frac{(y - \mu)^2}{v^3}.$$
Taking $-\E(\cdot)$ with $\E(Y - \mu) = 0$ and $\E(Y - \mu)^2 = v$:
$$I_1(\mu,v) = \begin{pmatrix}1/v & 0\\ 0 & -\frac1{2v^2} + \frac{v}{v^3}\end{pmatrix} = \begin{pmatrix}1/\sigma^2 & 0\\ 0 & 1/(2\sigma^4)\end{pmatrix},\qquad I_1^{-1} = \begin{pmatrix}\sigma^2 & 0\\ 0 & 2\sigma^4\end{pmatrix}.$$
The off-diagonal zero means $\hat\mu$ and $\hat v$ are asymptotically uncorrelated (in fact independent for normal data).` },
    { k: 'd', pts: 5, topic: '9.4', q: R`Use the multivariate delta method to find the asymptotic variance of $\hat\tau$. Compute $\widehat{\text{se}}(\hat\tau)$ and an approximate 95% confidence interval for $\tau$ for the data of (b).`,
      h: [R`$\nabla g(\mu,v) = \left(\frac{\partial g}{\partial\mu},\frac{\partial g}{\partial v}\right) = \tau\left(1,\tfrac12\right)$. Asymptotic variance of $\sqrt n(\hat\tau - \tau)$: $\nabla g^\top I_1^{-1}\nabla g$.`],
      a: [[R`asymptotic variance of $\sqrt n(\hat\tau - \tau)$ (use tau, sigma)`, 'tau^2*(sigma^2+sigma^4/2)', { tau: [1, 10], sigma: [0.2, 1.5] }], [R`$\widehat{\text{se}}(\hat\tau)$`, 'exp(2.125)*sqrt((0.25+0.25^2/2)/50)'], ['CI lower', 'exp(2.125)*(1-1.96*sqrt(0.28125/50))'], ['CI upper', 'exp(2.125)*(1+1.96*sqrt(0.28125/50))']],
      s: R`**Asymptotic normality of the MLE** (regular model): $\sqrt n\big((\hat\mu,\hat v) - (\mu,v)\big)\xrightarrow{D}N_2\big(0, I_1^{-1}\big)$. With $g(\mu,v) = e^{\mu + v/2}$,
$$\nabla g = \left(e^{\mu + v/2},\ \tfrac12e^{\mu + v/2}\right) = \tau\left(1,\tfrac12\right).$$
By the **multivariate delta method**,
$$\sqrt n(\hat\tau - \tau)\xrightarrow{D}N\big(0,\ \nabla g^\top I_1^{-1}\nabla g\big),\qquad\nabla g^\top I_1^{-1}\nabla g = \tau^2\left(1\cdot\sigma^2 + \tfrac14\cdot2\sigma^4\right) = \tau^2\left(\sigma^2 + \frac{\sigma^4}2\right).$$
**Numbers** (plug in the MLEs, $\hat\tau = 8.373$, $\hat\sigma^2 = 0.25$):
$$\widehat{\text{se}}(\hat\tau) = \hat\tau\sqrt{\frac{\hat\sigma^2 + \hat\sigma^4/2}{n}} = 8.373\sqrt{\frac{0.25 + 0.03125}{50}} = 8.373\times0.075 = 0.628.$$
**95% CI:** $\hat\tau\pm1.96\,\widehat{\text{se}} = 8.373\pm1.231 = [7.14,\ 9.60]$.

Note the $\sigma^4/2$ term: ignoring the uncertainty in $\hat v$ (treating $\sigma^2$ as known) would understate the se.` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 15, intro: R`(Suggested time: about 25 min.) Lifetimes of a component are $X_1,\dots,X_n\iid\Exp(\beta)$ with mean $\beta>0$, i.e. $f(x;\beta) = \frac1\beta e^{-x/\beta}$, $x>0$. Fix a time $t>0$. The target is the survival probability
$$g(\beta) = P(X_1>t) = e^{-t/\beta}.$$
Let $S = \sum_{i=1}^nX_i$. You may use without proof: $X_1/S\sim\Bet(1, n-1)$, and $X_1/S$ is **independent** of $S$ (for $n\ge2$).`, parts: [
    { k: 'a', pts: 5, topic: '9.7', q: R`Show that $S$ is sufficient for $\beta$. Show that $W = \1\{X_1>t\}$ is an unbiased estimator of $g(\beta)$, and give its variance.`,
      h: [R`Factorization theorem: write $L(\beta) = g(S;\beta)\,h(x)$.`, R`$\E(W) = P(X_1>t)$; $W$ is Bernoulli.`],
      a: [[R`$\var(W)$ (use t, beta)`, 'exp(-t/beta)*(1-exp(-t/beta))', { t: [0.2, 3], beta: [0.5, 5] }]],
      s: R`**Sufficiency.** By independence,
$$L(\beta) = \prod_{i=1}^n\frac1\beta e^{-x_i/\beta} = \underbrace{\beta^{-n}e^{-s/\beta}}_{g(s;\beta)}\cdot\underbrace{1}_{h(x)},\qquad s = \sum_ix_i,$$
so by the **factorization theorem** $S$ is sufficient for $\beta$.

**Unbiased.** $W\sim\Ber(P(X_1>t))$ and $P(X_1>t) = \int_t^\infty\frac1\beta e^{-x/\beta}\dd x = e^{-t/\beta}$. So $\E(W) = g(\beta)$ and $\var(W) = g(\beta)\{1 - g(\beta)\} = e^{-t/\beta}(1 - e^{-t/\beta})$. It is a poor estimator: it uses only one observation, and only whether it exceeds $t$.` },
    { k: 'b', pts: 5, topic: '9.7', q: R`Rao–Blackwellize $W$: show that
$$T = \E(W\mid S) = \left(1 - \frac tS\right)^{n-1}\1\{S>t\}.$$
What does the Rao–Blackwell theorem guarantee about $T$? Compute $T$ and the plug-in MLE $g(\hat\beta) = e^{-t/\bar X_n}$ for $n = 10$, $S = 25$, $t = 1$.`,
      h: [R`$\E(W\mid S = s) = P(X_1>t\mid S = s) = P(X_1/S>t/s\mid S = s)$. Use the independence of $X_1/S$ and $S$.`, R`If $B\sim\Bet(1, n-1)$, $P(B>u) = \int_u^1(n-1)(1-b)^{n-2}\dd b = (1 - u)^{n-1}$ for $0\le u\le1$.`],
      a: [['T', '0.96^9'], [R`$g(\hat\beta)$`, 'exp(-0.4)']],
      s: R`**Conditional expectation.** Because $S$ is **sufficient**, $\E(W\mid S)$ does not depend on $\beta$, so it is a genuine estimator. For $s>t$:
$$\E(W\mid S = s) = P(X_1>t\mid S = s) = P\left(\frac{X_1}S>\frac ts\ \Big|\ S = s\right) = P\left(B>\frac ts\right),\quad B\sim\Bet(1,n-1),$$
using the **independence** of $X_1/S$ and $S$. With $P(B>u) = \int_u^1(n-1)(1-b)^{n-2}\dd b = (1-u)^{n-1}$:
$$T = \left(1 - \frac tS\right)^{n-1}\quad\text{if }S>t,\qquad T = 0\text{ if }S\le t\ \ (\text{then }X_1\le S\le t).$$
**Rao–Blackwell theorem.** $T$ is a function of the sufficient statistic, $\E(T) = \E\{\E(W\mid S)\} = \E(W) = g(\beta)$ (**iterated expectations**), so $T$ is still unbiased, and $\var(T)\le\var(W)$ (in fact $\operatorname{MSE}(T)\le\operatorname{MSE}(W)$ for every $\beta$).

**Numbers.** $T = (1 - 1/25)^9 = 0.96^9 = 0.6925$. The MLE of $\beta$ is $\bar X_n = 2.5$, so by **equivariance** $g(\hat\beta) = e^{-1/2.5} = e^{-0.4} = 0.6703$. (Simulation, $\beta = 2$: $\E(T) = 0.6064$ vs $e^{-1/2} = 0.6065$, confirming unbiasedness.)` },
    { k: 'c', pts: 5, topic: '9.6', q: R`Compute $I_n(\beta)$ and the Cramér–Rao lower bound for unbiased estimators of $g(\beta)$. Does $T$ attain it? Is the plug-in MLE $g(\hat\beta)$ asymptotically efficient?`,
      h: [R`$\frac{\partial^2}{\partial\beta^2}\log f = \frac1{\beta^2} - \frac{2x}{\beta^3}$. CRLB for $g(\beta)$: $g'(\beta)^2/I_n(\beta)$.`, R`Equality in Cramér–Rao requires $T - g(\beta)$ to be proportional to the score $\frac{S - n\beta}{\beta^2}$, i.e. $T$ affine in $S$.`, R`Delta method for $g(\bar X_n)$ with $\sqrt n(\bar X_n - \beta)\xrightarrow{D}N(0,\beta^2)$.`],
      a: [[R`$I_n(\beta)$ (use n, beta)`, 'n/beta^2', { n: [1, 50, 'int'], beta: [0.5, 5] }], ['CRLB (use t, n, beta)', 't^2*exp(-2*t/beta)/(n*beta^2)', { t: [0.2, 3], n: [1, 50, 'int'], beta: [0.5, 5] }], [R`does $T$ attain the CRLB?`, { choice: ['Yes', 'No'], v: 1 }], [R`$g(\hat\beta)$ asymptotically efficient?`, { choice: ['Yes', 'No'], v: 0 }]],
      s: R`**Fisher information.** $\log f(x;\beta) = -\log\beta - x/\beta$, so $\frac{\partial^2}{\partial\beta^2}\log f = \frac1{\beta^2} - \frac{2x}{\beta^3}$ and, with $\E(X) = \beta$,
$$I_1(\beta) = -\frac1{\beta^2} + \frac{2\beta}{\beta^3} = \frac1{\beta^2},\qquad I_n(\beta) = \frac n{\beta^2}.$$
**Cramér–Rao.** $g'(\beta) = \frac t{\beta^2}e^{-t/\beta}$, so every unbiased estimator of $g(\beta)$ satisfies
$$\var\ge\frac{g'(\beta)^2}{I_n(\beta)} = \frac{t^2e^{-2t/\beta}}{n\beta^2}.$$
**Does $T$ attain it? No.** Equality in the Cauchy–Schwarz step of the Cramér–Rao proof requires $T - g(\beta) = a(\beta)\,S_n(\beta)$ with score $S_n(\beta) = \frac{S - n\beta}{\beta^2}$, i.e. $T$ affine in $S$. But $T = (1 - t/S)^{n-1}\1\{S>t\}$ is not affine in $S$, so $\var(T)>$ CRLB strictly. (Simulation with $n = 10$, $\beta = 2$, $t = 1$: $\var(T) = 0.0103$ vs CRLB $0.0092$.) $T$ is still the best *unbiased* estimator here; the bound is simply not attainable for this $g$.

**Plug-in MLE.** By the CLT $\sqrt n(\bar X_n - \beta)\xrightarrow{D}N(0,\beta^2)$, and by the **delta method** ($g'(\beta)\ne0$)
$$\sqrt n\{g(\hat\beta) - g(\beta)\}\xrightarrow{D}N\big(0,\ g'(\beta)^2\beta^2\big) = N\left(0,\ \frac{t^2e^{-2t/\beta}}{\beta^2}\right),$$
whose variance is exactly $n\times$CRLB. So $g(\hat\beta)$ is **asymptotically efficient** (although biased in finite samples), and $T$ and $g(\hat\beta)$ are asymptotically equivalent.` },
  ] },
  // ---------------- Exercise 5 ----------------
  { k: '5', pts: 25, intro: R`(Suggested time: about 40 min.) A sensor's measurement errors are $X_1,\dots,X_n\iid N(0,\sigma^2)$: the mean is known to be $0$, the variance is not. The sensor is acceptable if $\sigma^2\le1$. We test
$$H_0:\sigma^2\le1\quad\text{versus}\quad H_1:\sigma^2>1$$
using $S = \sum_{i=1}^nX_i^2$ and the test that rejects when $S>c$. Take $n = 10$. You may use: if $G\sim\chi^2_{10}$ then $P(G>x) = e^{-x/2}\sum_{j=0}^4\frac{(x/2)^j}{j!}$.`, parts: [
    { k: 'a', pts: 5, topic: '10.1', q: R`Show that $S/\sigma^2\sim\chi^2_n$. Write the power function $\beta(\sigma^2)$ of the test in terms of a $\chi^2_n$ probability, show that it is increasing, and find $c$ so that the test has size $0.05$.`,
      h: [R`$X_i/\sigma\iid N(0,1)$; the $\chi^2_n$ is a sum of $n$ independent squared standard normals.`, R`Size $= \sup_{\sigma^2\le1}\beta(\sigma^2)$.`],
      a: [['c', '18.307']],
      s: R`**Distribution.** $Z_i = X_i/\sigma\iid N(0,1)$, so by definition (sum of $n$ **independent** squared standard normals) $S/\sigma^2 = \sum_iZ_i^2\sim\chi^2_n$.

**Power function.**
$$\beta(\sigma^2) = P_{\sigma^2}(S>c) = P\left(\chi^2_n>\frac c{\sigma^2}\right),$$
which is **increasing** in $\sigma^2$ (the threshold $c/\sigma^2$ decreases).

**Size.** $\sup_{\sigma^2\le1}\beta(\sigma^2) = \beta(1) = P(\chi^2_{10}>c)$. Setting this to $0.05$: $c = \chi^2_{10,0.05} = 18.307$. Reject $H_0$ if $\sum_{i=1}^{10}X_i^2>18.307$. (Check with the given formula: $e^{-9.15}\sum_{j=0}^4 9.15^j/j! = 0.0500$.)` },
    { k: 'b', pts: 5, topic: '10.1', q: R`Compute the power of the test at $\sigma^2 = 2$. Interpret the type II error probability.`,
      h: [R`$\beta(2) = P(\chi^2_{10}>18.307/2)$. Use the given formula with $x = 9.1535$, $x/2 = 4.5768$.`],
      a: [[R`$\beta(2)$`, 'exp(-18.307/4)*(1+18.307/4+(18.307/4)^2/2+(18.307/4)^3/6+(18.307/4)^4/24)']],
      s: R`From (a), $\beta(2) = P(\chi^2_{10}>18.307/2) = P(\chi^2_{10}>9.1535)$. With $y = x/2 = 4.5768$:
$$\beta(2) = e^{-4.5768}\left(1 + 4.5768 + \frac{4.5768^2}2 + \frac{4.5768^3}6 + \frac{4.5768^4}{24}\right) = 0.01029\times50.31\approx0.518.$$
So even when the variance is **twice** the acceptable value, the test detects it only about 52% of the time: the type II error probability is $1 - 0.518 = 0.482$. Ten measurements are not enough to reliably detect a doubling of the variance. (Monte Carlo, $4\times10^5$ replications: power $0.518$, size $0.0499$.)` },
    { k: 'c', pts: 5, topic: '10.3', q: R`The observed data give $\sum_ix_i^2 = 16$. Compute the exact p-value of the test of (a). What do you conclude at levels $0.05$ and $0.10$?`,
      h: [R`p-value $= P_{\sigma^2 = 1}(S\ge16) = P(\chi^2_{10}\ge16)$: here $x/2 = 8$.`],
      a: [['p-value', '297*exp(-8)']],
      s: R`The p-value is the probability, at the boundary of $H_0$ ($\sigma^2 = 1$, where the rejection probability is largest), of a statistic at least as extreme as observed:
$$p = P(\chi^2_{10}\ge16) = e^{-8}\left(1 + 8 + \frac{64}2 + \frac{512}6 + \frac{4096}{24}\right) = e^{-8}\left(1 + 8 + 32 + 85.33 + 170.67\right) = 297e^{-8}\approx0.0996.$$
**Conclusion.** $p = 0.0996>0.05$: do not reject at level $0.05$ (consistent with $16<18.307$). $p<0.10$: reject at level $0.10$. On the usual evidence scale this is **weak evidence** against $H_0$.` },
    { k: 'd', pts: 5, topic: '10.6', q: R`Now test $H_0:\sigma^2 = 1$ against the two-sided $H_1:\sigma^2\ne1$. Derive the likelihood ratio statistic $\lambda = 2\log\frac{\sup_{\sigma^2>0}L}{L(1)}$ and show it is a function of $\hat\sigma^2 = S/n$ that is large when $\hat\sigma^2$ is either small or large. Compute $\lambda$ and the Wilks p-value for the data of (c).`,
      h: [R`$\ell(\sigma^2) = -\frac n2\log\sigma^2 - \frac S{2\sigma^2} + \text{const}$; the unrestricted MLE is $\hat\sigma^2 = S/n$.`, R`$\lambda = n(\hat\sigma^2 - 1 - \log\hat\sigma^2)$. Wilks: $\chi^2_1$, and $P(\chi^2_1>\lambda) = 2\{1 - \Phi(\sqrt\lambda)\}$.`],
      a: [[R`$\lambda$`, '10*(0.6-log(1.6))'], ['p-value', '0.2542']],
      s: R`**Log-likelihood** (independence): $\ell(\sigma^2) = -\frac n2\log(2\pi\sigma^2) - \frac S{2\sigma^2}$. The score $-\frac n{2\sigma^2} + \frac S{2\sigma^4} = 0$ gives the MLE $\hat\sigma^2 = S/n$.

**LRT statistic.**
$$\lambda = 2\{\ell(\hat\sigma^2) - \ell(1)\} = 2\left\{-\frac n2\log\hat\sigma^2 - \frac n2 + \frac S2\right\} = n\left(\hat\sigma^2 - 1 - \log\hat\sigma^2\right).$$
The function $h(u) = u - 1 - \log u$ is convex on $(0,\infty)$ with minimum $h(1) = 0$, so $\lambda$ is large when $\hat\sigma^2$ is far **below or above** 1: the LRT rejects for small or large $S$ (two-sided).

**Numbers.** $\hat\sigma^2 = 16/10 = 1.6$: $\lambda = 10(1.6 - 1 - \log1.6) = 10(0.6 - 0.4700) = 1.300$.

**Wilks' theorem.** Under $H_0$, $\lambda\xrightarrow{D}\chi^2_1$ ($\dim\Theta - \dim\Theta_0 = 1 - 0 = 1$). p-value $= P(\chi^2_1>1.300) = 2\{1 - \Phi(\sqrt{1.300})\} = 2\{1 - \Phi(1.14)\} = 2(0.1271)\approx0.254$. No evidence against $\sigma^2 = 1$. The p-value is larger than in (c) because the two-sided test spreads its rejection region over both tails.` },
    { k: 'e', pts: 5, topic: '10.7', q: R`The same test is run on $m = 8$ sensors, giving the p-values
$$0.001,\quad 0.004,\quad 0.009,\quad 0.012,\quad 0.030,\quad 0.041,\quad 0.20,\quad 0.62.$$
At $\alpha = 0.05$, how many null hypotheses are rejected by the Bonferroni method, and how many by the Benjamini–Hochberg method? What does each method control?`,
      h: [R`Bonferroni: reject $H_{0i}$ if $p_i<\alpha/m$.`, R`BH: sort $p_{(1)}\le\dots\le p_{(m)}$, find the largest $j$ with $p_{(j)}\le j\alpha/m$, and reject the $j$ smallest p-values.`],
      a: [['number rejected by Bonferroni', '2'], ['number rejected by BH', '5']],
      s: R`**Bonferroni.** $\alpha/m = 0.05/8 = 0.00625$. Only $0.001$ and $0.004$ are below it: **2 rejections**. It controls the **family-wise error rate** $P(\text{at least one false rejection})\le\alpha$ (by the union bound).

**Benjamini–Hochberg.** Thresholds $j\alpha/m = 0.00625\,j$:
<ol>
<li>$j = 1$: $0.001\le0.00625$ ✓</li>
<li>$j = 2$: $0.004\le0.0125$ ✓</li>
<li>$j = 3$: $0.009\le0.01875$ ✓</li>
<li>$j = 4$: $0.012\le0.025$ ✓</li>
<li>$j = 5$: $0.030\le0.03125$ ✓</li>
<li>$j = 6$: $0.041>0.0375$ ✗; $j = 7$: $0.20>0.04375$ ✗; $j = 8$: $0.62>0.05$ ✗</li>
</ol>
The largest $j$ with $p_{(j)}\le j\alpha/m$ is $j = 5$: reject the **5** smallest p-values. BH controls the **false discovery rate** $\E(V/R)\le\frac{m_0}{m}\alpha\le\alpha$ (for independent tests), a weaker guarantee than the FWER, hence more rejections.` },
  ] },
]);
