TOPIC({ id: '10.7', ch: 10, title: 'Neyman–Pearson, t-tests, multiple testing', summary: 'Neyman–Pearson: for simple vs simple, rejecting for large L(θ₁)/L(θ₀) is most powerful; use it to beat a given test (add H₀-impossible regions). t-test: T = √n(X̄−µ₀)/S ~ t_{n−1}; paired t-test on Wᵢ = Xᵢ − Yᵢ. Multiple testing: Bonferroni (pᵢ < α/m, controls FWER) and Benjamini–Hochberg (step-up, controls FDR). Goodness of fit with estimated parameters: df k−1−s.' }, [
R`Three tools that HW11 and the final need on top of the Wald test (<a href="#/learn/10.2">10.2</a>) and the LRT (<a href="#/learn/10.6">10.6</a>):
<ol>
<li>**Neyman–Pearson**: which test is *best* (most powerful) for a given size. Lets you prove a test is optimal, or show how to improve a test (HW11 B1(d)).</li>
<li>**The t-test** and **paired t-test**: the exact small-sample test for normal means (HW11 C2).</li>
<li>**Multiple testing**: what to do when you run many tests at once (Wasserman §10.7, Exercise 10.11).</li>
</ol>
Reminder (<a href="#/learn/10.1">10.1</a>): size $= \sup_{\theta\in\Theta_0}P_\theta(\text{reject})$, power $\beta(\theta) = P_\theta(\text{reject})$. (Source: Wasserman §10.7, §10.10; Homework 11.)`,

H('1. The Neyman–Pearson lemma'),
THM('Neyman–Pearson (Wasserman Thm 10.30)', R`Test a **simple** null against a **simple** alternative: $H_0:\theta = \theta_0$ vs $H_1:\theta = \theta_1$. Let
$$T(\mathbf x) = \frac{\mathcal L(\theta_1)}{\mathcal L(\theta_0)} = \frac{\prod_{i=1}^nf(x_i;\theta_1)}{\prod_{i=1}^nf(x_i;\theta_0)}.$$
If we reject when $T>k$ and choose $k$ with $P_{\theta_0}(T>k) = \alpha$, then **this test is the most powerful size-$\alpha$ test**: every other test with size $\le\alpha$ has power $\le\beta(\theta_1)$.

**Recipe on an exam:**
<ol>
<li>Write $T$ and simplify; take logs.</li>
<li>Show $T$ is an increasing (or decreasing) function of a simple statistic $S$ (often $\sum x_i$, $\bar x$, $x_{(1)}$, $x_{(n)}$). Then "$T>k$" $\iff$ "$S>c$" (or $S<c$).</li>
<li>Find $c$ from the **null** distribution of $S$: $P_{\theta_0}(S>c) = \alpha$.</li>
<li>Power: $P_{\theta_1}(S>c)$.</li>
<li>**UMP bonus:** if the test from step 2–3 does not depend on which $\theta_1>\theta_0$ you picked, it is most powerful against **every** $\theta_1>\theta_0$: uniformly most powerful (UMP) for $H_1:\theta>\theta_0$.</li>
</ol>`),
NOTE('Why it works (one-line proof idea)', R`Let $R^*$ be the NP region and $R$ any other region with $P_0(R)\le\alpha = P_0(R^*)$. On $R^*\setminus R$ we have $f_1>kf_0$; on $R\setminus R^*$, $f_1\le kf_0$. So
$$P_1(R^*) - P_1(R) = \int_{R^*\setminus R}f_1 - \int_{R\setminus R^*}f_1\ \ge\ k\left[\int_{R^*\setminus R}f_0 - \int_{R\setminus R^*}f_0\right] = k\big[P_0(R^*) - P_0(R)\big]\ \ge0.$$
In words: NP spends its "$\alpha$ budget" on the points where the alternative is most likely relative to the null.`),

P({ k: 'a', lvl: 1, q: R`$X_1,\dots,X_n\iid N(\theta,1)$, $H_0:\theta = 0$ vs $H_1:\theta = 1$. Simplify $\log T(\mathbf x) = \log\frac{\mathcal L(1)}{\mathcal L(0)}$ in terms of $s = \sum x_i$ and $n$.`, h: [R`$\log f(x;\theta) = -\frac12(x - \theta)^2$ + const. Expand $-(x-1)^2 + x^2$.`], a: [['use s, n', 's - n/2', { s: [-10, 10], n: [1, 30, 'int'] }]], s: R`$\log T = \sum\left[-\frac12(x_i - 1)^2 + \frac12x_i^2\right] = \sum\left(x_i - \frac12\right) = s - \frac n2$. Increasing in $s$, so the NP test rejects for large $\bar x$.` }),
P({ k: 'b', lvl: 2, q: R`Continue with $n = 4$, $\alpha = 0.05$. The NP test rejects if $\bar X>c$. Find $c$ and the power at $\theta = 1$ (use $z_{0.05} = 1.645$, or R).`, h: [R`Under $H_0$, $\bar X\sim N(0, 1/n)$.`], a: [['c', '1.644854/2'], ['power', '0.63876']], s: R`$P_0(\bar X>c) = 1 - \Phi(c\sqrt n) = 0.05\Rightarrow c = z_{0.05}/\sqrt n = 1.645/2 = 0.822$. Power: under $\theta = 1$, $\bar X\sim N(1, 1/4)$, $P_1(\bar X>0.822) = 1 - \Phi\big(2(0.822 - 1)\big) = 1 - \Phi(1.645 - 2) = \Phi(0.355) = 0.639$. Same $c$ for every $\theta_1>0$: this test is UMP for $H_1:\theta>0$. (This is HW11 A3 with $n = 4$.)` }),
P({ k: 'c', lvl: 2, q: R`$X_1,\dots,X_5\iid\Exp(\beta)$ (mean $\beta$), $H_0:\beta = 1$ vs $H_1:\beta = 2$, $\alpha = 0.05$. The NP test rejects for large $\sum X_i$. Find the cut-off $c$ and the power.`, h: [R`$\log T = -5\log2 - \frac{\sum x_i}2 + \sum x_i = -5\log 2 + \frac12\sum x_i$, increasing in $\sum x_i$.`, R`Under $\beta$: $\frac2\beta\sum X_i\sim\chi^2_{10}$. $\chi^2_{10,0.05} = 18.307$.`], a: [['c', '18.30704/2'], ['power', '0.51760']], s: R`Size: $P_1(\sum X_i>c) = P(\chi^2_{10}>2c) = 0.05\Rightarrow 2c = 18.307$, $c = 9.154$. Power: under $\beta = 2$, $\frac22\sum X_i = \sum X_i\sim\chi^2_{10}$, so $P_2(\sum X_i>9.154) = P(\chi^2_{10}>9.154) = 0.518$ (R: <code>1 - pchisq(9.1535, 10)</code>). The cut-off does not depend on the value $2$: UMP for $H_1:\beta>1$.` }),

EX(R`Beating a given test (the HW11 B1(d) idea, different model)`, R`$X_1, X_2\iid\Unif(0,\theta)$, $H_0:\theta = 1$ vs $H_1:\theta>1$. Someone proposes
$$\phi:\ \text{reject if }X_1 + X_2>C.$$
**Size.** Under $\theta = 1$, $(X_1, X_2)$ is uniform on the unit square. For $1\le C\le2$, the triangle $\{x_1 + x_2>C\}$ has area $(2 - C)^2/2$. Set $= \alpha$: $C = 2 - \sqrt{2\alpha}$. For $\alpha = 0.05$: $C = 2 - \sqrt{0.1} = 1.684$.

**What does NP say?** For any $\theta_1>1$:
$$T = \frac{\mathcal L(\theta_1)}{\mathcal L(1)} = \frac{\theta_1^{-2}\,\1\{x_{(2)}\le\theta_1\}}{\1\{x_{(2)}\le1\}} = \begin{cases}\theta_1^{-2}, & x_{(2)}\le1,\\ +\infty, & 1<x_{(2)}\le\theta_1.\end{cases}$$
$T$ is **infinite whenever $\max(X_1,X_2)>1$**: such a point is impossible under $H_0$, so NP rejects there for free (it costs $0$ size). Inside the unit square $T$ is constant, so any region of area $\alpha$ there completes a most powerful test.

**Improved test:** $\phi^*$: reject if $X_1 + X_2>C$ **or** $\max(X_1,X_2)>1$.
<ul>
<li>Same size: $P_1(\max>1) = 0$, so $P_1(\phi^*\text{ rejects}) = P_1(X_1 + X_2>C) = \alpha$.</li>
<li>More powerful: $\phi$ fails to reject e.g. $(X_1, X_2) = (1.3, 0.2)$ (sum $1.5<C$), which is impossible under $H_0$. $\phi^*$ rejects it. For every $\theta>1$, $P_\theta(\phi^*) > P_\theta(\phi)$.</li>
</ul>
**General principle:** adding to the rejection region any set with $P_{\theta}(\cdot) = 0$ for all $\theta\in\Theta_0$ keeps the size and cannot lower the power. Look for data values the null cannot produce (support constraints!).`),
P({ k: 'd', lvl: 3, q: R`In the example above ($\alpha = 0.05$, $C = 2 - \sqrt{0.1}$), compute the power at $\theta = 2$ of (i) $\phi$ and (ii) $\phi^*$.`, h: [R`Under $\theta = 2$, $(X_1,X_2)$ is uniform on $[0,2]^2$ (area 4). (i) Area of $\{x_1 + x_2>C\}$ in $[0,2]^2$ is $4 - C^2/2$.`, R`(ii) $\phi^*$ does **not** reject only if $(X_1, X_2)\in[0,1]^2$ and $X_1 + X_2\le C$: area $1 - \alpha$.`], a: [['(i)', '1 - (2-sqrt(0.1))^2/8'], ['(ii)', '1 - 0.95/4']], s: R`(i) $P_2(X_1 + X_2>C) = \frac{4 - C^2/2}{4} = 1 - \frac{C^2}8 = 1 - \frac{2.835}{8} = 0.646$. (ii) $1 - \frac{1 - \alpha}{4} = 1 - \frac{0.95}4 = 0.7625$. A simulation in R ($10^6$ draws, <code>set.seed(220)</code>) gives $0.645$ and $0.763$. $\phi^*$ is most powerful by NP (it rejects where $T = \infty$ and uses area $\alpha$ where $T$ is constant).` }),
P({ k: 'e', lvl: 3, q: R`$X\sim\Bin(10, p)$, $H_0: p = 0.5$ vs $H_1: p = 0.8$. The NP test rejects for large $X$. What is the size of "reject if $X\ge9$"?`, h: [R`$T = (0.8/0.5)^x(0.2/0.5)^{10-x} = 1.6^x0.4^{10-x}$ is increasing in $x$.`], a: '11/1024', s: R`$P_{0.5}(X\ge9) = \frac{\binom{10}9 + \binom{10}{10}}{2^{10}} = \frac{11}{1024} = 0.0107$. With discrete data you cannot hit $\alpha = 0.05$ exactly ($P(X\ge8) = 56/1024 = 0.0547>0.05$); the NP test of size $\le0.05$ is "$X\ge9$" (or a randomised test, which we do not use in this course).` }),

H('2. The t-test and the paired t-test'),
DEF(R`The $t$ distribution`, R`If $Z\sim N(0,1)$, $V\sim\chi^2_k$ and $Z\indep V$, then
$$\frac{Z}{\sqrt{V/k}}\sim t_k,\qquad f(t) = \frac{\Gamma\left(\frac{k+1}2\right)}{\sqrt{k\pi}\,\Gamma\left(\frac k2\right)}\left(1 + \frac{t^2}k\right)^{-(k+1)/2}.$$
$t_1$ is Cauchy; $t_k\to N(0,1)$ as $k\to\infty$; heavier tails than the normal, so $t_{k,\alpha/2}>z_{\alpha/2}$. Quantiles (R <code>qt(0.975, k)</code>, 3 decimals): $t_{4,0.025} = 2.776$, $t_{5,0.025} = 2.571$, $t_{9,0.025} = 2.262$, $t_{15,0.025} = 2.131$; one-sided $t_{5,0.05} = 2.015$, $t_{9,0.05} = 1.833$.`),
THM('One-sample t-test (Wasserman §10.10.2)', R`$X_1,\dots,X_n\iid N(\mu,\sigma^2)$, **both unknown**; $H_0:\mu = \mu_0$ vs $H_1:\mu\ne\mu_0$.
$$T = \frac{\sqrt n(\bar X_n - \mu_0)}{S_n},\qquad S_n^2 = \frac1{n-1}\sum(X_i - \bar X_n)^2.$$
**Claim:** under $H_0$, $T\sim t_{n-1}$ exactly. Size-$\alpha$ test: reject if $|T|>t_{n-1,\alpha/2}$. p-value $= 2P(t_{n-1}>|t_{\text{obs}}|)$.

**Proof.** Write $T = \dfrac{Z}{\sqrt{V/(n-1)}}$ with
$$Z = \frac{\sqrt n(\bar X_n - \mu_0)}{\sigma}\sim N(0,1)\ \text{(under }H_0\text{, }\bar X_n\sim N(\mu_0,\sigma^2/n)),\qquad V = \frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2_{n-1}.$$
For a normal sample $\bar X_n\indep S_n^2$, hence $Z\indep V$, and by the definition above $T\sim t_{n-1}$. The unknown $\sigma$ cancels: $\frac{Z}{\sqrt{V/(n-1)}} = \frac{\sqrt n(\bar X - \mu_0)/\sigma}{S_n/\sigma}$. $\square$

For large $n$, $S_n\xrightarrow{P}\sigma$ and the t-test is essentially the Wald test (Slutsky). The LRT for this problem is the same test (<a href="#/learn/10.6">10.6</a>, problem m).`),
P({ k: 'f', lvl: 1, q: R`$n = 16$, $\bar x = 10.9$, $s = 2$, $H_0:\mu = 10$. Compute $T$. Is $|T|>t_{15,0.025} = 2.131$?`, a: [['T', '4*0.9/2'], ['decision', { choice: ['reject', 'do not reject'], v: 1 }]], s: R`$T = \sqrt{16}(0.9)/2 = 1.8<2.131$: do not reject at 5%.` }),
P({ k: 'g', lvl: 2, q: R`Data $5.1, 4.8, 5.6, 5.3, 5.9, 5.0, 5.4, 5.7, 4.9, 5.5$; $H_0:\mu = 5$. Given $\bar x = 5.32$, $s = 0.3645$: (i) $T$, (ii) two-sided p-value from $t_9$ (R: <code>2*(1-pt(T,9))</code>), (iii) the p-value you would (wrongly) get from $N(0,1)$.`, a: [['(i) T', '0.32*sqrt(10)/0.3645393'], ['(ii)', '0.021544'], ['(iii)', '0.0055047']], s: R`(i) $T = \sqrt{10}(0.32)/0.3645 = 2.776$. (ii) $2P(t_9>2.776) = 0.0215$. (iii) $2(1 - \Phi(2.776)) = 0.0055$. With $n = 10$, using the normal instead of $t_9$ overstates the evidence by a factor of about 4. Both reject at 5% here, but the correct p-value is $0.0215$.` }),

THM('Paired t-test (HW11 C2 idea)', R`Data come in **pairs** $(X_i, Y_i)$, $i = 1,\dots,n$ (same patient before/after, same plot two fertilisers), iid bivariate normal with means $\mu_X,\mu_Y$, variances $\sigma_X^2,\sigma_Y^2$, correlation $\rho$. Test $H_0:\mu_X = \mu_Y$.

**Step 1: reduce to one sample.** $W_i = X_i - Y_i$. A linear combination of a bivariate normal vector is normal, and the pairs are iid, so the $W_i$ are iid
$$W_i\sim N(\mu_W,\sigma_W^2),\qquad\mu_W = \mu_X - \mu_Y,\qquad\sigma_W^2 = \sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y.$$
**Step 2:** $H_0:\mu_X = \mu_Y\iff\mu_W = 0$. Apply the one-sample t-test to the $W$'s:
$$T_W = \frac{\bar W}{\sqrt{S_W^2/n}}\sim t_{n-1}\ \text{under }H_0.$$
**Why pair?** $X_i$ and $Y_i$ are usually positively correlated ($\rho>0$), so $\sigma_W^2<\sigma_X^2 + \sigma_Y^2$: subtracting removes the subject-to-subject variation. A two-sample test that ignores the pairing uses the wrong (too large) variance and also wrongly assumes $X\indep Y$.`),
P({ k: 'h', lvl: 1, q: R`$\sigma_X = 3$, $\sigma_Y = 4$, $\rho = 0.5$. Compute $\sigma_W^2 = \var(X_i - Y_i)$.`, a: '9+16-2*0.5*3*4', s: R`$\var(X - Y) = \var X + \var Y - 2\cov(X,Y) = 9 + 16 - 2(0.5)(3)(4) = 13$, versus $25$ if they were independent.` }),
P({ k: 'i', lvl: 3, q: R`Blood pressure of 6 patients before ($X$) and after ($Y$) a drug: $X = (142, 138, 150, 145, 160, 148)$, $Y = (135, 136, 141, 140, 152, 146)$. Paired t-test of $H_0:\mu_X = \mu_Y$. Give $\bar w$, $s_W$, $T_W$, the two-sided p-value, and the decision at 5%.`, h: [R`$W = (7, 2, 9, 5, 8, 2)$. Compare $|T_W|$ with $t_{5,0.025} = 2.571$.`], a: [[R`$\bar w$`, '5.5'], [R`$s_W$`, 'sqrt(45.5/5)'], [R`$T_W$`, '5.5/(sqrt(45.5/5)/sqrt(6))'], ['p-value', '0.0066037'], ['decision', { choice: ['reject H0', 'do not reject H0'], v: 0 }]], s: R`$W = (7,2,9,5,8,2)$, $\bar w = 33/6 = 5.5$. Deviations $1.5, -3.5, 3.5, -0.5, 2.5, -3.5$, squares sum $2.25 + 12.25 + 12.25 + 0.25 + 6.25 + 12.25 = 45.5$; $s_W^2 = 45.5/5 = 9.1$, $s_W = 3.017$. $T_W = 5.5/(3.017/\sqrt6) = 4.466>2.571$. p $= 2P(t_5>4.466) = 0.0066$: reject; the drug lowers blood pressure. If you (wrongly) ran an unpaired two-sample t-test (Welch) you would get p $= 0.21$: the patient-to-patient variation hides the effect.` }),
P({ k: 'j', lvl: 4, q: R`Prove the claim in Step 1 that $\bar W$ and $S_W^2$ satisfy the t-test assumptions, i.e. that $W_1,\dots,W_n$ are **iid** normal, and find $\E W_i$, $\var W_i$. Then state the distribution of $T_W$ under $H_0$ and why.`, s: R`Independence: $W_i = g(X_i, Y_i)$ with $g(x,y) = x - y$, and the pairs $(X_i, Y_i)$ are independent across $i$, so the $W_i$ are independent (**functions of independent random vectors are independent**). Identically distributed: the pairs have the same distribution, so the $W_i$ do too. Normality: $(X_i, Y_i)$ is bivariate normal, so every linear combination $aX_i + bY_i$ is normal (with $a = 1$, $b = -1$; e.g. via the MGF $\E e^{t(X - Y)} = \exp\left(t\mu_W + \frac{t^2}2\sigma_W^2\right)$). Moments: $\E W_i = \mu_X - \mu_Y$ (**linearity**), $\var W_i = \sigma_X^2 + \sigma_Y^2 - 2\cov(X_i, Y_i) = \sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y$. Under $H_0$, $\mu_W = 0$, so $\sqrt n\bar W/\sigma_W\sim N(0,1)$, $(n-1)S_W^2/\sigma_W^2\sim\chi^2_{n-1}$, independent (normal sample), and $T_W = \frac{\sqrt n\bar W/\sigma_W}{\sqrt{S_W^2/\sigma_W^2}}\sim t_{n-1}$ by definition of the $t$ distribution.` }),

H('3. Multiple testing'),
R`Run $m$ tests each at level $\alpha$. Each one alone has a $5\%$ false-alarm chance, but **the chance of at least one false rejection** grows quickly: with $m$ independent true nulls it is $1 - (1-\alpha)^m$. For $m = 20$, $\alpha = 0.05$: $1 - 0.95^{20} = 0.64$.`,
P({ k: 'k', lvl: 1, q: R`10 independent tests, all nulls true, each at $\alpha = 0.05$. Probability of at least one false rejection?`, a: '1-0.95^10', s: R`$1 - 0.95^{10} = 0.401$.` }),
THM('Bonferroni (Wasserman Thm 10.24)', R`Given p-values $P_1,\dots,P_m$, **reject $H_{0i}$ if $P_i<\alpha/m$.** Then the **family-wise error rate** $P(\text{at least one false rejection})\le\alpha$.

**Proof.** Let $R_i$ = "the true null $H_{0i}$ is rejected". By **the union bound** (Boole), and since a valid p-value satisfies $P(P_i<\alpha/m)\le\alpha/m$ under $H_{0i}$:
$$P\Big(\bigcup_iR_i\Big)\le\sum_{i:\ H_{0i}\text{ true}}P(R_i)\le m\cdot\frac\alpha m = \alpha.$$
No independence needed. The price: very conservative (low power) when $m$ is large.`),
DEF('False discovery rate and Benjamini–Hochberg', R`With $V$ = number of false rejections and $R$ = number of rejections, the **false discovery proportion** is $V/R$ (and $0$ if $R = 0$); **FDR** $= \E(\text{FDP})$. BH procedure at level $\alpha$:
<ol>
<li>Sort the p-values: $P_{(1)}<\dots<P_{(m)}$.</li>
<li>Compare $P_{(i)}$ with the line $\ell_i = \dfrac{i\alpha}{C_mm}$, where $C_m = 1$ for independent tests, $C_m = \sum_{j=1}^m\frac1j$ otherwise.</li>
<li>$R = \max\{i: P_{(i)}<\ell_i\}$ (the **largest** such $i$).</li>
<li>Reject the $R$ hypotheses with the smallest p-values (all $P_i\le P_{(R)}$).</li>
</ol>
**Theorem (BH):** $\text{FDR}\le\frac{m_0}m\alpha\le\alpha$, $m_0$ = number of true nulls. **Step-up:** it is the *last* crossing that counts, so a p-value above its own line can still be rejected if a larger one is below its line.`),
EX(R`$m = 6$ independent tests, $\alpha = 0.05$`, R`Sorted p-values and lines $\ell_i = i(0.05)/6$:
<table>
<tr><th>$i$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>$P_{(i)}$</td><td>0.004</td><td>0.018</td><td>0.030</td><td>0.031</td><td>0.045</td><td>0.500</td></tr>
<tr><td>$\ell_i$</td><td>0.0083</td><td>0.0167</td><td>0.0250</td><td>0.0333</td><td>0.0417</td><td>0.0500</td></tr>
<tr><td>$P_{(i)}<\ell_i$?</td><td>yes</td><td>no</td><td>no</td><td>yes</td><td>no</td><td>no</td></tr>
</table>
<ul>
<li>**No correction** (reject if $P_i<0.05$): 5 rejections.</li>
<li>**Bonferroni** ($P_i<0.05/6 = 0.00833$): 1 rejection.</li>
<li>**BH:** the largest $i$ with $P_{(i)}<\ell_i$ is $i = 4$, so reject the 4 smallest, including $P_{(2)}, P_{(3)}$ which were above their own lines. (R check: <code>p.adjust(p, "BH") &lt; 0.05</code> gives the first four.)</li>
</ul>`),
P({ k: 'l', lvl: 2, q: R`$m = 8$ tests, $\alpha = 0.05$, sorted p-values $0.001, 0.006, 0.011, 0.018, 0.040, 0.074, 0.20, 0.61$. Number of rejections by (i) Bonferroni, (ii) BH (independent tests)?`, h: [R`Bonferroni cut $0.05/8 = 0.00625$. BH lines $i\cdot0.00625$: $0.00625, 0.0125, 0.01875, 0.025, 0.03125, \dots$`], a: [['(i)', '2'], ['(ii)', '4']], s: R`(i) $0.001, 0.006<0.00625$: 2. (ii) Lines: $0.00625, 0.0125, 0.01875, 0.025, 0.03125, 0.0375, 0.04375, 0.05$. $P_{(1)}..P_{(4)} = 0.001, 0.006, 0.011, 0.018$ are all below; $0.040>0.03125$, $0.074>0.0375$, $0.20$, $0.61$ above. $R = 4$.` }),
P({ k: 'm', lvl: 3, q: R`Same 6 p-values as the example ($0.004, 0.018, 0.030, 0.031, 0.045, 0.500$) but **without** assuming independence, so $C_6 = 1 + \frac12 + \dots + \frac16 = 2.45$. How many does BH reject?`, h: [R`Lines are now $i(0.05)/(2.45\cdot6) = 0.0034\,i$: $0.0034, 0.0068, 0.0102, 0.0136, 0.0170, 0.0204$.`], a: '0', s: R`$P_{(1)} = 0.004>0.0034$, and all larger ones are also above their lines ($0.018>0.0068$, $0.030>0.0102$, ...). No $i$ qualifies: $R = 0$, reject nothing. The dependence-robust version is even stricter than Bonferroni here ($0.004<0.0083$ would be rejected by Bonferroni).` }),

H('4. Goodness of fit with estimated parameters (§10.8, brief)'),
NOTE(R`df $= k - 1 - s$`, R`To check a parametric model $\{f(x;\theta)\}$ with $s$ parameters: bin the line into $k$ intervals, count $N_j$, estimate $\theta$ **from the binned (multinomial) likelihood** $\prod_jp_j(\theta)^{N_j}$, and compute $Q = \sum_j\frac{(N_j - np_j(\tilde\theta))^2}{np_j(\tilde\theta)}$. Under $H_0$, $Q\xrightarrow{D}\chi^2_{k-1-s}$: **one df lost per estimated parameter.** (Using the ordinary MLE from the raw data instead gives a p-value between those of $\chi^2_{k-1-s}$ and $\chi^2_{k-1}$, Chernoff–Lehmann.) Pearson's $\chi^2$ with fully specified $p_0$ ($s = 0$) is on <a href="#/learn/10.4">10.4</a>. Not rejecting does **not** prove the model is right: the test may just have low power.`),
P({ k: 'n', lvl: 2, q: R`You test whether counts follow a Poisson model (1 parameter, estimated) using $k = 6$ bins. Degrees of freedom and the 5% critical value?`, a: [['df', '4'], ['critical value', '9.487729']], s: R`df $= 6 - 1 - 1 = 4$; $\chi^2_{4,0.05} = 9.488$.` }),
]);

