EXAM({ id: 'final1', title: 'Final Mock 1', summary: 'Original cumulative 3-hour mock final: Gamma sums by MGFs, the Beta ratio X/(X+Y) by the 3-step method, Chebyshev; consistency, delta method, the μ = 0 χ² limit and an exact bootstrap bias for X̄²; MoM, MLE, sufficiency, Fisher information and efficiency for N(θ, θ); a two-sample Poisson Wald test, CI and LRT; exact size, power and Neyman–Pearson for a Pareto tail index.',
  minutes: 180, original: true,
  intro: R`Original mock final (STAT 220, Fall 2026). **Assumptions:** the length of the final has not been announced, so this paper assumes **3 hours (180 min)**, with **3 double-sided A4 sheets** of handwritten formulae and a **simple calculator**. It is cumulative over Chapters 1–10 and weighted like the instructor's recent papers: about 15% Chapters 1–4 (used as tools), 25% Chapters 5–8, 35% Chapter 9, 25% Chapter 10. Points: **15 / 25 / 30 / 15 / 15 = 100**, in 5- and 10-point parts. Justify every step and label it the way the instructor does ("by independence", "by the LLN", "by the CMT", "score equation", "by Wilks' theorem", ...).

**Suggested time budget** (155 min of work + 25 min to check):
<ol>
<li>Exercise 1 (15 pts, Ch. 2–4): about **20 min**.</li>
<li>Exercise 2 (25 pts, Ch. 5–8): about **35 min**.</li>
<li>Exercise 3 (30 pts, Ch. 9): about **45 min**.</li>
<li>Exercise 4 (15 pts, Ch. 9–10): about **30 min** (numerical work).</li>
<li>Exercise 5 (15 pts, Ch. 10): about **25 min**.</li>
</ol>
Useful values: $\Phi(1.96) = 0.975$, $\Phi(1.645) = 0.95$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point). If you are stuck on a part, take its result as given and move on: later parts never need the *method* of an earlier part, only its answer.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 15, intro: R`(Suggested time: about 20 min.) Let $X$ and $Y$ be independent with $X, Y\iid\Gam(2,1)$, i.e. each has density $f(x) = x e^{-x}$, $x>0$. Define
$$V = X + Y,\qquad U = \frac{X}{X+Y}.$$`, parts: [
    { k: 'a', pts: 5, topic: '3.7', q: R`Compute the moment generating function $\psi_X(t)$ of $X$ and use it to identify the distribution of $V$. Give $\E(V)$ and $\var(V)$.`,
      h: [R`$\psi_X(t) = \E(e^{tX}) = \int_0^\infty x e^{-(1-t)x}\dd x$ for $t<1$. Substitute $s = (1-t)x$.`, R`By independence, $\psi_V(t) = \psi_X(t)\psi_Y(t)$. Which Gamma has MGF $(1-t)^{-4}$? The MGF determines the distribution.`],
      a: [[R`$\psi_X(t)$ (use t)`, '(1-t)^(-2)', { t: [-2, 0.8] }], [R`$\E(V)$`, '4'], [R`$\var(V)$`, '4']],
      s: R`**MGF of $X$.** For $t<1$,
$$\psi_X(t) = \E(e^{tX}) = \int_0^\infty e^{tx}\,x e^{-x}\dd x = \int_0^\infty x e^{-(1-t)x}\dd x = \frac{\Gamma(2)}{(1-t)^2} = (1-t)^{-2}$$
(Gamma integral $\int_0^\infty x^{a-1}e^{-bx}\dd x = \Gamma(a)/b^a$ with $a = 2$, $b = 1-t>0$). For $t\ge1$ the integral diverges.

**Distribution of $V$.** By **independence** of $X$ and $Y$,
$$\psi_V(t) = \E\big(e^{tX}e^{tY}\big) \overset{\indep}{=} \E(e^{tX})\E(e^{tY}) = (1-t)^{-2}(1-t)^{-2} = (1-t)^{-4},\quad t<1.$$
This is the MGF of $\Gam(4,1)$ (in general $\Gam(\alpha,\beta)$ has $\psi(t) = (1-\beta t)^{-\alpha}$). Since the MGF exists on a neighbourhood of 0, it **determines the distribution**: $V\sim\Gam(4,1)$, with
$$\E(V) = \alpha\beta = 4,\qquad\var(V) = \alpha\beta^2 = 4.$$` },
    { k: 'b', pts: 5, topic: '2.10', q: R`Use the 3-step (CDF) method to find the CDF and the density of $U = \dfrac{X}{X+Y}$, and identify its distribution. (Condition on $Y$, as in the lecture example $Z = X/Y$.)`,
      h: [R`**Step 1.** $U\in(0,1)$. For $u\in(0,1)$, $\frac{X}{X+Y}\le u\iff X(1-u)\le uY\iff X\le kY$ with $k = \frac u{1-u}$.`, R`**Step 2.** Law of total probability, conditioning on $Y = y$: $F_U(u) = \int_0^\infty F_X(ky)f_Y(y)\dd y$, with $F_X(x) = 1 - e^{-x}(1+x)$ (integrate $xe^{-x}$ by parts). Then use $\int_0^\infty y^{a-1}e^{-by}\dd y = \Gamma(a)/b^a$ with $b = 1+k = \frac1{1-u}$.`, R`**Step 3.** You should get $F_U(u) = 3u^2 - 2u^3$; differentiate.`],
      a: [[R`$F_U(u)$ for $0<u<1$ (use u)`, '3*u^2-2*u^3', { u: [0.01, 0.99] }], [R`$f_U(u)$ (use u)`, '6*u*(1-u)', { u: [0.01, 0.99] }], [R`$U\sim$`, { choice: ['Beta(2, 2)', 'Unif(0, 1)', 'Beta(1, 2)', 'Gamma(2, 1)'], v: 0 }]],
      s: R`This is the lecture's **3-step method** for $Z = t(X,Y)$ (Chapter 2 notes, "Transformations in the bivariate case"), with the conditioning trick of the $Z = X/Y$ example.

**CDF of $X$.** For $x>0$, integrating by parts,
$$F_X(x) = \int_0^xse^{-s}\dd s = \big[-se^{-s}\big]_0^x + \int_0^xe^{-s}\dd s = 1 - e^{-x}(1+x).$$

**Step 1: the event.** $X, Y>0$, so $U\in(0,1)$. For $u\in(0,1)$,
$$\{U\le u\} = \{X\le u(X+Y)\} = \{X(1-u)\le uY\} = \{X\le kY\},\qquad k = \frac u{1-u}>0.$$

**Step 2: the CDF.** By the **law of total probability** (conditioning on $Y = y$) and **independence** of $X$ and $Y$,
$$F_U(u) = P(X\le kY) = \int_0^\infty P(X\le ky\mid Y = y)f_Y(y)\dd y \overset{\indep}{=} \int_0^\infty F_X(ky)\,ye^{-y}\dd y.$$
Plug in $F_X$ and write $b = 1 + k = \frac1{1-u}$:
$$F_U(u) = \int_0^\infty ye^{-y}\dd y - \int_0^\infty ye^{-by}\dd y - k\int_0^\infty y^2e^{-by}\dd y = 1 - \frac1{b^2} - \frac{2k}{b^3},$$
using the Gamma integral $\int_0^\infty y^{a-1}e^{-by}\dd y = \Gamma(a)/b^a$. Since $1/b = 1-u$ and $k/b = u$:
$$F_U(u) = 1 - (1-u)^2 - 2u(1-u)^2 = 1 - (1-u)^2(1+2u) = 3u^2 - 2u^3,\qquad0<u<1,$$
with $F_U(u) = 0$ for $u\le0$ and $1$ for $u\ge1$. (Check: $F_U(0) = 0$, $F_U(1) = 1$, increasing.)

**Step 3: the density.**
$$f_U(u) = \frac{\dd}{\dd u}F_U(u) = 6u - 6u^2 = 6u(1-u),\qquad0<u<1.$$
Since $\int_0^1u(1-u)\dd u = B(2,2) = \frac16$, this is the $\Bet(2,2)$ density: $U\sim\Bet(2,2)$. It is symmetric about $\frac12$, as it must be: $X$ and $Y$ have the same distribution, so $U = \frac X{X+Y}$ and $1 - U = \frac Y{X+Y}$ do too.

**Aside (not in this course).** A two-to-two change of variables with a Jacobian shows more: $(U,V)$ has joint density $6u(1-u)\cdot\frac{v^3e^{-v}}6$, so $U$ and $V$ are even **independent**. The lecture notes do not cover the Jacobian method, so you are not expected to use it. The 3-step method above is enough.` },
    { k: 'c', pts: 5, topic: '4.1', q: R`Use Chebyshev's inequality to bound $P(|V - 4|\ge4)$. Then compute this probability exactly and comment.`,
      h: [R`Chebyshev: $P(|V - \mu|\ge k)\le\var(V)/k^2$.`, R`$V>0$, so $|V - 4|\ge4$ means $V\ge8$. For $V\sim\Gam(4,1)$ with integer shape, $P(V>v) = e^{-v}\sum_{j=0}^{3}v^j/j!$ (integrate by parts, or: the number of Poisson events in $[0,v]$ is less than 4).`],
      a: [['Chebyshev bound', '1/4'], ['exact probability', '379/3*exp(-8)']],
      s: R`**Chebyshev.** With $\E(V) = 4$, $\var(V) = 4$ from (a),
$$P(|V - 4|\ge4)\le\frac{\var(V)}{4^2} = \frac4{16} = \frac14.$$
**Exact.** Since $V>0$, $\{|V-4|\ge4\} = \{V\ge8\}\cup\{V\le0\} = \{V\ge8\}$ (up to a null event). For $V\sim\Gam(4,1)$, repeated integration by parts gives $P(V>v) = e^{-v}\left(1 + v + \frac{v^2}2 + \frac{v^3}6\right)$, so
$$P(V\ge8) = e^{-8}\left(1 + 8 + 32 + \frac{512}6\right) = \frac{379}3e^{-8}\approx0.0424.$$
**Comment.** The bound $0.25$ is valid but about 6 times too large: Chebyshev only uses the mean and variance, so it must hold for every distribution with these two moments, and it ignores the light (exponential) right tail of the Gamma.` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 25, intro: R`(Suggested time: about 35 min.) Let $X_1, X_2,\dots$ be iid with unknown distribution $F$, mean $\mu = \E(X_1)$ and variance $\sigma^2 = \var(X_1)\in(0,\infty)$. We want to estimate $\theta = \mu^2$ with
$$T_n = \bar X_n^2,\qquad\bar X_n = \frac1n\sum_{i=1}^nX_i.$$`, parts: [
    { k: 'a', pts: 5, topic: '5.2', q: R`Show that $T_n\xrightarrow{P}\mu^2$. State the theorems you use and their assumptions.`,
      h: [R`First the LLN for $\bar X_n$ (what does it require?), then push the limit through $g(x) = x^2$.`],
      s: R`**Law of Large Numbers.** If $X_1, X_2,\dots$ are iid with finite mean $\mu = \E(X_1)$, then $\bar X_n\xrightarrow{P}\mu$. Here the $X_i$ are iid and $\E|X_1|<\infty$ (finite variance implies finite mean), so $\bar X_n\xrightarrow{P}\mu$.

**Continuous Mapping Theorem.** If $Y_n\xrightarrow{P}c$ and $g$ is continuous (at $c$), then $g(Y_n)\xrightarrow{P}g(c)$. The function $g(x) = x^2$ is continuous, hence
$$T_n = g(\bar X_n)\xrightarrow{P}g(\mu) = \mu^2,\qquad n\to\infty.$$
So $T_n$ is a **consistent** estimator of $\theta = \mu^2$. ∎` },
    { k: 'b', pts: 5, topic: '5.4', q: R`Assume $\mu\ne0$. Derive the limiting distribution of $\sqrt n(T_n - \mu^2)$.`,
      h: [R`CLT: $\sqrt n(\bar X_n - \mu)\xrightarrow{D}N(0,\sigma^2)$. Then the delta method with $g(x) = x^2$; check $g'(\mu)\ne0$.`],
      a: [[R`asymptotic variance (use mu, sigma)`, '4*mu^2*sigma^2', { mu: [0.2, 3], sigma: [0.2, 3] }]],
      s: R`**CLT** (iid, finite mean and finite variance): $\sqrt n(\bar X_n - \mu)\xrightarrow{D}N(0,\sigma^2)$.

Let $g(x) = x^2$, so $g'(x) = 2x$ and $g'(\mu) = 2\mu\ne0$ because $\mu\ne0$. By the **delta method**,
$$\sqrt n\big(g(\bar X_n) - g(\mu)\big)\xrightarrow{D}N\big(0, \sigma^2g'(\mu)^2\big),\quad\text{i.e.}\quad\sqrt n(T_n - \mu^2)\xrightarrow{D}N\big(0, 4\mu^2\sigma^2\big).$$
So $T_n\overset{\text{approx}}{\sim}N\left(\mu^2, \frac{4\mu^2\sigma^2}{n}\right)$.` },
    { k: 'c', pts: 5, topic: '5.4', q: R`Now assume $\mu = 0$. What does the delta method give, and why is it not useful here? Show instead that $nT_n/\sigma^2\xrightarrow{D}\chi^2_1$.`,
      h: [R`With $\mu = 0$, $g'(0) = 0$: the limit in (b) is a point mass at 0. That only says $\sqrt nT_n\xrightarrow{P}0$.`, R`Write $nT_n/\sigma^2 = \left(\sqrt n\bar X_n/\sigma\right)^2$. CLT for the inside, then CMT with $h(z) = z^2$.`],
      a: [[R`limit of $nT_n/\sigma^2$`, { choice: ['N(0, 1)', 'χ²₁', 'N(0, 4σ²)', 'point mass at 0'], v: 1 }]],
      s: R`**Delta method at $\mu = 0$.** $g'(0) = 0$, so (b) gives $\sqrt n(T_n - 0)\xrightarrow{D}N(0, 0)$, a point mass at 0. This is true but useless: it only says $\sqrt nT_n\xrightarrow{P}0$, i.e. $\sqrt n$ is the wrong scaling (the estimator converges faster).

**Correct scaling.** By the **CLT** with $\mu = 0$,
$$Z_n := \frac{\sqrt n\,\bar X_n}{\sigma}\xrightarrow{D}Z\sim N(0,1).$$
The map $h(z) = z^2$ is continuous, so by the **Continuous Mapping Theorem**
$$\frac{nT_n}{\sigma^2} = \frac{n\bar X_n^2}{\sigma^2} = Z_n^2\xrightarrow{D}Z^2\sim\chi^2_1.$$
So when $\mu = 0$, $T_n$ converges at rate $n$ (not $\sqrt n$) and the limit is not normal: a second-order delta method.` },
    { k: 'd', pts: 5, topic: '6.2', q: R`Compute the exact bias of $T_n$ for every $n$. Using the unbiased sample variance $S_n^2 = \frac1{n-1}\sum_{i=1}^n(X_i - \bar X_n)^2$, propose an unbiased estimator of $\mu^2$.`,
      h: [R`$\E(\bar X_n^2) = \var(\bar X_n) + \{\E(\bar X_n)\}^2$.`],
      a: [[R`bias of $T_n$ (use sigma, n)`, 'sigma^2/n', { sigma: [0.2, 3], n: [2, 50, 'int'] }]],
      s: R`By **linearity**, $\E(\bar X_n) = \mu$, and by **independence**, $\var(\bar X_n) = \sigma^2/n$. Hence
$$\E(T_n) = \E(\bar X_n^2) = \var(\bar X_n) + \{\E(\bar X_n)\}^2 = \frac{\sigma^2}n + \mu^2,\qquad\operatorname{bias}(T_n) = \E(T_n) - \mu^2 = \frac{\sigma^2}n>0.$$
($T_n$ overestimates $\mu^2$; this also follows from **Jensen's inequality**, $x\mapsto x^2$ being strictly convex.) Since $\E(S_n^2) = \sigma^2$,
$$\tilde T_n = \bar X_n^2 - \frac{S_n^2}n\quad\text{satisfies}\quad\E(\tilde T_n) = \mu^2 + \frac{\sigma^2}n - \frac{\sigma^2}n = \mu^2,$$
so $\tilde T_n$ is unbiased. (It can be negative, which is a known price of unbiasedness here.)` },
    { k: 'e', pts: 5, topic: '8.1', q: R`Let $X_1^*,\dots,X_n^*$ be a nonparametric bootstrap sample (drawn with replacement from the data) and $T_n^* = (\bar X_n^*)^2$. Compute the bootstrap bias estimate $\hat b = \E^*(T_n^*) - T_n$ **exactly** (no simulation), in terms of $\hat\sigma^2 = \frac1n\sum_{i=1}^n(X_i - \bar X_n)^2$. Then find the exact bias of the bias-corrected estimator $T_n - \hat b$.`,
      h: [R`Conditional on the data, $X_1^*,\dots,X_n^*$ are iid from $\hat F_n$, which has mean $\bar X_n$ and variance $\hat\sigma^2$ (plug-in). Repeat (d) under $\hat F_n$.`, R`$\E(\hat\sigma^2) = \frac{n-1}n\sigma^2$.`],
      a: [[R`$\hat b$ (use s2 $=\hat\sigma^2$, n)`, 's2/n', { s2: [0.1, 5], n: [2, 50, 'int'] }], [R`exact bias of $T_n - \hat b$ (use sigma, n)`, 'sigma^2/n^2', { sigma: [0.2, 3], n: [2, 50, 'int'] }]],
      s: R`Conditional on the data, the $X_i^*$ are **iid from $\hat F_n$**, the empirical distribution, which puts mass $1/n$ on each $X_j$. Its mean is $\E^*(X_1^*) = \frac1n\sum_jX_j = \bar X_n$ and its variance is $\var^*(X_1^*) = \frac1n\sum_j(X_j - \bar X_n)^2 = \hat\sigma^2$. Exactly as in (d), but under $\hat F_n$:
$$\E^*(T_n^*) = \var^*(\bar X_n^*) + \{\E^*(\bar X_n^*)\}^2 = \frac{\hat\sigma^2}n + \bar X_n^2\ \Longrightarrow\ \hat b = \E^*(T_n^*) - T_n = \frac{\hat\sigma^2}n.$$
(No Monte Carlo is needed: with $B\to\infty$ resamples, the simulated bias converges to this value.)

**Bias-corrected estimator.** $T_n - \hat b = \bar X_n^2 - \hat\sigma^2/n$. Using (d) and $\E(\hat\sigma^2) = \frac{n-1}n\sigma^2$:
$$\E\left(T_n - \hat b\right) = \mu^2 + \frac{\sigma^2}n - \frac{n-1}{n^2}\sigma^2 = \mu^2 + \frac{\sigma^2}{n^2}.$$
The bias drops from $\sigma^2/n$ to $\sigma^2/n^2$: the bootstrap removes the leading term of the bias (but not all of it, because it plugs in $\hat\sigma^2$ rather than the unbiased $S_n^2$).` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 45 min.) Let $X_1,\dots,X_n\iid N(\theta,\theta)$ with unknown $\theta>0$: the mean and the variance are equal. The density is
$$f(x;\theta) = \frac1{\sqrt{2\pi\theta}}\exp\left\{-\frac{(x-\theta)^2}{2\theta}\right\},\qquad x\in\R.$$`, parts: [
    { k: 'a', pts: 5, topic: '9.1', q: R`Derive the method-of-moments estimator $\tilde\theta$ based on the first moment. Is it unbiased? Give its exact variance.`,
      h: [R`$\E(X_1) = \theta$, so set $\tilde\theta = \bar X_n$.`],
      a: [[R`$\var(\tilde\theta)$ (use theta, n)`, 'theta/n', { theta: [0.2, 5], n: [1, 50, 'int'] }]],
      s: R`**MoM.** $\mu_1(\theta) = \E(X_1) = \theta$. Equating with the first sample moment, $\tilde\theta = \bar X_n$.

**Unbiased:** by linearity, $\E(\tilde\theta) = \E(X_1) = \theta$. **Variance:** by independence, $\var(\tilde\theta) = \var(X_1)/n = \theta/n$. (Note that the information "variance $= \theta$" is not used by this estimator; part (d) shows this costs efficiency.)` },
    { k: 'b', pts: 10, topic: '9.2', q: R`Write the log-likelihood, derive the score equation, and show that the MLE is
$$\hat\theta = \frac{-1 + \sqrt{1 + 4m_2}}{2},\qquad m_2 = \frac1n\sum_{i=1}^nX_i^2.$$
Explain why this is the unique maximizer. Compute $\hat\theta$ for data with $n = 50$, $\sum x_i = 100$, $\sum x_i^2 = 330$.`,
      h: [R`Expand $(x-\theta)^2 = x^2 - 2\theta x + \theta^2$: $\ell_n(\theta) = -\frac n2\log\theta - \frac{\sum x_i^2}{2\theta} + \sum x_i - \frac{n\theta}2 + \text{const}$.`, R`The score equation is the quadratic $\theta^2 + \theta - m_2 = 0$. Keep the positive root. For uniqueness, look at the sign of the score on each side of it.`],
      a: [[R`$\hat\theta$ (use m2)`, '(-1+sqrt(1+4*m2))/2', { m2: [0.1, 20] }], [R`numerical $\hat\theta$`, '(-1+sqrt(27.4))/2']],
      s: R`**Log-likelihood** (independence):
$$\ell_n(\theta) = \sum_{i=1}^n\left\{-\frac12\log(2\pi\theta) - \frac{(X_i - \theta)^2}{2\theta}\right\} = -\frac n2\log\theta - \frac{\sum_iX_i^2}{2\theta} + \sum_iX_i - \frac{n\theta}2 + \text{const}.$$
**Score:**
$$\ell_n'(\theta) = -\frac n{2\theta} + \frac{\sum_iX_i^2}{2\theta^2} - \frac n2 = \frac{n}{2\theta^2}\left(m_2 - \theta - \theta^2\right).$$
**Score equation:** $\ell_n'(\theta) = 0\iff\theta^2 + \theta - m_2 = 0\iff\theta = \frac{-1\pm\sqrt{1 + 4m_2}}2$. Only the $+$ root is positive (since $m_2>0$ a.s.), so
$$\hat\theta = \frac{-1 + \sqrt{1 + 4m_2}}{2}.$$
**Unique maximizer.** The sign of $\ell_n'(\theta)$ is the sign of $m_2 - \theta - \theta^2$, a decreasing function of $\theta>0$: positive for $\theta<\hat\theta$ and negative for $\theta>\hat\theta$. So $\ell_n$ increases then decreases, and $\hat\theta$ is the unique global maximizer.

**Numbers.** $m_2 = 330/50 = 6.6$, so $\hat\theta = \frac{-1 + \sqrt{27.4}}2 = \frac{-1 + 5.2345}{2}\approx2.117$ (compare $\tilde\theta = \bar x = 2$).` },
    { k: 'c', pts: 5, topic: '9.7', q: R`Use the factorization theorem to find a one-dimensional sufficient statistic for $\theta$. Is $\tilde\theta = \bar X_n$ a function of it? Is $\hat\theta$?`,
      h: [R`Split the likelihood into a factor $g(T(x);\theta)$ and a factor $h(x)$ free of $\theta$. The term $e^{\sum x_i}$ does not involve $\theta$.`],
      a: [['sufficient statistic', { choice: ['Σ Xᵢ', 'Σ Xᵢ²', 'max Xᵢ', '(Σ Xᵢ)²'], v: 1 }]],
      s: R`From (b), the joint density is
$$f(x_1,\dots,x_n;\theta) = \underbrace{(2\pi\theta)^{-n/2}\exp\left\{-\frac{\sum_ix_i^2}{2\theta} - \frac{n\theta}2\right\}}_{g\left(\sum_ix_i^2;\ \theta\right)}\cdot\underbrace{\exp\Big\{\sum_ix_i\Big\}}_{h(x_1,\dots,x_n)}.$$
By the **factorization theorem**, $T = \sum_{i=1}^nX_i^2$ is sufficient for $\theta$.

$\hat\theta = \frac{-1 + \sqrt{1 + 4T/n}}{2}$ is a function of $T$ (as the MLE must be, since $\ell_n$ depends on the data only through $T$). $\tilde\theta = \bar X_n$ is **not** a function of $T$: it uses $\sum_iX_i$, which carries no extra information about $\theta$ once $T$ is known. This hints that $\tilde\theta$ wastes information.` },
    { k: 'd', pts: 10, topic: '9.6', q: R`Compute the Fisher information $I_n(\theta)$ and the Cramér–Rao lower bound for unbiased estimators of $\theta$. Is $\tilde\theta$ efficient? Justify. Give the asymptotic distribution of $\hat\theta$ and the asymptotic relative efficiency $\operatorname{ARE}(\tilde\theta, \hat\theta)$.`,
      h: [R`$\frac{\partial^2}{\partial\theta^2}\log f(X;\theta) = \frac1{2\theta^2} - \frac{X^2}{\theta^3}$, and $\E(X^2) = \theta + \theta^2$.`, R`CRLB $= 1/I_n(\theta)$. Compare with $\var(\tilde\theta) = \theta/n$. ARE = (asymptotic variance of the MLE) / (asymptotic variance of $\tilde\theta$).`],
      a: [[R`$I_1(\theta)$ (use theta)`, '(2*theta+1)/(2*theta^2)', { theta: [0.2, 5] }], ['CRLB (use theta, n)', '2*theta^2/(n*(2*theta+1))', { theta: [0.2, 5], n: [1, 50, 'int'] }], [R`efficient?`, { choice: ['Yes', 'No'], v: 1 }], [R`$\operatorname{ARE}(\tilde\theta,\hat\theta)$ (use theta)`, '2*theta/(2*theta+1)', { theta: [0.2, 5] }]],
      s: R`**Fisher information.** Per observation, $\log f(x;\theta) = -\frac12\log\theta - \frac{x^2}{2\theta} + x - \frac\theta2 + c$, so
$$\frac{\partial}{\partial\theta}\log f = -\frac1{2\theta} + \frac{x^2}{2\theta^2} - \frac12,\qquad\frac{\partial^2}{\partial\theta^2}\log f = \frac1{2\theta^2} - \frac{x^2}{\theta^3}.$$
With $\E(X^2) = \var(X) + \{\E(X)\}^2 = \theta + \theta^2$:
$$I_1(\theta) = -\E\left(\frac1{2\theta^2} - \frac{X^2}{\theta^3}\right) = -\frac1{2\theta^2} + \frac{\theta + \theta^2}{\theta^3} = \frac1{2\theta^2} + \frac1\theta = \frac{2\theta + 1}{2\theta^2},\qquad I_n(\theta) = nI_1(\theta).$$
**Cramér–Rao bound.** For any unbiased estimator $W$ of $\theta$, $\var(W)\ge\frac1{I_n(\theta)} = \frac{2\theta^2}{n(2\theta + 1)}$.

**Is $\tilde\theta$ efficient? No.** It is unbiased with
$$\var(\tilde\theta) = \frac\theta n>\frac{2\theta^2}{n(2\theta+1)}\iff2\theta + 1>2\theta,$$
which always holds. Its variance never attains the bound.

**MLE.** The model is regular (smooth in $\theta$, support $\R$ free of $\theta$), so by asymptotic normality of the MLE
$$\sqrt n(\hat\theta - \theta)\xrightarrow{D}N\left(0, \frac{2\theta^2}{2\theta+1}\right),\quad\text{i.e.}\quad\hat\theta\overset{\text{approx}}{\sim}N\left(\theta, \frac1{I_n(\theta)}\right).$$
**ARE.** $\sqrt n(\tilde\theta - \theta)\xrightarrow{D}N(0,\theta)$ by the CLT, so
$$\operatorname{ARE}(\tilde\theta,\hat\theta) = \frac{2\theta^2/(2\theta+1)}{\theta} = \frac{2\theta}{2\theta+1}<1.$$
For example at $\theta = 2$ the ARE is $0.8$: $\tilde\theta$ needs 25% more data to match the MLE. The loss is largest for small $\theta$, where most of the information sits in the variance, which $\bar X_n$ ignores.` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 15, intro: R`(Suggested time: about 30 min.) Two machines produce defects. On $n$ days machine 1 produces $X_1,\dots,X_n\iid\Pois(\lambda_1)$ defects, and on $m$ days machine 2 produces $Y_1,\dots,Y_m\iid\Pois(\lambda_2)$ defects, all samples independent. We test
$$H_0:\lambda_1 = \lambda_2\quad\text{versus}\quad H_1:\lambda_1\ne\lambda_2.$$
Observed: $n = m = 40$, $\sum x_i = 120$, $\sum y_j = 160$.`, parts: [
    { k: 'a', pts: 5, topic: '9.3', q: R`Derive the MLE $(\hat\lambda_1, \hat\lambda_2)$ and the Fisher information matrix $I(\lambda_1,\lambda_2)$ of the full sample. Deduce the asymptotic variance of $\hat\delta = \hat\lambda_1 - \hat\lambda_2$ and its estimated standard error for the data.`,
      h: [R`The log-likelihood splits into a $\lambda_1$ part and a $\lambda_2$ part, so maximize separately. The mixed second derivative is 0.`, R`$\var(\hat\lambda_1 - \hat\lambda_2) = \var(\hat\lambda_1) + \var(\hat\lambda_2)$ by independence of the samples.`],
      a: [[R`$\widehat{\text{se}}(\hat\delta)$`, 'sqrt(7/40)']],
      s: R`**Log-likelihood** (independence):
$$\ell(\lambda_1,\lambda_2) = \Big(\sum_ix_i\Big)\log\lambda_1 - n\lambda_1 + \Big(\sum_jy_j\Big)\log\lambda_2 - m\lambda_2 + \text{const}.$$
**Score equations:** $\frac{\partial\ell}{\partial\lambda_1} = \frac{\sum_ix_i}{\lambda_1} - n = 0$ and $\frac{\partial\ell}{\partial\lambda_2} = \frac{\sum_jy_j}{\lambda_2} - m = 0$, giving $\hat\lambda_1 = \bar X$, $\hat\lambda_2 = \bar Y$ (a maximum: the Hessian below is negative definite).

**Fisher information.** $\frac{\partial^2\ell}{\partial\lambda_1^2} = -\frac{\sum x_i}{\lambda_1^2}$, $\frac{\partial^2\ell}{\partial\lambda_2^2} = -\frac{\sum y_j}{\lambda_2^2}$, $\frac{\partial^2\ell}{\partial\lambda_1\partial\lambda_2} = 0$. Taking $-\E(\cdot)$ with $\E\sum x_i = n\lambda_1$:
$$I(\lambda_1,\lambda_2) = \begin{pmatrix}n/\lambda_1 & 0\\ 0 & m/\lambda_2\end{pmatrix}.$$
**Variance of $\hat\delta$.** The inverse information is $\operatorname{diag}(\lambda_1/n, \lambda_2/m)$ (here also the exact variances), and by independence of the two samples
$$\var(\hat\delta) = \frac{\lambda_1}n + \frac{\lambda_2}m,\qquad\widehat{\text{se}}(\hat\delta) = \sqrt{\frac{\hat\lambda_1}n + \frac{\hat\lambda_2}m} = \sqrt{\frac3{40} + \frac4{40}} = \sqrt{0.175}\approx0.418.$$
(Data: $\hat\lambda_1 = 3$, $\hat\lambda_2 = 4$.)` },
    { k: 'b', pts: 5, topic: '10.2', q: R`Carry out the size-$0.05$ Wald test of $H_0$. Give the observed statistic, the p-value and a 95% confidence interval for $\delta = \lambda_1 - \lambda_2$, and explain how the CI and the test agree.`,
      h: [R`$W = \frac{\hat\delta - 0}{\widehat{\text{se}}(\hat\delta)}$; reject if $|W|>z_{0.025} = 1.96$; p-value $= 2\Phi(-|W|)$.`, R`Duality: the size-$\alpha$ Wald test rejects $\delta = \delta_0$ exactly when $\delta_0$ lies outside $\hat\delta\pm z_{\alpha/2}\widehat{\text{se}}$.`],
      a: [['W', '-1/sqrt(0.175)'], ['p-value', '0.01683'], ['CI lower', '-1-1.96*sqrt(0.175)'], ['CI upper', '-1+1.96*sqrt(0.175)']],
      s: R`**Wald statistic.** $\hat\delta = 3 - 4 = -1$ and, from (a), $\widehat{\text{se}} = 0.418$:
$$W = \frac{\hat\delta - 0}{\widehat{\text{se}}(\hat\delta)} = \frac{-1}{0.418} = -2.39.$$
Under $H_0$, $W\xrightarrow{D}N(0,1)$ (asymptotic normality of the MLE, and **Slutsky** for the estimated se). $|W| = 2.39>1.96$: **reject $H_0$** at level 0.05.

**p-value:** $2\Phi(-|W|) = 2\Phi(-2.39)\approx0.0168$.

**95% CI:** $\hat\delta\pm1.96\,\widehat{\text{se}} = -1\pm1.96(0.418) = [-1.82,\,-0.18]$.

**Duality.** The test rejects $\delta = 0$ at size $0.05$ iff $|\hat\delta - 0|>1.96\,\widehat{\text{se}}$ iff $0\notin\hat\delta\pm1.96\,\widehat{\text{se}}$. Indeed $0\notin[-1.82,-0.18]$: machine 2 produces more defects.` },
    { k: 'c', pts: 5, topic: '10.6', q: R`Derive the likelihood ratio statistic $\lambda = 2\log\frac{\sup_\Theta L}{\sup_{\Theta_0}L}$ for $H_0$, compute it for the data, and give the approximate p-value using Wilks' theorem (state the degrees of freedom).`,
      h: [R`Under $H_0$ the common rate has MLE $\hat\lambda_0 = \frac{\sum x_i + \sum y_j}{n+m}$ (pooled mean).`, R`The terms $-n\hat\lambda_1 - m\hat\lambda_2 + (n+m)\hat\lambda_0$ cancel, leaving $2\left[\sum x_i\log\frac{\hat\lambda_1}{\hat\lambda_0} + \sum y_j\log\frac{\hat\lambda_2}{\hat\lambda_0}\right]$. Degrees of freedom $= \dim\Theta - \dim\Theta_0$.`],
      a: [[R`$\lambda$`, '2*(120*log(3/3.5)+160*log(4/3.5))'], ['p-value', '0.01664']],
      s: R`**Restricted MLE.** Under $H_0$ all $n + m$ observations are iid $\Pois(\lambda)$, so $\hat\lambda_0 = \frac{\sum x_i + \sum y_j}{n+m} = \frac{280}{80} = 3.5$.

**LRT statistic.** With $S_x = \sum x_i$, $S_y = \sum y_j$,
$$\lambda = 2\big[\ell(\hat\lambda_1,\hat\lambda_2) - \ell(\hat\lambda_0,\hat\lambda_0)\big] = 2\left[S_x\log\frac{\hat\lambda_1}{\hat\lambda_0} + S_y\log\frac{\hat\lambda_2}{\hat\lambda_0} - n\hat\lambda_1 - m\hat\lambda_2 + (n+m)\hat\lambda_0\right],$$
and the last three terms cancel because $n\hat\lambda_1 + m\hat\lambda_2 = S_x + S_y = (n+m)\hat\lambda_0$. For the data:
$$\lambda = 2\left[120\log\frac3{3.5} + 160\log\frac4{3.5}\right] = 2[-18.50 + 21.37] = 5.73.$$
**Wilks' theorem.** Under $H_0$, $\lambda\xrightarrow{D}\chi^2_r$ with $r = \dim\Theta - \dim\Theta_0 = 2 - 1 = 1$. p-value $= P(\chi^2_1>5.73)\approx0.0167$ (equivalently $2\Phi(-\sqrt{5.73})$). Reject $H_0$ at level 0.05, in agreement with the Wald test (p $= 0.0168$): both tests are asymptotically equivalent under $H_0$.` },
  ] },
  // ---------------- Exercise 5 ----------------
  { k: '5', pts: 15, intro: R`(Suggested time: about 25 min.) Insurance claim sizes (in units of a deductible) follow a Pareto distribution with known scale 1 and unknown tail index $\alpha>0$:
$$f(x;\alpha) = \alpha x^{-(\alpha+1)},\qquad x>1.$$
A larger $\alpha$ means lighter tails. From $n$ iid claims $X_1,\dots,X_n$ let $T = \sum_{i=1}^n\log X_i$. We test $H_0:\alpha\le1$ versus $H_1:\alpha>1$ with the test that rejects when $T\le c$. You may use: the lower 5% point of $\chi^2_{10}$ is $3.940$, and if $G\sim\Gam(k,1)$ with integer $k$ then $P(G\le g) = 1 - e^{-g}\sum_{j=0}^{k-1}g^j/j!$.`, parts: [
    { k: 'a', pts: 5, topic: '10.1', q: R`Show that $\log X_1\sim\Exp(1/\alpha)$ (scale $1/\alpha$, i.e. rate $\alpha$) and deduce that $2\alpha T\sim\chi^2_{2n}$. Explain why the test should reject for **small** $T$, and find $c$ so that the test has size $0.05$ when $n = 5$.`,
      h: [R`$P(\log X_1>y) = P(X_1>e^y) = \int_{e^y}^\infty\alpha x^{-\alpha-1}\dd x$.`, R`Sum of $n$ iid $\Exp(1/\alpha)$ is $\Gam(n, 1/\alpha)$; multiply by $2\alpha$ (scale property). $\chi^2_p = \Gam(p/2, 2)$.`, R`The size is $\sup_{\alpha\le1}P_\alpha(T\le c)$. Is $P_\alpha(T\le c)$ increasing in $\alpha$?`],
      a: [['c', '3.940/2']],
      s: R`**Distribution.** For $y>0$,
$$P(\log X_1>y) = P(X_1>e^y) = \int_{e^y}^\infty\alpha x^{-\alpha-1}\dd x = \big[-x^{-\alpha}\big]_{e^y}^\infty = e^{-\alpha y},$$
so $\log X_1\sim\Exp(1/\alpha)$ (mean $1/\alpha$). By **independence**, $T = \sum_i\log X_i\sim\Gam(n, 1/\alpha)$ (MGF $(1 - t/\alpha)^{-n}$), and by the scale property $2\alpha T\sim\Gam(n, 2) = \chi^2_{2n}$.

**Direction.** $\E(T) = n/\alpha$: large $\alpha$ (the alternative) makes $T$ small, so we reject for $T\le c$.

**Size.** For any $\alpha$, $\beta(\alpha) := P_\alpha(T\le c) = P(\chi^2_{2n}\le2\alpha c)$, which is **increasing** in $\alpha$. Hence
$$\text{size} = \sup_{\alpha\le1}\beta(\alpha) = \beta(1) = P(\chi^2_{2n}\le2c).$$
Setting this to $0.05$ with $2n = 10$: $2c = 3.940$, so $c = 1.970$. Reject $H_0$ if $\sum_{i=1}^5\log X_i\le1.970$.` },
    { k: 'b', pts: 5, topic: '10.1', q: R`Write the power function $\beta(\alpha)$ of this test (with $n = 5$, $c$ from (a)) and compute the power at $\alpha = 2$.`,
      h: [R`At $\alpha = 2$, $T\sim\Gam(5, 1/2)$, so $2T\sim\Gam(5,1)$. $P(T\le c) = P(2T\le2c) = P(G\le3.940)$ with $G\sim\Gam(5,1)$.`],
      a: [[R`$\beta(2)$`, '0.35950']],
      s: R`**Power function.** From (a), $\beta(\alpha) = P_\alpha(T\le c) = P(\chi^2_{10}\le2\alpha c) = P(\chi^2_{10}\le3.940\,\alpha)$, increasing from 0 to 1, equal to $0.05$ at $\alpha = 1$.

**At $\alpha = 2$.** $\alpha T = 2T\sim\Gam(5,1)$, so with $g = 2c = 3.940$,
$$\beta(2) = P(G\le3.940) = 1 - e^{-3.94}\left(1 + 3.94 + \frac{3.94^2}{2} + \frac{3.94^3}{6} + \frac{3.94^4}{24}\right) = 1 - 0.01944\times32.94\approx0.360.$$
Even with tails twice as light, $n = 5$ claims detect it only 36% of the time. (Monte Carlo with $10^5$ replications: size $0.050$, power $0.357$.)` },
    { k: 'c', pts: 5, topic: '10.7', q: R`Use the Neyman–Pearson lemma to show that, for testing $H_0:\alpha = 1$ against the simple alternative $H_1:\alpha = \alpha_1$ with any fixed $\alpha_1>1$, the most powerful size-$0.05$ test is the test of (a). What does this say about the test of (a) for the composite $H_1:\alpha>1$?`,
      h: [R`Likelihood ratio $\frac{L(\alpha_1)}{L(1)} = \alpha_1^n\prod_ix_i^{-(\alpha_1 - 1)} = \alpha_1^ne^{-(\alpha_1-1)T}$. Neyman–Pearson rejects when it is large.`],
      s: R`**Likelihood ratio.** $L(\alpha) = \alpha^n\prod_ix_i^{-(\alpha+1)} = \alpha^ne^{-(\alpha+1)T}$, so
$$\frac{L(\alpha_1)}{L(1)} = \alpha_1^n\,e^{-(\alpha_1 - 1)T}.$$
Since $\alpha_1 - 1>0$, this is a **strictly decreasing** function of $T$. The **Neyman–Pearson lemma** says the most powerful size-$0.05$ test rejects when $L(\alpha_1)/L(1)>k$, which is equivalent to $T<c'$, with $c'$ chosen so that $P_{\alpha=1}(T<c') = 0.05$, i.e. $c' = 1.970$ (the same $c$ as in (a); $T$ is continuous so $<$ and $\le$ agree).

**Consequence.** The rejection region $\{T\le1.970\}$ does not depend on which $\alpha_1>1$ we picked. So the test of (a) is most powerful against every $\alpha_1>1$ simultaneously: it is **uniformly most powerful** (UMP) for $H_0:\alpha = 1$ vs $H_1:\alpha>1$, and, because its power function is increasing (part (b)), it keeps size 0.05 for the composite $H_0:\alpha\le1$.` },
  ] },
]);
