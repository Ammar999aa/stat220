TOPIC({ id: '10.2', ch: 10, title: 'The Wald test', summary: 'W = (θ̂ − θ₀)/ŝe; reject H₀: θ = θ₀ when |W| > z_{α/2}. Asymptotic size α (proof). Power formula (Thm 10.6) with proof. Two-sample comparison of proportions and means with the plug-in se, paired comparisons, and the duality: reject iff θ₀ is outside the 1−α CI.' }, [
R`You already know from Chapter 9 that most estimators are asymptotically normal: $\hat\theta\approx N(\theta,\widehat{\operatorname{se}}^2)$. The Wald test turns that fact into a test with one idea: **measure the distance from $\hat\theta$ to $\theta_0$ in units of standard error.** If $\hat\theta$ is more than about 2 standard errors away from $\theta_0$, the value $\theta_0$ looks implausible.

(Source: Wasserman §10.1, Def. 10.3 to Thm 10.10; Homework 11, A1 and A2(a).) Background: <a href="#/learn/10.1">10.1 the testing framework</a> (power, size), <a href="#/learn/9.3">9.3</a> and <a href="#/learn/9.4">9.4</a> (where $\widehat{\operatorname{se}}$ comes from).`,

DEF(R`The Wald test (Def. 10.3)`, R`Test $H_0:\theta = \theta_0$ vs $H_1:\theta\ne\theta_0$. Assume $\hat\theta$ is asymptotically normal: $\dfrac{\hat\theta - \theta_0}{\widehat{\operatorname{se}}}\xrightarrow{D}N(0,1)$ under $H_0$. The **size-$\alpha$ Wald test** is
$$\text{reject }H_0\text{ when }|W|>z_{\alpha/2},\qquad W = \frac{\hat\theta - \theta_0}{\widehat{\operatorname{se}}}.$$
For $\alpha = 0.05$: reject when $|W|>1.96$.

**Two versions (Remark 10.5):** $\widehat{\operatorname{se}}$ evaluated at $\hat\theta$ (the usual one), or $\operatorname{se}_0$ computed **under $H_0$** at $\theta = \theta_0$. Both are valid asymptotically; they can disagree in small samples.`),
P({ k: 'a', lvl: 1, q: R`$X_1,\dots,X_{100}\iid\Ber(p)$ with $\hat p = 0.6$. Wald statistic for $H_0:p = 0.5$ using $\widehat{\operatorname{se}} = \sqrt{\hat p(1-\hat p)/n}$ (4 decimals)? Reject at $\alpha = 0.05$?`,
  a: [['W', '0.1/sqrt(0.24/100)'], ['decision', { choice: ['Reject H₀', 'Retain H₀'], v: 0 }]],
  s: R`$\widehat{\operatorname{se}} = \sqrt{0.6\cdot0.4/100} = 0.04899$, $W = \frac{0.6 - 0.5}{0.04899} = 2.0412$. Since $|W|>1.96$, reject at the 5% level.` }),
P({ k: 'b', lvl: 1, q: R`Same data, but use the null standard error $\operatorname{se}_0 = \sqrt{p_0(1-p_0)/n}$.`, a: '2',
  s: R`$\operatorname{se}_0 = \sqrt{0.25/100} = 0.05$, $W_0 = 0.1/0.05 = 2$. Still rejects at 5%. Under $H_0$ both statistics are $\approx N(0,1)$.` }),

THM(R`Asymptotic size (Thm 10.4), with proof`, R`$P_{\theta_0}(|W|>z_{\alpha/2})\to\alpha$ as $n\to\infty$.

**Proof.** Under $\theta = \theta_0$, $W = (\hat\theta - \theta_0)/\widehat{\operatorname{se}}\xrightarrow{D}Z\sim N(0,1)$ (asymptotic normality; if $\widehat{\operatorname{se}}$ replaces the true se, use $\widehat{\operatorname{se}}/\operatorname{se}\xrightarrow{P}1$ and **Slutsky**). Since $\{|z|>z_{\alpha/2}\}$ has boundary of probability zero under $N(0,1)$,
$$P_{\theta_0}(|W|>z_{\alpha/2})\to P(|Z|>z_{\alpha/2}) = 2\big(1 - \Phi(z_{\alpha/2})\big) = 2\cdot\frac\alpha2 = \alpha.\qquad\blacksquare$$`),
P({ k: 'c', lvl: 2, q: R`**(Textbook 10.11.12(a).)** $X_1,\dots,X_n\iid\Pois(\lambda)$. With $n = 20$, $\bar x = 1.5$, test $H_0:\lambda = 1$ at $\alpha = 0.05$. Give (i) $W$ with $\widehat{\operatorname{se}} = \sqrt{\hat\lambda/n}$, (ii) $W_0$ with $\operatorname{se}_0 = \sqrt{\lambda_0/n}$ (4 decimals each).`,
  h: [R`MLE $\hat\lambda = \bar X$, $I_n(\lambda) = n/\lambda$, so $\operatorname{se} = \sqrt{\lambda/n}$.`],
  a: [['(i) W', '0.5/sqrt(1.5/20)'], ['(ii) W₀', '0.5/sqrt(1/20)']],
  s: R`$\hat\lambda = \bar X$ and $\var(\bar X) = \lambda/n$ (or $1/I_n(\lambda)$). The size-$\alpha$ Wald test rejects when $|W|>z_{\alpha/2}$ with
(i) $W = \frac{1.5 - 1}{\sqrt{1.5/20}} = \frac{0.5}{0.2739} = 1.8257$: $|W|<1.96$, **retain**.
(ii) $W_0 = \frac{0.5}{\sqrt{1/20}} = 2.2361$: $|W_0|>1.96$, **reject**.
The two versions disagree here! Both are asymptotically valid; with $n = 20$ the choice matters. On an exam, say which se you use.` }),
P({ k: 'd', lvl: 2, q: R`**(Textbook 10.11.6, Passover.)** Of 1919 deaths, 922 were in the week before the holiday. Model the count as $\Bin(1919,\theta)$ and test $H_0:\theta = \frac12$ with the Wald test ($\widehat{\operatorname{se}}$ at $\hat\theta$). Give $W$ (3 decimals) and the 95% CI for $\theta$ (4 decimals).`,
  a: [['W', '-1.713388'], ['CI lower', '0.458104'], ['CI upper', '0.502813']],
  s: R`$\hat\theta = 922/1919 = 0.48046$, $\widehat{\operatorname{se}} = \sqrt{\hat\theta(1-\hat\theta)/1919} = 0.011405$.
$W = (0.48046 - 0.5)/0.011405 = -1.713$. $|W|<1.96$: **retain** $H_0$ at 5%.
CI: $0.48046\pm1.96(0.011405) = (0.4581, 0.5028)$, which contains $0.5$ (consistent with retaining; see Thm 10.10 below). The p-value $2\Phi(-1.713) = 0.087$ is computed on <a href="#/learn/10.3">10.3</a>: weak evidence at most.` }),

H('Power of the Wald test (HW11 A1: prove Theorem 10.6)'),
THM(R`Power of the Wald test (Thm 10.6)`, R`If the true value is $\theta_*\ne\theta_0$, the power is approximately
$$\beta(\theta_*)\approx1 - \Phi\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} + z_{\alpha/2}\right) + \Phi\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} - z_{\alpha/2}\right).$$
Since $\widehat{\operatorname{se}}\to0$ as $n$ grows: the power is large when $\theta_*$ is far from $\theta_0$, and when $n$ is large.`),
P({ k: 'e', lvl: 3, q: R`**Prove Theorem 10.6** (Textbook 10.11.1 = HW11 A1).`,
  h: [R`Under $\theta_*$, the quantity that is approximately $N(0,1)$ is $Z_n = (\hat\theta - \theta_*)/\widehat{\operatorname{se}}$, **not** $W$.`, R`Write $W = Z_n + \frac{\theta_* - \theta_0}{\widehat{\operatorname{se}}}$ and split $\{|W|>z_{\alpha/2}\} = \{W>z_{\alpha/2}\}\cup\{W<-z_{\alpha/2}\}$ (disjoint).`],
  s: R`**Step 1 (what is normal under $\theta_*$).** When the true value is $\theta_*$, asymptotic normality gives $Z_n = \frac{\hat\theta - \theta_*}{\widehat{\operatorname{se}}}\approx N(0,1)$ (by the CLT / MLE asymptotics, plus Slutsky for $\widehat{\operatorname{se}}$).

**Step 2 (re-centre $W$).** Add and subtract $\theta_*$:
$$W = \frac{\hat\theta - \theta_0}{\widehat{\operatorname{se}}} = \frac{\hat\theta - \theta_*}{\widehat{\operatorname{se}}} + \frac{\theta_* - \theta_0}{\widehat{\operatorname{se}}} = Z_n - \delta,\qquad\delta = \frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}}.$$

**Step 3 (split the two tails; they are disjoint).**
$$\beta(\theta_*) = P_{\theta_*}(|W|>z_{\alpha/2}) = P_{\theta_*}(W>z_{\alpha/2}) + P_{\theta_*}(W<-z_{\alpha/2}).$$
Right tail: $P(Z_n - \delta>z_{\alpha/2}) = P(Z_n>\delta + z_{\alpha/2})\approx1 - \Phi(\delta + z_{\alpha/2})$.
Left tail: $P(Z_n - \delta<-z_{\alpha/2}) = P(Z_n<\delta - z_{\alpha/2})\approx\Phi(\delta - z_{\alpha/2})$.

**Step 4 (add).**
$$\beta(\theta_*)\approx1 - \Phi\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} + z_{\alpha/2}\right) + \Phi\left(\frac{\theta_0 - \theta_*}{\widehat{\operatorname{se}}} - z_{\alpha/2}\right).\qquad\blacksquare$$
**Why "approximately":** $\delta$ changes with $n$, so this is not a limit statement; we treat $\widehat{\operatorname{se}}$ as a fixed number and use the normal approximation of $Z_n$ at that $n$. Check: at $\theta_* = \theta_0$, $\delta = 0$ and the formula gives $1 - \Phi(z_{\alpha/2}) + \Phi(-z_{\alpha/2}) = \alpha$, the size.` }),
P({ k: 'f', lvl: 2, q: R`Wald test of $H_0:\theta = 0$ at $\alpha = 0.05$ with $\widehat{\operatorname{se}} = 0.1$. Approximate power at $\theta_* = 0.2$ (4 decimals)?`,
  h: [R`$\delta = (\theta_0 - \theta_*)/\widehat{\operatorname{se}} = -2$.`],
  a: '1-0.484047+0.0000375',
  s: R`$\delta = -2$: $\beta\approx1 - \Phi(-2 + 1.96) + \Phi(-2 - 1.96) = 1 - \Phi(-0.04) + \Phi(-3.96) = 0.51595 + 0.00004 = 0.5160$. When the true effect is exactly 2 standard errors, the Wald test only detects it about half the time. The second term (rejecting on the "wrong" side) is negligible.` }),
P({ k: 'g', lvl: 3, q: R`Bernoulli, $n = 100$, $H_0:p = 0.5$, $\alpha = 0.05$. Approximate the power at $p_* = 0.6$, using $\operatorname{se} = \sqrt{0.6\cdot0.4/100}$ (4 decimals).`,
  a: '0.532407',
  s: R`$\operatorname{se} = 0.04899$, $\delta = (0.5 - 0.6)/0.04899 = -2.0412$. $\beta\approx1 - \Phi(-0.0812) + \Phi(-4.0012) = 0.5324$.` }),
P({ k: 'h', lvl: 4, q: R`**(Textbook 10.11.9.)** Let $\hat\theta$ be the MLE with $\widehat{\operatorname{se}} = \{nI(\hat\theta)\}^{-1/2}$, and consider the size-$\alpha$ Wald test of $H_0:\theta = \theta_0$. Let $\theta_1>\theta_0$. Show that $\beta(\theta_1)\to1$.`,
  h: [R`Under $\theta_1$: $\hat\theta\xrightarrow{P}\theta_1$ (consistency) and $\sqrt n\,\widehat{\operatorname{se}} = I(\hat\theta)^{-1/2}\xrightarrow{P}I(\theta_1)^{-1/2}$ (CMT). What happens to $W$?`],
  s: R`Under $\theta_1$:
$$W = \frac{\hat\theta - \theta_0}{\widehat{\operatorname{se}}} = \sqrt n\,\sqrt{I(\hat\theta)}\,(\hat\theta - \theta_0).$$
By **consistency of the MLE**, $\hat\theta\xrightarrow{P}\theta_1$, so $\hat\theta - \theta_0\xrightarrow{P}\theta_1 - \theta_0>0$, and by the **CMT** (I continuous, positive) $\sqrt{I(\hat\theta)}\xrightarrow{P}\sqrt{I(\theta_1)}>0$. Hence $W/\sqrt n\xrightarrow{P}c = \sqrt{I(\theta_1)}(\theta_1 - \theta_0)>0$.
Then
$$P_{\theta_1}(W>z_{\alpha/2}) \ge P_{\theta_1}\big(W/\sqrt n>c/2\big)\quad\text{as soon as }\sqrt n\,c/2>z_{\alpha/2},$$
and $P(W/\sqrt n>c/2)\ge1 - P(|W/\sqrt n - c|\ge c/2)\to1$ (definition of $\xrightarrow{P}$). So $1\ge\beta(\theta_1)\ge P_{\theta_1}(W>z_{\alpha/2})\to1$. (Alternatively: in Thm 10.6, $\delta = (\theta_0 - \theta_1)/\widehat{\operatorname{se}}\to-\infty$, giving $1 - \Phi(-\infty) + \Phi(-\infty) = 1$.)` }),

H('Comparing two groups'),
EX(R`Two proportions (Example 10.7) and two means (Example 10.8)`, R`**Proportions.** $X\sim\Bin(m,p_1)$, $Y\sim\Bin(n,p_2)$ independent. Test $H_0:\delta = 0$ with $\delta = p_1 - p_2$:
$$\hat\delta = \hat p_1 - \hat p_2,\qquad\widehat{\operatorname{se}} = \sqrt{\frac{\hat p_1(1-\hat p_1)}{m} + \frac{\hat p_2(1-\hat p_2)}{n}},\qquad W = \frac{\hat p_1 - \hat p_2}{\widehat{\operatorname{se}}}.$$
**Means.** $X_1,\dots,X_m$ and $Y_1,\dots,Y_n$ independent samples with means $\mu_1,\mu_2$. The **nonparametric plug-in** estimate of $\delta = \mu_1 - \mu_2$ is $\bar X - \bar Y$ with
$$\widehat{\operatorname{se}} = \sqrt{\frac{s_1^2}{m} + \frac{s_2^2}{n}},\qquad W = \frac{\bar X - \bar Y}{\sqrt{s_1^2/m + s_2^2/n}},$$
where $s_1^2,s_2^2$ are the sample variances. **Why the variances add:** $\var(\bar X - \bar Y) = \var\bar X + \var\bar Y$ **by independence** of the two samples. No normality assumption is needed: the CLT does the work.`),
P({ k: 'i', lvl: 2, q: R`Algorithm 1 makes 30 errors on 200 test cases; algorithm 2 makes 55 errors on a **different** set of 250 cases. Wald statistic for $H_0:p_1 = p_2$ (4 decimals)? Reject at 5%?`,
  a: [['W', '-1.923847'], ['decision', { choice: ['Reject H₀', 'Retain H₀'], v: 1 }]],
  s: R`$\hat p_1 = 0.15$, $\hat p_2 = 0.22$. $\widehat{\operatorname{se}} = \sqrt{\frac{0.15\cdot0.85}{200} + \frac{0.22\cdot0.78}{250}} = \sqrt{0.0006375 + 0.0006864} = 0.03639$. $W = -0.07/0.03639 = -1.9238$. $|W|<1.96$: retain at 5% (just barely).` }),
P({ k: 'j', lvl: 3, q: R`**(HW11 A2(a), Textbook 10.11.7.)** Proportion of three-letter words. Twain (8 essays): .225 .262 .217 .240 .230 .229 .235 .217. Snodgrass (10 essays): .209 .205 .196 .210 .202 .207 .224 .223 .220 .201. Wald test for equal means with the **nonparametric plug-in** se, i.e. plug-in variances $\hat\sigma^2 = \frac1n\sum(x_i - \bar x)^2$. Give $\hat\delta$, $\widehat{\operatorname{se}}$, $W$, and the 95% CI (4 significant figures).`,
  h: [R`$\bar x_T = 0.231875$, $\bar x_S = 0.2097$. Plug-in variances (divide by $n$): $\hat\sigma_T^2 = 0.00018561$, $\hat\sigma_S^2 = 0.00008401$.`],
  a: [[R`$\hat\delta$`, '0.022175'], ['se', '0.0056216'], ['W', '3.94462'], ['CI lower', '0.0111567'], ['CI upper', '0.0331933']],
  s: R`$\hat\delta = 0.231875 - 0.2097 = 0.022175$.
"Nonparametric plug-in" means the variance of each sample is estimated by the plug-in functional $\hat\sigma^2 = \frac1n\sum(x_i - \bar x)^2$ (page 7.2).
$\widehat{\operatorname{se}} = \sqrt{0.00018561/8 + 0.00008401/10} = \sqrt{0.00002320 + 0.00000840} = 0.005622$.
$W = 0.022175/0.005622 = 3.94$, so $|W|>1.96$: **reject** equality of means at 5%.
p-value $= 2\Phi(-3.94)\approx0.00008$ (see <a href="#/learn/10.3">10.3</a>): very strong evidence against $H_0$.
95% CI for $\mu_T - \mu_S$: $0.022175\pm1.96(0.005622) = (0.0112, 0.0332)$, which excludes $0$.
**Conclusion:** the Snodgrass essays use systematically fewer three-letter words, which suggests a different author. (With $\frac1{n-1}$ sample variances instead, $\widehat{\operatorname{se}} = 0.00599$, $W = 3.70$: same conclusion. Caveat: $n = 8, 10$ is small for a large-sample method; part (b), the <a href="#/learn/10.5">permutation test</a>, avoids that.)` }),
EX(R`Paired comparison (end of Example 10.7)`, R`If **both** algorithms are run on the **same** test cases, the samples are dependent and the two-sample se is wrong. Instead, for each case let $D_i = X_i - Y_i$ and test $H_0:\delta = \E D_i = 0$ with
$$\hat\delta = \bar D,\qquad\widehat{\operatorname{se}} = \frac{s}{\sqrt n},\quad s^2 = \frac1n\sum_{i=1}^n(D_i - \bar D)^2,\qquad W = \frac{\bar D}{\widehat{\operatorname{se}}}.$$
The pairing removes the case-to-case variability that both algorithms share. With normal data and small $n$ this becomes the paired $t$-test of HW11 C2 (see <a href="#/learn/10.7">10.7</a>).`),
P({ k: 'k', lvl: 2, q: R`On the same 100 test cases: algorithm 1 is right and algorithm 2 wrong in 15 cases ($D_i = 1$), the reverse in 5 cases ($D_i = -1$), and they agree in 80 cases ($D_i = 0$). Paired Wald statistic (4 decimals)?`,
  h: [R`$\bar D = 0.10$. $s^2 = \overline{D^2} - \bar D^2$ with $\overline{D^2} = 20/100$.`],
  a: '0.1/sqrt(0.19/100)',
  s: R`$\bar D = (15 - 5)/100 = 0.10$; $s^2 = 0.20 - 0.01 = 0.19$; $\widehat{\operatorname{se}} = \sqrt{0.19/100} = 0.04359$; $W = 2.2942>1.96$: reject equal accuracy at 5%.` }),
P({ k: 'l', lvl: 3, q: R`Why can't you use the two-sample se $\sqrt{s_1^2/m + s_2^2/n}$ in (k)?`, a: { choice: [R`The two samples are dependent (same test cases), so $\var(\bar X - \bar Y)\ne\var\bar X + \var\bar Y$; the covariance term is missing`, R`Because the data are Bernoulli`, R`Because $m = n$`], v: 0 },
  s: R`$\var(\bar X - \bar Y) = \var\bar X + \var\bar Y - 2\cov(\bar X,\bar Y)$. The sum formula uses **independence**, which fails when both are measured on the same cases. Differencing first ($D_i$) handles the covariance automatically.` }),

H('Tests and confidence intervals are the same thing'),
THM(R`Duality (Thm 10.10)`, R`The size-$\alpha$ Wald test rejects $H_0:\theta = \theta_0$ **if and only if** $\theta_0\notin C$, where
$$C = \big(\hat\theta - z_{\alpha/2}\widehat{\operatorname{se}},\ \hat\theta + z_{\alpha/2}\widehat{\operatorname{se}}\big)$$
is the $1-\alpha$ Wald confidence interval. **Testing = checking whether the null value is in the CI.**`),
P({ k: 'm', lvl: 2, q: R`A 95% Wald CI for $\theta$ is $(0.02, 0.15)$. At $\alpha = 0.05$, which nulls does the Wald test reject: $\theta_0 = 0$ and $\theta_0 = 0.1$?`, a: { choice: [R`Reject $\theta_0 = 0$, retain $\theta_0 = 0.1$`, R`Retain both`, R`Reject both`, R`Retain $0$, reject $0.1$`], v: 0 },
  s: R`$0\notin(0.02,0.15)$: reject. $0.1\in(0.02, 0.15)$: retain. (A 99% interval is wider, so it could contain 0: rejecting at 5% does not imply rejecting at 1%.)` }),
P({ k: 'n', lvl: 3, q: R`**Prove Theorem 10.10** (Textbook 10.11.3).`,
  s: R`Chain of equivalences ($\widehat{\operatorname{se}}>0$):
$$|W|>z_{\alpha/2}\iff|\hat\theta - \theta_0|>z_{\alpha/2}\widehat{\operatorname{se}}\iff\theta_0>\hat\theta + z_{\alpha/2}\widehat{\operatorname{se}}\ \text{ or }\ \theta_0<\hat\theta - z_{\alpha/2}\widehat{\operatorname{se}}\iff\theta_0\notin C.$$
(Multiply $|W|>z_{\alpha/2}$ by $\widehat{\operatorname{se}}>0$; unpack the absolute value.) $\blacksquare$` }),
WARN('Statistically significant is not the same as important', R`"Reject $H_0$" (statistically significant) only says $\theta_0$ is outside the CI. If the whole CI is very close to $\theta_0$, the effect is real but tiny (not **scientifically** significant). With huge $n$, $\widehat{\operatorname{se}}\to0$ and even trivial effects are rejected. Report the CI, not only the decision.`),
]);

