TOPIC({ id: '10.5', ch: 10, title: 'The permutation test', summary: 'Exact, distribution-free test of H₀: F_X = F_Y. Under H₀ the group labels are arbitrary, so every relabelling of the pooled data is equally likely. p-value = fraction of relabellings with T ≥ t_obs. Exact by listing all C(N,m) splits; Monte Carlo with B random shuffles in R.' }, [
R`**Idea in one sentence:** if the treatment does nothing, then the labels "X" and "Y" are just stickers we put on the numbers, so shuffling the stickers should produce statistics that look like the one we observed. If our observed statistic is more extreme than almost all shuffled versions, the labels matter, and we reject $H_0$.

Why bother, when we already have the Wald test (<a href="#/learn/10.2">10.2</a>)? The Wald test needs a large sample (it uses the CLT). The permutation test is **exact for any sample size** and needs **no model** for the data. (Source: Wasserman §10.5; Homework 11, A2(b).)`,

DEF('Setting and hypotheses', R`Two independent samples
$$X_1,\dots,X_m\iid F_X,\qquad Y_1,\dots,Y_n\iid F_Y,\qquad \{X_i\}\indep\{Y_j\}.$$
We test
$$H_0: F_X = F_Y\qquad\text{versus}\qquad H_1: F_X\ne F_Y.$$
Pick a **test statistic** $T$ that is large when the samples look different, e.g.
$$T = |\bar X_m - \bar Y_n|\quad\text{(two-sided)},\qquad T = \bar X_m - \bar Y_n\quad\text{(one-sided, }H_1:\ X\text{ tends to be larger)},$$
or a difference of medians, of ranks, etc. Any statistic works; the choice only affects power. Let $N = m + n$.`),

P({ k: 'a', lvl: 1, q: R`A treatment group has $m = 3$ patients and a control group has $n = 2$. In how many different ways can the $N = 5$ pooled observations be split into a group of 3 labelled "X" and a group of 2 labelled "Y"?`, h: [R`Choose which 3 of the 5 values get the label X.`], a: 'combinations(5,3)', s: R`$\binom{5}{3} = \frac{5!}{3!\,2!} = 10$ splits. (Wasserman counts all $N! = 120$ orderings, but each split appears $3!\,2! = 12$ times, so the proportions are identical. Listing the $\binom Nm$ splits is much less work.)` }),

THM('Why the null distribution is exact', R`Under $H_0$ all $N$ observations are iid from the same $F$. So, **conditional on the set of pooled values** $\{z_1,\dots,z_N\}$, every assignment of $m$ of them to the X-group is **equally likely**, with probability $1/\binom Nm$ (by exchangeability of iid variables).

The **permutation distribution** of $T$ puts mass $1/\binom Nm$ on the value $T$ takes for each split. With $t_{\text{obs}}$ the observed value and "reject for large $T$":
$$\boxed{\ \text{p-value} = P_0(T\ge t_{\text{obs}}) = \frac{\#\{\text{splits with } T\ge t_{\text{obs}}\}}{\binom Nm}\ }$$
No CLT, no normality, no estimated variance: this is the exact conditional null distribution.`),

WARN(R`$\ge$ or $>$?`, R`Wasserman's formula writes $I(T_j>t_{\text{obs}})$, but the standard (and safe) convention counts **ties with the observed value**: $T_j\ge t_{\text{obs}}$. The observed split itself is always one of the splits, so with $\ge$ the p-value is never $0$; its smallest possible value is $1/\binom Nm$. Using $\ge$ guarantees $P_0(\text{p-value}\le\alpha)\le\alpha$, i.e. a valid level-$\alpha$ test. On an exam, write which one you use. In this app we always use $\ge$.`),

EX(R`Wasserman's toy example: $(X_1, X_2, Y_1) = (1, 9, 3)$`, R`$T = |\bar X - \bar Y|$, so $t_{\text{obs}} = |5 - 3| = 2$. Splits (which value is the lone Y):
<table>
<tr><th>X-group</th><th>Y</th><th>$T$</th></tr>
<tr><td>$\{1, 9\}$</td><td>3</td><td>$|5 - 3| = 2$</td></tr>
<tr><td>$\{1, 3\}$</td><td>9</td><td>$|2 - 9| = 7$</td></tr>
<tr><td>$\{3, 9\}$</td><td>1</td><td>$|6 - 1| = 5$</td></tr>
</table>
With $\ge$: p-value $= 3/3 = 1$ (every split is at least as extreme). Wasserman, using strict $>$, reports $4/6 = 2/3$ (he lists the 6 orderings; each split appears twice). Either way: no evidence against $H_0$, which is no surprise with 3 data points.`),

P({ k: 'b', lvl: 1, q: R`Data $(X_1, X_2) = (4, 6)$, $(Y_1, Y_2) = (1, 2)$, $T = \bar X - \bar Y$ (one-sided). List the 6 splits. What is the exact p-value $P_0(T\ge t_{\text{obs}})$?`, h: [R`$t_{\text{obs}} = 5 - 1.5 = 3.5$. For each of the 6 choices of two X-values compute mean(X-group) minus mean(rest).`], a: '1/6', s: R`Pooled $\{1,2,4,6\}$, total $13$. X-group and $T$: $\{4,6\}$: $5 - 1.5 = 3.5$; $\{2,6\}$: $4 - 2.5 = 1.5$; $\{2,4\}$: $3 - 3.5 = -0.5$; $\{1,6\}$: $3.5 - 3 = 0.5$; $\{1,4\}$: $2.5 - 4 = -1.5$; $\{1,2\}$: $1.5 - 5 = -3.5$. Only the observed split has $T\ge3.5$: p-value $= 1/6\approx0.167$. Even the most extreme possible outcome cannot give p < 0.05 with $2+2$ observations.` }),

H('A worked example by hand (3 + 2 observations)'),
EX(R`Treatment $X = (7, 9, 12)$, control $Y = (3, 5)$, $H_1$: treatment is larger`, R`$T = \bar X - \bar Y$, $t_{\text{obs}} = 28/3 - 4 = 5.333$. Pooled values $\{3,5,7,9,12\}$, total $S = 36$. All $\binom53 = 10$ splits:
<table>
<tr><th>X-group</th><th>sum $S_X$</th><th>$T = S_X/3 - (36 - S_X)/2$</th></tr>
<tr><td>$\{7, 9, 12\}$ (observed)</td><td>28</td><td>5.333</td></tr>
<tr><td>$\{5, 9, 12\}$</td><td>26</td><td>3.667</td></tr>
<tr><td>$\{5, 7, 12\}$</td><td>24</td><td>2.000</td></tr>
<tr><td>$\{3, 9, 12\}$</td><td>24</td><td>2.000</td></tr>
<tr><td>$\{3, 7, 12\}$</td><td>22</td><td>0.333</td></tr>
<tr><td>$\{5, 7, 9\}$</td><td>21</td><td>$-0.500$</td></tr>
<tr><td>$\{3, 5, 12\}$</td><td>20</td><td>$-1.333$</td></tr>
<tr><td>$\{3, 7, 9\}$</td><td>19</td><td>$-2.167$</td></tr>
<tr><td>$\{3, 5, 9\}$</td><td>17</td><td>$-3.833$</td></tr>
<tr><td>$\{3, 5, 7\}$</td><td>15</td><td>$-5.500$</td></tr>
</table>
One-sided p-value: only the observed split has $T\ge5.333$, so p $= 1/10 = 0.1$. Not significant at $5\%$, although the treatment values are all above the control values: there is simply not enough data for any split to be rarer than $1/10$.

**Shortcut:** $T = \frac{S_X}{m} - \frac{S - S_X}{n}$ is an increasing function of $S_X$ (the pooled total $S$ is the same for every split). So ordering the splits by $T$ is the same as ordering them by the X-sum $S_X$. You only need to add up three numbers per split.`),

P({ k: 'c', lvl: 2, q: R`Same data, but now two-sided with $T = |\bar X - \bar Y|$. Exact p-value?`, h: [R`Use the $T$ column of the table above and take absolute values. Which splits have $|T|\ge5.333$?`], a: '2/10', s: R`$|T|\ge5.333$ for the observed split ($5.333$) and for $\{3,5,7\}$ ($|-5.5| = 5.5$). So p-value $= 2/10 = 0.2$.` }),

P({ k: 'd', lvl: 2, q: R`Show the shortcut in general: with pooled total $S$ fixed, write $\bar X - \bar Y$ as a function of $S_X = \sum_{i=1}^m X_i$, $S$, $m$, $n$.`, a: [['use SX, S, m, n', 'SX/m - (S-SX)/n', { SX: [0, 20], S: [20, 40], m: [1, 10, 'int'], n: [1, 10, 'int'] }]], s: R`$\bar Y = (S - S_X)/n$, so $\bar X - \bar Y = \frac{S_X}m - \frac{S - S_X}n = S_X\left(\frac1m + \frac1n\right) - \frac Sn$, increasing in $S_X$. The test based on $\bar X - \bar Y$ is therefore the same test as the one based on $S_X$.` }),

P({ k: 'e', lvl: 2, q: R`With $m = n = 3$, what is the **smallest possible** one-sided permutation p-value? And the smallest two-sided p-value (statistic $|\bar X - \bar Y|$, distinct data values)?`, h: [R`How many splits are there? For the two-sided test, the "mirror" split (swap the two groups) gives the same $|T|$.`], a: [['one-sided', '1/20'], ['two-sided', '2/20']], s: R`$\binom63 = 20$ splits. One-sided: at best only the observed split is $\ge t_{\text{obs}}$, so p $\ge1/20 = 0.05$. Two-sided: swapping the groups gives $|T|$ the same value, so at least 2 splits tie, p $\ge2/20 = 0.1$. **Lesson:** with $3+3$ observations a two-sided permutation test can never reject at $\alpha = 0.05$. Check the minimum p-value before you test.` }),

P({ k: 'f', lvl: 1, q: R`Which statement about the permutation test is correct?`, a: { choice: [R`Its p-value is exact for any $m, n$, because under $H_0$ all splits of the pooled data are equally likely`, R`It needs $X$ and $Y$ to be normal`, R`It is only valid when $m$ and $n$ are large`, R`It needs an estimate of the standard error`], v: 0 }, s: R`The null distribution comes from exchangeability under $H_0: F_X = F_Y$, nothing else. It is the large-sample Wald test that needs the CLT and an estimated se.` }),

H('Monte Carlo version (what you do in R)'),
R`For real data the number of splits explodes: for HW11 A2 (Twain $m = 8$, Snodgrass $n = 10$), $\binom{18}{8} = 43\,758$; for $m = n = 20$ it is about $1.4\times10^{11}$. So we **sample** random relabellings instead of listing them.`,

THM('Algorithm (Wasserman §10.5)', R`<ol>
<li>Compute $t_{\text{obs}} = T(X_1,\dots,X_m, Y_1,\dots,Y_n)$.</li>
<li>Randomly permute the pooled data; call the first $m$ values "X" and the rest "Y"; recompute $T$.</li>
<li>Repeat step 2 $B$ times, giving $T_1,\dots,T_B$.</li>
<li>Approximate p-value: $\displaystyle \hat p = \frac1B\sum_{j=1}^B I(T_j\ge t_{\text{obs}})$.</li>
</ol>
$B\hat p\sim\Bin(B, p)$ where $p$ is the exact permutation p-value, so $\hat p$ is unbiased (by LLN $\hat p\to p$ as $B\to\infty$) with Monte Carlo standard error $\sqrt{p(1-p)/B}$. Some texts use $(1 + \#\{T_j\ge t_{\text{obs}}\})/(B + 1)$, which counts the observed data as one of the permutations and is never $0$.`),

NOTE('R template (fill in the data yourself for HW11 A2(b))', R`<pre class="no-math"><code>x &lt;- c(...)             # e.g. the 8 Twain proportions
y &lt;- c(...)             # e.g. the 10 Snodgrass proportions
z &lt;- c(x, y); m &lt;- length(x); N &lt;- length(z)
T &lt;- function(ix) abs(mean(z[ix]) - mean(z[-ix]))   # ix = indices labelled "X"
t.obs &lt;- T(1:m)
set.seed(220); B &lt;- 10000
T.perm &lt;- replicate(B, T(sample(N, m)))
p.hat &lt;- mean(T.perm &gt;= t.obs)
c(t.obs = t.obs, p.value = p.hat, mc.se = sqrt(p.hat * (1 - p.hat) / B))
# exact version when choose(N, m) is manageable:
splits &lt;- combn(N, m)
p.exact &lt;- mean(apply(splits, 2, T) &gt;= t.obs - 1e-12)   # tolerance for floating-point ties</code></pre>
For the homework write-up: state $H_0: F_X = F_Y$, the statistic, $B$, the seed, the p-value and its Monte Carlo se, and a conclusion in words. Compare it with the Wald p-value from part (a) (<a href="#/learn/10.2">10.2</a>).`),

P({ k: 'g', lvl: 2, q: R`You run $B = 1000$ random permutations and $23$ of them have $T_j\ge t_{\text{obs}}$. Give $\hat p$ and its Monte Carlo standard error.`, a: [[R`$\hat p$`, '23/1000'], ['MC se', 'sqrt(0.023*0.977/1000)']], s: R`$\hat p = 23/1000 = 0.023$. $\widehat{\operatorname{se}} = \sqrt{\hat p(1-\hat p)/B} = \sqrt{0.023\cdot0.977/1000} = 0.00474$. So $\hat p\approx0.023\pm0.009$ (95%): clearly below $0.05$, reject $H_0$ at the 5% level.` }),

P({ k: 'h', lvl: 3, q: R`The true permutation p-value is near $0.05$ and you want the Monte Carlo se of $\hat p$ to be at most $0.005$. What is the smallest $B$ (use $p = 0.05$)?`, h: [R`Solve $\sqrt{p(1-p)/B}\le0.005$ for $B$.`], a: '1900', s: R`$B\ge\frac{p(1-p)}{0.005^2} = \frac{0.05\cdot0.95}{0.000025} = 1900$. In practice people take $B = 10\,000$, which costs nothing in R.` }),

P({ k: 'i', lvl: 3, q: R`Data $X = (1.2, 3.4, 2.2, 4.1, 2.9, 3.8)$, $Y = (0.9, 1.5, 2.0, 1.1, 2.5)$, $T = |\bar X - \bar Y|$. (i) Compute $t_{\text{obs}}$. (ii) How many splits are there? (iii) The exact enumeration (R, <code>combn</code>) finds 23 splits with $T\ge t_{\text{obs}}$. Exact p-value? (iv) Reject at 5%?`, a: [[R`(i) $t_{\text{obs}}$`, '4/3'], ['(ii) splits', '462'], ['(iii) p-value', '23/462'], ['(iv) decision at 5%', { choice: ['Reject H0', 'Do not reject H0'], v: 0 }]], s: R`(i) $\bar X = 17.6/6 = 2.9333$, $\bar Y = 8/5 = 1.6$, $t_{\text{obs}} = 1.3333$. (ii) $\binom{11}{6} = 462$. (iii) $23/462 = 0.0498$. (iv) Just below $0.05$: reject (barely). A Monte Carlo run with $B = 10\,000$ and <code>set.seed(220)</code> gave $\hat p = 0.0486$, within one MC se ($\approx0.002$) of the exact value. With a p-value this close to $\alpha$, say so in words: the evidence is borderline.` }),

P({ k: 'j', lvl: 3, q: R`Medians instead of means. $X = (12, 15, 20, 31)$, $Y = (5, 8, 10, 11)$, $T = \operatorname{med}(X) - \operatorname{med}(Y)$, one-sided. Exact enumeration of all $\binom84 = 70$ splits finds 2 splits with $T\ge t_{\text{obs}}$. Give $t_{\text{obs}}$ and the p-value.`, h: [R`The median of 4 numbers is the average of the middle two.`], a: [[R`$t_{\text{obs}}$`, '8.5'], ['p-value', '2/70']], s: R`$\operatorname{med}(X) = (15 + 20)/2 = 17.5$, $\operatorname{med}(Y) = (8 + 10)/2 = 9$, $t_{\text{obs}} = 8.5$. p-value $= 2/70 = 0.0286 < 0.05$: reject $H_0$. (The second split with $T\ge8.5$ is $\{11, 15, 20, 31\}$ vs $\{5, 8, 10, 12\}$: medians $17.5$ and $9$, a tie, which counts with $\ge$.) The same idea is Wasserman's gene-expression Example 10.20, where $T$ is a difference of medians, for which no simple large-sample formula is available.` }),

P({ k: 'k', lvl: 3, q: R`For HW11 A2 the Wald test of part (a) and the permutation test of part (b) test slightly different hypotheses. Which pair is right?`, a: { choice: [R`Wald: $H_0:\mu_X = \mu_Y$ (equal means). Permutation: $H_0: F_X = F_Y$ (equal distributions)`, R`Both test $F_X = F_Y$`, R`Both test $\mu_X = \mu_Y$ and give the same p-value`, R`Wald tests $F_X = F_Y$, permutation tests $\mu_X = \mu_Y$`], v: 0 }, s: R`The Wald statistic $(\bar X - \bar Y)/\widehat{\operatorname{se}}$ estimates $\mu_X - \mu_Y$ and is approximately $N(0,1)$ when the means are equal (large $m, n$). The permutation test's exactness uses "labels do not matter", i.e. equal distributions. With small samples like $8 + 10$, the permutation p-value is the more trustworthy one; for large samples the two usually agree (Wasserman §10.5).` }),

P({ k: 'l', lvl: 4, q: R`Prove that the permutation test "reject if p-value $\le\alpha$" has size at most $\alpha$ under $H_0: F_X = F_Y$, assuming the $\binom Nm$ values $T_1,\dots,T_K$ ($K = \binom Nm$) are distinct.`, h: [R`Condition on the set of pooled values. Under $H_0$ the observed split is uniform over the $K$ splits, so the rank of $t_{\text{obs}}$ among $T_1,\dots,T_K$ is uniform on $\{1,\dots,K\}$.`, R`p-value $= (\text{number of } T_j\ge t_{\text{obs}})/K = r/K$ where $r$ is the rank from the top.`], s: R`Condition on the pooled set $\mathcal Z = \{z_1,\dots,z_N\}$. **By exchangeability under $H_0$** (all $N$ variables iid from $F$), the observed split is uniformly distributed over the $K$ possible splits. Let $r\in\{1,\dots,K\}$ be the position of $t_{\text{obs}}$ when the $T_j$ are sorted from largest to smallest (distinct values). Then the p-value is $r/K$, and $r$ is uniform on $\{1,\dots,K\}$. Hence
$$P_0(\text{p-value}\le\alpha\mid\mathcal Z) = P\left(r\le\alpha K\right) = \frac{\lfloor\alpha K\rfloor}{K}\le\alpha.$$
Taking expectations over $\mathcal Z$ (**law of total probability**), $P_0(\text{reject})\le\alpha$. With ties the count $\#\{T_j\ge t_{\text{obs}}\}$ only gets larger, so the p-value is larger and the bound still holds. This is exactly why we count with $\ge$.` }),
]);

