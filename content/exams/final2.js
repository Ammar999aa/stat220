EXAM({ id: 'final2', title: 'Final Mock 2', summary: 'Original cumulative 3-hour mock final: Poisson thinning (MGF by conditioning, independence, E(N | X)); a convergence counterexample, the DKW band and an exact bootstrap of the median; Hardy–Weinberg genotypes (MLE, sufficiency, Fisher information, efficiency, delta-method ARE); Gamma(2, β) Wald test, CI and LRT by hand; a discrete exact test and Pearson’s χ² goodness of fit.',
  minutes: 180, original: true,
  intro: R`Original mock final (STAT 220, Fall 2026). **Assumptions:** the length of the final has not been announced, so this paper assumes **3 hours (180 min)**, with **3 double-sided A4 sheets** of handwritten formulae and a **simple calculator**. It is cumulative over Chapters 1–10, weighted roughly like the instructor's recent papers: 15% Chapters 1–4, 20% Chapters 5–8, 35% Chapter 9, 30% Chapter 10 (Slutsky and the delta method reappear inside Exercises 3–4). Points: **15 / 20 / 30 / 20 / 15 = 100**, in 5- and 10-point parts. Justify every step with the instructor's labels ("by independence", "Law of Total Probability", "by the LLN", "by the CMT", "factorization theorem", "by Wilks' theorem", ...).

**Suggested time budget** (155 min of work + 25 min to check):
<ol>
<li>Exercise 1 (15 pts, Ch. 2–3): about **20 min**.</li>
<li>Exercise 2 (20 pts, Ch. 5–8): about **30 min**.</li>
<li>Exercise 3 (30 pts, Ch. 9): about **45 min**.</li>
<li>Exercise 4 (20 pts, Ch. 9–10): about **35 min**.</li>
<li>Exercise 5 (15 pts, Ch. 10): about **25 min**.</li>
</ol>
Useful values: $\Phi(1.96) = 0.975$, $\Phi(1.667) = 0.9522$, $\chi^2_{1,0.05} = 3.841$ (upper 5% point), $P(\chi^2_1>x) = 2\Phi(-\sqrt x)$. Exercises 3 and 5 share the same data; you can do Exercise 5 using only the value of $\hat\theta$ from Exercise 3.` }, [
  // ---------------- Exercise 1 ----------------
  { k: '1', pts: 15, intro: R`(Suggested time: about 20 min.) The number of customers entering a shop in a day is $N\sim\Pois(\lambda)$. Each customer, independently of the others and of $N$, buys something with probability $p\in(0,1)$. Let $X$ be the number of buyers and $Y = N - X$ the number of non-buyers, so $X\mid N = k\sim\Bin(k,p)$.`, parts: [
    { k: 'a', pts: 5, topic: '3.7', q: R`Compute the MGF $\psi_X(t)$ by conditioning on $N$ and identify the distribution of $X$.`,
      h: [R`$\psi_X(t) = \E\{\E(e^{tX}\mid N)\}$ (iterated expectations). The $\Bin(k,p)$ MGF is $(1 - p + pe^t)^k$.`, R`$\E(s^N) = e^{\lambda(s-1)}$ for $N\sim\Pois(\lambda)$ (the Poisson MGF with $s = e^u$).`],
      a: [[R`$\psi_X(t)$ (use lambda, p, t)`, 'exp(lambda*p*(exp(t)-1))', { lambda: [0.2, 5], p: [0.05, 0.95], t: [-2, 2] }]],
      s: R`By **iterated expectations** and the $\Bin(N,p)$ MGF,
$$\psi_X(t) = \E\big\{\E(e^{tX}\mid N)\big\} = \E\big\{(1 - p + pe^t)^N\big\}.$$
With $s = 1 - p + pe^t>0$, $\E(s^N) = \sum_{k\ge0}s^k\frac{e^{-\lambda}\lambda^k}{k!} = e^{-\lambda}e^{\lambda s} = e^{\lambda(s-1)}$, hence
$$\psi_X(t) = \exp\big\{\lambda(1 - p + pe^t - 1)\big\} = \exp\big\{\lambda p(e^t - 1)\big\},\quad t\in\R.$$
This is the MGF of $\Pois(\lambda p)$, and the MGF (finite on all of $\R$) **determines the distribution**: $X\sim\Pois(\lambda p)$. By symmetry ($Y\mid N\sim\Bin(N, 1-p)$), $Y\sim\Pois(\lambda(1-p))$.` },
    { k: 'b', pts: 5, topic: '2.7', q: R`Derive the joint PMF of $(X, Y)$ and show that $X$ and $Y$ are independent. (This is surprising: $X + Y = N$.)`,
      h: [R`$P(X = x, Y = y) = P(N = x+y)\,P(X = x\mid N = x+y)$ (multiplication rule). Expand and regroup $e^{-\lambda} = e^{-\lambda p}e^{-\lambda(1-p)}$ and $\lambda^{x+y} = \lambda^x\lambda^y$.`],
      s: R`For $x, y\in\{0,1,2,\dots\}$, the event $\{X = x, Y = y\}$ equals $\{N = x+y, X = x\}$, so by the **multiplication rule**
$$P(X = x, Y = y) = P(N = x+y)\,P(X = x\mid N = x+y) = \frac{e^{-\lambda}\lambda^{x+y}}{(x+y)!}\cdot\frac{(x+y)!}{x!\,y!}p^x(1-p)^y.$$
Cancel $(x+y)!$ and split $e^{-\lambda} = e^{-\lambda p}e^{-\lambda(1-p)}$:
$$P(X = x, Y = y) = \underbrace{\frac{e^{-\lambda p}(\lambda p)^x}{x!}}_{P(X = x)}\cdot\underbrace{\frac{e^{-\lambda(1-p)}\{\lambda(1-p)\}^y}{y!}}_{P(Y = y)}.$$
The joint PMF **factorizes** into the $\Pois(\lambda p)$ and $\Pois(\lambda(1-p))$ PMFs for all $(x,y)$, so $X\indep Y$ ("Poisson thinning"). The randomness of $N$ is what makes this work: for fixed $N = k$, $X$ and $Y = k - X$ are perfectly negatively dependent.` },
    { k: 'c', pts: 5, topic: '3.6', q: R`Find $\E(N\mid X)$ and $\operatorname{Corr}(X, N)$.`,
      h: [R`$N = X + Y$ with $Y\indep X$, so $\E(N\mid X) = X + \E(Y)$.`, R`$\cov(X, N) = \cov(X, X + Y) = \var(X) + \cov(X,Y)$.`],
      a: [[R`$\E(N\mid X)$ (use X, lambda, p)`, 'X+lambda*(1-p)', { X: [0, 10, 'int'], lambda: [0.2, 5], p: [0.05, 0.95] }], [R`$\operatorname{Corr}(X,N)$ (use p)`, 'sqrt(p)', { p: [0.05, 0.95] }]],
      s: R`**Conditional mean.** $N = X + Y$ and, by (b), $Y\indep X$, so
$$\E(N\mid X) = X + \E(Y\mid X) \overset{\indep}{=} X + \E(Y) = X + \lambda(1-p).$$
(Knowing there were $X$ buyers, we expect $\lambda(1-p)$ non-buyers on top, whatever $X$ is.)

**Correlation.** By bilinearity and $\cov(X,Y) = 0$ (independence),
$$\cov(X,N) = \var(X) + \cov(X,Y) = \lambda p,\qquad\operatorname{Corr}(X,N) = \frac{\lambda p}{\sqrt{\lambda p\cdot\lambda}} = \sqrt p.$$` },
  ] },
  // ---------------- Exercise 2 ----------------
  { k: '2', pts: 20, intro: R`(Suggested time: about 30 min.) Three short questions on Chapters 5, 7 and 8.`, parts: [
    { k: 'a', pts: 5, topic: '5.1', q: R`Let $X_n$ take the value $n$ with probability $1/n$ and the value $0$ with probability $1 - 1/n$. Show that $X_n\xrightarrow{P}0$. Compute $\E(X_n)$ and $\E(X_n^2)$. Does $X_n$ converge to 0 in quadratic mean? What does this example show?`,
      h: [R`For $0<\varepsilon<n$: $P(|X_n|>\varepsilon) = P(X_n = n)$.`, R`Quadratic mean: does $\E\{(X_n - 0)^2\}\to0$?`],
      a: [[R`$\E(X_n)$`, '1'], [R`$\E(X_n^2)$ (use n)`, 'n', { n: [1, 100, 'int'] }], ['converges in quadratic mean?', { choice: ['Yes', 'No'], v: 1 }]],
      s: R`**In probability.** For any $\varepsilon>0$ and $n>\varepsilon$, $P(|X_n - 0|>\varepsilon) = P(X_n = n) = \frac1n\to0$. So $X_n\xrightarrow{P}0$.

**Moments.** $\E(X_n) = n\cdot\frac1n + 0 = 1$ for every $n$, and $\E(X_n^2) = n^2\cdot\frac1n = n$.

**Quadratic mean: no.** $\E\{(X_n - 0)^2\} = n\to\infty\ne0$, so $X_n\not\xrightarrow{qm}0$.

**Lesson.** Convergence in probability does **not** imply convergence in quadratic mean (the converse does hold, by Markov/Chebyshev), and it does not imply convergence of the means: $\E(X_n) = 1\not\to0 = \E(0)$. A small probability of a huge value is invisible to $\xrightarrow{P}$ but dominates the moments.` },
    { k: 'b', pts: 5, topic: '7.1', q: R`From $n = 200$ iid observations, the empirical CDF at $x_0 = 3$ is $\hat F_n(3) = 0.62$. Using the DKW inequality, give the half-width $\varepsilon_n$ of a 95% confidence **band** for $F$ and the resulting interval at $x = 3$. Compare with the pointwise 95% Wald interval for $F(3)$ and explain the difference.`,
      h: [R`DKW: $P\left(\sup_x|\hat F_n(x) - F(x)|>\varepsilon\right)\le2e^{-2n\varepsilon^2}$. Set the right side to $\alpha = 0.05$ and solve for $\varepsilon$.`, R`Pointwise: $n\hat F_n(3)\sim\Bin(n, F(3))$, so $\widehat{\text{se}} = \sqrt{\hat F_n(3)(1 - \hat F_n(3))/n}$.`],
      a: [[R`$\varepsilon_n$`, 'sqrt(log(40)/400)'], ['pointwise half-width', '1.96*sqrt(0.62*0.38/200)']],
      s: R`**DKW band.** Setting $2e^{-2n\varepsilon^2} = \alpha$ gives
$$\varepsilon_n = \sqrt{\frac1{2n}\log\frac2\alpha} = \sqrt{\frac{\log40}{400}} = \sqrt{\frac{3.689}{400}}\approx0.0960.$$
With probability at least 0.95, $F(x)\in[\hat F_n(x) - \varepsilon_n, \hat F_n(x) + \varepsilon_n]$ for **all** $x$ simultaneously; at $x = 3$: $[0.524,\ 0.716]$.

**Pointwise Wald interval.** $n\hat F_n(3)\sim\Bin(n,F(3))$, so by the CLT and Slutsky
$$0.62\pm1.96\sqrt{\frac{0.62\times0.38}{200}} = 0.62\pm0.067 = [0.553,\ 0.687].$$
**Difference.** The pointwise interval covers the single number $F(3)$ with probability $\approx0.95$; the DKW band covers the **whole curve** $F$ with probability $\ge0.95$, a much stronger statement, so it must be wider. (DKW is also exact-in-$n$ and conservative, not asymptotic.)` },
    { k: 'c', pts: 10, topic: '8.1', q: R`The observed sample is $x = (1, 2, 6)$ and the statistic is the sample median $M$ (here $M = 2$). Find the **exact** bootstrap distribution of $M^* = \operatorname{median}(X_1^*, X_2^*, X_3^*)$, where $X_1^*, X_2^*, X_3^*$ are drawn with replacement from $x$. Deduce the bootstrap estimate of $\text{se}(M)$ and the bootstrap bias estimate.`,
      h: [R`There are $3^3 = 27$ equally likely resamples. $M^* = 1$ iff at least two of the three draws equal 1.`, R`$P^*(\text{at least two 1s}) = 3\left(\frac13\right)^2\frac23 + \left(\frac13\right)^3$. By symmetry the same holds for 6; the rest is $M^* = 2$.`],
      a: [[R`$P^*(M^* = 1)$`, '7/27'], [R`$P^*(M^* = 2)$`, '13/27'], [R`$\E^*(M^*)$`, '25/9'], [R`$\var^*(M^*)$`, '308/81'], ['bootstrap bias estimate', '25/9-2']],
      s: R`Conditional on the data, $X_1^*, X_2^*, X_3^*\iid\Unif\{1,2,6\}$, so all $27$ ordered resamples are equally likely.

**$M^* = 1$** iff at least two draws equal 1 (then the middle order statistic is 1). The number of 1s is $\Bin(3, 1/3)$:
$$P^*(M^* = 1) = 3\left(\tfrac13\right)^2\tfrac23 + \left(\tfrac13\right)^3 = \frac6{27} + \frac1{27} = \frac7{27}.$$
**$M^* = 6$:** by the same argument, $\frac7{27}$. **$M^* = 2$:** the rest, $1 - \frac{14}{27} = \frac{13}{27}$ (at least two 2s, or one each of 1, 2, 6).

**Moments.**
$$\E^*(M^*) = \frac{7\cdot1 + 13\cdot2 + 7\cdot6}{27} = \frac{75}{27} = \frac{25}9\approx2.778,\qquad\E^*(M^{*2}) = \frac{7 + 52 + 252}{27} = \frac{311}{27},$$
$$\var^*(M^*) = \frac{311}{27} - \frac{625}{81} = \frac{933 - 625}{81} = \frac{308}{81}\approx3.80,\qquad\widehat{\text{se}}_{\text{boot}}(M) = \sqrt{308/81}\approx1.95.$$
**Bias.** $\widehat{\text{bias}} = \E^*(M^*) - M = \frac{25}9 - 2 = \frac79\approx0.78$: the bootstrap thinks the median is pulled up by the large value 6. With $n = 3$, $B\to\infty$ Monte Carlo resamples would converge to exactly these numbers; with real data, enumerating $n^n$ resamples is impossible and one simulates.` },
  ] },
  // ---------------- Exercise 3 ----------------
  { k: '3', pts: 30, intro: R`(Suggested time: about 45 min.) A gene has two alleles, A and a. Under **Hardy–Weinberg equilibrium** with allele-a frequency $\theta\in(0,1)$, each individual's genotype is AA, Aa or aa with probabilities
$$(1-\theta)^2,\qquad2\theta(1-\theta),\qquad\theta^2.$$
In a sample of $n$ independent individuals, the genotype counts are $(N_1, N_2, N_3)$ (AA, Aa, aa), with $N_1 + N_2 + N_3 = n$. Data: $n = 200$, $(N_1, N_2, N_3) = (50, 80, 70)$.`, parts: [
    { k: 'a', pts: 5, topic: '9.2', q: R`Write the log-likelihood and derive the MLE $\hat\theta$. Compute it for the data.`,
      h: [R`Multinomial likelihood: $L(\theta)\propto\{(1-\theta)^2\}^{N_1}\{2\theta(1-\theta)\}^{N_2}\{\theta^2\}^{N_3}$. Collect powers of $\theta$ and $1-\theta$.`],
      a: [[R`$\hat\theta$ (use N2, N3, n)`, '(N2+2*N3)/(2*n)', { N2: [0, 50, 'int'], N3: [0, 50, 'int'], n: [100, 200, 'int'] }], ['numerical value', '0.55']],
      s: R`**Likelihood** (independence of individuals; multinomial counts):
$$L(\theta) = \frac{n!}{N_1!N_2!N_3!}(1-\theta)^{2N_1}\{2\theta(1-\theta)\}^{N_2}\theta^{2N_3}\propto\theta^{N_2 + 2N_3}(1-\theta)^{2N_1 + N_2}.$$
**Log-likelihood:** $\ell(\theta) = (N_2 + 2N_3)\log\theta + (2N_1 + N_2)\log(1-\theta) + \text{const}$.

**Score equation:**
$$\ell'(\theta) = \frac{N_2 + 2N_3}{\theta} - \frac{2N_1 + N_2}{1-\theta} = 0\iff\hat\theta = \frac{N_2 + 2N_3}{(N_2 + 2N_3) + (2N_1 + N_2)} = \frac{N_2 + 2N_3}{2n}.$$
It is the unique maximizer since $\ell''(\theta) = -\frac{N_2 + 2N_3}{\theta^2} - \frac{2N_1 + N_2}{(1-\theta)^2}<0$ (concave). Interpretation: the proportion of a alleles among the $2n$ alleles. **Data:** $\hat\theta = \frac{80 + 140}{400} = 0.55$.` },
    { k: 'b', pts: 5, topic: '9.7', q: R`Show that $T = N_2 + 2N_3$ is sufficient for $\theta$ and that $T\sim\Bin(2n, \theta)$.`,
      h: [R`Factorization: $f(N_1,N_2,N_3;\theta) = g(T;\theta)h(N_1,N_2,N_3)$, using $2N_1 + N_2 = 2n - T$.`, R`The genotype probabilities are exactly the $\Bin(2,\theta)$ PMF at 0, 1, 2 (number of a alleles). $T$ is the total number of a alleles.`],
      a: [[R`$\E(T)$ (use n, theta)`, '2*n*theta', { n: [1, 100, 'int'], theta: [0.05, 0.95] }]],
      s: R`**Sufficiency.** Since $2N_1 + N_2 = 2n - (N_2 + 2N_3) = 2n - T$,
$$f(N_1,N_2,N_3;\theta) = \underbrace{\theta^{T}(1-\theta)^{2n - T}}_{g(T;\ \theta)}\cdot\underbrace{\frac{n!\,2^{N_2}}{N_1!N_2!N_3!}}_{h(N_1,N_2,N_3)},$$
so by the **factorization theorem**, $T$ is sufficient. ($\hat\theta = T/(2n)$ is a function of it.)

**Distribution.** Let $A_i\in\{0,1,2\}$ be the number of a alleles of individual $i$. Then $P(A_i = 0) = (1-\theta)^2$, $P(A_i = 1) = 2\theta(1-\theta)$, $P(A_i = 2) = \theta^2$: exactly the $\Bin(2,\theta)$ PMF. The $A_i$ are iid and $T = \sum_iA_i$, so, as a sum of independent binomials with the same $\theta$ (MGF $(1-\theta+\theta e^t)^{2n}$), $T\sim\Bin(2n,\theta)$.` },
    { k: 'c', pts: 10, topic: '9.6', q: R`Compute the Fisher information $I_n(\theta)$ and the Cramér–Rao lower bound. Show that $\hat\theta$ is unbiased and efficient. Give an approximate 95% confidence interval for $\theta$ from the data.`,
      h: [R`$-\ell''(\theta) = \frac{T}{\theta^2} + \frac{2n - T}{(1-\theta)^2}$ and $\E(T) = 2n\theta$.`, R`$\var(\hat\theta) = \var(T)/(4n^2)$ with $\var(T) = 2n\theta(1-\theta)$.`],
      a: [[R`$I_n(\theta)$ (use n, theta)`, '2*n/(theta*(1-theta))', { n: [1, 100, 'int'], theta: [0.05, 0.95] }], [R`$\var(\hat\theta)$`, 'theta*(1-theta)/(2*n)', { n: [1, 100, 'int'], theta: [0.05, 0.95] }], ['CI lower', '0.55-1.96*sqrt(0.55*0.45/400)'], ['CI upper', '0.55+1.96*sqrt(0.55*0.45/400)']],
      s: R`**Fisher information.** From (a),(b), $\ell(\theta) = T\log\theta + (2n - T)\log(1-\theta) + c$, so
$$-\ell''(\theta) = \frac{T}{\theta^2} + \frac{2n - T}{(1-\theta)^2},\qquad I_n(\theta) = \E\{-\ell''(\theta)\} = \frac{2n\theta}{\theta^2} + \frac{2n(1-\theta)}{(1-\theta)^2} = \frac{2n}{\theta(1-\theta)}.$$
**CRLB:** any unbiased estimator $W$ has $\var(W)\ge\frac1{I_n(\theta)} = \frac{\theta(1-\theta)}{2n}$.

**Unbiased and efficient.** $T\sim\Bin(2n,\theta)$, so $\E(\hat\theta) = \frac{2n\theta}{2n} = \theta$ and
$$\var(\hat\theta) = \frac{2n\theta(1-\theta)}{(2n)^2} = \frac{\theta(1-\theta)}{2n} = \frac1{I_n(\theta)}.$$
It attains the Cramér–Rao bound for every $n$: $\hat\theta$ is **efficient** (the best unbiased estimator).

**95% CI** (asymptotic normality of the MLE + Slutsky, $\widehat{\text{se}} = 1/\sqrt{I_n(\hat\theta)}$):
$$\widehat{\text{se}} = \sqrt{\frac{0.55\times0.45}{400}} = 0.0249,\qquad0.55\pm1.96(0.0249) = [0.501,\ 0.599].$$` },
    { k: 'd', pts: 10, topic: '9.5', q: R`A geneticist who can only distinguish aa from the other genotypes uses $\tilde\theta = \sqrt{N_3/n}$. Show that $\tilde\theta$ is consistent, derive its asymptotic distribution, and compute $\operatorname{ARE}(\tilde\theta, \hat\theta)$. Evaluate $\tilde\theta$ for the data.`,
      h: [R`$N_3/n$ is an average of iid indicators $I(\text{genotype}_i = \text{aa})\sim\Ber(\theta^2)$. LLN + CMT for consistency.`, R`CLT: $\sqrt n(N_3/n - \theta^2)\xrightarrow{D}N(0, \theta^2(1-\theta^2))$. Delta method with $g(x) = \sqrt x$, $g'(\theta^2) = \frac1{2\theta}$.`],
      a: [[R`avar of $\sqrt n(\tilde\theta - \theta)$ (use theta)`, '(1-theta^2)/4', { theta: [0.05, 0.95] }], [R`$\operatorname{ARE}(\tilde\theta,\hat\theta)$ (use theta)`, '2*theta/(1+theta)', { theta: [0.05, 0.95] }], [R`$\tilde\theta$ for the data`, 'sqrt(0.35)']],
      s: R`**Consistency.** $\frac{N_3}n = \frac1n\sum_{i=1}^nI(\text{genotype}_i = \text{aa})$ is an average of iid $\Ber(\theta^2)$ variables, so by the **LLN** $N_3/n\xrightarrow{P}\theta^2$. The function $g(x) = \sqrt x$ is continuous on $[0,1]$, so by the **CMT** $\tilde\theta = g(N_3/n)\xrightarrow{P}g(\theta^2) = \theta$.

**Asymptotic distribution.** By the **CLT** (finite variance $\theta^2(1-\theta^2)$),
$$\sqrt n\left(\frac{N_3}n - \theta^2\right)\xrightarrow{D}N\big(0, \theta^2(1-\theta^2)\big).$$
$g'(x) = \frac1{2\sqrt x}$, so $g'(\theta^2) = \frac1{2\theta}\ne0$. By the **delta method**,
$$\sqrt n(\tilde\theta - \theta)\xrightarrow{D}N\left(0, \frac{\theta^2(1-\theta^2)}{4\theta^2}\right) = N\left(0, \frac{1-\theta^2}4\right).$$
**ARE.** From (c), $\sqrt n(\hat\theta - \theta)\xrightarrow{D}N\left(0, \frac{\theta(1-\theta)}2\right)$. Hence
$$\operatorname{ARE}(\tilde\theta, \hat\theta) = \frac{\theta(1-\theta)/2}{(1-\theta^2)/4} = \frac{2\theta(1-\theta)}{(1-\theta)(1+\theta)} = \frac{2\theta}{1+\theta}<1\quad\text{for }\theta\in(0,1).$$
Throwing away the AA/Aa distinction is costly when $\theta$ is small (e.g. $\theta = 0.2$: ARE $= 1/3$, three times as many individuals needed).

**Data:** $\tilde\theta = \sqrt{70/200} = \sqrt{0.35}\approx0.592$, versus $\hat\theta = 0.55$. (Monte Carlo at $\theta = 0.4$, $n = 400$: ratio of variances $0.564$ vs the theoretical $0.571$.)` },
  ] },
  // ---------------- Exercise 4 ----------------
  { k: '4', pts: 20, intro: R`(Suggested time: about 35 min.) Daily rainfall amounts on wet days are modelled as $X_1,\dots,X_n\iid\Gam(2,\beta)$ with known shape 2 and unknown scale $\beta>0$:
$$f(x;\beta) = \frac{x\,e^{-x/\beta}}{\beta^2},\qquad x>0,$$
so $\E(X_1) = 2\beta$ and $\var(X_1) = 2\beta^2$. We test $H_0:\beta = 1$ versus $H_1:\beta\ne1$. Data: $n = 50$, $\bar x = 2.4$.`, parts: [
    { k: 'a', pts: 5, topic: '9.3', q: R`Derive the MLE $\hat\beta$, the Fisher information $I_n(\beta)$ and the asymptotic distribution of $\hat\beta$. Is $\hat\beta$ efficient for finite $n$?`,
      h: [R`$\ell_n(\beta) = -2n\log\beta - \frac{\sum x_i}{\beta} + \sum\log x_i$.`, R`$I_n(\beta) = \E\{-\ell_n''(\beta)\}$ with $\E(\sum X_i) = 2n\beta$. Compare the exact $\var(\hat\beta)$ with $1/I_n(\beta)$.`],
      a: [[R`$\hat\beta$ (use xbar)`, 'xbar/2', { xbar: [0.2, 10] }], [R`$I_n(\beta)$ (use n, beta)`, '2*n/beta^2', { n: [1, 100, 'int'], beta: [0.2, 5] }]],
      s: R`**Log-likelihood** (independence): $\ell_n(\beta) = -2n\log\beta - \frac{\sum_iX_i}\beta + \sum_i\log X_i$.

**Score equation:** $\ell_n'(\beta) = -\frac{2n}\beta + \frac{\sum_iX_i}{\beta^2} = 0\iff\hat\beta = \frac{\sum_iX_i}{2n} = \frac{\bar X_n}2$. (Unique maximum: $\ell_n'>0$ for $\beta<\hat\beta$ and $<0$ for $\beta>\hat\beta$.)

**Fisher information.** $\ell_n''(\beta) = \frac{2n}{\beta^2} - \frac{2\sum_iX_i}{\beta^3}$, so
$$I_n(\beta) = \E\{-\ell_n''(\beta)\} = -\frac{2n}{\beta^2} + \frac{2\cdot2n\beta}{\beta^3} = \frac{2n}{\beta^2}.$$
**Asymptotics** (regular model): $\sqrt n(\hat\beta - \beta)\xrightarrow{D}N\left(0, \frac{\beta^2}2\right)$, i.e. $\hat\beta\overset{\text{approx}}{\sim}N\left(\beta, \frac{\beta^2}{2n}\right)$.

**Efficiency.** $\E(\hat\beta) = \frac{2\beta}2 = \beta$ (unbiased) and $\var(\hat\beta) = \frac{2\beta^2}{4n} = \frac{\beta^2}{2n} = \frac1{I_n(\beta)}$: it attains the Cramér–Rao bound, so it is efficient for every $n$.` },
    { k: 'b', pts: 5, topic: '10.2', q: R`Carry out the size-$0.05$ Wald test of $H_0:\beta = 1$: give $W$, the p-value, and the 95% Wald confidence interval for $\beta$. Justify why $W\approx N(0,1)$ under $H_0$, and check the test/CI duality.`,
      h: [R`$\widehat{\text{se}} = \hat\beta/\sqrt{2n}$ (plug $\hat\beta$ into $1/\sqrt{I_n}$).`, R`$W = (\hat\beta - 1)/\widehat{\text{se}}$; p-value $2\Phi(-|W|)$.`],
      a: [['W', '0.2/0.12'], ['p-value', '0.09558'], ['CI lower', '1.2-1.96*0.12'], ['CI upper', '1.2+1.96*0.12']],
      s: R`**Numbers.** $\hat\beta = 2.4/2 = 1.2$, $\widehat{\text{se}} = \frac{\hat\beta}{\sqrt{2n}} = \frac{1.2}{10} = 0.12$, and
$$W = \frac{\hat\beta - 1}{\widehat{\text{se}}} = \frac{0.2}{0.12} = 1.667.$$
**Why $N(0,1)$.** Under $H_0$, $\frac{\hat\beta - 1}{\text{se}}\xrightarrow{D}N(0,1)$ with $\text{se} = 1/\sqrt{2n}$ (part (a)), and $\widehat{\text{se}}/\text{se} = \hat\beta\xrightarrow{P}1$ (consistency of the MLE), so by **Slutsky** $W\xrightarrow{D}N(0,1)$.

**Decision.** $|W| = 1.667<1.96$: do **not** reject $H_0$ at level 0.05. **p-value** $= 2\Phi(-1.667) = 2(1 - 0.9522)\approx0.096$.

**95% CI:** $1.2\pm1.96(0.12) = [0.965,\ 1.435]$. It contains $\beta_0 = 1$, as it must by duality (the size-$\alpha$ Wald test rejects $\beta_0$ iff $\beta_0$ is outside the $1-\alpha$ Wald interval).` },
    { k: 'c', pts: 10, topic: '10.6', q: R`Derive the likelihood ratio statistic $\lambda = 2\{\ell_n(\hat\beta) - \ell_n(\beta_0)\}$ for $H_0:\beta = \beta_0$ and show that
$$\lambda = 4n\,(u - 1 - \log u),\qquad u = \frac{\bar X_n}{2\beta_0}.$$
Show that the LRT rejects when $\bar X_n$ is too small **or** too large. Compute $\lambda$ and the Wilks p-value for the data, and compare with (b).`,
      h: [R`Plug $\hat\beta = \bar X_n/2 = u\beta_0$ into $\ell_n$; the $\sum\log x_i$ terms cancel. Use $\sum x_i = n\bar x = 2nu\beta_0$.`, R`$h(u) = u - 1 - \log u$ has $h'(u) = 1 - 1/u$: decreasing on $(0,1)$, increasing on $(1,\infty)$, $h(1) = 0$.`, R`Wilks: $\lambda\xrightarrow{D}\chi^2_1$ under $H_0$ (one free parameter, fixed under $H_0$). $P(\chi^2_1>x) = 2\Phi(-\sqrt x)$.`],
      a: [[R`$\lambda$`, '200*(0.2-log(1.2))'], ['p-value', '0.06006']],
      s: R`**Derivation.** Write $S = \sum_iX_i = n\bar X_n = 2nu\beta_0$ and $\hat\beta = \bar X_n/2 = u\beta_0$. Then
$$\begin{aligned}\lambda &= 2\left\{-2n\log\hat\beta - \frac S{\hat\beta} + 2n\log\beta_0 + \frac S{\beta_0}\right\} = 2\left\{-2n\log u - \frac{2nu\beta_0}{u\beta_0} + \frac{2nu\beta_0}{\beta_0}\right\}\\
&= 2\{-2n\log u - 2n + 2nu\} = 4n(u - 1 - \log u).\end{aligned}$$
**Shape of the rejection region.** The LRT rejects for large $\lambda$. With $h(u) = u - 1 - \log u$: $h'(u) = 1 - \frac1u$ is negative on $(0,1)$ and positive on $(1,\infty)$, and $h(1) = 0$, so $h\ge0$ with minimum at $u = 1$. Hence $\{\lambda>k\} = \{u<u_1\}\cup\{u>u_2\}$ with $u_1<1<u_2$: reject when $\bar X_n$ is far below **or** far above $2\beta_0$, the null mean. (An exact version uses $2S/\beta_0\sim\chi^2_{4n}$ under $H_0$.)

**Data.** $u = 2.4/2 = 1.2$, $\log1.2 = 0.1823$:
$$\lambda = 4(50)(1.2 - 1 - 0.1823) = 200(0.0177) = 3.536.$$
**Wilks' theorem:** under $H_0$, $\lambda\xrightarrow{D}\chi^2_1$ ($\dim\Theta - \dim\Theta_0 = 1 - 0$). p-value $= P(\chi^2_1>3.536) = 2\Phi(-1.880)\approx0.060$. Do not reject at 5%.

**Comparison.** Same decision as the Wald test, but the p-values differ (0.060 vs 0.096): the tests are only *asymptotically* equivalent. Here the Wald se is evaluated at $\hat\beta = 1.2$ rather than at $\beta_0 = 1$, which inflates it and shrinks $W$. (Monte Carlo under $H_0$, $n = 50$: actual sizes about 0.054 for Wald and 0.049 for the LRT.)` },
  ] },
  // ---------------- Exercise 5 ----------------
  { k: '5', pts: 15, intro: R`(Suggested time: about 25 min.) Hardy–Weinberg model of Exercise 3, with $T = N_2 + 2N_3\sim\Bin(2n,\theta)$ (Exercise 3(b)).`, parts: [
    { k: 'a', pts: 5, topic: '10.1', q: R`A pilot study has only $n = 5$ individuals, so $T\sim\Bin(10,\theta)$. To test $H_0:\theta\le0.5$ against $H_1:\theta>0.5$ we reject when $T\ge c$. Compute the size of the test with $c = 8$. Find the smallest $c$ giving size at most $0.05$, and its power at $\theta = 0.8$.`,
      h: [R`The power function $\beta(\theta) = P_\theta(T\ge c)$ is increasing in $\theta$, so the size is $\beta(0.5)$.`, R`Under $\theta = 0.5$: $P(T = k) = \binom{10}k/1024$, with $\binom{10}{8} = 45$, $\binom{10}9 = 10$, $\binom{10}{10} = 1$.`],
      a: [['size with c = 8', '56/1024'], ['smallest c', '9'], ['its size', '11/1024'], ['power at θ = 0.8', '10*0.8^9*0.2+0.8^10']],
      s: R`**Size.** $\beta(\theta) = P_\theta(T\ge c)$ increases with $\theta$ (more a alleles make large $T$ more likely), so $\text{size} = \sup_{\theta\le0.5}\beta(\theta) = \beta(0.5)$. With $c = 8$:
$$\beta(0.5) = \frac{\binom{10}8 + \binom{10}9 + \binom{10}{10}}{2^{10}} = \frac{45 + 10 + 1}{1024} = \frac{56}{1024}\approx0.0547>0.05.$$
So $c = 8$ is too liberal. With $c = 9$: $\beta(0.5) = \frac{11}{1024}\approx0.0107\le0.05$. Hence the smallest valid $c$ is $9$; because $T$ is discrete, no $c$ gives size exactly $0.05$.

**Power at $\theta = 0.8$:**
$$\beta(0.8) = P(T\ge9) = \binom{10}9(0.8)^9(0.2) + (0.8)^{10} = 0.2684 + 0.1074 = 0.376.$$
(With $c = 8$ it would be $0.678$: the price of discreteness. A randomized test, or a larger $n$, would fix this.)` },
    { k: 'b', pts: 10, topic: '10.4', q: R`Using the data of Exercise 3 ($n = 200$; counts 50, 80, 70; $\hat\theta = 0.55$), test whether the population is in Hardy–Weinberg equilibrium with Pearson's $\chi^2$ goodness-of-fit test at level $0.05$. Give the expected counts, the statistic, the degrees of freedom (justify) and the p-value.`,
      h: [R`Expected counts under $H_0$ use the estimated $\hat\theta$: $E_1 = n(1-\hat\theta)^2$, $E_2 = 2n\hat\theta(1-\hat\theta)$, $E_3 = n\hat\theta^2$.`, R`Degrees of freedom $= (k - 1) - (\text{number of estimated parameters}) = (3 - 1) - 1$.`],
      a: [[R`$E_1$`, '40.5'], [R`$E_2$`, '99'], [R`$E_3$`, '60.5'], [R`$\chi^2$ statistic`, '90.25/40.5+361/99+90.25/60.5'], ['df', '1'], ['p-value', '0.006645']],
      s: R`**Hypotheses.** $H_0$: the genotype probabilities are $\big((1-\theta)^2, 2\theta(1-\theta), \theta^2\big)$ for some $\theta$; $H_1$: they are an arbitrary probability vector $(p_1,p_2,p_3)$.

**Expected counts** with $\hat\theta = 0.55$:
$$E_1 = 200(0.45)^2 = 40.5,\qquad E_2 = 200\cdot2(0.55)(0.45) = 99,\qquad E_3 = 200(0.55)^2 = 60.5.$$
**Pearson's statistic:**
$$\chi^2 = \sum_{j=1}^3\frac{(O_j - E_j)^2}{E_j} = \frac{(50 - 40.5)^2}{40.5} + \frac{(80 - 99)^2}{99} + \frac{(70 - 60.5)^2}{60.5} = 2.228 + 3.646 + 1.492 = 7.37.$$
**Degrees of freedom.** The unrestricted model has $k - 1 = 2$ free parameters; $H_0$ has 1 (we estimated $\theta$). So $\text{df} = 2 - 1 = 1$, and under $H_0$, $\chi^2\xrightarrow{D}\chi^2_1$.

**Decision.** $7.37>3.841$: **reject** Hardy–Weinberg equilibrium at level 0.05. p-value $= P(\chi^2_1>7.37) = 2\Phi(-2.714)\approx0.0066$. There are too few heterozygotes (80 observed vs 99 expected), the classic sign of inbreeding or population substructure. (The LRT statistic $G^2 = 2\sum O_j\log(O_j/E_j) = 7.40$ gives the same conclusion; a Monte Carlo under $H_0$ confirms the $\chi^2_1$ calibration, with rejection rate $0.052$ at nominal $0.05$.)` },
  ] },
]);