DRILLS('10.2', [
{ k: 'a', lvl: 1, q: R`$\hat\theta = 5.4$, $\widehat{\operatorname{se}} = 0.25$. Wald statistic for $H_0:\theta = 5$?`, a: '1.6', s: R`$W = 0.4/0.25 = 1.6$; $|W|<1.96$, retain at 5%.` },
{ k: 'b', lvl: 1, q: R`At $\alpha = 0.01$, the two-sided Wald test rejects when $|W|>$ ? (3 decimals)`, a: '2.576', s: R`$z_{0.005} = 2.576$.` },
{ k: 'c', lvl: 1, q: R`$W = -2.3$. Reject $H_0$ at $\alpha = 0.05$? At $\alpha = 0.01$?`, a: [['5%', { choice: ['Reject', 'Retain'], v: 0 }], ['1%', { choice: ['Reject', 'Retain'], v: 1 }]], s: R`$2.3>1.96$ but $2.3<2.576$.` },
{ k: 'd', lvl: 2, q: R`Two independent samples: $m = 50$, $\bar x = 52$, $s_1 = 4$; $n = 40$, $\bar y = 49$, $s_2 = 5$. Wald statistic for equal means (4 decimals)?`, a: '3/sqrt(16/50+25/40)', s: R`$\widehat{\operatorname{se}} = \sqrt{0.32 + 0.625} = 0.9721$, $W = 3/0.9721 = 3.0861$. Reject.` },
{ k: 'e', lvl: 2, q: R`Same data as (d): 95% Wald CI for $\mu_1 - \mu_2$ (lower, upper; 4 decimals).`, a: [['lower', '3-1.96*sqrt(0.945)'], ['upper', '3+1.96*sqrt(0.945)']], s: R`$3\pm1.96(0.9721) = (1.0947, 4.9053)$; excludes 0, matching the rejection.` },
{ k: 'f', lvl: 2, q: R`$X_i\iid\Exp(\beta)$ (mean $\beta$), $n = 50$, $\bar x = 2.5$. Wald statistic for $H_0:\beta = 2$ using $\widehat{\operatorname{se}} = \hat\beta/\sqrt n$ (4 decimals)?`, a: '0.5/(2.5/sqrt(50))', h: [R`$I_n(\beta) = n/\beta^2$, so $\operatorname{se} = \beta/\sqrt n$.`], s: R`$\widehat{\operatorname{se}} = 2.5/\sqrt{50} = 0.3536$, $W = 1.4142$. Retain.` },
{ k: 'g', lvl: 2, q: R`Wald test at $\alpha = 0.05$, $\widehat{\operatorname{se}} = 0.2$, true $\theta_* = \theta_0 + 0.5$. Approximate power (4 decimals)?`, a: '0.705406', s: R`$\delta = -2.5$: $1 - \Phi(-0.54) + \Phi(-4.46) = 0.7054$.` },
{ k: 'h', lvl: 2, q: R`What does the power formula of Thm 10.6 give at $\theta_* = \theta_0$ (any $\alpha$)?`, a: { choice: [R`$\alpha$`, '1', '0', R`$1 - \alpha$`], v: 0 }, s: R`$1 - \Phi(z_{\alpha/2}) + \Phi(-z_{\alpha/2}) = \alpha/2 + \alpha/2 = \alpha$.` },
{ k: 'i', lvl: 3, q: R`To have power about $0.8$ at $\theta_*$ (two-sided, $\alpha = 0.05$, ignoring the tiny wrong-side term), how many standard errors must $|\theta_* - \theta_0|$ be? (Use $z_{0.2} = 0.8416$; 4 decimals.)`, a: '1.96+0.8416', s: R`Need $1 - \Phi(z_{\alpha/2} - |\delta|) = 0.8$, i.e. $|\delta| - 1.96 = 0.8416$, $|\delta| = 2.8016$ standard errors.` },
{ k: 'j', lvl: 3, q: R`A 95% CI for $p_1 - p_2$ is $(-0.01, 0.09)$. The 5% Wald test of $H_0:p_1 = p_2$:`, a: { choice: ['retains H₀', 'rejects H₀', 'cannot be decided from the CI'], v: 0 }, s: R`$0$ is inside the interval, so by Thm 10.10 the test retains.` },
{ k: 'k', lvl: 3, q: R`Paired data: $n = 25$ differences with $\bar d = 1.2$ and plug-in $s = 2.5$. Paired Wald statistic?`, a: '1.2/(2.5/5)', s: R`$\widehat{\operatorname{se}} = 2.5/5 = 0.5$, $W = 2.4$. Reject at 5%, not at 1%.` },
]);
