TOPIC({ id: '10.4', ch: 10, title: 'The χ² distribution and Pearson\'s χ² test', summary: 'χ²_k = sum of k squared iid N(0,1) = Gamma(k/2, 2): mean k, variance 2k. Pearson\'s T = Σ (X_j − np₀ⱼ)²/(np₀ⱼ) ⇝ χ²_{k−1} under H₀: p = p₀; p-value P(χ²_{k−1} > t). k = 2 gives the squared Wald statistic; the multinomial score test IS Pearson, the Wald test is Neyman\'s χ² (HW11 C3). Goodness-of-fit: df = k − 1 − s.' }, [
R`The Wald test handles **one** parameter. Multinomial data (counts in $k$ categories: blood types, dice faces, genetic classes) have **$k - 1$ free parameters**, and you want one test of the whole vector $p = p_0$. Pearson's idea: compare **observed** counts with **expected** counts, square, standardize, and add. A sum of squared (approximately) standard normals has a **$\chi^2$ distribution**.

(Source: Wasserman §10.3, §10.4, §10.8; Homework 11, C3.) Prerequisites: <a href="#/learn/10.2">10.2 Wald test</a>, <a href="#/learn/10.3">10.3 p-values</a>.`,

H('The χ² distribution'),
DEF(R`$\chi^2_k$ (§10.3)`, R`If $Z_1,\dots,Z_k\iid N(0,1)$, then $V = \sum_{i=1}^kZ_i^2\sim\chi^2_k$ ("chi-squared with $k$ degrees of freedom"), with density
$$f(v) = \frac{v^{k/2-1}e^{-v/2}}{2^{k/2}\Gamma(k/2)},\quad v>0,\qquad\text{i.e. }\chi^2_k = \Gam(k/2,\ 2)\ \text{(scale 2)}.$$
$\E V = k$, $\var V = 2k$. Upper quantile $\chi^2_{k,\alpha}$: $P(\chi^2_k>\chi^2_{k,\alpha}) = \alpha$.
<table>
<tr><th>$k$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>$\chi^2_{k,0.05}$</td><td>3.841</td><td>5.991</td><td>7.815</td><td>9.488</td><td>11.070</td></tr>
</table>
Facts: $\chi^2_1 = Z^2$, so $\chi^2_{1,\alpha} = z_{\alpha/2}^2$ (e.g. $1.96^2 = 3.8416$). $\chi^2_2 = \Gam(1,2) = \Exp(2)$ (mean 2), so $P(\chi^2_2>t) = e^{-t/2}$ **exactly**: a calculator-friendly p-value. Independent $\chi^2$'s add: $\chi^2_a + \chi^2_b = \chi^2_{a+b}$.`),
P({ k: 'a', lvl: 1, q: R`$V\sim\chi^2_7$. Give $\E V$ and $\var V$.`, a: [['E V', '7'], ['Var V', '14']], h: [R`$V = \sum_{i=1}^7Z_i^2$, $\E Z^2 = 1$, $\var Z^2 = \E Z^4 - 1 = 3 - 1 = 2$.`],
  s: R`By linearity, $\E V = 7\E Z^2 = 7$. By independence, $\var V = 7\var(Z^2) = 7(\E Z^4 - (\E Z^2)^2) = 7(3 - 1) = 14$. (Or from $\Gam(7/2, 2)$: mean $\alpha\beta = 7$, variance $\alpha\beta^2 = 14$.)` }),
P({ k: 'b', lvl: 1, q: R`$Z\sim N(0,1)$. Compute $P(Z^2>3.8416)$ without a $\chi^2$ table.`, a: '0.05',
  s: R`$P(Z^2>1.96^2) = P(|Z|>1.96) = 0.05$. That is why $\chi^2_{1,0.05} = 3.841$: a $\chi^2_1$ test is just a two-sided $z$-test with the statistic squared.` }),
P({ k: 'c', lvl: 2, q: R`Show $P(\chi^2_2>t) = e^{-t/2}$ and find the upper 5% point $\chi^2_{2,0.05}$ exactly (4 decimals).`, a: '2*log(20)',
  s: R`With $k = 2$ the density is $f(v) = \frac{v^0e^{-v/2}}{2\Gamma(1)} = \frac12e^{-v/2}$, the $\Exp(2)$ density (mean 2). So $P(V>t) = \int_t^\infty\frac12e^{-v/2}\dd v = e^{-t/2}$. Setting $e^{-t/2} = 0.05$: $t = 2\log20 = 5.9915$.` }),
P({ k: 'd', lvl: 2, q: R`Find the MGF $\psi_V(t)$ of $V\sim\chi^2_k$ (for $t<\frac12$), and use it to show that if $V_1\sim\chi^2_a\indep V_2\sim\chi^2_b$ then $V_1 + V_2\sim\chi^2_{a+b}$.`, a: [['ψ(t) (use t, k)', '(1-2*t)^(-k/2)', { t: [-1, 0.4], k: [1, 10, 'int'] }]],
  h: [R`MGF of $\Gam(\alpha,\beta)$ (scale): $(1 - \beta t)^{-\alpha}$. Or compute $\E e^{tZ^2}$ directly and raise to the power $k$ by independence.`],
  s: R`$\chi^2_k = \Gam(k/2, 2)$, so $\psi_V(t) = (1 - 2t)^{-k/2}$, $t<\frac12$. By independence, $\psi_{V_1+V_2}(t) = \psi_{V_1}(t)\psi_{V_2}(t) = (1-2t)^{-a/2}(1-2t)^{-b/2} = (1-2t)^{-(a+b)/2}$, the MGF of $\chi^2_{a+b}$; MGFs determine the distribution.` }),

H(R`Pearson's $\chi^2$ test for multinomial data (§10.4)`),
DEF(R`Pearson's statistic (Def. 10.16, Thm 10.17)`, R`$X = (X_1,\dots,X_k)\sim\text{Multinomial}(n,p)$; the MLE is $\hat p = (X_1/n,\dots,X_k/n)$. To test $H_0:p = p_0$ vs $H_1:p\ne p_0$ use
$$T = \sum_{j=1}^k\frac{(X_j - np_{0j})^2}{np_{0j}} = \sum_{j=1}^k\frac{(O_j - E_j)^2}{E_j},\qquad E_j = \E_{H_0}X_j = np_{0j}.$$
**Theorem:** under $H_0$, $T\xrightarrow{D}\chi^2_{k-1}$. So "reject if $T>\chi^2_{k-1,\alpha}$" has asymptotic level $\alpha$, and the p-value is $P(\chi^2_{k-1}>t)$.

**Why $k-1$ degrees of freedom:** there are $k$ squared terms but the counts satisfy one linear constraint, $\sum_jX_j = n$ (equivalently $\sum_j(O_j - E_j) = 0$), which removes one dimension. $k - 1$ = number of free parameters in $p$.

**Rule of thumb:** the approximation needs all $E_j$ reasonably large (about $\ge5$).`),
P({ k: 'e', lvl: 1, q: R`$n = 120$ rolls of a die, $H_0$: fair. Expected count per face? Degrees of freedom of Pearson's test?`, a: [['E_j', '20'], ['df', '5']], s: R`$E_j = 120\cdot\frac16 = 20$; $k = 6$ faces, so $\text{df} = k - 1 = 5$.` }),
P({ k: 'f', lvl: 2, q: R`The die in (e) gave counts $(25,17,15,23,24,16)$. Compute $T$. Reject fairness at 5% ($\chi^2_{5,0.05} = 11.070$)?`,
  a: [['T', '5'], ['decision', { choice: ['Reject', 'Retain'], v: 1 }]],
  s: R`$O - E = (5,-3,-5,3,4,-4)$, squares $(25,9,25,9,16,16)$, sum $100$. $T = 100/20 = 5<11.070$: retain. (p-value $P(\chi^2_5>5) = 0.416$: no evidence against fairness.) Sanity check: under $H_0$, $\E T\approx k - 1 = 5$, and we got exactly the typical value.` }),
EX(R`Mendel's peas (Example 10.18)`, R`Theory: $p_0 = \left(\frac9{16},\frac3{16},\frac3{16},\frac1{16}\right)$; $n = 556$ peas gave $X = (315,101,108,32)$. Expected: $(312.75, 104.25, 104.25, 34.75)$.
$$T = \frac{2.25^2}{312.75} + \frac{3.25^2}{104.25} + \frac{3.75^2}{104.25} + \frac{2.75^2}{34.75} = 0.47.$$
$\chi^2_{3,0.05} = 7.815$, so retain; p-value $P(\chi^2_3>0.47) = 0.93$. The data do not contradict Mendel's theory. (But "not rejected" is not "proved": the test could lack power.)`),
P({ k: 'g', lvl: 2, q: R`Recompute Mendel's $T$ to 4 decimals.`, a: '0.470024',
  s: R`$0.016187 + 0.101319 + 0.134892 + 0.217626 = 0.4700$.` }),
P({ k: 'h', lvl: 2, q: R`A spinner should land on three colours equally often. In $n = 90$ spins: $(40,25,25)$. Find $T$ and the **exact** p-value of the $\chi^2$ approximation (4 decimals, no table needed).`,
  h: [R`$k = 3$ so df $= 2$, and $P(\chi^2_2>t) = e^{-t/2}$.`], a: [['T', '5'], ['p-value', 'exp(-2.5)']],
  s: R`$E_j = 30$. $T = \frac{100 + 25 + 25}{30} = 5$. df $= 2$: p-value $= e^{-5/2} = 0.0821$. Weak evidence against equal frequencies; retain at 5%.` }),
P({ k: 'i', lvl: 3, q: R`**$k = 2$ is the Wald test.** With two categories, $X_1 = X\sim\Bin(n,p)$, $X_2 = n - X$, $p_0 = (p_0, 1-p_0)$. Show that Pearson's $T = W_0^2$, where $W_0 = \dfrac{\hat p - p_0}{\sqrt{p_0(1-p_0)/n}}$. Then compute $T$ for $n = 100$, $X = 60$, $p_0 = \frac12$.`, a: '4',
  h: [R`$X_2 - n(1-p_0) = -(X - np_0)$, so both numerators equal $(X - np_0)^2$. Add the fractions $\frac1{p_0} + \frac1{1-p_0}$.`],
  s: R`$$T = \frac{(X - np_0)^2}{np_0} + \frac{\big((n - X) - n(1-p_0)\big)^2}{n(1-p_0)} = (X - np_0)^2\cdot\frac1n\left(\frac1{p_0} + \frac1{1-p_0}\right) = \frac{(X - np_0)^2}{np_0(1-p_0)}.$$
Divide numerator and denominator by $n^2$: $T = \frac{(\hat p - p_0)^2}{p_0(1-p_0)/n} = W_0^2$, the squared Wald statistic with the null se (Remark 10.5). Since $W_0\to N(0,1)$, $T\to\chi^2_1$: consistent with df $= k - 1 = 1$.
Numbers: $T = \frac{100 + 100}{50} = 4 = 2^2$ (compare <a href="#/learn/10.2">10.2</a> (b): $W_0 = 2$).` }),
P({ k: 'j', lvl: 2, q: R`A survey has $k = 4$ answer categories, and $H_0$ fully specifies $p_0$. Why does Pearson's statistic have $3$ (not $4$) degrees of freedom?`, a: { choice: [R`The counts sum to $n$, one linear constraint, so only $k - 1 = 3$ free parameters`, R`Because one category is always dropped from the sum`, R`Because $p_0$ was estimated`], v: 0 },
  s: R`$\sum_j(X_j - np_{0j}) = n - n = 0$. The $k$ standardized differences live in a $(k-1)$-dimensional space. (Estimating parameters would remove **more** df: see goodness-of-fit below.)` }),

H('HW11 C3: multinomial Wald and score tests'),
R`Parametrize by the $k - 1$ free probabilities $\mathbf p = (p_1,\dots,p_{k-1})$, $p_k = 1 - \sum_{j<k}p_j$. The log-likelihood is $\ell(\mathbf p) = \sum_{j=1}^kX_j\log p_j$ (+ const). Two derivatives:
$$s_j(\mathbf p) = \frac{\partial\ell}{\partial p_j} = \frac{X_j}{p_j} - \frac{X_k}{p_k},\qquad -\frac{\partial^2\ell}{\partial p_j\partial p_l} = \frac{X_j}{p_j^2}\1\{j = l\} + \frac{X_k}{p_k^2}.$$
Taking expectations ($\E X_j = np_j$): $I_n(\mathbf p) = n\left(D^{-1} + \frac{\mathbf 1\mathbf 1^T}{p_k}\right)$ with $D = \operatorname{diag}(p_1,\dots,p_{k-1})$, and (Sherman–Morrison, check by multiplying) $I_n(\mathbf p)^{-1} = \frac1n\left(D - \mathbf p\mathbf p^T\right)$, the familiar multinomial covariance divided by $n$.`,
THM('Multinomial score and Wald statistics', R`<ul>
<li>**Rao's score test** $R_n = s(p_0)^TI_n(p_0)^{-1}s(p_0) = \displaystyle\sum_{j=1}^k\frac{(X_j - np_{0j})^2}{np_{0j}}$ = **Pearson's $T$** exactly.</li>
<li>**Wald test** $W_n = (\hat{\mathbf p} - \mathbf p_0)^TI_n(\hat{\mathbf p})(\hat{\mathbf p} - \mathbf p_0) = \displaystyle\sum_{j=1}^k\frac{(X_j - np_{0j})^2}{X_j}$ = **Neyman's $\chi^2$** (observed counts in the denominator).</li>
</ul>
Both $\xrightarrow{D}\chi^2_{k-1}$ under $H_0$ and are asymptotically equivalent (their difference $\to0$ in probability). **Comment:** the score test only uses $p_0$ (no estimation, and it is Pearson's test); the Wald test evaluates the information at $\hat p$, so it breaks down if some $X_j = 0$ and is less accurate when counts are small. The likelihood ratio version ($G^2 = 2\sum X_j\log\frac{X_j}{np_{0j}}$) is on <a href="#/learn/10.6">10.6</a>.`),
P({ k: 'k', lvl: 4, q: R`**Derive** $R_n = \sum_{j=1}^k\frac{(X_j - np_{0j})^2}{np_{0j}}$ from the score and the information above.`,
  h: [R`Put $a_j = \frac{X_j - np_{0j}}{p_{0j}}$ for $j = 1,\dots,k$. Then $s_j(p_0) = a_j - a_k$ (the $n$'s cancel), and $\sum_{j=1}^kp_{0j}a_j = \sum_j(X_j - np_{0j}) = 0$.`, R`$s^TI_n^{-1}s = \frac1n\left[\sum_{j<k}p_{0j}s_j^2 - \Big(\sum_{j<k}p_{0j}s_j\Big)^2\right]$.`],
  s: R`Write $p_j$ for $p_{0j}$. With $a_j = (X_j - np_j)/p_j$: $s_j = \frac{X_j}{p_j} - \frac{X_k}{p_k} = (a_j + n) - (a_k + n) = a_j - a_k$. Let $b_j = a_j - a_k$ ($b_k = 0$, so sums over $j<k$ equal sums over all $j$). Using $\sum_jp_ja_j = 0$ and $\sum_jp_j = 1$:
$$\sum_{j}p_jb_j = \sum_jp_ja_j - a_k = -a_k,\qquad\sum_jp_jb_j^2 = \sum_jp_ja_j^2 - 2a_k\sum_jp_ja_j + a_k^2 = \sum_jp_ja_j^2 + a_k^2.$$
With $I_n^{-1} = \frac1n(D - \mathbf p\mathbf p^T)$:
$$R_n = \frac1n\left[\sum_jp_jb_j^2 - \Big(\sum_jp_jb_j\Big)^2\right] = \frac1n\left[\sum_jp_ja_j^2 + a_k^2 - a_k^2\right] = \sum_{j=1}^k\frac{p_j}{n}\cdot\frac{(X_j - np_j)^2}{p_j^2} = \sum_{j=1}^k\frac{(X_j - np_j)^2}{np_j}.\ \blacksquare$$
**Wald** (same algebra, simpler): $(\hat{\mathbf p} - \mathbf p_0)^TI_n(\hat{\mathbf p})(\hat{\mathbf p} - \mathbf p_0) = n\left[\sum_{j<k}\frac{(\hat p_j - p_{0j})^2}{\hat p_j} + \frac{\big(\sum_{j<k}(\hat p_j - p_{0j})\big)^2}{\hat p_k}\right]$ and $\sum_{j<k}(\hat p_j - p_{0j}) = -(\hat p_k - p_{0k})$, so it equals $n\sum_{j=1}^k\frac{(\hat p_j - p_{0j})^2}{\hat p_j} = \sum_j\frac{(X_j - np_{0j})^2}{X_j}$.` }),
P({ k: 'l', lvl: 3, q: R`Compute the multinomial **Wald** statistic (Neyman's $\chi^2$) for Mendel's data $X = (315,101,108,32)$, $p_0 = (9,3,3,1)/16$, $n = 556$ (4 decimals). Same conclusion as Pearson?`, a: [['Wald', '0.487187'], ['same conclusion?', { choice: ['Yes, retain', 'No'], v: 0 }]],
  s: R`$\sum\frac{(O_j - E_j)^2}{O_j} = \frac{5.0625}{315} + \frac{10.5625}{101} + \frac{14.0625}{108} + \frac{7.5625}{32} = 0.4872$, close to Pearson's $0.4700$. Both are far below $7.815$: retain.` }),

H('Goodness-of-fit tests (§10.8)'),
DEF('χ² goodness-of-fit for a parametric model', R`To check $H_0$: "the data are iid from the model $\{f(x;\theta):\theta\in\Theta\}$" with $\theta = (\theta_1,\dots,\theta_s)$:
<ol><li>Cut the line into $k$ bins $I_1,\dots,I_k$; let $N_j$ = number of observations in $I_j$ and $p_j(\theta) = \int_{I_j}f(x;\theta)\dd x$.</li>
<li>Estimate $\theta$ by $\tilde\theta$, maximizing the **multinomial (binned) likelihood** $\prod_jp_j(\theta)^{N_j}$.</li>
<li>$Q = \displaystyle\sum_{j=1}^k\frac{(N_j - np_j(\tilde\theta))^2}{np_j(\tilde\theta)}\xrightarrow{D}\chi^2_{k-1-s}$ under $H_0$ (Thm 10.29). p-value $\approx P(\chi^2_{k-1-s}>q)$.</li></ol>
**Each estimated parameter costs one degree of freedom.** Caution: using the ordinary MLE from the raw data instead of $\tilde\theta$ does not give exactly $\chi^2_{k-1-s}$; the true p-value then lies between those from $\chi^2_{k-1-s}$ and $\chi^2_{k-1}$ (Chernoff–Lehmann). And as always, not rejecting does not show the model is right.`),
P({ k: 'm', lvl: 2, q: R`You test whether data are normal, estimating $\mu$ and $\sigma^2$ from binned counts in $k = 8$ bins. Degrees of freedom of $Q$?`, a: '5', s: R`$k - 1 - s = 8 - 1 - 2 = 5$.` }),
P({ k: 'n', lvl: 3, q: R`Counts of events per day on $n = 100$ days, binned as $\{0\},\{1\},\{2\},\{\ge3\}$: $N = (30,40,20,10)$. Poisson model; the binned MLE is $\tilde\lambda = 1.1336$, with expected counts $(32.187, 36.487, 20.681, 10.644)$. Compute $Q$ and the p-value (4 decimals each).`,
  h: [R`$k = 4$, $s = 1$, so df $= 2$ and $P(\chi^2_2>q) = e^{-q/2}$.`], a: [['Q', '0.548223'], ['p-value', '0.760247']],
  s: R`$Q = \frac{2.187^2}{32.187} + \frac{3.513^2}{36.487} + \frac{0.681^2}{20.681} + \frac{0.644^2}{10.644} = 0.1486 + 0.3382 + 0.0224 + 0.0390 = 0.5482$. df $= 4 - 1 - 1 = 2$, p-value $= e^{-0.5482/2} = 0.7602$. No evidence against the Poisson model.` }),
]);

