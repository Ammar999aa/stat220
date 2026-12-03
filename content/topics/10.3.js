TOPIC({ id: '10.3', ch: 10, title: 'p-values', summary: 'p-value = smallest α at which the test rejects = P_{H₀}(statistic at least as extreme as observed). Wald: p = 2Φ(−|w|); one-sided: 1 − Φ(w). Evidence scale (< .01, .01–.05, .05–.10, > .1). Under H₀ (continuous T) the p-value is Unif(0,1). What a p-value is NOT.' }, [
R`"Reject at 5%" throws information away: $W = 1.97$ and $W = 6$ both just say "reject". The **p-value** reports **how strongly** the data speak against $H_0$, and lets every reader apply their own $\alpha$: reject exactly when $p\le\alpha$.

(Source: Wasserman §10.2, Def. 10.11 to Thm 10.14, Example 10.15, Exercises 10.11.2, 4, 5.) Prerequisites: <a href="#/learn/10.1">10.1</a>, <a href="#/learn/10.2">10.2 Wald test</a>.`,

DEF(R`p-value (Def. 10.11, Thm 10.12)`, R`Suppose for every $\alpha\in(0,1)$ we have a size-$\alpha$ test with rejection region $R_\alpha$. Then
$$\text{p-value} = \inf\{\alpha: T(x^n)\in R_\alpha\},$$
the **smallest level at which we would reject**. If the tests have the form "reject iff $T\ge c_\alpha$", this equals
$$\text{p-value} = \sup_{\theta\in\Theta_0}P_\theta\big(T(X^n)\ge T(x^n)\big)\quad\overset{\Theta_0 = \{\theta_0\}}{=}\quad P_{\theta_0}\big(T(X^n)\ge T(x^n)\big),$$
where $x^n$ is the **observed** data and $X^n$ a fresh random sample.

**In words:** the probability, computed under $H_0$, of a test statistic **as extreme as or more extreme than** the one actually observed.

**Decision rule:** reject at level $\alpha$ $\iff$ p-value $\le\alpha$.`),
P({ k: 'a', lvl: 1, q: R`A test gives p-value $0.03$. Reject at $\alpha = 0.05$? At $\alpha = 0.01$?`, a: [['5%', { choice: ['Reject', 'Retain'], v: 0 }], ['1%', { choice: ['Reject', 'Retain'], v: 1 }]],
  s: R`$0.03\le0.05$: reject. $0.03>0.01$: retain. The p-value is the cut-off level: every $\alpha\ge0.03$ rejects, every $\alpha<0.03$ retains.` }),
P({ k: 'b', lvl: 1, q: R`One observation $X\sim\Exp(\beta)$ (mean $\beta$). Test $H_0:\beta = 1$ vs $H_1:\beta>1$, rejecting for large $X$. Observed $x = 2.5$. p-value (4 decimals)?`,
  h: [R`p-value $= P_{\beta=1}(X\ge2.5)$.`], a: 'exp(-2.5)',
  s: R`Large $X$ is evidence for larger $\beta$, so "more extreme" means larger. p-value $= P_1(X\ge2.5) = e^{-2.5} = 0.0821$: weak evidence against $H_0$.` }),
NOTE('Evidence scale (Wasserman)', R`<table>
<tr><th>p-value</th><th>evidence against $H_0$</th></tr>
<tr><td>$<0.01$</td><td>very strong</td></tr>
<tr><td>$0.01$ to $0.05$</td><td>strong</td></tr>
<tr><td>$0.05$ to $0.10$</td><td>weak</td></tr>
<tr><td>$>0.1$</td><td>little or none</td></tr>
</table>`),
P({ k: 'c', lvl: 1, q: R`A test yields $p = 0.07$. According to the scale, the evidence against $H_0$ is:`, a: { choice: ['very strong', 'strong', 'weak', 'little or none'], v: 2 }, s: R`$0.05<0.07<0.10$: weak evidence.` }),

H('The Wald p-value'),
THM(R`p-value of the Wald test (Thm 10.13)`, R`If $w = (\hat\theta - \theta_0)/\widehat{\operatorname{se}}$ is the observed Wald statistic for the **two-sided** test,
$$\text{p-value} = P_{\theta_0}(|W|>|w|)\approx P(|Z|>|w|) = 2\Phi(-|w|),\qquad Z\sim N(0,1).$$
**Why both tails:** the test rejects for large $|W|$, so "as extreme" means $|W|\ge|w|$, which includes $W\le-|w|$.

**One-sided** ($H_1:\theta>\theta_0$, reject for large $W$): p-value $\approx P(Z\ge w) = 1 - \Phi(w)$. For $H_1:\theta<\theta_0$: $\Phi(w)$.`),
P({ k: 'd', lvl: 1, q: R`Wald statistic $w = 2.0412$ (two-sided). p-value (4 decimals)?`, a: '0.04122688', s: R`$2\Phi(-2.0412) = 2(0.02061) = 0.0412$. Strong evidence; reject at 5% but not at 1%.` }),
P({ k: 'e', lvl: 2, q: R`**(Passover, Textbook 10.11.6.)** The Wald statistic was $w = -1.7134$. p-value (4 decimals)? Interpret.`, a: '0.08664118',
  s: R`$2\Phi(-1.7134) = 0.0866$: weak evidence that deaths are not equally split around the holiday. Not significant at 5%; the "postpone death" theory is not supported by this test (note $\hat\theta<\frac12$ points in the theory's direction, but the evidence is weak).` }),
P({ k: 'f', lvl: 2, q: R`**(HW11 A2(a), Twain vs Snodgrass.)** With the plug-in se, $w = 3.9446$. p-value (3 significant figures)?`, a: '0.0000799267',
  s: R`$2\Phi(-3.9446) = 0.0000799\approx8.0\times10^{-5}$. Very strong evidence that the mean proportions of three-letter words differ.` }),
P({ k: 'g', lvl: 2, q: R`**(Example 10.15, cholesterol.)** $\bar x = 216.2$, $\bar y = 195.3$, standard errors of the two means $5$ and $2.4$. Wald statistic and p-value (3 significant figures each)?`, a: [['w', '20.9/sqrt(25+2.4^2)'], ['p-value', '2*0.0000821597']],
  h: [R`The standard errors of the means are given, so $\widehat{\operatorname{se}} = \sqrt{5^2 + 2.4^2}$.`],
  s: R`$w = 20.9/\sqrt{25 + 5.76} = 20.9/5.546 = 3.77$; p-value $= 2\Phi(-3.77) = 0.000164$ (Wasserman rounds to 0.0002). Very strong evidence the means differ.` }),
P({ k: 'h', lvl: 2, q: R`**One-sided.** $X_1,\dots,X_9\iid N(\theta,1)$, $H_0:\theta = 0$ vs $H_1:\theta = 1$, reject for large $\bar X$ (HW11 A3 setting). Observed $\bar x = 0.6$. p-value (4 decimals)?`,
  a: '1-0.9640697', h: [R`Under $H_0$, $3\bar X\sim N(0,1)$.`],
  s: R`Only large $\bar X$ counts as extreme: p-value $= P_0(\bar X\ge0.6) = P(Z\ge3\times0.6) = 1 - \Phi(1.8) = 0.0359$. (The two-sided p-value would be twice that.)` }),

H('Exact p-values without normal approximations'),
P({ k: 'i', lvl: 2, q: R`$X\sim\Bin(10,p)$, $H_0:p\le\frac12$ vs $H_1:p>\frac12$, reject for large $X$. Observed $x = 9$. p-value?`,
  h: [R`Composite null: take the sup over $p\le\frac12$ of $P_p(X\ge9)$; it is attained at $p = \frac12$.`], a: '11/1024',
  s: R`$\sup_{p\le1/2}P_p(X\ge9) = P_{1/2}(X\ge9) = \frac{11}{1024} = 0.0107$ (increasing in $p$; see <a href="#/learn/10.1">10.1</a>). Strong evidence, borderline very strong.` }),
P({ k: 'j', lvl: 3, q: R`**(Textbook 10.11.5.)** $X_1,\dots,X_n\iid\Unif(0,\theta)$, $Y = \max X_i$. Test $H_0:\theta = \frac12$ vs $H_1:\theta>\frac12$ by rejecting when $Y>c$. (a) Power function for $\theta\ge c$. (b) $c$ for size $0.05$ with $n = 20$ (5 decimals).`,
  h: [R`$P_\theta(Y\le c) = (c/\theta)^n$ for $0\le c\le\theta$.`],
  a: [['(a) β(θ) (use theta, c, n)', '1-(c/theta)^n', { theta: [0.6, 2], c: [0.3, 0.55], n: [1, 30, 'int'] }], ['(b) c', '0.5*0.95^(1/20)']],
  s: R`(a) $\beta(\theta) = P_\theta(Y>c) = 1 - P_\theta(\text{all }X_i\le c) = 1 - (c/\theta)^n$ for $\theta\ge c$ (by independence); $\beta(\theta) = 0$ for $\theta\le c$.
(b) Size $= \beta(\frac12) = 1 - (2c)^n = 0.05\iff c = \frac12(0.95)^{1/n}$. For $n = 20$: $c = 0.49872$.
Note the Wald test is not appropriate here: $Y$ is not asymptotically normal (page <a href="#/learn/9.3">9.3</a>).` }),
P({ k: 'k', lvl: 3, q: R`(Continuing (j), $n = 20$.) (c) Observed $Y = 0.48$: p-value (4 decimals)? (d) Observed $Y = 0.52$: p-value?`,
  a: [['(c)', '1-0.96^20'], ['(d)', '0']],
  s: R`(c) p-value $= P_{1/2}(Y\ge0.48) = 1 - (0.48/0.5)^{20} = 1 - 0.96^{20} = 0.5580$: no evidence against $H_0$, retain.
(d) Under $H_0$ every $X_i\le\frac12$, so $P_{1/2}(Y\ge0.52) = 0$. p-value $= 0$: the data are **impossible** under $H_0$, so $H_0$ is certainly false. Reject.` }),

H('The distribution of the p-value'),
THM(R`p-values are uniform under $H_0$ (Thm 10.14)`, R`If the test statistic has a continuous distribution, then under $H_0:\theta = \theta_0$ the p-value is $\Unif(0,1)$. Consequently, rejecting when $p\le\alpha$ has type I error probability exactly $\alpha$. Under $H_1$ the p-value tends to be concentrated near 0.`),
P({ k: 'l', lvl: 3, q: R`**Prove Theorem 10.14** (Textbook 10.11.2) for a test that rejects for large $T$, where $T$ has a continuous, strictly increasing CDF $F$ under $H_0$.`,
  h: [R`Write the p-value as a function of the random $T$: $p = P_{\theta_0}(T'\ge t)\big|_{t = T} = 1 - F(T)$.`, R`Probability integral transform: if $F$ is the continuous CDF of $T$, then $F(T)\sim\Unif(0,1)$.`],
  s: R`For observed value $t$, the p-value is $P_{\theta_0}(T\ge t) = 1 - F(t)$ (continuity: $P(T = t) = 0$). As a random variable, $p = 1 - F(T)$. For $u\in(0,1)$:
$$P_{\theta_0}(p\le u) = P_{\theta_0}\big(F(T)\ge1 - u\big) = P_{\theta_0}\big(T\ge F^{-1}(1-u)\big) = 1 - F\big(F^{-1}(1-u)\big) = 1 - (1 - u) = u,$$
using that $F$ is strictly increasing (so we may apply $F^{-1}$ to both sides) and continuous. So $p\sim\Unif(0,1)$ under $H_0$, and $P_{\theta_0}(p\le\alpha) = \alpha$: the type I error is exactly $\alpha$. $\blacksquare$
(For the two-sided Wald test, $p = 2\Phi(-|W|)$ and $P(p\le u) = P(|W|\ge z_{u/2})\to u$: uniform asymptotically.)` }),
P({ k: 'm', lvl: 3, q: R`You run 20 independent tests, all of whose null hypotheses are true (continuous statistics), and reject each when $p\le0.05$. (i) Expected number of rejections? (ii) Probability of at least one rejection (4 decimals)?`,
  a: [['(i)', '1'], ['(ii)', '1-0.95^20']],
  s: R`Each p-value is $\Unif(0,1)$, so each test rejects with probability 0.05. (i) $20\times0.05 = 1$. (ii) $1 - 0.95^{20} = 0.6415$ (by independence). Someone running many tests will almost surely "find" something: this is the multiple-testing problem (Bonferroni, BH on <a href="#/learn/10.7">10.7</a>).` }),

H('What a p-value is NOT'),
WARN('Common misreadings', R`<ol>
<li>**Not $P(H_0\mid\text{data})$.** The p-value is computed **assuming** $H_0$ is true; it is a probability about the data, not about the hypothesis.</li>
<li>**A large p-value is not evidence for $H_0$.** It can happen because $H_0$ is true **or** because the test has low power (small $n$).</li>
<li>**A small p-value does not mean a large effect.** With huge $n$, tiny effects give tiny p-values (statistical vs scientific significance, <a href="#/learn/10.2">10.2</a>).</li>
<li>**Not the probability of a type I error of *this* decision.** The type I error rate $\alpha$ is fixed in advance; the p-value is data dependent.</li>
</ol>`),
P({ k: 'n', lvl: 2, q: R`A study reports $p = 0.40$ for $H_0$: "the new teaching method has no effect". Which conclusion is justified?`, a: { choice: [R`The data give little evidence against $H_0$; the method may or may not work (the test might lack power)`, R`The method has no effect with probability 0.40`, R`$H_0$ is true with probability 0.60`, R`We have shown the method has no effect`], v: 0 },
  s: R`Only the first is right. A p-value is not a probability that $H_0$ is true, and failing to reject never proves $H_0$. Report a CI to see which effect sizes remain plausible.` }),
]);

