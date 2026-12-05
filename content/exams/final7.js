EXAM({ id: 'final7', title: 'Final Mock 7 (midterm style)', summary: 'Original mock final written like the instructor\'s midterms (4 exercises, every part 10 points, 140 in total): a Uniform–Binomial mixture (iterated variance, the Beta integral, Bayes for densities); the plug-in variance (bias, consistency, asymptotic normality, exact bootstrap bias); Poisson counts with exposures (MLE, Cramér–Rao, sufficiency, Rao–Blackwell); comparing two exponential means (LRT, Wald, p-values, Bonferroni vs BH).',
  minutes: 180, original: true,
  intro: R`Original mock final in the style of the instructor's midterms. **180 minutes assumed** (the length of the final has not been announced), three double-sided A4 handwritten sheets, simple calculator. **4 exercises, 140 points, every part 10 points**, as on the midterms. Slightly heavier on the material taught after Midterm 2 (end of Chapter 9 and Chapter 10). Justify every step ("by independence", "by the LLN", "by the CMT", "score equation", "by Wilks' theorem", ...). Questions should be answered in order, starting each exercise on a new page.

Useful values: $\Phi(1.96) = 0.975$, $\Phi(2.33) = 0.9901$, $\Phi(2.34) = 0.9904$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point), and if $V\sim\chi^2_1$ then $P(V>v) = 2\Phi(-\sqrt v)$. Also $\log1.6 = 0.4700$, $\log0.8 = -0.2231$.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 30, intro: R`(Suggested time: about 35 min.) A coin has an unknown probability of heads $P$, which is itself random with $P\sim\Unif(0,1)$. Given $P = p$, the coin is tossed $n$ times independently, and $X$ denotes the number of heads, so that
$$X\mid P = p\ \sim\ \Bin(n, p).$$`, parts: [
    { k: 'a', pts: 10, topic: '3.6', q: R`Use the law of iterated expectation to derive $\E(X)$, and the law of total variance to show that
$$\var(X) = \frac{n(n+2)}{12}.$$
Compare with the variance of a $\Bin(n, 1/2)$ random variable and comment.`,
      h: [R`$\E(X\mid P) = nP$ and $\var(X\mid P) = nP(1-P)$.`, R`$\var(X) = \E\{\var(X\mid P)\} + \var\{\E(X\mid P)\}$. For $P\sim\Unif(0,1)$: $\E(P) = 1/2$, $\E(P^2) = 1/3$, $\var(P) = 1/12$.`],
      a: [[R`$\E(X)$ (use n)`, 'n/2', { n: [1, 40, 'int'] }], [R`$\var(X)$ (use n)`, 'n*(n+2)/12', { n: [1, 40, 'int'] }]],
      s: R`**Mean.** Given $P$, $X\sim\Bin(n,P)$, so $\E(X\mid P) = nP$. By the **law of iterated expectation**,
$$\E(X) = \E\{\E(X\mid P)\} = n\E(P) = \frac n2.$$
**Variance.** $\var(X\mid P) = nP(1-P)$. By the **law of total variance**,
$$\var(X) = \E\{\var(X\mid P)\} + \var\{\E(X\mid P)\} = n\{\E(P) - \E(P^2)\} + n^2\var(P) = n\left(\frac12 - \frac13\right) + \frac{n^2}{12} = \frac n6 + \frac{n^2}{12} = \frac{n(n+2)}{12}.$$
**Comparison.** A $\Bin(n,1/2)$ has the same mean $n/2$ but variance $n/4$. Since $\frac{n(n+2)}{12}\ge\frac n4\iff n\ge1$ (equality only for $n = 1$), the mixture is **more variable**: the first term $n/6$ is the binomial noise averaged over $P$, and the extra term $n^2/12$ comes from not knowing $P$. It grows like $n^2$, so for large $n$ it dominates.` },
    { k: 'b', pts: 10, topic: '1.6', q: R`Show that the marginal distribution of $X$ is uniform on $\{0, 1,\dots,n\}$:
$$P(X = k) = \frac1{n+1},\qquad k = 0,1,\dots,n.$$
Check that this agrees with (a).
<br>*Hint:* You may use without proof that, for non-negative integers $a, b$, $\displaystyle\int_0^1p^a(1-p)^b\dd p = \frac{a!\,b!}{(a+b+1)!}$.`,
      h: [R`Law of total probability with a continuous conditioning variable: $P(X = k) = \int_0^1P(X = k\mid P = p)f_P(p)\dd p$, and $f_P(p) = 1$ on $(0,1)$.`],
      a: [[R`$P(X = k)$ for $n = 9$`, '1/10']],
      s: R`By the **law of total probability** (conditioning on the continuous variable $P$, with $f_P(p) = 1$ on $(0,1)$),
$$P(X = k) = \int_0^1P(X = k\mid P = p)\,f_P(p)\dd p = \int_0^1\binom nk p^k(1-p)^{n-k}\dd p = \binom nk\frac{k!\,(n-k)!}{(n+1)!},$$
using the hint with $a = k$, $b = n - k$. Since $\binom nk = \frac{n!}{k!(n-k)!}$,
$$P(X = k) = \frac{n!}{(n+1)!} = \frac1{n+1},\qquad k = 0,\dots,n.$$
So $X$ is **discrete uniform** on $\{0,\dots,n\}$: every number of heads is equally likely.

**Check with (a).** The discrete uniform on $\{0,\dots,n\}$ has mean $\frac n2$ and variance $\frac{(n+1)^2 - 1}{12} = \frac{n(n+2)}{12}$, as found in (a).` },
    { k: 'c', pts: 10, topic: '2.8', q: R`Derive the conditional density of $P$ given $X = k$, and identify it as a known distribution. Deduce $\E(P\mid X = k)$. If $n = 10$ tosses give $k = 7$ heads, compare $\E(P\mid X = 7)$ with the proportion $7/10$ and comment.`,
      h: [R`Bayes' theorem for densities: $f_{P\mid X}(p\mid k) = \dfrac{P(X = k\mid P = p)\,f_P(p)}{P(X = k)}$, with the denominator from (b).`, R`$\Bet(\alpha,\beta)$ has mean $\frac\alpha{\alpha+\beta}$.`],
      a: [[R`$\E(P\mid X = k)$ (use k, n)`, '(k+1)/(n+2)', { k: [0, 5, 'int'], n: [6, 30, 'int'] }], [R`$P\mid X = k\sim$`, { choice: ['Beta(k + 1, n − k + 1)', 'Beta(k, n − k)', 'Bin(n, k/n)', 'Unif(0, 1)'], v: 0 }], [R`$\E(P\mid X = 7)$, $n = 10$`, '2/3']],
      s: R`By **Bayes' theorem** for densities and (b), for $p\in(0,1)$,
$$f_{P\mid X}(p\mid k) = \frac{P(X = k\mid P = p)\,f_P(p)}{P(X = k)} = \frac{\binom nk p^k(1-p)^{n-k}\cdot1}{1/(n+1)} = \frac{(n+1)!}{k!\,(n-k)!}\,p^k(1-p)^{n-k}.$$
This is the $\Bet(k+1,\ n-k+1)$ density (its constant is $\frac{\Gamma(n+2)}{\Gamma(k+1)\Gamma(n-k+1)} = \frac{(n+1)!}{k!(n-k)!}$). Hence
$$\E(P\mid X = k) = \frac{k+1}{(k+1) + (n-k+1)} = \frac{k+1}{n+2}.$$
**Numbers.** $n = 10$, $k = 7$: $\E(P\mid X = 7) = \frac8{12} = \frac23\approx0.667$, versus $\frac7{10} = 0.7$. The conditional mean is **pulled towards $1/2$**, the mean of the uniform prior: it is as if we had seen one extra head and one extra tail. The pull vanishes as $n\to\infty$ (Laplace's "rule of succession").` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 30, intro: R`(Suggested time: about 35 min.) Let $X_1,\dots,X_n$ be iid with unknown CDF $F$, mean $\mu$, variance $\sigma^2\in(0,\infty)$ and central fourth moment $\mu_4 = \E\{(X_1-\mu)^4\}<\infty$. The **plug-in** estimator of $\sigma^2$ is
$$\hat\sigma_n^2 = \frac1n\sum_{i=1}^n(X_i - \bar X_n)^2 = \frac1n\sum_{i=1}^nX_i^2 - \bar X_n^2,\qquad\bar X_n = \frac1n\sum_{i=1}^nX_i.$$`, parts: [
    { k: 'a', pts: 10, topic: '5.2', q: R`Show that $\E(\hat\sigma_n^2) = \frac{n-1}n\sigma^2$ and give the bias of $\hat\sigma_n^2$. Then show that $\hat\sigma_n^2\xrightarrow{P}\sigma^2$, stating the theorems you use and their assumptions.`,
      h: [R`$\E(X_i^2) = \sigma^2 + \mu^2$ and $\E(\bar X_n^2) = \frac{\sigma^2}n + \mu^2$.`, R`For consistency: LLN for the $X_i$ and for the $X_i^2$ separately, then the CMT with $g(a,b) = b - a^2$.`],
      a: [[R`bias of $\hat\sigma_n^2$ (use sigma, n)`, '-sigma^2/n', { sigma: [0.2, 3], n: [2, 50, 'int'] }]],
      s: R`**Expectation.** By **linearity**, $\E\left(\frac1n\sum_iX_i^2\right) = \E(X_1^2) = \sigma^2 + \mu^2$. By **independence**, $\var(\bar X_n) = \sigma^2/n$, so $\E(\bar X_n^2) = \var(\bar X_n) + \{\E(\bar X_n)\}^2 = \frac{\sigma^2}n + \mu^2$. Hence
$$\E(\hat\sigma_n^2) = \sigma^2 + \mu^2 - \frac{\sigma^2}n - \mu^2 = \frac{n-1}n\sigma^2,\qquad\operatorname{bias}(\hat\sigma_n^2) = -\frac{\sigma^2}n.$$
**Consistency.** **Law of Large Numbers** (iid, finite mean): since $\E|X_1|<\infty$, $\bar X_n\xrightarrow{P}\mu$; since $\E(X_1^2) = \sigma^2 + \mu^2<\infty$, also $\frac1n\sum_iX_i^2\xrightarrow{P}\sigma^2 + \mu^2$ (LLN applied to the iid variables $X_i^2$). The map $g(a,b) = b - a^2$ is continuous, so by the **Continuous Mapping Theorem**
$$\hat\sigma_n^2 = g\left(\bar X_n, \tfrac1n\textstyle\sum_iX_i^2\right)\xrightarrow{P}g(\mu, \sigma^2 + \mu^2) = \sigma^2 + \mu^2 - \mu^2 = \sigma^2.$$
(The bias $-\sigma^2/n\to0$, so the estimator is biased but consistent.)` },
    { k: 'b', pts: 10, topic: '5.4', q: R`Show that
$$\sqrt n\,(\hat\sigma_n^2 - \sigma^2)\xrightarrow{D}N\big(0,\ \mu_4 - \sigma^4\big).$$
Deduce the limit when the $X_i$ are $N(\mu,\sigma^2)$.
<br>*Hint:* With $Y_i = X_i - \mu$, write $\hat\sigma_n^2 = \frac1n\sum_{i=1}^nY_i^2 - \bar Y_n^2$, and show that $\sqrt n\,\bar Y_n^2\xrightarrow{P}0$. For $N(0,\sigma^2)$, $\E(Y^4) = 3\sigma^4$.`,
      h: [R`CLT for the iid variables $Y_i^2$: mean $\sigma^2$, variance $\E(Y^4) - \sigma^4 = \mu_4 - \sigma^4$.`, R`$\sqrt n\,\bar Y_n^2 = \big(\sqrt n\,\bar Y_n\big)\cdot\bar Y_n$: the first factor converges in distribution (CLT), the second in probability to 0 (LLN). Slutsky.`],
      a: [[R`asymptotic variance for normal data (use sigma)`, '2*sigma^4', { sigma: [0.2, 3] }]],
      s: R`**Rewrite.** $\hat\sigma_n^2$ does not change if every $X_i$ is shifted by $\mu$, so with $Y_i = X_i - \mu$ (iid, mean 0, variance $\sigma^2$, $\E Y^4 = \mu_4$),
$$\sqrt n(\hat\sigma_n^2 - \sigma^2) = \underbrace{\sqrt n\left(\frac1n\sum_{i=1}^nY_i^2 - \sigma^2\right)}_{A_n} - \underbrace{\sqrt n\,\bar Y_n^2}_{B_n}.$$
**First term.** The $Y_i^2$ are iid with mean $\sigma^2$ and finite variance $\var(Y_1^2) = \E(Y_1^4) - \{\E(Y_1^2)\}^2 = \mu_4 - \sigma^4$. By the **CLT**, $A_n\xrightarrow{D}N(0, \mu_4 - \sigma^4)$.

**Second term.** $B_n = \big(\sqrt n\,\bar Y_n\big)\cdot\bar Y_n$. By the **CLT**, $\sqrt n\,\bar Y_n\xrightarrow{D}N(0,\sigma^2)$, and by the **LLN**, $\bar Y_n\xrightarrow{P}0$. By **Slutsky**, $B_n\xrightarrow{D}N(0,\sigma^2)\cdot0 = 0$, and convergence in distribution to a constant implies $B_n\xrightarrow{P}0$.

**Combine** (**Slutsky** again): $\sqrt n(\hat\sigma_n^2 - \sigma^2) = A_n - B_n\xrightarrow{D}N(0, \mu_4 - \sigma^4)$. ∎

**Normal data.** $\mu_4 = 3\sigma^4$, so $\sqrt n(\hat\sigma_n^2 - \sigma^2)\xrightarrow{D}N(0, 2\sigma^4)$. For heavy-tailed data $\mu_4$ is much larger, and the sample variance is much less precise.` },
    { k: 'c', pts: 10, topic: '8.1', q: R`Let $X_1^*,\dots,X_n^*$ be a nonparametric bootstrap sample drawn with replacement from $X_1,\dots,X_n$, and $\hat\sigma_n^{2*} = \frac1n\sum_{i=1}^n(X_i^* - \bar X_n^*)^2$. Show that, conditional on the data,
$$\E^*(\hat\sigma_n^{2*}) = \frac{n-1}n\,\hat\sigma_n^2.$$
Deduce the bootstrap bias estimate $\hat b$ (no simulation needed) and the exact bias of the bias-corrected estimator $\hat\sigma_n^2 - \hat b$. Is it better than $\hat\sigma_n^2$?`,
      h: [R`Conditional on the data, the $X_i^*$ are iid from $\hat F_n$. What are the mean and the variance of $\hat F_n$? Apply (a) with $F$ replaced by $\hat F_n$.`],
      a: [[R`$\hat b$ (use s2 $=\hat\sigma_n^2$, n)`, '-s2/n', { s2: [0.1, 5], n: [2, 50, 'int'] }], [R`exact bias of $\hat\sigma_n^2 - \hat b$ (use sigma, n)`, '-sigma^2/n^2', { sigma: [0.2, 3], n: [2, 50, 'int'] }]],
      s: R`Conditional on $X_1,\dots,X_n$, the bootstrap draws are **iid from the empirical distribution $\hat F_n$**, which puts mass $1/n$ on each $X_j$. Its mean is $\bar X_n$ and its variance is $\frac1n\sum_j(X_j - \bar X_n)^2 = \hat\sigma_n^2$. Part (a) holds for **any** distribution with finite variance; applied to $\hat F_n$ (variance $\hat\sigma_n^2$) it gives
$$\E^*(\hat\sigma_n^{2*}) = \frac{n-1}n\,\hat\sigma_n^2.$$
**Bootstrap bias estimate.** $\hat b = \E^*(\hat\sigma_n^{2*}) - \hat\sigma_n^2 = -\frac{\hat\sigma_n^2}n$ (the plug-in version of the true bias $-\sigma^2/n$; with $B\to\infty$ resamples the simulated bias converges to it).

**Bias-corrected estimator.** $\hat\sigma_n^2 - \hat b = \frac{n+1}n\hat\sigma_n^2$, and by (a)
$$\E\left(\frac{n+1}n\hat\sigma_n^2\right) = \frac{(n+1)(n-1)}{n^2}\sigma^2 = \left(1 - \frac1{n^2}\right)\sigma^2,\qquad\text{bias} = -\frac{\sigma^2}{n^2}.$$
**Yes, in bias:** it drops from order $1/n$ to order $1/n^2$. It does not remove it completely (that would need the factor $\frac n{n-1}$, i.e. $S_n^2$), because $\hat b$ itself uses the biased $\hat\sigma_n^2$.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 40, intro: R`(Suggested time: about 50 min.) The number of insurance claims in region $i$ is $X_i$, and region $i$ has a known exposure $t_i>0$ (thousands of policy-years). Assume $X_1,\dots,X_n$ are **independent** (but not identically distributed) with
$$X_i\sim\Pois(\lambda t_i),\qquad P(X_i = x) = \frac{(\lambda t_i)^xe^{-\lambda t_i}}{x!},\quad x = 0,1,2,\dots,$$
where $\lambda>0$ is the unknown claim rate. Write $S = \sum_{i=1}^nX_i$ and $T = \sum_{i=1}^nt_i$. Data: $n = 4$ regions with exposures $t = (2, 3, 5, 10)$ and counts $x = (3, 5, 6, 14)$.`, parts: [
    { k: 'a', pts: 10, topic: '9.2', q: R`Write down the log-likelihood and show that the MLE is $\hat\lambda = S/T$. Explain why it is the unique maximizer when $S>0$. What happens if $S = 0$? Compute $\hat\lambda$ for the data.`,
      h: [R`$\ell_n(\lambda) = S\log\lambda - \lambda T + \text{const}$, where the constant collects $\sum x_i\log t_i - \sum\log x_i!$.`, R`Look at $\ell_n''(\lambda)$ when $S>0$; when $S = 0$, $\ell_n(\lambda) = -\lambda T + c$.`],
      a: [[R`$\hat\lambda$ (data)`, '1.4']],
      s: R`**Log-likelihood** (by **independence**):
$$\ell_n(\lambda) = \sum_{i=1}^n\{X_i\log(\lambda t_i) - \lambda t_i - \log X_i!\} = S\log\lambda - \lambda T + \underbrace{\sum_iX_i\log t_i - \sum_i\log X_i!}_{\text{free of }\lambda}.$$
**Score equation:** $\ell_n'(\lambda) = \frac S\lambda - T = 0\iff\lambda = \frac ST$.

**Unique maximizer.** If $S>0$, $\ell_n''(\lambda) = -S/\lambda^2<0$ for all $\lambda>0$: $\ell_n$ is strictly concave, so the stationary point $\hat\lambda = S/T$ is the unique global maximizer. If $S = 0$, $\ell_n(\lambda) = -\lambda T + c$ is strictly decreasing, so the supremum is approached as $\lambda\downarrow0$ and **no maximizer exists in $(0,\infty)$** (the formula gives the boundary value $0$).

**Data.** $S = 3 + 5 + 6 + 14 = 28$, $T = 20$, so $\hat\lambda = 1.4$ claims per thousand policy-years.` },
    { k: 'b', pts: 10, topic: '9.6', q: R`Compute the Fisher information $I_n(\lambda)$ of the sample. Show that $\hat\lambda$ is unbiased and that its variance attains the Cramér–Rao lower bound. What do you conclude?`,
      h: [R`$I_n(\lambda) = -\E\{\ell_n''(\lambda)\} = \E(S)/\lambda^2$, and $S\sim\Pois(\lambda T)$ (sum of independent Poissons).`],
      a: [[R`$I_n(\lambda)$ (use T, lambda)`, 'T/lambda', { T: [1, 50], lambda: [0.2, 5] }], [R`$\var(\hat\lambda)$ (use T, lambda)`, 'lambda/T', { T: [1, 50], lambda: [0.2, 5] }]],
      s: R`**Fisher information.** From (a), $\ell_n''(\lambda) = -S/\lambda^2$. By **independence**, $S = \sum_iX_i\sim\Pois\left(\sum_i\lambda t_i\right) = \Pois(\lambda T)$, so $\E(S) = \var(S) = \lambda T$ and
$$I_n(\lambda) = -\E\{\ell_n''(\lambda)\} = \frac{\E(S)}{\lambda^2} = \frac T\lambda.$$
**Unbiased:** $\E(\hat\lambda) = \E(S)/T = \lambda$. **Variance:** $\var(\hat\lambda) = \var(S)/T^2 = \lambda/T$.

**Cramér–Rao.** Any unbiased estimator $W$ of $\lambda$ satisfies $\var(W)\ge1/I_n(\lambda) = \lambda/T$. Since $\var(\hat\lambda) = \lambda/T$ exactly, $\hat\lambda$ **attains the bound for every $n$**: it is **efficient**, i.e. it is the best (minimum-variance) unbiased estimator of $\lambda$. Note that only the total exposure $T$ matters for its precision, not how it is split among regions.` },
    { k: 'c', pts: 10, topic: '9.7', q: R`Use the factorization theorem to show that $S$ is sufficient for $\lambda$. Then show that, conditional on $S = s$, the vector $(X_1,\dots,X_n)$ is Multinomial$\left(s;\ \frac{t_1}T,\dots,\frac{t_n}T\right)$, and explain why this confirms sufficiency.`,
      h: [R`Group $\lambda^{\sum x_i}e^{-\lambda\sum t_i}$ together; everything else is free of $\lambda$.`, R`$P(X_1 = x_1,\dots,X_n = x_n\mid S = s) = \frac{\prod_iP(X_i = x_i)}{P(S = s)}$ when $\sum_ix_i = s$, with $S\sim\Pois(\lambda T)$.`],
      s: R`**Factorization.** The joint pmf is
$$\prod_{i=1}^n\frac{(\lambda t_i)^{x_i}e^{-\lambda t_i}}{x_i!} = \underbrace{\lambda^{\sum_ix_i}e^{-\lambda T}}_{g\left(\sum_ix_i;\ \lambda\right)}\cdot\underbrace{\prod_{i=1}^n\frac{t_i^{x_i}}{x_i!}}_{h(x_1,\dots,x_n)}.$$
By the **factorization theorem**, $S = \sum_iX_i$ is sufficient for $\lambda$.

**Conditional distribution.** Let $x_1 + \dots + x_n = s$. Since $\{X = x\}\subset\{S = s\}$ and $S\sim\Pois(\lambda T)$ (from (b)),
$$P(X = x\mid S = s) = \frac{\prod_i(\lambda t_i)^{x_i}e^{-\lambda t_i}/x_i!}{(\lambda T)^se^{-\lambda T}/s!} = \frac{s!}{x_1!\cdots x_n!}\prod_{i=1}^n\left(\frac{t_i}T\right)^{x_i},$$
because $\lambda^{\sum x_i} = \lambda^s$ and $e^{-\lambda\sum t_i} = e^{-\lambda T}$ cancel. This is the Multinomial$(s;\ t_1/T,\dots,t_n/T)$ pmf.

**Why this confirms sufficiency.** It does **not depend on $\lambda$**: once the total $S$ is known, how the claims split across regions carries no further information about $\lambda$. That is exactly the definition of a sufficient statistic.` },
    { k: 'd', pts: 10, topic: '9.7', q: R`A colleague proposes the average of the regional rates, $\tilde\lambda = \frac1n\sum_{i=1}^n\frac{X_i}{t_i}$. Show that $\tilde\lambda$ is unbiased and find $\var(\tilde\lambda)$. Show that $\E(\tilde\lambda\mid S) = \hat\lambda$, and use this to explain why $\var(\tilde\lambda)\ge\var(\hat\lambda)$. Compute $\tilde\lambda$ and the efficiency $\var(\hat\lambda)/\var(\tilde\lambda)$ for the exposures of the data.`,
      h: [R`From (c), given $S$, $X_i\sim\Bin(S, t_i/T)$, so $\E(X_i\mid S) = St_i/T$.`, R`Rao–Blackwell: conditioning an unbiased estimator on a sufficient statistic never increases the variance. Or directly: $\left(\sum_it_i\right)\left(\sum_i1/t_i\right)\ge n^2$ (Cauchy–Schwarz).`],
      a: [[R`$\var(\tilde\lambda)$ (use lambda, n, h $=\sum_i1/t_i$)`, 'lambda*h/n^2', { lambda: [0.2, 5], n: [1, 20, 'int'], h: [0.1, 5] }], [R`$\tilde\lambda$ (data)`, '(3/2+5/3+6/5+14/10)/4'], ['efficiency', '12/17']],
      s: R`**Unbiased:** by **linearity**, $\E(\tilde\lambda) = \frac1n\sum_i\frac{\lambda t_i}{t_i} = \lambda$. **Variance** (by **independence**):
$$\var(\tilde\lambda) = \frac1{n^2}\sum_{i=1}^n\frac{\var(X_i)}{t_i^2} = \frac1{n^2}\sum_{i=1}^n\frac{\lambda t_i}{t_i^2} = \frac\lambda{n^2}\sum_{i=1}^n\frac1{t_i}.$$
**Rao–Blackwell.** From (c), given $S$, the marginal of $X_i$ is $\Bin(S, t_i/T)$, so $\E(X_i\mid S) = St_i/T$ and
$$\E(\tilde\lambda\mid S) = \frac1n\sum_{i=1}^n\frac1{t_i}\cdot\frac{St_i}T = \frac ST = \hat\lambda.$$
By the **Rao–Blackwell theorem** (or the law of total variance, $\var(\tilde\lambda) = \var\{\E(\tilde\lambda\mid S)\} + \E\{\var(\tilde\lambda\mid S)\}\ge\var(\hat\lambda)$), $\var(\tilde\lambda)\ge\var(\hat\lambda)$. This also follows from (b): $\tilde\lambda$ is unbiased, so its variance is at least the CRLB $\lambda/T = \var(\hat\lambda)$; equivalently $\left(\sum_it_i\right)\left(\sum_i1/t_i\right)\ge n^2$ by **Cauchy–Schwarz**, with equality iff all $t_i$ are equal.

**Data.** $\tilde\lambda = \frac14\left(\frac32 + \frac53 + \frac65 + \frac{14}{10}\right) = \frac{5.767}4\approx1.442$ (versus $\hat\lambda = 1.4$). With $\sum_i1/t_i = \frac12 + \frac13 + \frac15 + \frac1{10} = \frac{17}{15}$:
$$\frac{\var(\hat\lambda)}{\var(\tilde\lambda)} = \frac{\lambda/20}{\frac\lambda{16}\cdot\frac{17}{15}} = \frac{16\cdot15}{20\cdot17} = \frac{12}{17}\approx0.71.$$
The naive estimator wastes about 29% of the information, because it gives the small region (exposure 2) the same weight as the large one (exposure 10).` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 40, intro: R`(Suggested time: about 45 min.) The lifetimes of components from two suppliers are independent, with $X_1,\dots,X_n\iid\Exp(\beta_1)$ and $Y_1,\dots,Y_m\iid\Exp(\beta_2)$, where $\Exp(\beta)$ has density $f(x) = \frac1\beta e^{-x/\beta}$, $x>0$ (mean $\beta$). We test
$$H_0:\beta_1 = \beta_2\quad\text{versus}\quad H_1:\beta_1\ne\beta_2.$$
Data: $n = 20$ with $\bar x = 2.5$, and $m = 30$ with $\bar y = 5.0$ (in years).`, parts: [
    { k: 'a', pts: 10, topic: '10.6', q: R`Derive the MLE $(\hat\beta_1, \hat\beta_2)$ over the full parameter space and the MLE $\hat\beta_0$ under $H_0$. Show that the likelihood ratio statistic is
$$\lambda = 2\log\frac{\sup_{\Theta}L}{\sup_{\Theta_0}L} = 2\left[n\log\frac{\hat\beta_0}{\bar X} + m\log\frac{\hat\beta_0}{\bar Y}\right],\qquad\hat\beta_0 = \frac{n\bar X + m\bar Y}{n+m}.$$`,
      h: [R`$\ell(\beta_1,\beta_2) = -n\log\beta_1 - \frac{n\bar x}{\beta_1} - m\log\beta_2 - \frac{m\bar y}{\beta_2}$; the two parameters separate.`, R`Under $H_0$ all $n + m$ observations are iid $\Exp(\beta)$. At each MLE the "$-\text{sum}/\beta$" terms equal $-n$, $-m$ and $-(n+m)$, and they cancel.`],
      s: R`**Log-likelihood** (by **independence** of all observations):
$$\ell(\beta_1,\beta_2) = -n\log\beta_1 - \frac{n\bar X}{\beta_1} - m\log\beta_2 - \frac{m\bar Y}{\beta_2}.$$
**Full model.** The score equations $\frac{\partial\ell}{\partial\beta_1} = -\frac n{\beta_1} + \frac{n\bar X}{\beta_1^2} = 0$ and $\frac{\partial\ell}{\partial\beta_2} = -\frac m{\beta_2} + \frac{m\bar Y}{\beta_2^2} = 0$ give $\hat\beta_1 = \bar X$, $\hat\beta_2 = \bar Y$ (a maximum: each score is positive to the left of the root and negative to the right).

**Under $H_0$** ($\beta_1 = \beta_2 = \beta$): $\ell(\beta) = -(n+m)\log\beta - \frac{n\bar X + m\bar Y}\beta$, maximized at the pooled mean $\hat\beta_0 = \frac{n\bar X + m\bar Y}{n+m}$.

**LRT statistic.** At the maxima, $\frac{n\bar X}{\hat\beta_1} = n$, $\frac{m\bar Y}{\hat\beta_2} = m$ and $\frac{n\bar X + m\bar Y}{\hat\beta_0} = n + m$, so
$$\lambda = 2\big[\ell(\hat\beta_1,\hat\beta_2) - \ell(\hat\beta_0,\hat\beta_0)\big] = 2\big[-n\log\bar X - n - m\log\bar Y - m + (n+m)\log\hat\beta_0 + (n+m)\big] = 2\left[n\log\frac{\hat\beta_0}{\bar X} + m\log\frac{\hat\beta_0}{\bar Y}\right].$$` },
    { k: 'b', pts: 10, topic: '10.6', q: R`Compute $\lambda$ for the data. State Wilks' theorem (with the degrees of freedom and why), give the approximate p-value, and conclude at level $\alpha = 0.05$.`,
      h: [R`$\hat\beta_0 = (20\cdot2.5 + 30\cdot5)/50 = 4$. Use $\log1.6$ and $\log0.8$.`, R`df $= \dim\Theta - \dim\Theta_0$. For one degree of freedom, $P(\chi^2_1>v) = 2\Phi(-\sqrt v)$.`],
      a: [[R`$\lambda$`, '2*(20*log(1.6)+30*log(0.8))'], ['p-value', '0.0200']],
      s: R`**Statistic.** $\hat\beta_0 = \frac{50 + 150}{50} = 4$, so
$$\lambda = 2\left[20\log\frac4{2.5} + 30\log\frac45\right] = 2[20(0.4700) + 30(-0.2231)] = 2[9.400 - 6.694] = 5.41.$$
**Wilks' theorem.** Under $H_0$ (and regularity conditions), $\lambda\xrightarrow{D}\chi^2_r$ as $n, m\to\infty$, with $r = \dim\Theta - \dim\Theta_0 = 2 - 1 = 1$: the full model has two free parameters, $H_0$ one.

**p-value.** $P(\chi^2_1>5.41) = 2\Phi(-\sqrt{5.41}) = 2\Phi(-2.33)\approx2(0.0099) = 0.020$.

**Conclusion.** $\lambda = 5.41>\chi^2_{1,0.05} = 3.841$ (equivalently $p\approx0.02<0.05$): **reject $H_0$** at level 0.05. The mean lifetimes of the two suppliers differ.` },
    { k: 'c', pts: 10, topic: '10.2', q: R`Construct the Wald test of $H_0:\delta = 0$, where $\delta = \beta_1 - \beta_2$, using the asymptotic variances of the MLEs. Compute the statistic, the p-value and a 95% confidence interval for $\delta$, and compare with (b).`,
      h: [R`$\var(\bar X) = \beta_1^2/n$ (here also $= 1/I_n(\beta_1)$), and the two samples are independent. Plug in the MLEs for the estimated se.`],
      a: [[R`$\widehat{\text{se}}(\hat\delta)$`, 'sqrt(2.5^2/20+5^2/30)'], ['W', '-2.5/sqrt(2.5^2/20+5^2/30)'], ['CI lower', '-2.5-1.96*sqrt(2.5^2/20+5^2/30)'], ['CI upper', '-2.5+1.96*sqrt(2.5^2/20+5^2/30)']],
      s: R`**Standard error.** The Fisher information for $\beta_1$ is $I_n(\beta_1) = n/\beta_1^2$ (and $\var(\bar X) = \beta_1^2/n$ exactly). By **independence** of the samples,
$$\var(\hat\delta) = \frac{\beta_1^2}n + \frac{\beta_2^2}m,\qquad\widehat{\text{se}}(\hat\delta) = \sqrt{\frac{2.5^2}{20} + \frac{5^2}{30}} = \sqrt{0.3125 + 0.8333} = 1.070.$$
**Wald statistic.** $\hat\delta = 2.5 - 5 = -2.5$, so
$$W = \frac{\hat\delta - 0}{\widehat{\text{se}}(\hat\delta)} = \frac{-2.5}{1.070} = -2.34.$$
Under $H_0$, $W\xrightarrow{D}N(0,1)$ (asymptotic normality of the MLE, and **Slutsky** for the estimated se). $|W| = 2.34>1.96$: **reject $H_0$**. p-value $= 2\Phi(-2.34) = 2(0.0096)\approx0.019$.

**95% CI:** $\hat\delta\pm1.96\,\widehat{\text{se}} = -2.5\pm2.10 = [-4.60,\ -0.40]$, which excludes 0, in line with the test (duality).

**Comparison.** The Wald and likelihood ratio tests give almost the same p-value ($0.019$ vs $0.020$) and the same decision: they are asymptotically equivalent under $H_0$. $W^2 = 5.45\approx\lambda = 5.41$.` },
    { k: 'd', pts: 10, topic: '10.7', q: R`(i) A report says: "$p = 0.02$, so there is a 2% probability that $H_0$ is true." Is this correct? Explain what the p-value means. (ii) In fact, the engineer compared 5 pairs of suppliers and obtained the p-values
$$0.004,\quad0.009,\quad0.020,\quad0.13,\quad0.72.$$
Which null hypotheses are rejected by the Bonferroni method at family-wise level $0.05$? Which are rejected by the Benjamini–Hochberg method at FDR level $0.05$?`,
      h: [R`The p-value is computed **assuming** $H_0$ is true. It is a probability about the data, not about $H_0$.`, R`Bonferroni: reject if $p_i<\alpha/m$. BH: sort $p_{(1)}\le\dots\le p_{(m)}$, find the largest $i$ with $p_{(i)}\le i\alpha/m$, reject $p_{(1)},\dots,p_{(i)}$.`],
      a: [['number rejected by Bonferroni', '2'], ['number rejected by BH', '3']],
      s: R`**(i) No.** In the frequentist framework $H_0$ is either true or false; it has no probability. The p-value is
$$p = P_{H_0}(\text{a test statistic at least as extreme as the one observed}),$$
the probability of data this extreme **if $H_0$ were true**; equivalently, the smallest level $\alpha$ at which we would reject. $p = 0.02$ means: if the two suppliers had the same mean, a statistic at least as large as $\lambda = 5.41$ would occur only about 2% of the time. That is strong evidence against $H_0$, but not "the probability that $H_0$ is true".

**(ii) Bonferroni** ($m = 5$): reject when $p_i<0.05/5 = 0.01$, so $0.004$ and $0.009$: **2 rejections**. Our test ($p = 0.020$) is **not** rejected after correction.

**Benjamini–Hochberg.** The thresholds $i\alpha/m$ are $0.01, 0.02, 0.03, 0.04, 0.05$:
$$p_{(1)} = 0.004\le0.01,\quad p_{(2)} = 0.009\le0.02,\quad p_{(3)} = 0.020\le0.03,\quad p_{(4)} = 0.13>0.04,\quad p_{(5)} = 0.72>0.05.$$
The largest $i$ with $p_{(i)}\le i\alpha/m$ is $i = 3$, so BH rejects the **3** smallest, including ours. BH controls the false discovery rate rather than the family-wise error rate, so it is less conservative than Bonferroni.` },
  ] },
]);