DRILLS('10.4', [
{ k: 'a', lvl: 1, q: R`$\chi^2_{10}$: mean and variance?`, a: [['mean', '10'], ['variance', '20']], s: R`$k$ and $2k$.` },
{ k: 'b', lvl: 1, q: R`$\chi^2_k$ is $\Gam(\alpha,\beta)$ (scale) with which $\alpha$, $\beta$? (Give for $k = 6$.)`, a: [['α', '3'], ['β', '2']], s: R`$\Gam(k/2, 2) = \Gam(3,2)$.` },
{ k: 'c', lvl: 1, q: R`$P(\chi^2_2>4)$ (4 decimals)?`, a: 'exp(-2)', s: R`$e^{-4/2} = 0.1353$.` },
{ k: 'd', lvl: 1, q: R`Pearson test with $k = 5$ categories, $p_0$ fully specified. Degrees of freedom?`, a: '4', s: R`$k - 1 = 4$.` },
{ k: 'e', lvl: 2, q: R`$n = 100$, $p_0 = (0.25,0.25,0.25,0.25)$, counts $(18,22,30,30)$. Pearson $T$? Reject at 5% ($\chi^2_{3,0.05} = 7.815$)?`, a: [['T', '4.32'], ['decision', { choice: ['Reject', 'Retain'], v: 1 }]], s: R`$E_j = 25$: $(49 + 9 + 25 + 25)/25 = 4.32<7.815$. Retain.` },
{ k: 'f', lvl: 2, q: R`$n = 100$, $p_0 = (0.5,0.25,0.25)$, counts $(50,30,20)$. $T$ and the exact $\chi^2_2$ p-value (4 decimals)?`, a: [['T', '2'], ['p-value', 'exp(-1)']], s: R`$E = (50,25,25)$, $T = 0 + 1 + 1 = 2$, p $= e^{-1} = 0.3679$.` },
{ k: 'g', lvl: 2, q: R`Binomial: $n = 400$, $X = 220$, $H_0:p = 0.5$. Pearson's $T$ with $k = 2$?`, a: '4', s: R`$T = W_0^2 = \left(\frac{0.55 - 0.5}{\sqrt{0.25/400}}\right)^2 = 2^2 = 4$. Or $\frac{20^2}{200} + \frac{20^2}{200} = 4$.` },
{ k: 'h', lvl: 2, q: R`Goodness-of-fit of an exponential model (1 parameter estimated from binned counts) with $k = 6$ bins: df?`, a: '4', s: R`$6 - 1 - 1 = 4$.` },
{ k: 'i', lvl: 2, q: R`Pearson statistic $t = 8$ with df $= 4$. p-value (4 decimals)? (Use $P(\chi^2_4>t) = e^{-t/2}(1 + t/2)$.)`, a: 'exp(-4)*(1+4)', s: R`$e^{-4}\cdot5 = 0.0916$. Weak evidence. (For even df, $\chi^2_{2m}$ tail $= e^{-t/2}\sum_{i<m}(t/2)^i/i!$, a Poisson sum.)` },
{ k: 'j', lvl: 3, q: R`For multinomial data, which classical statistic is the Rao **score** test of $H_0:p = p_0$?`, a: { choice: [R`Pearson's $\sum(X_j - np_{0j})^2/(np_{0j})$`, R`Neyman's $\sum(X_j - np_{0j})^2/X_j$`, R`$2\sum X_j\log\frac{X_j}{np_{0j}}$`], v: 0 }, s: R`The score test uses the information at $p_0$, giving expected counts in the denominator: Pearson. Neyman's is the Wald test; the $G^2$ is the LRT.` },
{ k: 'k', lvl: 3, q: R`Why does the multinomial Wald statistic fail when some $X_j = 0$?`, a: { choice: [R`It divides by $X_j$ (the information is evaluated at $\hat p_j = 0$)`, R`Because $T$ becomes negative`, R`Because df becomes $k$`], v: 0 }, s: R`$W_n = \sum(X_j - np_{0j})^2/X_j$ has a zero denominator. Pearson's test has no such problem.` },
]);