DRILLS('10.5', [
  { k: '01', lvl: 1, q: R`How many splits for $m = 4$, $n = 4$?`, a: 'combinations(8,4)', s: R`$\binom84 = 70$.` },
  { k: '02', lvl: 1, q: R`How many splits for HW11 A2 ($m = 8$ Twain essays, $n = 10$ Snodgrass essays)?`, a: 'combinations(18,8)', s: R`$\binom{18}{8} = 43\,758$. Exact enumeration is still possible in R (<code>combn(18, 8)</code>), but Monte Carlo with $B = 10\,000$ is simpler.` },
  { k: '03', lvl: 1, q: R`Smallest possible one-sided permutation p-value with $m = 4$, $n = 4$?`, a: '1/70', s: R`$1/\binom84 = 1/70\approx0.0143$.` },
  { k: '04', lvl: 2, q: R`$X = (8, 10)$, $Y = (2, 3, 5)$, one-sided $T = \bar X - \bar Y$ (equivalently the X-sum). Exact p-value?`, h: [R`$\binom52 = 10$ splits. Which X-pairs have sum $\ge18$?`], a: '1/10', s: R`X-sum observed $= 18$, the largest possible pair sum from $\{2,3,5,8,10\}$. Only that split qualifies: p $= 1/10$.` },
  { k: '05', lvl: 2, q: R`$X = (6, 7)$, $Y = (1, 6, 9)$, one-sided with statistic $S_X$. Exact p-value (count ties with $\ge$)?`, h: [R`Pooled $\{1, 6, 6, 7, 9\}$. Treat the two 6's as different observations: still $\binom52 = 10$ splits.`], a: '5/10', s: R`$s_{\text{obs}} = 6 + 7 = 13$. The 10 pair sums from $\{1, 6_a, 6_b, 7, 9\}$: $7, 7, 8, 10, 12, 13, 13, 15, 15, 16$. Five are $\ge13$: $\{6_a,7\}$ (observed), $\{6_b,7\}$ (a tie, counted), $\{6_a,9\}$, $\{6_b,9\}$, $\{7,9\}$. p-value $= 5/10 = 0.5$: no evidence.` },
  { k: '06', lvl: 2, q: R`$B = 5000$ permutations, $180$ with $T_j\ge t_{\text{obs}}$. Give $\hat p$.`, a: '180/5000', s: R`$\hat p = 0.036$, MC se $= \sqrt{0.036\cdot0.964/5000} = 0.0026$. Reject at 5%.` },
  { k: '07', lvl: 2, q: R`In drill 06, what is the Monte Carlo standard error of $\hat p$?`, a: 'sqrt(0.036*0.964/5000)', s: R`$\sqrt{\hat p(1-\hat p)/B} = 0.00263$.` },
  { k: '08', lvl: 2, q: R`The "+1" version of the Monte Carlo p-value: $B = 999$, $0$ permutations with $T_j\ge t_{\text{obs}}$. Give $(1 + \#)/(B + 1)$.`, a: '1/1000', s: R`$(1 + 0)/1000 = 0.001$. Reporting "p = 0" would be wrong: the observed labelling is itself one of the possible permutations.` },
  { k: '09', lvl: 3, q: R`With $m = n = 4$ and the two-sided statistic $|\bar X - \bar Y|$, can the permutation test ever reject at $\alpha = 0.01$?`, a: { choice: ['No: the smallest two-sided p-value is 2/70 ≈ 0.029', 'Yes, if the groups are well separated', 'Yes, always'], v: 0 }, s: R`Each split and its mirror image (groups swapped) have the same $|T|$, so p $\ge2/70 = 0.0286 > 0.01$.` },
  { k: '10', lvl: 3, q: R`$X = (12, 15, 20, 31)$, $Y = (5, 8, 10, 11)$, one-sided $T = \bar X - \bar Y$. Exact enumeration finds only the observed split with $T\ge t_{\text{obs}}$. Give $t_{\text{obs}}$ and the p-value.`, a: [[R`$t_{\text{obs}}$`, '11'], ['p-value', '1/70']], s: R`$\bar X = 78/4 = 19.5$, $\bar Y = 34/4 = 8.5$, $t_{\text{obs}} = 11$. All four X-values exceed all four Y-values, so the observed X-sum $78$ is the largest of all 70 possible: p $= 1/70 = 0.0143$.` },
  { k: '11', lvl: 3, q: R`Which is the main advantage of the permutation test over the Wald test for comparing two small samples?`, a: { choice: ['Its p-value is exact without large-sample approximations or distributional assumptions', 'It always has higher power', 'It does not need the data at all', 'It tests a simple null hypothesis'], v: 0 }, s: R`Exactness is the point (Wasserman §10.5). In large samples the two tests usually give similar answers.` },
]);