DRILLS('10.3', [
{ k: 'a', lvl: 1, q: R`Two-sided Wald test, $w = 1.6$. p-value (4 decimals)?`, a: '0.10959858', s: R`$2\Phi(-1.6) = 0.1096$: little or no evidence.` },
{ k: 'b', lvl: 1, q: R`Two-sided Wald test, $w = -2.5$. p-value (4 decimals)?`, a: '0.01241933', s: R`$2\Phi(-2.5) = 0.0124$.` },
{ k: 'c', lvl: 1, q: R`One-sided test ($H_1:\theta>\theta_0$), $w = 2.5$. p-value (4 decimals)?`, a: '0.00620967', s: R`$1 - \Phi(2.5) = 0.0062$, half the two-sided value.` },
{ k: 'd', lvl: 1, q: R`Under $H_0$ (continuous statistic), what is $P(p\text{-value}\le0.1)$?`, a: '0.1', s: R`The p-value is $\Unif(0,1)$ under $H_0$.` },
{ k: 'e', lvl: 2, q: R`Two-sided p-value is $0.03$. For which $|w|$? (3 decimals)`, a: '2.17009038', s: R`$2\Phi(-|w|) = 0.03\Rightarrow|w| = z_{0.015} = 2.170$.` },
{ k: 'f', lvl: 2, q: R`Poisson, $n = 20$, $\bar x = 1.5$, $H_0:\lambda = 1$. p-value with $\widehat{\operatorname{se}} = \sqrt{\bar x/n}$, and with $\operatorname{se}_0 = \sqrt{\lambda_0/n}$ (4 decimals each)?`, a: [['with ŝe', '0.06788913'], ['with se₀', '0.02534732']], s: R`$w = 1.8257\Rightarrow p = 0.0679$; $w_0 = 2.2361\Rightarrow p = 0.0253$.` },
{ k: 'g', lvl: 2, q: R`Two independent samples gave $w = 3.0861$. p-value (3 significant figures)?`, a: '0.00202823', s: R`$2\Phi(-3.0861) = 0.00203$.` },
{ k: 'h', lvl: 2, q: R`Paired comparison gave $w = 2.2942$. p-value (4 decimals)?`, a: '0.02178148', s: R`$2\Phi(-2.2942) = 0.0218$: strong evidence.` },
{ k: 'i', lvl: 3, q: R`$X\sim\Bin(20,p)$, $H_0:p = \frac12$ vs $H_1:p>\frac12$, observed $x = 15$. p-value (4 decimals)?`, a: '21700/1048576', s: R`$P_{1/2}(X\ge15) = 21700/2^{20} = 0.0207$.` },
{ k: 'j', lvl: 3, q: R`$X_1,\dots,X_{10}\iid\Unif(0,\theta)$, $H_0:\theta = 1$ vs $H_1:\theta>1$, reject for large $Y = \max X_i$. Observed $Y = 0.9$. p-value (4 decimals)?`, a: '1-0.9^10', s: R`$P_1(Y\ge0.9) = 1 - 0.9^{10} = 0.6513$.` },
{ k: 'k', lvl: 3, q: R`If $H_1$ is true and the test is consistent, what happens to the p-value as $n\to\infty$?`, a: { choice: ['It tends to 0 (in probability)', 'It stays Unif(0,1)', 'It tends to 1', 'It tends to α'], v: 0 }, s: R`$|W|\to\infty$ in probability under a fixed alternative, so $2\Phi(-|W|)\to0$.` },
{ k: 'l', lvl: 2, q: R`Which statement about $p = 0.01$ is correct?`, a: { choice: [R`If $H_0$ were true, data at least this extreme would occur 1% of the time`, R`$H_0$ is true with probability 1%`, R`The effect is large`, R`$H_1$ is true with probability 99%`], v: 0 }, s: R`The p-value is a tail probability computed under $H_0$.` },
]);
