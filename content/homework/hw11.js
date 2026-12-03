HW({ id: 'hw11', title: 'Homework 11', summary: 'Hypothesis testing (Ch.10): Wald test and its power, p-values, permutation test, likelihood ratio tests, power functions, score and Pearson tests.',
  intro: R`Topics: Chapter 10 (hypothesis testing and p-values: size and power, the Wald test, p-values, the permutation test, the likelihood ratio test, Pearson's $\chi^2$). The B problems are **due Dec 9, 8:30** on Blackboard. **There are no lecture notes for Chapter 10 and no official solutions**: every solution below was written from scratch for this app and checked numerically in R (<code>set.seed(220)</code>; Monte Carlo sizes and power functions agree with the formulas). Use them as a study aid: try each part first, and write your own submission for B.

Conventions. A test has **power function** $\beta(\theta) = P_\theta(X\in R)$ and **size** $\alpha = \sup_{\theta\in\Theta_0}\beta(\theta)$. For likelihood ratio tests we write the ratio
$$\Lambda(x) = \frac{\sup_{\theta\in\Theta_0}L(\theta)}{\sup_{\theta\in\Theta}L(\theta)}\in[0,1],\qquad\text{reject } H_0 \text{ when } \Lambda \text{ is small};$$
Wasserman's statistic is $\lambda = -2\log\Lambda = 2\log\frac{L(\hat\theta)}{L(\hat\theta_0)}$ (reject when $\lambda$ is large), the same test. Exp$(\theta)$ is the **scale** (mean) parametrization.

"Textbook 10.11.1" means Wasserman, *All of Statistics*, Section 10.11 (Exercises), exercise 1. Exercise B1 is a classic Casella & Berger style problem on Uniform$(\theta,\theta+1)$.` }, [

  // ───────────── A1 ─────────────
  { k: 'A1', topic: '10.2', lvl: 2, q: R`(Textbook 10.11.1) Prove Theorem 10.6: if the true value is $\theta_*\ne\theta_0$, the power of the size-$\alpha$ Wald test of $H_0:\theta = \theta_0$ vs $H_1:\theta\ne\theta_0$ is approximately
$$\beta(\theta_*) \approx 1 - \Phi\!\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} + z_{\alpha/2}\right) + \Phi\!\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} - z_{\alpha/2}\right).$$`,
    h: [R`The Wald test rejects when $|\hat\theta - \theta_0| > z_{\alpha/2}\widehat{\operatorname{se}}$. Split this into two one-sided events.`, R`Under $\theta_*$, $\frac{\hat\theta - \theta_*}{\widehat{\operatorname{se}}}\approx Z\sim N(0,1)$. Centre each event at $\theta_*$, not $\theta_0$.`],
    s: R`The Wald test rejects when $|W| = \frac{|\hat\theta - \theta_0|}{\widehat{\operatorname{se}}} > z_{\alpha/2}$, i.e. when
$$\hat\theta > \theta_0 + z_{\alpha/2}\widehat{\operatorname{se}}\qquad\text{or}\qquad\hat\theta < \theta_0 - z_{\alpha/2}\widehat{\operatorname{se}}.$$
These two events are disjoint, so the power is the sum of their probabilities. By asymptotic normality of $\hat\theta$, under the true value $\theta_*$,
$$Z = \frac{\hat\theta - \theta_*}{\widehat{\operatorname{se}}}\approx N(0,1).$$
**Upper event.** Subtract $\theta_*$ and divide by $\widehat{\operatorname{se}}$:
$$P_{\theta_*}\big(\hat\theta > \theta_0 + z_{\alpha/2}\widehat{\operatorname{se}}\big) = P_{\theta_*}\!\left(Z > \frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} + z_{\alpha/2}\right)\approx1 - \Phi\!\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} + z_{\alpha/2}\right).$$
**Lower event.**
$$P_{\theta_*}\big(\hat\theta < \theta_0 - z_{\alpha/2}\widehat{\operatorname{se}}\big) = P_{\theta_*}\!\left(Z < \frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} - z_{\alpha/2}\right)\approx\Phi\!\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} - z_{\alpha/2}\right).$$
Adding the two gives (10.6). ∎

**Reading the formula.** Put $\delta = (\theta_0 - \theta_*)/\widehat{\operatorname{se}}$. Since $\widehat{\operatorname{se}}\approx c/\sqrt n\to0$, $|\delta|\to\infty$ as $n\to\infty$ (or as $\theta_*$ moves away from $\theta_0$): if $\delta\to-\infty$ the first term $\to1$, if $\delta\to+\infty$ the second term $\to1$. So the power $\to1$. At $\theta_* = \theta_0$ ($\delta = 0$) the formula gives $1 - \Phi(z_{\alpha/2}) + \Phi(-z_{\alpha/2}) = \alpha$, the size, as it should.`,
    src: 'HW11 A1 (Wasserman 10.11.1; solution written for this app)' },

  // ───────────── A2 ─────────────
  { k: 'A2a', topic: '10.2', lvl: 3, q: R`(Textbook 10.11.7(a)) Proportion of three-letter words. Twain ($n = 8$): .225, .262, .217, .240, .230, .229, .235, .217. Snodgrass ($m = 10$): .209, .205, .196, .210, .202, .207, .224, .223, .220, .201. Perform a Wald test of $H_0:\mu_1 = \mu_2$ using the nonparametric plug-in estimator. Report $W$, the p-value and a 95% CI for $\mu_1 - \mu_2$. What do you conclude?`,
    h: [R`Plug-in: $\hat\delta = \bar X - \bar Y$, with plug-in variances $\hat\sigma_1^2 = \frac1n\sum(X_i - \bar X)^2$ (divide by $n$).`, R`Independent samples: $\widehat{\operatorname{se}} = \sqrt{\hat\sigma_1^2/n + \hat\sigma_2^2/m}$. Two-sided p-value $2\Phi(-|W|)$.`],
    a: [[R`$W$`, '3.9446'], [R`p-value`, '0.0000799'], [R`CI lower`, '0.01116'], [R`CI upper`, '0.03319']],
    s: R`Let $\delta = \mu_1 - \mu_2$ (Twain minus Snodgrass), $H_0:\delta = 0$ vs $H_1:\delta\ne0$. The plug-in estimator of $\delta = \int x\dd F_1 - \int x\dd F_2$ is $\hat\delta = \bar X - \bar Y$. The samples are independent, so $\var(\hat\delta) = \frac{\sigma_1^2}{n} + \frac{\sigma_2^2}{m}$, estimated by plugging in the empirical variances (divisor $n$, $m$).

<pre class="no-math"><code>x = c(.225, .262, .217, .240, .230, .229, .235, .217)
y = c(.209, .205, .196, .210, .202, .207, .224, .223, .220, .201)
n = length(x); m = length(y)
d  = mean(x) - mean(y)
se = sqrt(mean((x - mean(x))^2)/n + mean((y - mean(y))^2)/m)
W  = d/se;  p = 2*pnorm(-abs(W))
d + c(-1, 1)*qnorm(0.975)*se</code></pre>

**Results.** $\bar X = 0.23188$, $\bar Y = 0.20970$, $\hat\delta = 0.02218$, $\widehat{\operatorname{se}} = 0.005622$,
$$W = \frac{0.02218}{0.005622} = 3.94,\qquad p = 2\Phi(-3.94) = 8.0\times10^{-5},$$
95% CI: $\hat\delta\pm1.96\,\widehat{\operatorname{se}} = (0.0112,\ 0.0332)$.

**Conclusion.** The p-value is tiny ($<0.001$: very strong evidence against $H_0$), and the CI excludes 0: Twain's essays use a higher proportion of three-letter words than the Snodgrass essays. This suggests different authors (statistically: the means differ; it is evidence, not proof, about authorship). Caveat: $n = 8$ and $m = 10$ are small, so the Normal approximation behind the Wald test is shaky. That is the motivation for (b). (With the $n-1$ divisor, <code>var()</code>, $\widehat{\operatorname{se}} = 0.00599$ and $W = 3.70$: same conclusion.)`,
    src: 'HW11 A2(a) (Wasserman 10.11.7; solution and R output written for this app)' },
  { k: 'A2b', topic: '10.5', lvl: 3, q: R`(Textbook 10.11.7(b)) Same data. Use a permutation test with $T = |\bar X - \bar Y|$ to avoid large-sample approximations. Compute the exact permutation p-value (count of the $\binom{18}{8}$ splits) and a Monte Carlo version with $B = 10000$, <code>set.seed(220)</code>. Conclusion?`,
    h: [R`Under $H_0$ ($F_1 = F_2$) all $\binom{18}{8} = 43758$ ways of labelling 8 of the 18 values as "Twain" are equally likely.`, R`p-value = fraction of labellings with $T\ge t_{\text{obs}} = 0.02218$. <code>combn(18, 8)</code> lists them all.`],
    a: [[R`number of splits with $T\ge t_{\text{obs}}$`, '35'], [R`exact p-value`, '35/43758']],
    s: R`**Permutation test.** Under $H_0: F_1 = F_2$ the 18 values are iid, so every assignment of 8 of them to "Twain" is equally likely. Compute $T$ for every assignment; the p-value is the proportion with $T\ge t_{\text{obs}}$.

<pre class="no-math"><code>z = c(x, y); N = n + m; tobs = abs(mean(x) - mean(y))
cmb = combn(N, n)                                  # all 43758 splits
T = apply(cmb, 2, function(i) abs(mean(z[i]) - mean(z[-i])))
sum(T >= tobs - 1e-12); mean(T >= tobs - 1e-12)    # exact
set.seed(220); B = 10000                           # Monte Carlo version
Tb = replicate(B, {zz = sample(z); abs(mean(zz[1:n]) - mean(zz[(n+1):N]))})
mean(Tb >= tobs - 1e-12)</code></pre>
(The <code>- 1e-12</code> guards against floating-point ties with the observed split itself.)

**Results.** Exactly **35** of the $\binom{18}{8} = 43758$ splits have $T\ge t_{\text{obs}}$ (the observed split is one of them), so
$$p_{\text{exact}} = \frac{35}{43758} = 0.0008.$$
Monte Carlo with $B = 10000$: 4 exceedances, $p\approx0.0004$ (a rough estimate of 0.0008; with such small p-values you need large $B$).

**Conclusion.** Again $p < 0.001$: reject $H_0$; the distributions differ, consistent with the Wald test, and this conclusion does not rely on a large-sample Normal approximation. The p-value is larger than the Wald one ($8\times10^{-5}$): with tiny samples the Normal approximation overstates the evidence.`,
    src: 'HW11 A2(b) (Wasserman 10.11.7; solution and R output written for this app)' },

  // ───────────── A3 ─────────────
  { k: 'A3', topic: '10.1', lvl: 2, q: R`(Textbook 10.11.8) $X_1,\dots,X_n\iid N(\theta,1)$, $H_0:\theta = 0$ vs $H_1:\theta = 1$, $R = \{\bar X_n > c\}$. (a) Find $c$ so the test has size $\alpha$. (b) Find $\beta(1)$. (c) Show $\beta(1)\to1$. Enter $c$ with <code>z</code> $= z_\alpha$ and <code>n</code>, and then the numbers for $\alpha = 0.05$, $n = 4$.`,
    h: [R`Under $\theta$, $\bar X_n\sim N(\theta, 1/n)$, so $\sqrt n(\bar X_n - \theta)\sim N(0,1)$.`, R`Size: $P_0(\bar X_n > c) = 1 - \Phi(\sqrt n c) = \alpha$.`],
    a: [[R`(a) $c$`, 'z/sqrt(n)', { z: [0.5, 3], n: [1, 100, 'int'] }], [R`$c$ for $\alpha = 0.05$, $n = 4$`, '0.82243'], [R`$\beta(1)$ for $\alpha = 0.05$, $n = 4$`, '0.63876']],
    s: R`Under $\theta$: $\bar X_n\sim N(\theta,\frac1n)$ (sum of independent Normals), so $Z = \sqrt n(\bar X_n - \theta)\sim N(0,1)$.

**(a)** $\Theta_0 = \{0\}$, so size $= P_0(\bar X_n > c) = P(Z > \sqrt n c) = 1 - \Phi(\sqrt n c)$. Setting this to $\alpha$: $\sqrt n c = z_\alpha$, i.e.
$$c = \frac{z_\alpha}{\sqrt n}.$$
**(b)**
$$\beta(1) = P_1\!\left(\bar X_n > \tfrac{z_\alpha}{\sqrt n}\right) = P\!\left(Z > \sqrt n\big(\tfrac{z_\alpha}{\sqrt n} - 1\big)\right) = 1 - \Phi(z_\alpha - \sqrt n) = \Phi(\sqrt n - z_\alpha).$$
**(c)** $\sqrt n - z_\alpha\to\infty$ and $\Phi$ is a CDF, so $\Phi(\sqrt n - z_\alpha)\to1$. ∎

Numbers: $\alpha = 0.05$, $n = 4$: $c = 1.6449/2 = 0.8224$, $\beta(1) = \Phi(2 - 1.6449) = \Phi(0.3551) = 0.639$.`,
    src: 'HW11 A3 (Wasserman 10.11.8; solution written for this app)' },

  // ───────────── B1 ─────────────
  { k: 'B1a', topic: '10.1', lvl: 2, q: R`$X_1, X_2\iid\Unif(\theta,\theta + 1)$, $H_0:\theta = 0$ vs $H_1:\theta > 0$. Tests: $\phi_1$: reject if $X_1 > 0.95$; $\phi_2$: reject if $X_1 + X_2 > C$. (a) Find $C$ so that $\phi_2$ has the same size as $\phi_1$.`,
    h: [R`Size of $\phi_1$: $P_0(X_1 > 0.95)$.`, R`Under $\theta = 0$, $S = X_1 + X_2$ has the triangular density on $[0,2]$: $f_S(s) = s$ on $[0,1]$, $2 - s$ on $[1,2]$. Its upper tail beyond $C\in[1,2]$ is a small triangle.`],
    a: [[R`size of $\phi_1$`, '0.05'], [R`$C$`, '2-sqrt(0.1)']],
    s: R`$\Theta_0 = \{0\}$, so the size is the rejection probability at $\theta = 0$.

**Size of $\phi_1$:** $X_1\sim\Unif(0,1)$, so $P_0(X_1 > 0.95) = 0.05$.

**Distribution of $S = X_1 + X_2$ at $\theta = 0$.** $(X_1, X_2)$ is uniform on the unit square (independence). $\{S > C\}$ for $1\le C\le2$ is the corner triangle $\{x_1 + x_2 > C\}$ with legs $2 - C$, so
$$P_0(S > C) = \frac{(2 - C)^2}{2}.$$
(Equivalently $f_S(s) = 2 - s$ on $[1,2]$ and $\int_C^2(2 - s)\dd s = (2-C)^2/2$.) Since we need a probability $0.05 < 1/2$, $C$ is in $[1,2]$. Solve
$$\frac{(2 - C)^2}{2} = 0.05\iff 2 - C = \sqrt{0.1}\iff C = 2 - \sqrt{0.1}\approx1.6838.$$`,
    src: 'HW11 B1(a) (solution written for this app)' },
  { k: 'B1b', topic: '10.1', lvl: 3, q: R`Same setting, $C = 2 - \sqrt{0.1}$. (b) Calculate the power functions $\beta_1(\theta)$ of $\phi_1$ and $\beta_2(\theta)$ of $\phi_2$ for $\theta\ge0$ (piecewise in $\theta$). Then give $\beta_1(0.3)$ and $\beta_2(0.3)$.`,
    h: [R`$\phi_1$: $X_1\sim\Unif(\theta,\theta + 1)$, so $P_\theta(X_1 > 0.95)$ is the length of $(0.95,\theta + 1)\cap(\theta,\theta + 1)$.`, R`$\phi_2$: $X_i = \theta + U_i$ with $U_i\iid\Unif(0,1)$, so $S = 2\theta + T$ with $T = U_1 + U_2$ triangular on $[0,2]$. $\beta_2(\theta) = P(T > C - 2\theta)$.`, R`Triangular tail: $P(T > t) = 1 - t^2/2$ for $0\le t\le1$ and $(2 - t)^2/2$ for $1\le t\le2$. Find which case $t = C - 2\theta$ is in.`],
    a: [[R`$\beta_1(0.3)$`, '0.35'], [R`$\beta_2(0.3)$`, '(sqrt(0.1)+0.6)^2/2']],
    s: R`**$\phi_1$.** $P_\theta(X_1 > 0.95)$ with $X_1\sim\Unif(\theta,\theta+1)$ (density 1):
$$\beta_1(\theta) = \begin{cases}\theta + 1 - 0.95 = \theta + 0.05, & 0\le\theta\le0.95,\\ 1, & \theta > 0.95.\end{cases}$$
(For $\theta\le-0.05$ it would be 0, but only $\theta\ge0$ matters here.)

**$\phi_2$.** Write $X_i = \theta + U_i$, $U_i\iid\Unif(0,1)$ (location family). Then $X_1 + X_2 = 2\theta + T$, $T = U_1 + U_2$ triangular on $[0,2]$, and $\beta_2(\theta) = P(T > C - 2\theta)$ with
$$P(T > t) = \begin{cases}1, & t\le0,\\ 1 - t^2/2, & 0\le t\le1,\\ (2-t)^2/2, & 1\le t\le2,\\ 0, & t\ge2.\end{cases}$$
With $t = C - 2\theta$ and $C = 2 - \sqrt{0.1}$ (so $2 - t = \sqrt{0.1} + 2\theta$):
$$\beta_2(\theta) = \begin{cases}\dfrac{(\sqrt{0.1} + 2\theta)^2}{2}, & 0\le\theta\le\frac{C-1}{2}\approx0.342,\\[2mm] 1 - \dfrac{(C - 2\theta)^2}{2}, & 0.342 < \theta < \frac C2\approx0.842,\\[2mm] 1, & \theta\ge\frac C2\approx0.842.\end{cases}$$
Checks: $\beta_2(0) = 0.1/2 = 0.05$ (the size), and the two middle formulas agree at $\theta = (C-1)/2$ (both $= 1/2$). Monte Carlo with $10^6$ draws per $\theta$ (<code>set.seed(220)</code>) matched both formulas to 3 decimals.

At $\theta = 0.3$: $\beta_1 = 0.35$, $\beta_2 = (0.3162 + 0.6)^2/2 = 0.4197$.`,
    src: 'HW11 B1(b) (solution written for this app, checked by simulation)' },
  { k: 'B1c', topic: '10.1', lvl: 3, q: R`Same setting. (c) Prove or disprove: $\phi_2$ is a more powerful test than $\phi_1$ (i.e. $\beta_2(\theta)\ge\beta_1(\theta)$ for all $\theta > 0$). Below which $\theta$ is $\phi_1$ strictly more powerful?`,
    h: [R`Compare near $\theta = 0$: both start at 0.05. Which grows faster? Expand $\beta_2(\theta)$ for small $\theta$.`, R`$\beta_2(\theta) = 0.05 + 2\sqrt{0.1}\,\theta + 2\theta^2$ and $2\sqrt{0.1}\approx0.632 < 1$.`],
    a: [[R`crossing point $\theta^*$`, '(1-2*sqrt(0.1))/2']],
    s: R`**Disproved: $\phi_2$ is not uniformly more powerful.** Both tests have size 0.05. On $0\le\theta\le0.342$,
$$\beta_2(\theta) - \beta_1(\theta) = \frac{(\sqrt{0.1} + 2\theta)^2}{2} - (\theta + 0.05) = 0.05 + 2\sqrt{0.1}\,\theta + 2\theta^2 - \theta - 0.05 = \theta\big(2\theta - (1 - 2\sqrt{0.1})\big).$$
This is **negative** for $0 < \theta < \theta^* = \frac{1 - 2\sqrt{0.1}}{2}\approx0.184$. Counterexample: $\theta = 0.1$ gives $\beta_1 = 0.15 > \beta_2 = (0.3162 + 0.2)^2/2 = 0.133$.

For $\theta > 0.184$, $\phi_2$ is more powerful (e.g. $\theta = 0.3$: 0.420 vs 0.35; $\theta = 0.5$: 0.766 vs 0.55), and on $[0.842, 0.95)$ it has power 1 while $\phi_1$ does not; for $\theta\ge0.95$ both are 1.

**Intuition.** Close to $H_0$, $\phi_2$ spends its 5% on the corner where *both* observations are large, which only becomes likely once $2\theta$ is noticeable; $\phi_1$ gains power linearly in $\theta$. Neither test dominates, so "more powerful" fails as a uniform statement.`,
    src: 'HW11 B1(c) (solution written for this app, checked by simulation)' },
  { k: 'B1d', topic: '10.1', lvl: 4, q: R`Same setting. (d) Construct a test with the same size 0.05 that is more powerful than $\phi_2$ (power $\ge\beta_2(\theta)$ for every $\theta > 0$, strictly larger for some). Use the order statistics $X_{(1)} = \min$, $X_{(2)} = \max$. Give the constant $k$ in "reject if $X_{(2)} > 1$ or $X_{(1)} > k$".`,
    h: [R`Under $H_0$ the support is $(0,1)$: observing $X_{(2)} > 1$ is impossible under $H_0$, so rejecting then costs no size.`, R`Size of the new test: $P_0(X_{(1)} > k) = P_0(X_1 > k)P_0(X_2 > k) = (1-k)^2$.`, R`Power for $\theta\le k$: $1 - P_\theta(X_{(2)}\le1, X_{(1)}\le k)$; use $P(X_{(2)}\le1) = (1-\theta)^2$ and $P(X_{(1)} > k, X_{(2)}\le1) = (1-k)^2$.`],
    a: [[R`$k$`, '1-sqrt(0.05)']],
    s: R`**Free power from the support.** Under $H_0$ ($\theta = 0$) both observations lie in $(0,1)$, so $P_0(X_{(2)} > 1) = 0$. Any test can add "or $X_{(2)} > 1$" to its rejection region without changing its size, and this can only increase power. E.g. $\phi_3$: reject if $X_1 + X_2 > C$ or $X_{(2)} > 1$ already has size 0.05 and $\beta_3\ge\beta_2$, with strict inequality for $0 < \theta < C - 1\approx0.684$ (there $P_\theta(X_{(2)} > 1,\ X_1 + X_2\le C) > 0$).

**The standard better test** $\phi_4$: reject $H_0$ if $X_{(2)} > 1$ **or** $X_{(1)} > k$.

*Size.* $P_0(X_{(2)} > 1) = 0$, and by independence $P_0(X_{(1)} > k) = P_0(X_1 > k)P_0(X_2 > k) = (1 - k)^2$. Set $(1-k)^2 = 0.05$: $k = 1 - \sqrt{0.05}\approx0.776$.

*Power.* For $\theta\ge k$: $X_{(1)} > \theta\ge k$ a.s., so $\beta_4(\theta) = 1$. For $0\le\theta < k$, $\phi_4$ does **not** reject iff $X_{(2)}\le1$ and $X_{(1)}\le k$:
$$P_\theta(\text{accept}) = P_\theta(X_{(2)}\le1) - P_\theta(X_{(1)} > k,\ X_{(2)}\le1) = (1-\theta)^2 - (1-k)^2,$$
using $P_\theta(X_{(2)}\le1) = P_\theta(X_1\le1)^2 = (1-\theta)^2$ and $P_\theta(k < X_1, X_2\le1) = (1-k)^2$. So
$$\beta_4(\theta) = \begin{cases}1 - (1-\theta)^2 + 0.05, & 0\le\theta < k,\\ 1, & \theta\ge k.\end{cases}$$
*Comparison with $\phi_2$.*
<ul><li>$0\le\theta\le\frac{C-1}{2}$: $\beta_4 - \beta_2 = (0.05 + 2\theta - \theta^2) - (0.05 + 2\sqrt{0.1}\,\theta + 2\theta^2) = \theta\big(2(1 - \sqrt{0.1}) - 3\theta\big) > 0$ for $0 < \theta < 0.456$, which covers this range.</li>
<li>$\frac{C-1}{2} < \theta < k$: $g(\theta) = \beta_4 - \beta_2 = 0.05 - (1-\theta)^2 + \frac{(C - 2\theta)^2}{2}$. For $\theta\le C - 1$ the accept regions of $\phi_3$ and $\phi_4$ coincide (both are the unit-square part minus the corner of area 0.05), and $\phi_3$ beats $\phi_2$ there; at $\theta = C - 1$, $g = 0.05 - (2-C)^2 + (2-C)^2/2 = 0$, and $g'(\theta) = 2(1 - \theta) - 2(C - 2\theta) = 2(\theta - (C-1)) > 0$ beyond, so $g\ge0$.</li>
<li>$\theta\ge k$: $\beta_4 = 1\ge\beta_2$, with strict inequality on $[k, C/2)$.</li></ul>
So $\beta_4(\theta)\ge\beta_2(\theta)$ for all $\theta\ge0$, with equality at $\theta = 0$ (same size) and strict inequality for most $\theta > 0$ (e.g. $\theta = 0.1$: 0.240 vs 0.133; $\theta = 0.5$: 0.800 vs 0.766). $\phi_4$ also beats $\phi_1$ everywhere ($1 - (1-\theta)^2 + 0.05 = 0.05 + 2\theta - \theta^2\ge0.05 + \theta$ for $\theta\le1$). Monte Carlo ($10^6$ draws, <code>set.seed(220)</code>) confirmed size $0.050$ and the power values above.

**Why it works.** For a uniform location family the sufficient statistic is $(X_{(1)}, X_{(2)})$, not the sum: $X_{(1)}$ large is evidence of a large $\theta$, and $X_{(2)} > 1$ is *proof* that $\theta > 0$.`,
    src: 'HW11 B1(d) (solution written for this app, checked by simulation)' },

  // ───────────── B2 ─────────────
  { k: 'B2', topic: '10.6', lvl: 3, q: R`(Textbook 10.11.14) $X_1,\dots,X_n\iid N(\mu,\sigma^2)$ with $\mu$ **known**. Construct the likelihood ratio test for $H_0:\sigma = \sigma_0$ vs $H_1:\sigma\ne\sigma_0$ and compare it with the Wald test. Enter $\lambda = 2\log\frac{L(\hat\sigma)}{L(\sigma_0)}$ in terms of <code>u</code> $= \hat\sigma^2/\sigma_0^2$ and <code>n</code>.`,
    h: [R`$\ell(\sigma) = -n\log\sigma - \frac{\sum(X_i - \mu)^2}{2\sigma^2}$ (+ const). The MLE is $\hat\sigma^2 = \frac1n\sum(X_i - \mu)^2$.`, R`$\lambda$ is a function of $u = \hat\sigma^2/\sigma_0^2$ only, of the form $n(u - 1 - \log u)$: convex with minimum at $u = 1$.`, R`Exact null distribution: $n u = \sum(X_i - \mu)^2/\sigma_0^2\sim\chi^2_n$. Wald: $I(\sigma) = 2/\sigma^2$ per observation.`],
    a: [[R`$\lambda$`, 'n*(u-1-log(u))', { u: [0.2, 4], n: [2, 50, 'int'] }]],
    s: R`**Likelihood.** With $\mu$ known and $T = \frac1n\sum_{i=1}^n(X_i - \mu)^2$,
$$\ell(\sigma) = -n\log\sigma - \frac{nT}{2\sigma^2}\ (+\text{const}),\qquad\ell'(\sigma) = -\frac n\sigma + \frac{nT}{\sigma^3} = 0\iff\hat\sigma^2 = T.$$
**LRT statistic.** $\Theta_0 = \{\sigma_0\}$, so
$$\lambda = 2\big(\ell(\hat\sigma) - \ell(\sigma_0)\big) = 2\left(-\frac n2\log T - \frac n2 + \frac n2\log\sigma_0^2 + \frac{nT}{2\sigma_0^2}\right) = n\big(u - 1 - \log u\big),\quad u = \frac{\hat\sigma^2}{\sigma_0^2}.$$
($\Lambda = e^{-\lambda/2} = \big(u e^{1-u}\big)^{n/2}$.) The function $u\mapsto u - 1 - \log u$ is convex, $=0$ at $u = 1$ and $\to\infty$ as $u\to0$ or $\infty$. So "$\lambda$ large" means
$$\text{reject } H_0 \iff \hat\sigma^2/\sigma_0^2 < c_1\ \text{ or }\ \hat\sigma^2/\sigma_0^2 > c_2,\qquad c_1 - \log c_1 = c_2 - \log c_2.$$
**Size $\alpha$.** Under $H_0$, $\frac{n\hat\sigma^2}{\sigma_0^2} = \sum\left(\frac{X_i - \mu}{\sigma_0}\right)^2\sim\chi^2_n$ (sum of $n$ squared independent $N(0,1)$). The exact LRT picks $c_1 < 1 < c_2$ with $P(\chi^2_n < nc_1) + P(\chi^2_n > nc_2) = \alpha$ and the equal-$\lambda$ condition (solve numerically; e.g. $n = 10$, $\alpha = 0.05$: $c_1 = 0.352$, $c_2 = 2.173$). In practice: (i) the equal-tail version, reject if $n\hat\sigma^2/\sigma_0^2 < \chi^2_{n,1-\alpha/2}$ or $> \chi^2_{n,\alpha/2}$ (upper-quantile notation), close to the LRT; or (ii) the large-sample version (Theorem 10.22, $\dim\Theta - \dim\Theta_0 = 1$): reject if $\lambda > \chi^2_{1,\alpha}$.

**Wald test.** $\hat\sigma = \sqrt T$. Fisher information per observation for $\sigma$: $\log f = -\log\sigma - \frac{(x-\mu)^2}{2\sigma^2}$, $\frac{\partial^2}{\partial\sigma^2}\log f = \frac1{\sigma^2} - \frac{3(x-\mu)^2}{\sigma^4}$, so $I(\sigma) = -\frac1{\sigma^2} + \frac3{\sigma^2} = \frac2{\sigma^2}$ and $\widehat{\operatorname{se}} = \frac{\hat\sigma}{\sqrt{2n}}$. Reject if
$$|W| = \left|\frac{\hat\sigma - \sigma_0}{\hat\sigma/\sqrt{2n}}\right| = \sqrt{2n}\,\Big|1 - \frac{\sigma_0}{\hat\sigma}\Big| > z_{\alpha/2}.$$
**Comparison.**
<ul><li>Both reject when $\hat\sigma$ is far from $\sigma_0$; both have asymptotic size $\alpha$ and are asymptotically equivalent: with $u - 1\approx\frac{2(\hat\sigma - \sigma_0)}{\sigma_0}$, $\lambda\approx\frac n2(u-1)^2\approx\frac{2n(\hat\sigma - \sigma_0)^2}{\sigma_0^2}\approx W^2$ (see C1).</li>
<li>The LRT has an **exact** version (via $\chi^2_n$), is not symmetric in $\hat\sigma - \sigma_0$ (respects $\sigma > 0$ and the skewness of $\chi^2_n$), and gives the same test whether you parametrize by $\sigma$ or $\sigma^2$. The Wald test uses a symmetric Normal approximation and depends on the parametrization.</li>
<li>Small samples: simulation with $n = 10$ (200,000 reps, <code>set.seed(220)</code>): Wald size $\approx0.098$ (nearly double the nominal 0.05), asymptotic LRT $\approx0.054$, exact/equal-tail $\chi^2$ test $0.050$.</li></ul>`,
    src: 'HW11 B2 (Wasserman 10.11.14; solution written for this app, checked by simulation)' },

  // ───────────── B3 ─────────────
  { k: 'B3a', topic: '10.6', lvl: 3, q: R`$X_1,\dots,X_n$ iid with density $f(x\mid a,\theta) = \frac1\theta e^{-(x - a)/\theta}$, $x > a$ (exponential on $(a,\infty)$, scale $\theta$). (a) $\theta$ known. Find a size-$\alpha$ LRT of $H_0: a\le a_0$ vs $H_1: a > a_0$. It rejects when $X_{(1)} > a_0 + k$; enter $k$ with <code>t</code> $=\theta$, <code>n</code>, <code>alpha</code>.`,
    h: [R`$L(a) = \theta^{-n}e^{-\sum(x_i - a)/\theta}\,\1\{x_{(1)}\ge a\}$: increasing in $a$ up to $x_{(1)}$, then 0. So $\hat a = x_{(1)}$.`, R`Restricted to $a\le a_0$: if $x_{(1)}\le a_0$ then $\hat a_0 = x_{(1)}$ ($\Lambda = 1$); otherwise $\hat a_0 = a_0$.`, R`$X_{(1)} - a\sim\Exp(\theta/n)$ (min of $n$ iid exponentials). Size = $\sup_{a\le a_0}P_a(X_{(1)} > a_0 + k)$, attained at $a = a_0$.`],
    a: [[R`$k$`, 't*log(1/alpha)/n', { t: [0.5, 5], n: [1, 50, 'int'], alpha: [0.01, 0.2] }]],
    s: R`**Likelihood.** $L(a) = \prod\frac1\theta e^{-(x_i - a)/\theta}\1\{x_i > a\} = \theta^{-n}\exp\!\Big(-\frac{\sum x_i - na}{\theta}\Big)\1\{a\le x_{(1)}\}$ (all $x_i > a$ iff the smallest is). As a function of $a$ it increases (exponent $+na/\theta$) until $a = x_{(1)}$ and is 0 after, so the unrestricted MLE is $\hat a = x_{(1)}$.

**Restricted MLE** over $a\le a_0$: if $x_{(1)}\le a_0$, $x_{(1)}$ is allowed, so $\hat a_0 = x_{(1)}$; if $x_{(1)} > a_0$, $L$ is increasing on $(-\infty, a_0]$, so $\hat a_0 = a_0$. Hence
$$\Lambda(x) = \frac{L(\hat a_0)}{L(\hat a)} = \begin{cases}1, & x_{(1)}\le a_0,\\ \exp\!\Big(-\frac{n(x_{(1)} - a_0)}{\theta}\Big), & x_{(1)} > a_0.\end{cases}$$
$\Lambda$ is non-increasing in $x_{(1)}$, so $\{\Lambda < c\}$ ($c < 1$) $= \{X_{(1)} > a_0 + k\}$ for some $k > 0$.

**Size.** $P_a(X_{(1)} > t) = \prod P_a(X_i > t) = e^{-n(t - a)/\theta}$ for $t\ge a$ (independence), i.e. $X_{(1)} - a\sim\Exp(\theta/n)$. So $\beta(a) = P_a(X_{(1)} > a_0 + k) = e^{-n(a_0 + k - a)/\theta}$, increasing in $a$; the sup over $a\le a_0$ is at $a = a_0$:
$$e^{-nk/\theta} = \alpha\iff k = \frac{\theta\log(1/\alpha)}{n}.$$
**Test:** reject $H_0$ if $X_{(1)} > a_0 + \frac{\theta}{n}\log\frac1\alpha$. (Simulated size at $a = a_0$, $n = 10$: 0.049.)`,
    src: 'HW11 B3(a) (solution written for this app, checked by simulation)' },
  { k: 'B3b', topic: '10.6', lvl: 3, q: R`Same model, $\theta$ known. (b) Find a size-$\alpha$ LRT of $H_0: a = a_0$ vs $H_1: a\ne a_0$. What is the upper cut-off $a_0 + k$, and what happens when $X_{(1)} < a_0$?`,
    h: [R`$\Lambda = L(a_0)/L(x_{(1)})$. What is $L(a_0)$ if $x_{(1)} < a_0$?`, R`$P_{a_0}(X_{(1)} < a_0) = 0$, so that part of the rejection region costs no size.`],
    a: [[R`$k$`, 't*log(1/alpha)/n', { t: [0.5, 5], n: [1, 50, 'int'], alpha: [0.01, 0.2] }]],
    s: R`$\Theta_0 = \{a_0\}$ and $\hat a = x_{(1)}$, so
$$\Lambda = \frac{L(a_0)}{L(x_{(1)})} = \begin{cases}0, & x_{(1)} < a_0\quad(\text{an observation below } a_0 \text{ is impossible under } H_0),\\ \exp\!\Big(-\frac{n(x_{(1)} - a_0)}{\theta}\Big), & x_{(1)}\ge a_0.\end{cases}$$
$\{\Lambda < c\} = \{X_{(1)} < a_0\}\cup\{X_{(1)} > a_0 + k\}$.

**Size.** Under $H_0$, $P_{a_0}(X_{(1)} < a_0) = 0$ and $P_{a_0}(X_{(1)} > a_0 + k) = e^{-nk/\theta}$. So again $k = \frac\theta n\log\frac1\alpha$:
$$\text{reject } H_0\iff X_{(1)} < a_0\ \text{ or }\ X_{(1)} > a_0 + \frac\theta n\log\frac1\alpha.$$
It is the test of (a) plus the "free" region $X_{(1)} < a_0$ that detects $a < a_0$ with certainty-level evidence. (Simulated size 0.049 at $n = 10$.) Note the two-sided test does *not* split $\alpha$ into $\alpha/2$ per side: all of $\alpha$ goes to the upper side, because the lower side has probability 0 under $H_0$.`,
    src: 'HW11 B3(b) (solution written for this app, checked by simulation)' },
  { k: 'B3c', topic: '10.6', lvl: 4, q: R`Same model, now **both $a$ and $\theta$ unknown**. (c) Find a size-$\alpha$ LRT of $H_0: a\le a_0$ vs $H_1: a > a_0$. Show it rejects when $T = \frac{X_{(1)} - a_0}{\bar X - X_{(1)}} > k$ and find $k$ (in <code>n</code>, <code>alpha</code>).`,
    h: [R`Unrestricted MLE: $\hat a = x_{(1)}$, then $\hat\theta = \frac1n\sum(x_i - x_{(1)}) = \bar x - x_{(1)}$; $\sup L = \hat\theta^{-n}e^{-n}$.`, R`Restricted, $x_{(1)} > a_0$: for fixed $a$, $\max_\theta L = (\bar x - a)^{-n}e^{-n}$, increasing in $a$, so $\hat a_0 = a_0$, $\hat\theta_0 = \bar x - a_0$.`, R`At $a = a_0$: $E = n(X_{(1)} - a_0)/\theta\sim\Exp(1)$, $G = \sum(X_i - X_{(1)})/\theta\sim\Gam(n-1,1)$, independent. $P(E > tG) = \E[e^{-tG}]$.`],
    a: [[R`$k$`, 'alpha^(-1/(n-1))-1', { n: [2, 50, 'int'], alpha: [0.01, 0.2] }]],
    s: R`**Unrestricted MLE.** $L(a,\theta) = \theta^{-n}\exp\!\big(-\frac{\sum(x_i - a)}{\theta}\big)\1\{a\le x_{(1)}\}$. For any $\theta$, $L$ increases in $a$ up to $x_{(1)}$, so $\hat a = x_{(1)}$. Then $\ell(\theta) = -n\log\theta - \frac{\sum(x_i - x_{(1)})}{\theta}$ gives $\hat\theta = \frac1n\sum(x_i - x_{(1)}) = \bar x - x_{(1)}$, and $\sup L = \hat\theta^{-n}e^{-n}$.

**Restricted MLE** ($a\le a_0$). If $x_{(1)}\le a_0$ the unrestricted MLE is allowed: $\Lambda = 1$. If $x_{(1)} > a_0$: for fixed $a$, maximizing over $\theta$ gives $\theta(a) = \bar x - a$ and profile likelihood $(\bar x - a)^{-n}e^{-n}$, increasing in $a$, so $\hat a_0 = a_0$, $\hat\theta_0 = \bar x - a_0$. Therefore
$$\Lambda = \left(\frac{\bar x - x_{(1)}}{\bar x - a_0}\right)^n = \left(\frac{1}{1 + T}\right)^n,\qquad T = \frac{x_{(1)} - a_0}{\bar x - x_{(1)}},$$
using $\bar x - a_0 = (\bar x - x_{(1)}) + (x_{(1)} - a_0)$. $\Lambda$ is decreasing in $T$, so the LRT rejects when $T > k$ (for $k > 0$ this forces $x_{(1)} > a_0$).

**Null distribution.** Standard facts for exponential samples: $X_{(1)} - a\sim\Exp(\theta/n)$, and $\sum(X_i - X_{(1)})\sim\Gam(n-1,\theta)$, independent of $X_{(1)}$ (memorylessness: the other $n-1$ excesses over the minimum are iid $\Exp(\theta)$). At $a = a_0$ put $E = \frac{n(X_{(1)} - a_0)}{\theta}\sim\Exp(1)$, $G = \frac{n(\bar X - X_{(1)})}{\theta}\sim\Gam(n-1,1)$, so $T = E/G$ (free of $\theta$) and
$$P(T > t) = P(E > tG) = \E\big[e^{-tG}\big] = (1 + t)^{-(n-1)}\qquad(\text{MGF of }\Gam(n-1,1)\text{ at } -t).$$
**Size.** For $a < a_0$, $X_{(1)} - a_0$ is smaller by $a_0 - a$, so $P_{a,\theta}(T > k)$ is smaller; the sup over $H_0$ is at $a = a_0$ (any $\theta$). Set $(1 + k)^{-(n-1)} = \alpha$:
$$k = \alpha^{-1/(n-1)} - 1,\qquad\text{reject } H_0\iff\frac{X_{(1)} - a_0}{\bar X - X_{(1)}} > \alpha^{-1/(n-1)} - 1.$$
Equivalently $(n-1)T = \frac{2E/2}{2G/(2n-2)}\sim F_{2,\,2n-2}$, reject if $(n-1)T > F_{2,2n-2,\alpha}$. (Simulation, $n = 10$, $\alpha = 0.05$: $k = 0.395$; size 0.050 at $a = a_0$, 0.027 at $a = a_0 - 0.3$.)`,
    src: 'HW11 B3(c) (solution written for this app, checked by simulation)' },
  { k: 'B3d', topic: '10.6', lvl: 4, q: R`Same model, both unknown. (d) Find a size-$\alpha$ LRT of $H_0:\theta = \theta_0$ vs $H_1:\theta\ne\theta_0$. Enter $\Lambda$ in terms of <code>u</code> $=\hat\theta/\theta_0$ (with $\hat\theta = \bar X - X_{(1)}$) and <code>n</code>.`,
    h: [R`Under $H_0$ the MLE of $a$ is still $x_{(1)}$ (for every fixed $\theta$).`, R`$\Lambda = (u e^{1-u})^n$; small when $u$ is far from 1 on either side.`, R`Under $H_0$: $2n\hat\theta/\theta_0 = 2\sum(X_i - X_{(1)})/\theta_0\sim\chi^2_{2(n-1)}$.`],
    a: [[R`$\Lambda$`, '(u*exp(1-u))^n', { u: [0.2, 3], n: [2, 20, 'int'] }]],
    s: R`**Unrestricted:** as in (c), $\hat a = x_{(1)}$, $\hat\theta = \bar x - x_{(1)}$, $\sup L = \hat\theta^{-n}e^{-n}$.

**Restricted** ($\theta = \theta_0$): $L(a,\theta_0)$ is still maximized at $\hat a_0 = x_{(1)}$, giving $\theta_0^{-n}\exp(-n\hat\theta/\theta_0)$. So
$$\Lambda = \frac{\theta_0^{-n}e^{-n\hat\theta/\theta_0}}{\hat\theta^{-n}e^{-n}} = \Big(u\,e^{1-u}\Big)^n,\qquad u = \frac{\hat\theta}{\theta_0},\qquad\lambda = -2\log\Lambda = 2n(u - 1 - \log u).$$
$u e^{1-u}$ increases on $(0,1)$, decreases on $(1,\infty)$, max 1 at $u = 1$. Hence
$$\text{reject } H_0\iff\hat\theta/\theta_0 < c_1\ \text{ or }\ \hat\theta/\theta_0 > c_2,\qquad c_1e^{-c_1} = c_2e^{-c_2},\ c_1 < 1 < c_2.$$
**Size.** Under $H_0$, $\frac{2n\hat\theta}{\theta_0} = \frac{2\sum(X_i - X_{(1)})}{\theta_0}\sim2\,\Gam(n-1,1) = \chi^2_{2(n-1)}$ (scale property: $2\Gam(n-1,1) = \Gam(n-1,2) = \chi^2_{2n-2}$), whatever $a$ is. So choose $c_1, c_2$ with
$$P\big(\chi^2_{2n-2} < 2nc_1\big) + P\big(\chi^2_{2n-2} > 2nc_2\big) = \alpha\quad\text{and}\quad c_1e^{-c_1} = c_2e^{-c_2}$$
(numerically; e.g. $n = 10$, $\alpha = 0.05$: $c_1 = 0.460$, $c_2 = 1.855$, simulated size 0.050). The equal-tail approximation $2n\hat\theta/\theta_0\notin\big[\chi^2_{2n-2,1-\alpha/2},\ \chi^2_{2n-2,\alpha/2}\big]$ is very close.`,
    src: 'HW11 B3(d) (solution written for this app, checked by simulation)' },
  { k: 'B3e', topic: '10.6', lvl: 4, q: R`Same model with $a > 0$, $\theta > 0$ both unknown. (e) Find a size-$\alpha$ LRT of $H_0: a = \theta$ vs $H_1: a\ne\theta$. Enter $\Lambda$ in terms of <code>v</code> $= \frac{\bar X - X_{(1)}}{X_{(1)}}$ and <code>n</code>.`,
    h: [R`Under $H_0$ the likelihood is $L(\theta,\theta) = \theta^{-n}\exp\!\big(n - n\bar x/\theta\big)\1\{\theta\le x_{(1)}\}$. Its unconstrained maximizer $\bar x$ is not allowed.`, R`$\frac{d}{d\theta}\log L(\theta,\theta) = \frac{n(\bar x - \theta)}{\theta^2} > 0$ on $(0, x_{(1)}]$, so $\hat\theta_0 = x_{(1)}$.`, R`Under $H_0$: $X_{(1)} = \theta(1 + E/n)$ and $n(\bar X - X_{(1)}) = \theta G$, so $V = G/(n + E)$ is pivotal.`],
    a: [[R`$\Lambda$`, '(v*exp(1-v))^n', { v: [0.2, 3], n: [2, 20, 'int'] }]],
    s: R`**Unrestricted** (the constraint $a > 0$ is inactive when $x_{(1)} > 0$): $\hat a = x_{(1)}$, $\hat\theta = \bar x - x_{(1)}$, $\sup L = \hat\theta^{-n}e^{-n}$.

**Restricted** ($a = \theta$):
$$L(\theta,\theta) = \theta^{-n}\exp\!\Big(-\frac{\sum(x_i - \theta)}{\theta}\Big)\1\{\theta\le x_{(1)}\} = \theta^{-n}\exp\!\Big(n - \frac{n\bar x}{\theta}\Big)\1\{\theta\le x_{(1)}\}.$$
$\frac{d}{d\theta}\big(-n\log\theta - \frac{n\bar x}\theta\big) = \frac{n(\bar x - \theta)}{\theta^2} > 0$ for $\theta < \bar x$, and $x_{(1)} < \bar x$, so the log-likelihood is increasing on the allowed range $(0, x_{(1)}]$: $\hat\theta_0 = x_{(1)}$, with value $x_{(1)}^{-n}\exp(n - n\bar x/x_{(1)})$.

**Ratio.** With $\bar x/x_{(1)} = 1 + v$, $v = \frac{\bar x - x_{(1)}}{x_{(1)}} = \frac{\hat\theta}{x_{(1)}}$:
$$\Lambda = \left(\frac{\hat\theta}{x_{(1)}}\right)^n\exp\!\big(n - n(1 + v) + n\big) = \Big(v\,e^{1-v}\Big)^n.$$
Same shape as (d): reject $H_0$ iff $V < c_1$ or $V > c_2$ with $c_1e^{-c_1} = c_2e^{-c_2}$.

**Null distribution.** Under $a = \theta$: $X_{(1)} = \theta + \frac\theta nE$ with $E\sim\Exp(1)$, and $n(\bar X - X_{(1)}) = \theta G$ with $G\sim\Gam(n-1,1)$ independent of $E$ (as in (c)). So
$$V = \frac{\bar X - X_{(1)}}{X_{(1)}} = \frac{\theta G/n}{\theta(1 + E/n)} = \frac{G}{n + E},$$
whose distribution does not depend on $\theta$: the test has **exact** size $\alpha$ for every $\theta$ once $c_1, c_2$ solve $P(V < c_1) + P(V > c_2) = \alpha$, $c_1e^{-c_1} = c_2e^{-c_2}$ (computed numerically, e.g. by simulating $G/(n+E)$; $n = 10$, $\alpha = 0.05$: $c_1\approx0.418$, $c_2\approx1.966$; simulated size 0.050 at $\theta = 2$ and $0.049$ at $\theta = 0.5$).

**Remark.** The asymptotic rule $\lambda = 2n(v - 1 - \log v) > \chi^2_{1,\alpha}$ is poor here for small $n$ (simulated size 0.117 at $n = 10$): the support depends on the parameter, so the usual regularity conditions for Theorem 10.22 fail and convergence is slow. Use the exact pivot.`,
    src: 'HW11 B3(e) (solution written for this app, checked by simulation)' },

  // ───────────── C1 ─────────────
  { k: 'C1', topic: '10.6', lvl: 4, q: R`(Textbook 10.11.16) $\theta$ scalar, $H_0:\theta = \theta_0$ vs $H_1:\theta\ne\theta_0$. Let $W$ be the Wald statistic and $\lambda$ the LRT statistic. Show that under $H_0$, $W^2/\lambda\xrightarrow{P}1$. Hint: Taylor-expand $\ell(\theta)$ to show $\lambda\approx\{\sqrt n(\hat\theta - \theta_0)\}^2\{-\frac1n\ell''(\hat\theta)\}$.`,
    h: [R`Expand $\ell(\theta_0)$ around $\hat\theta$ with a Lagrange remainder; the first-order term vanishes by the score equation $\ell'(\hat\theta) = 0$.`, R`$W^2 = \frac{(\hat\theta - \theta_0)^2}{\widehat{\operatorname{se}}^2}$ with $\widehat{\operatorname{se}}^2 = \frac{1}{nI(\hat\theta)}$.`, R`$-\frac1n\ell''(\tilde\theta)\xrightarrow{P}I(\theta_0)$ (LLN plus consistency); $I(\hat\theta)\xrightarrow{P}I(\theta_0)$ (CMT).`],
    s: R`Assume the usual regularity conditions (so the MLE is consistent and asymptotically Normal) and $0 < I(\theta_0) < \infty$. Work under $H_0$.

**Taylor.** Expand $\ell(\theta_0)$ around $\hat\theta$ (Lagrange form, $\tilde\theta$ between $\theta_0$ and $\hat\theta$):
$$\ell(\theta_0) = \ell(\hat\theta) + \underbrace{\ell'(\hat\theta)}_{=0\ \text{(score equation)}}(\theta_0 - \hat\theta) + \tfrac12\ell''(\tilde\theta)(\theta_0 - \hat\theta)^2.$$
So
$$\lambda = 2\big(\ell(\hat\theta) - \ell(\theta_0)\big) = -\ell''(\tilde\theta)(\hat\theta - \theta_0)^2 = \big\{\sqrt n(\hat\theta - \theta_0)\big\}^2\Big\{-\tfrac1n\ell''(\tilde\theta)\Big\}.$$
**Wald.** $\widehat{\operatorname{se}} = 1/\sqrt{nI(\hat\theta)}$, so $W^2 = \big\{\sqrt n(\hat\theta - \theta_0)\big\}^2 I(\hat\theta)$. (If $\widehat{\operatorname{se}}$ uses the observed information, replace $I(\hat\theta)$ by $-\frac1n\ell''(\hat\theta)$; the argument is identical.)

**Ratio.** The factor $\{\sqrt n(\hat\theta - \theta_0)\}^2$ cancels (it is nonzero with probability 1 for continuous data; in any case $W^2 = \lambda\cdot R_n$ with $R_n$ below):
$$\frac{W^2}{\lambda} = \frac{I(\hat\theta)}{-\frac1n\ell''(\tilde\theta)}.$$
<ul><li>Numerator: $\hat\theta\xrightarrow{P}\theta_0$ (consistency of the MLE) and $I$ continuous, so $I(\hat\theta)\xrightarrow{P}I(\theta_0)$ by CMT.</li>
<li>Denominator: $|\tilde\theta - \theta_0|\le|\hat\theta - \theta_0|\xrightarrow{P}0$, so $\tilde\theta\xrightarrow{P}\theta_0$. Also $-\frac1n\ell''(\theta_0) = \frac1n\sum_i\big(-\frac{\partial^2}{\partial\theta^2}\log f(X_i;\theta_0)\big)\xrightarrow{P}I(\theta_0)$ by the LLN; with $\ell''$ continuous in $\theta$ (regularity: dominated third derivative), $-\frac1n\ell''(\tilde\theta) - \big(-\frac1n\ell''(\theta_0)\big)\xrightarrow{P}0$, so $-\frac1n\ell''(\tilde\theta)\xrightarrow{P}I(\theta_0)$.</li></ul>
Since $I(\theta_0) > 0$, the CMT (with $g(x,y) = x/y$, continuous at $(I(\theta_0), I(\theta_0))$) gives
$$\frac{W^2}{\lambda}\xrightarrow{P}\frac{I(\theta_0)}{I(\theta_0)} = 1.\qquad\blacksquare$$
**Consequence.** $W^2\xrightarrow{D}\chi^2_1$ and $\lambda\xrightarrow{D}\chi^2_1$ (Theorem 10.22 with $r - q = 1$), and $|W| > z_{\alpha/2}\iff W^2 > z_{\alpha/2}^2 = \chi^2_{1,\alpha}$: in large samples the two tests make the same decision with probability $\to1$.`,
    src: 'HW11 C1 (Wasserman 10.11.16; solution written for this app)' },

  // ───────────── C2 ─────────────
  { k: 'C2', topic: '10.7', lvl: 3, q: R`$(X_1,Y_1),\dots,(X_n,Y_n)$ iid bivariate Normal $(\mu_X,\mu_Y,\sigma_X^2,\sigma_Y^2,\rho)$; test $H_0:\mu_X = \mu_Y$ vs $H_1:\mu_X\ne\mu_Y$. (a) Show $W_i = X_i - Y_i$ are iid $N(\mu_W,\sigma_W^2)$ and give $\mu_W,\sigma_W^2$. (b) Show the test can use $T_W = \bar W/\sqrt{S_W^2/n}$ and that $T_W\sim t_{n-1}$ under $H_0$ (paired $t$-test). Enter $\sigma_W^2$ with <code>sx</code>, <code>sy</code> (standard deviations) and <code>r</code> $=\rho$.`,
    h: [R`A linear combination of the components of a bivariate Normal vector is Normal.`, R`$\var(X - Y) = \var X + \var Y - 2\cov(X,Y)$, $\cov = \rho\sigma_X\sigma_Y$.`, R`For an iid Normal sample: $\bar W\indep S_W^2$, $\bar W\sim N(\mu_W,\sigma_W^2/n)$, $(n-1)S_W^2/\sigma_W^2\sim\chi^2_{n-1}$.`],
    a: [[R`$\sigma_W^2$`, 'sx^2+sy^2-2*r*sx*sy', { sx: [0.5, 3], sy: [0.5, 3], r: [-0.9, 0.9] }]],
    s: R`**(a)** $W_i = (1,-1)\binom{X_i}{Y_i}$ is a linear function of a bivariate Normal vector, hence Normal (a linear map of a multivariate Normal is multivariate Normal). The $W_i$ are functions of the independent pairs $(X_i,Y_i)$, so they are iid. Moments:
$$\mu_W = \E X_i - \E Y_i = \mu_X - \mu_Y,\qquad\sigma_W^2 = \var X_i + \var Y_i - 2\cov(X_i,Y_i) = \sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y.$$
**(b)** $H_0:\mu_X = \mu_Y\iff\mu_W = 0$. So the problem reduces to a one-sample test of the mean of $W_1,\dots,W_n\iid N(\mu_W,\sigma_W^2)$ with $\sigma_W^2$ unknown: reject when $|\bar W|$ is large relative to its estimated standard error $S_W/\sqrt n$, i.e. when $|T_W| > t_{n-1,\alpha/2}$.

**Distribution under $H_0$.** For an iid Normal sample (Theorem on the sample mean and variance):
<ul><li>$\bar W\sim N(\mu_W,\sigma_W^2/n)$, so under $H_0$, $Z = \frac{\sqrt n\,\bar W}{\sigma_W}\sim N(0,1)$;</li>
<li>$V = \frac{(n-1)S_W^2}{\sigma_W^2}\sim\chi^2_{n-1}$;</li>
<li>$\bar W\indep S_W^2$, hence $Z\indep V$.</li></ul>
Then
$$T_W = \frac{\bar W}{\sqrt{S_W^2/n}} = \frac{\sqrt n\bar W/\sigma_W}{\sqrt{S_W^2/\sigma_W^2}} = \frac{Z}{\sqrt{V/(n-1)}}\sim t_{n-1}$$
by the definition of Student's $t$ ($N(0,1)$ over the root of an independent $\chi^2_{n-1}/(n-1)$). The unknown $\sigma_W$ cancels, so $T_W$ is a valid test statistic, and the test "reject if $|T_W| > t_{n-1,\alpha/2}$" has exact size $\alpha$. ∎

**Why pair?** Positive correlation $\rho > 0$ (same subject measured twice) makes $\sigma_W^2 = \sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y$ smaller than $\sigma_X^2 + \sigma_Y^2$, so the paired test is more powerful than a two-sample test that ignores the pairing (which would also be invalid, since $X_i$ and $Y_i$ are not independent).`,
    src: 'HW11 C2 (solution written for this app)' },

  // ───────────── C3 ─────────────
  { k: 'C3', topic: '10.4', lvl: 4, q: R`$X = (X_1,\dots,X_k)\sim$ Multinomial$(n, p)$, $n$ known. Test $H_0: p = p_0$ vs $H_1: p\ne p_0$. Find the (multivariate) Wald statistic and Rao's score statistic $R_n = s(p_0)^T I_n(p_0)^{-1}s(p_0)$, and compare with Pearson's $\chi^2 = \sum_j\frac{(X_j - np_{0j})^2}{np_{0j}}$. Then compute the three statistics (and the LRT) for Mendel's peas: $X = (315,101,108,32)$, $p_0 = (9,3,3,1)/16$; enter the Wald statistic.`,
    h: [R`Use the $k-1$ free parameters $p_1,\dots,p_{k-1}$, $p_k = 1 - \sum_{j<k}p_j$. Score: $s_j = \frac{X_j}{p_j} - \frac{X_k}{p_k}$.`, R`$I_n(p) = n\big[\operatorname{diag}(1/p_j) + \frac1{p_k}\mathbf 1\mathbf 1^T\big]$, with inverse $\frac1n\big[\operatorname{diag}(p_j) - pp^T\big]$ (check by multiplying).`, R`Wald: $(\hat p - p_0)^TI_n(\hat p)(\hat p - p_0)$ with $\hat p_j = X_j/n$. Use $\sum_{j<k}(\hat p_j - p_{0j}) = -(\hat p_k - p_{0k})$.`],
    a: [[R`Wald (Neyman) statistic for Mendel's data`, '0.48719']],
    s: R`**Setup.** Free parameters $\theta = (p_1,\dots,p_{k-1})$, $p_k = 1 - \sum_{j<k}p_j$. Log-likelihood $\ell(p) = \sum_{j=1}^kX_j\log p_j$ + const.

**Score.** $\frac{\partial\ell}{\partial p_j} = \frac{X_j}{p_j} - \frac{X_k}{p_k}$, $j = 1,\dots,k-1$ (chain rule through $p_k$). The MLE is $\hat p_j = X_j/n$.

**Fisher information.** $-\frac{\partial^2\ell}{\partial p_j\partial p_l} = \frac{X_j}{p_j^2}\1\{j = l\} + \frac{X_k}{p_k^2}$; taking expectations ($\E X_j = np_j$):
$$I_n(p) = n\Big[D^{-1} + \tfrac1{p_k}\mathbf 1\mathbf 1^T\Big],\quad D = \operatorname{diag}(p_1,\dots,p_{k-1}),\qquad I_n(p)^{-1} = \tfrac1n\big[D - pp^T\big]$$
(check: $(D^{-1} + \frac1{p_k}\mathbf 1\mathbf 1^T)(D - pp^T) = I - \mathbf 1p^T + \frac1{p_k}\mathbf 1p^T - \frac{1 - p_k}{p_k}\mathbf 1p^T = I$, using $\mathbf 1^Tp = 1 - p_k$). Note $I_n^{-1}$ is the covariance matrix of $\hat p$, as it should be.

**Wald statistic.** $W = (\hat p - p_0)^TI_n(\hat p)(\hat p - p_0)$ over the first $k-1$ coordinates:
$$W = n\Big[\sum_{j<k}\frac{(\hat p_j - p_{0j})^2}{\hat p_j} + \frac{\big(\sum_{j<k}(\hat p_j - p_{0j})\big)^2}{\hat p_k}\Big] = n\sum_{j=1}^k\frac{(\hat p_j - p_{0j})^2}{\hat p_j} = \sum_{j=1}^k\frac{(X_j - np_{0j})^2}{X_j},$$
since $\sum_{j<k}(\hat p_j - p_{0j}) = -(\hat p_k - p_{0k})$. This is **Neyman's modified $\chi^2$**: observed counts in the denominator.

**Score statistic.** Put $d_j = X_j/p_{0j}$ ($j = 1..k$), $s_j = d_j - d_k$, $A = \sum_{j=1}^kX_j^2/p_{0j}$. With $I_n^{-1} = \frac1n(D - pp^T)$ at $p_0$:
$$s^TDs = \sum_{j<k}p_{0j}(d_j - d_k)^2 = (A - X_kd_k) - 2d_k(n - X_k) + d_k^2(1 - p_{0k}) = A - 2nd_k + d_k^2,$$
$$p_0^Ts = \sum_{j<k}p_{0j}d_j - d_k(1 - p_{0k}) = (n - X_k) - d_k + X_k = n - d_k.$$
(using $\sum_{j<k}p_{0j}d_j = \sum_{j<k}X_j = n - X_k$ and $p_{0k}d_k = X_k$.) Hence
$$R_n = \frac1n\Big[s^TDs - (p_0^Ts)^2\Big] = \frac1n\Big[A - 2nd_k + d_k^2 - n^2 + 2nd_k - d_k^2\Big] = \frac{A}{n} - n = \sum_{j=1}^k\frac{X_j^2}{np_{0j}} - n = \sum_{j=1}^k\frac{(X_j - np_{0j})^2}{np_{0j}},$$
the last step by expanding the square and using $\sum X_j = n$, $\sum p_{0j} = 1$. **Rao's score test is exactly Pearson's $\chi^2$ test.**

**Comments.**
<ul><li>All three (Wald, score = Pearson, LRT $= 2\sum X_j\log\frac{X_j}{np_{0j}}$) are asymptotically $\chi^2_{k-1}$ under $H_0$ ($k - 1$ free parameters, none under $H_0$), and are asymptotically equivalent: reject when the statistic exceeds $\chi^2_{k-1,\alpha}$.</li>
<li>Score/Pearson needs only $p_0$ (no MLE), divides by the **expected** counts $np_{0j}$, and is always defined. Wald evaluates the information at $\hat p$, divides by the **observed** counts, and breaks down if some $X_j = 0$ (division by zero); it is also less reliable for small counts.</li>
<li>Mendel ($n = 556$, expected $312.75, 104.25, 104.25, 34.75$): Pearson $= 0.470$, Wald $= 0.487$, LRT $= 0.475$, all far below $\chi^2_{3,0.05} = 7.81$ (Pearson p-value 0.93): no evidence against Mendel's 9:3:3:1 law.</li></ul>`,
    src: 'HW11 C3 (solution written for this app)' },
]);