DRILLS('10.7', [
  { k: '01', lvl: 1, q: R`$t_{9,0.025}$ (3 decimals)?`, a: '2.262157', s: R`$2.262$ (vs $z_{0.025} = 1.96$).` },
  { k: '02', lvl: 1, q: R`Bonferroni threshold for $m = 2638$ tests at $\alpha = 0.05$ (Wasserman Ex. 10.25)?`, a: '0.05/2638', s: R`$0.05/2638 = 1.895\times10^{-5}$.` },
  { k: '03', lvl: 1, q: R`Paired data, $n = 12$ pairs. Degrees of freedom of the paired t statistic?`, a: '11', s: R`$n - 1 = 11$: it is a one-sample t-test on the $W_i$.` },
  { k: '04', lvl: 2, q: R`Wasserman Ex. 10.28: 10 independent p-values $0.00017, 0.00448, 0.00671, 0.00907, 0.01220, 0.33626, 0.39341, 0.53882, 0.58125, 0.98617$, $\alpha = 0.05$. Rejections by (i) Bonferroni, (ii) BH?`, a: [['(i)', '2'], ['(ii)', '5']], s: R`(i) Threshold $0.005$: $0.00017, 0.00448$. (ii) Lines $0.005i$: $0.0122<0.025$ at $i = 5$; $0.336>0.03$ at $i = 6$ and all later ones fail. $R = 5$.` },
  { k: '05', lvl: 2, q: R`One-sample t: $n = 5$, $\bar x = 12.4$, $s = 1.5$, $H_0:\mu = 11$. $T$ and decision at 5% two-sided ($t_{4,0.025} = 2.776$)?`, a: [['T', 'sqrt(5)*1.4/1.5'], ['decision', { choice: ['reject', 'do not reject'], v: 1 }]], s: R`$T = \sqrt5(1.4)/1.5 = 2.087<2.776$: do not reject.` },
  { k: '06', lvl: 2, q: R`NP for $\Pois(\lambda)$, $H_0:\lambda = 1$ vs $H_1:\lambda = 3$. $\log T$ as a function of $s = \sum x_i$ and $n$?`, a: [['use s, n', 's*log(3) - 2*n', { s: [0, 30, 'int'], n: [1, 20, 'int'] }]], s: R`$\log T = \sum[x_i\log3 - 3 - (x_i\log1 - 1)] = s\log3 - 2n$: increasing in $s$, reject for large $\sum X_i$, which is $\Pois(n)$ under $H_0$.` },
  { k: '07', lvl: 2, q: R`In drill 06 with $n = 1$: size of "reject if $X\ge4$"?`, a: '1 - exp(-1)*(1+1+1/2+1/6)', s: R`$P_1(X\ge4) = 1 - e^{-1}(1 + 1 + \frac12 + \frac16) = 0.0190$.` },
  { k: '08', lvl: 2, q: R`Paired differences $W = (3, -1, 4, 2)$. Compute $T_W$.`, a: '2/(sqrt(14/3)/2)', s: R`$\bar w = 2$, deviations $1, -3, 2, 0$, $s_W^2 = 14/3$, $s_W = 2.160$, $T_W = 2/(2.160/2) = 1.852<t_{3,0.025} = 3.182$: do not reject.` },
  { k: '09', lvl: 3, q: R`$X_1,\dots,X_n\iid\Unif(0,\theta)$, $H_0:\theta = 1$ vs $H_1:\theta = 2$. The NP ratio $\mathcal L(2)/\mathcal L(1)$ equals $2^{-n}$ when $x_{(n)}\le1$ and what when $1<x_{(n)}\le2$?`, a: { choice: ['+∞ (the null density is 0)', '2^n', '0', '1'], v: 0 }, s: R`$\mathcal L(1) = 0$ when some $x_i>1$, so the ratio is $+\infty$: always reject there. That region costs no size.` },
  { k: '10', lvl: 3, q: R`In drill 09 with $n = 3$, $\alpha = 0.1$: a most powerful test rejects if $X_{(3)}>1$ or $X_{(3)}<c$. Find $c$ and the power at $\theta = 2$.`, h: [R`$P_1(X_{(3)}<c) = c^3$. Under $\theta = 2$: $P(X_{(3)}>1) = 1 - (1/2)^3$, $P(X_{(3)}<c) = (c/2)^3$.`], a: [['c', '0.1^(1/3)'], ['power', '1 - 1/8 + 0.1/8']], s: R`$c^3 = 0.1\Rightarrow c = 0.464$. Power $= P_2(X_{(3)}>1) + P_2(X_{(3)}<c) = \frac78 + \frac{0.1}8 = 0.8875$. (Any size-0.1 region inside $[0,1]^3$ gives the same power, because $T$ is constant there.)` },
  { k: '11', lvl: 3, q: R`Which procedure controls the **false discovery rate** at $\alpha$ (for independent tests) rather than the family-wise error rate?`, a: { choice: ['Benjamini–Hochberg', 'Bonferroni', 'Testing each at level α', 'Wald'], v: 0 }, s: R`BH: $\text{FDR}\le\frac{m_0}m\alpha$. Bonferroni controls $P(V\ge1)\le\alpha$, which is stronger and more conservative.` },
  { k: '12', lvl: 4, q: R`Goodness of fit for a normal model ($\mu,\sigma^2$ estimated from the binned likelihood) with $k = 8$ bins gives $Q = 12.1$. p-value (R: <code>1 - pchisq(12.1, 5)</code>)?`, a: '0.033446', s: R`df $= 8 - 1 - 2 = 5$; $P(\chi^2_5>12.1) = 0.0334$. Reject normality at 5%.` },
]);
