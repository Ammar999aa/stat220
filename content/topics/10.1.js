TOPIC({ id: '10.1', ch: 10, title: 'Hypothesis testing: the framework', summary: 'H₀ vs H₁, simple vs composite, one- vs two-sided. Test statistic T, rejection region R = {T > c}. Type I / type II errors. Power function β(θ) = P_θ(X ∈ R), size α = sup over Θ₀ of β(θ), level α. Finding c for a given size, computing power, and comparing two tests by their power functions.' }, [
R`Estimation asks "what is $\theta$?". Testing asks a yes/no question: **"is the data compatible with a specific claim about $\theta$?"** The logic is that of a court trial: the defendant ($H_0$) is presumed innocent, and we only convict (reject $H_0$) when the evidence is strong. Not convicting does not prove innocence.

Everything in this chapter is built from **one function, the power function $\beta(\theta)$**. Once you can compute it, "size", "level", "type II error" and "which test is better" are all one-line consequences.

(Source: Wasserman, *All of Statistics*, Ch. 10 intro, Def. 10.1, Example 10.2; Homework 11, A3 and B1. There are no lecture notes for Chapter 10 yet, so this page follows the textbook.)`,

H('Hypotheses'),
DEF('Null and alternative', R`Split the parameter space into two disjoint pieces $\Theta_0$ and $\Theta_1$ and test
$$H_0:\theta\in\Theta_0\qquad\text{versus}\qquad H_1:\theta\in\Theta_1 .$$
$H_0$ is the **null hypothesis** (the status quo, "no effect"), $H_1$ the **alternative**.
<ul>
<li>**Simple** hypothesis: a single value, $\theta = \theta_0$. **Composite**: more than one value, e.g. $\theta\le\theta_0$ or $\theta>\theta_0$.</li>
<li>**Two-sided** test: $H_0:\theta = \theta_0$ vs $H_1:\theta\ne\theta_0$. **One-sided** test: $H_0:\theta\le\theta_0$ vs $H_1:\theta>\theta_0$ (or with the inequalities flipped).</li>
</ul>`),
P({ k: 'a', lvl: 1, q: R`Which of these null hypotheses is **simple**?`, a: { choice: [R`$H_0:\lambda = 2$ for $X_i\iid\Pois(\lambda)$`, R`$H_0:\mu\le0$ for $X_i\iid N(\mu,1)$`, R`$H_0:\mu = 0$ for $X_i\iid N(\mu,\sigma^2)$ with $\sigma^2$ **unknown**`, R`$H_0:p\ne\frac12$`], v: 0 },
  h: [R`Simple means: once $H_0$ is true, the distribution of the data is **completely** known.`],
  s: R`$\lambda = 2$ pins down the Poisson distribution completely: simple. $\mu\le0$ is a whole half-line: composite. $\mu = 0$ with $\sigma^2$ unknown still leaves a family $\{N(0,\sigma^2):\sigma^2>0\}$, so strictly it is composite (the nuisance parameter $\sigma^2$ is free). $p\ne\frac12$ is composite (and is an alternative, not a null, in practice).` }),

H('Test statistic, rejection region, and the two errors'),
DEF('Rejection region', R`A test is a rule "reject $H_0$ if the data land in $R$". Almost always
$$R = \{x: T(x)>c\},$$
where $T$ is the **test statistic** and $c$ the **critical value**. If $X\in R$ we **reject** $H_0$; otherwise we **retain** (do not reject) $H_0$. The whole problem of testing is choosing $T$ and $c$.
<table>
<tr><th></th><th>Retain $H_0$</th><th>Reject $H_0$</th></tr>
<tr><td>$H_0$ true</td><td>correct</td><td>**type I error** (false alarm)</td></tr>
<tr><td>$H_1$ true</td><td>**type II error** (missed effect)</td><td>correct</td></tr>
</table>`),
P({ k: 'b', lvl: 1, q: R`A drug company tests $H_0$: "the drug has no effect" vs $H_1$: "the drug works". The drug in fact does nothing, but the test rejects $H_0$. Which error is this?`, a: { choice: ['Type I error', 'Type II error', 'No error'], v: 0 },
  s: R`$H_0$ is true and we rejected it: a **type I error** (false positive). A type II error would be: the drug works but we fail to reject.` }),

DEF(R`Power function, size, level (Wasserman Def. 10.1)`, R`The **power function** of a test with rejection region $R$ is
$$\beta(\theta) = P_\theta(X\in R),$$
the probability of rejecting when the true parameter is $\theta$. Then
<ul>
<li>**size** $\displaystyle\alpha = \sup_{\theta\in\Theta_0}\beta(\theta)$: the worst-case type I error probability;</li>
<li>a test has **level $\alpha$** if its size is $\le\alpha$;</li>
<li>for $\theta\in\Theta_1$: $\beta(\theta)$ = probability of correctly rejecting = **power**, and $1 - \beta(\theta)$ = probability of a **type II error**.</li>
</ul>
**One function, two readings:** on $\Theta_0$ you want $\beta$ small, on $\Theta_1$ you want $\beta$ large. For a simple null $\theta = \theta_0$, the size is just $\beta(\theta_0)$.`),
P({ k: 'c', lvl: 1, q: R`$X\sim\Bin(10,p)$. Test $H_0:p = \frac12$ vs $H_1:p>\frac12$ by rejecting if $X\ge9$. Find (i) the size, (ii) the power at $p = 0.8$ (4 decimals).`,
  h: [R`Size $= \beta(\frac12) = P_{1/2}(X\ge9) = P(X = 9) + P(X = 10)$.`, R`Power at $0.8$: same event, now with $p = 0.8$.`],
  a: [['(i) size', '11/1024'], ['(ii) β(0.8)', '10*0.8^9*0.2+0.8^10']],
  s: R`$\beta(p) = P_p(X\ge9) = 10p^9(1-p) + p^{10}$.
(i) $\beta(\frac12) = \frac{10 + 1}{2^{10}} = \frac{11}{1024}\approx0.0107$.
(ii) $\beta(0.8) = 10(0.8)^9(0.2) + 0.8^{10} = 0.2684 + 0.1074 = 0.3758$.
So even if $p = 0.8$, this test misses the effect with probability $1 - 0.3758 = 0.624$ (type II error). Small size usually costs power.` }),
P({ k: 'd', lvl: 2, q: R`Same test (reject if $X\ge9$), but now the null is **composite**: $H_0:p\le\frac12$ vs $H_1:p>\frac12$. What is the size?`,
  h: [R`Size is the **sup** of $\beta(p)$ over $p\le\frac12$. Is $\beta(p) = P_p(X\ge9)$ increasing in $p$?`],
  a: '11/1024',
  s: R`$\beta(p) = P_p(X\ge9)$ is increasing in $p$ (more successes are more likely when $p$ is larger; formally $\beta'(p) = 90p^8(1-p)>0$). So
$$\text{size} = \sup_{p\le1/2}\beta(p) = \beta(\tfrac12) = \tfrac{11}{1024}.$$
**General pattern:** for a one-sided test whose power function is monotone, the sup over the composite null sits at the **boundary** $\theta_0$. That is why one-sided tests are calibrated at $\theta = \theta_0$.` }),

H('The basic example: normal mean, one-sided'),
EX(R`Wasserman Example 10.2`, R`$X_1,\dots,X_n\iid N(\mu,\sigma^2)$, $\sigma$ known. Test $H_0:\mu\le0$ vs $H_1:\mu>0$ by rejecting if $\bar X_n>c$. Since $\bar X_n\sim N(\mu,\sigma^2/n)$,
$$\beta(\mu) = P_\mu(\bar X_n>c) = P\left(\frac{\sqrt n(\bar X_n - \mu)}{\sigma}>\frac{\sqrt n(c-\mu)}{\sigma}\right) = 1 - \Phi\left(\frac{\sqrt n(c-\mu)}{\sigma}\right).$$
This is **increasing in $\mu$**, so the size is $\sup_{\mu\le0}\beta(\mu) = \beta(0) = 1 - \Phi(\sqrt n\,c/\sigma)$. Setting it equal to $\alpha$:
$$1 - \Phi\left(\frac{\sqrt n\,c}{\sigma}\right) = \alpha\iff\frac{\sqrt n\,c}{\sigma} = z_\alpha\iff c = \frac{\sigma z_\alpha}{\sqrt n},\qquad z_\alpha = \Phi^{-1}(1-\alpha).$$
Equivalently: reject when $\sqrt n(\bar X_n - 0)/\sigma>z_\alpha$.

**Quantiles to memorise:** $z_{0.10} = 1.2816$, $z_{0.05} = 1.645$, $z_{0.025} = 1.96$, $z_{0.005} = 2.576$.`),
P({ k: 'e', lvl: 2, q: R`In Example 10.2 take $\sigma = 2$, $n = 25$, $\alpha = 0.05$. (i) Find $c$. (ii) Find the power at $\mu = 1$ (4 decimals; use $z_{0.05} = 1.645$).`,
  h: [R`$c = \sigma z_\alpha/\sqrt n$.`, R`$\beta(1) = 1 - \Phi\big(\sqrt n(c - 1)/\sigma\big)$, and $1 - \Phi(-x) = \Phi(x)$.`],
  a: [['(i) c', '2*1.645/5'], ['(ii) β(1)', '0.803724']],
  s: R`(i) $c = \frac{2\times1.645}{5} = 0.658$.
(ii) $\beta(1) = 1 - \Phi\left(\frac{5(0.658 - 1)}{2}\right) = 1 - \Phi(-0.855) = \Phi(0.855) = 0.8037$.` }),
P({ k: 'f', lvl: 1, q: R`Continuing (e): what is the probability of a **type II error** when $\mu = 1$?`, a: '1-0.803724',
  s: R`Type II error = retain $H_0$ although $\mu = 1\in\Theta_1$: $1 - \beta(1) = 1 - 0.8037 = 0.1963$.` }),

H('Homework 11, A3 style: simple vs simple, N(θ, 1)'),
R`Now the setting of Textbook Ex. 10.11.8 (HW11 A3): $X_1,\dots,X_n\iid N(\theta,1)$, test $H_0:\theta = 0$ vs $H_1:\theta = 1$, reject if $T = \bar X_n>c$. Work it as a ladder.`,
P({ k: 'g', lvl: 2, q: R`(a) Find $c$ so that the test has size $\alpha$. Give $c$ as a formula in $n$ for $\alpha = 0.05$ (use $1.645$).`,
  h: [R`Under $H_0$, $\bar X_n\sim N(0, 1/n)$, so $\sqrt n\,\bar X_n\sim N(0,1)$.`, R`Size $= P_0(\bar X_n>c) = 1 - \Phi(\sqrt n\,c)$.`],
  a: [['c (use n)', '1.645/sqrt(n)', { n: [1, 100, 'int'] }]],
  s: R`The null is simple, so the size is $\beta(0)$:
$$\beta(0) = P_0(\bar X_n>c) = P_0\big(\sqrt n\,\bar X_n>\sqrt n\,c\big) = 1 - \Phi(\sqrt n\,c)\quad(\sqrt n\,\bar X_n\sim N(0,1)\text{ under }H_0).$$
Set $1 - \Phi(\sqrt n\,c) = \alpha$: $\sqrt n\,c = \Phi^{-1}(1-\alpha) = z_\alpha$, so
$$c = \frac{z_\alpha}{\sqrt n}\qquad(= 1.645/\sqrt n\text{ for }\alpha = 0.05).$$` }),
P({ k: 'h', lvl: 3, q: R`(b) Find the power $\beta(1)$ in general, then evaluate it for $n = 9$, $\alpha = 0.05$ (4 decimals).`,
  h: [R`Under $\theta = 1$, $\sqrt n(\bar X_n - 1)\sim N(0,1)$. Subtract $1$ on both sides of $\bar X_n>c$ and multiply by $\sqrt n$.`],
  a: [['β(1) for n=9', '0.912291']],
  s: R`$$\beta(1) = P_1(\bar X_n>c) = P_1\big(\sqrt n(\bar X_n - 1)>\sqrt n(c - 1)\big) = 1 - \Phi\big(\sqrt n(c-1)\big).$$
Plug in $c = z_\alpha/\sqrt n$: $\sqrt n(c - 1) = z_\alpha - \sqrt n$, so
$$\beta(1) = 1 - \Phi(z_\alpha - \sqrt n) = \Phi(\sqrt n - z_\alpha).$$
$n = 9$: $\Phi(3 - 1.645) = \Phi(1.355) = 0.9123$.` }),
P({ k: 'i', lvl: 3, q: R`(c) Show that $\beta(1)\to1$ as $n\to\infty$.`,
  h: [R`$\beta(1) = \Phi(\sqrt n - z_\alpha)$ and $\Phi$ is a CDF.`],
  s: R`From (b), $\beta(1) = \Phi(\sqrt n - z_\alpha)$. As $n\to\infty$, $\sqrt n - z_\alpha\to+\infty$ ($z_\alpha$ is a fixed number), and $\Phi(x)\to1$ as $x\to\infty$ (property of a CDF; $\Phi$ is also continuous). Hence $\beta(1)\to1$.

**Interpretation:** the critical value $c = z_\alpha/\sqrt n\to0$ while $\bar X_n\to1$ under $H_1$ (by the LLN), so eventually $\bar X_n>c$ with probability tending to 1. A test whose power at every alternative tends to 1 is called **consistent**.` }),
P({ k: 'j', lvl: 3, q: R`Same test with $\alpha = 0.05$. What is the **smallest $n$** for which $\beta(1)\ge0.90$? (Use $z_{0.05} = 1.645$, $z_{0.10} = 1.2816$.)`,
  h: [R`$\Phi(\sqrt n - 1.645)\ge0.90\iff\sqrt n - 1.645\ge z_{0.10}$.`],
  a: '9',
  s: R`$\sqrt n\ge1.645 + 1.2816 = 2.9266$, so $n\ge8.565$; the smallest integer is $n = 9$ (check: $\beta(1) = 0.912$ from (h)). This "sample size for given power" calculation is the main practical use of power functions.` }),

H('Homework 11, B1 style: tests built on uniforms'),
R`When the data are uniform, there is no normal approximation: you compute $\beta(\theta) = P_\theta(\text{data}\in R)$ **directly from the density**, usually as a length or an area. The model below is $X_1,X_2\iid\Unif(\theta,\theta+1)$ with $H_0:\theta = 0$ vs $H_1:\theta>0$. (The numbers differ from the graded HW11 B1, so the method transfers but the answers do not.)`,
P({ k: 'k', lvl: 2, q: R`Test $\phi_1$: reject $H_0$ if $X_1>0.9$. (i) Find its size. (ii) Find its power function $\beta_1(\theta)$ for $0\le\theta\le0.9$.`,
  h: [R`$X_1\sim\Unif(\theta,\theta+1)$ has density 1 on an interval of length 1, so $P(X_1>0.9)$ is the length of $(0.9,\theta+1)$.`],
  a: [['(i) size', '0.1'], ['(ii) β₁(θ) (use theta)', 'theta+0.1', { theta: [0, 0.9] }]],
  s: R`(i) Size $= \beta_1(0) = P_0(X_1>0.9) = 1 - 0.9 = 0.1$.
(ii) For $0\le\theta\le0.9$: $\beta_1(\theta) = P_\theta(X_1>0.9) = (\theta + 1) - 0.9 = \theta + 0.1$. For $\theta>0.9$ the whole support is above $0.9$, so $\beta_1(\theta) = 1$. Full answer:
$$\beta_1(\theta) = \begin{cases}0 & \theta\le-0.1\\ \theta + 0.1 & -0.1<\theta\le0.9\\ 1 & \theta>0.9.\end{cases}$$` }),
P({ k: 'l', lvl: 3, q: R`Test $\phi_2$: reject if $X_1 + X_2>C$. Find $C$ so that $\phi_2$ has the **same size 0.1** as $\phi_1$.`,
  h: [R`Under $\theta = 0$, $S = X_1 + X_2$ has the **triangular density** $f_S(s) = s$ on $[0,1]$, $2 - s$ on $[1,2]$ (convolution of two $\Unif(0,1)$).`, R`For $1\le C\le2$: $P(S>C) = \int_C^2(2-s)\dd s = \frac{(2-C)^2}2$. Set it to $0.1$.`],
  a: '2-sqrt(0.2)',
  s: R`Under $H_0$, $S = X_1 + X_2$ has density $f_S(s) = s\,\1\{0\le s\le1\} + (2-s)\1\{1<s\le2\}$ (convolution, or the area of the corner of the unit square above the line $x_1 + x_2 = C$). Since the size is small, $C>1$, and
$$P_0(S>C) = \int_C^2(2 - s)\dd s = \frac{(2-C)^2}{2} = 0.1\iff 2 - C = \sqrt{0.2}\iff C = 2 - \sqrt{0.2}\approx1.5528.$$
**Picture:** the event $\{x_1 + x_2>C\}$ is a right triangle in the corner $(1,1)$ of the unit square with legs $2 - C$, so its area is $(2-C)^2/2$.` }),
P({ k: 'm', lvl: 3, q: R`Power of $\phi_2$. With $C = 2 - \sqrt{0.2}$: (i) give $\beta_2(\theta)$ for small $\theta$, $0\le\theta\le\frac{C-1}2\approx0.276$; (ii) evaluate $\beta_2(0.3)$ (4 decimals).`,
  h: [R`$X_i = \theta + U_i$ with $U_i\iid\Unif(0,1)$, so $S = 2\theta + (U_1 + U_2)$ and $\beta_2(\theta) = P(U_1 + U_2>C - 2\theta)$.`, R`Use the triangular tail: $P(U_1+U_2>t) = \frac{(2-t)^2}2$ if $1\le t\le2$, and $1 - \frac{t^2}2$ if $0\le t\le1$.`],
  a: [['(i) β₂(θ) (use theta)', '(sqrt(0.2)+2*theta)^2/2', { theta: [0.01, 0.27] }], ['(ii) β₂(0.3)', '1-(2-sqrt(0.2)-0.6)^2/2']],
  s: R`Shift trick: $S = 2\theta + T$ with $T = U_1 + U_2$ triangular on $[0,2]$, so $\beta_2(\theta) = P(T>C - 2\theta)$.
(i) If $C - 2\theta\ge1$, i.e. $\theta\le\frac{C-1}2$: $\beta_2(\theta) = \frac{(2 - C + 2\theta)^2}{2} = \frac{(\sqrt{0.2} + 2\theta)^2}{2}$.
(ii) At $\theta = 0.3$: $t = C - 0.6 = 0.9528<1$, so $\beta_2 = 1 - \frac{0.9528^2}{2} = 0.5461$.
Full power function:
$$\beta_2(\theta) = \begin{cases}\frac{(2 - C + 2\theta)^2}2 & 0\le\theta\le\frac{C-1}2\\ 1 - \frac{(C - 2\theta)^2}2 & \frac{C-1}2<\theta\le\frac C2\\ 1 & \theta>\frac C2.\end{cases}$$` }),
P({ k: 'n', lvl: 4, q: R`Is $\phi_2$ more powerful than $\phi_1$ **for every** $\theta>0$? Find the value $\theta^*$ where the two power functions cross (4 decimals).`,
  h: [R`Expand $\beta_2(\theta) = \frac{(\sqrt{0.2} + 2\theta)^2}2 = 0.1 + 2\sqrt{0.2}\,\theta + 2\theta^2$ and compare with $\beta_1(\theta) = 0.1 + \theta$.`],
  a: [['uniformly more powerful?', { choice: [R`No: $\phi_1$ is more powerful for small $\theta$, $\phi_2$ for larger $\theta$`, R`Yes, $\phi_2$ dominates`, R`No, $\phi_1$ dominates`], v: 0 }], ['θ*', '(1-sqrt(0.8))/2']],
  s: R`For $0<\theta\le0.276$:
$$\beta_2(\theta) - \beta_1(\theta) = 0.1 + \sqrt{0.8}\,\theta + 2\theta^2 - 0.1 - \theta = \theta\big(2\theta - (1 - \sqrt{0.8})\big).$$
This is **negative** for $0<\theta<\theta^* = \frac{1 - \sqrt{0.8}}2\approx0.0528$ and positive after. E.g. $\beta_1(0.03) = 0.130 > \beta_2(0.03) = 0.1287$, but $\beta_2(0.3) = 0.546>\beta_1(0.3) = 0.4$.
**Conclusion:** neither test is uniformly more powerful. To **disprove** "$\phi_2$ is more powerful", one value of $\theta$ where $\beta_2<\beta_1$ is enough. Slope at $0$ is what decides near the null: $\beta_1'(0) = 1>\beta_2'(0) = \sqrt{0.8}$.` }),
P({ k: 'o', lvl: 4, q: R`Build a test with the **same size** as $\phi_2$ but **at least as much power at every $\theta>0$**, and strictly more at some $\theta$.`,
  h: [R`Under $H_0$ both observations lie in $[0,1]$. Which events have probability **zero** under $H_0$ but positive probability when $\theta>0$?`],
  s: R`Use $\phi_3$: reject if $X_1 + X_2>C$ **or** $\max(X_1,X_2)>1$.
<ul><li>**Size:** under $\theta = 0$, $P_0(\max(X_1,X_2)>1) = 0$, so $P_0(\phi_3\text{ rejects}) = P_0(X_1 + X_2>C) + 0 = 0.1$. Same size.</li>
<li>**Power:** the rejection region of $\phi_3$ contains that of $\phi_2$, so $\beta_3(\theta)\ge\beta_2(\theta)$ for every $\theta$.</li>
<li>**Strictly more:** for $0<\theta<\frac{C-1}{2}$, the event $\{X_1>1,\ X_1 + X_2\le C\}$ (e.g. $X_1\in(1,1+\theta)$, $X_2$ near $\theta$) has positive probability, so $\beta_3(\theta)>\beta_2(\theta)$.</li></ul>
**Idea to remember:** values that are impossible under $H_0$ should always lead to rejection; adding them to $R$ costs no size. (A similar trick works with $\min(X_1,X_2)$, which is the basis of the most powerful tests for uniform shift families.)` }),
NOTE('Where this goes next', R`Choosing $c$ by hand works for simple models. The rest of the chapter gives general-purpose recipes: the <a href="#/learn/10.2">Wald test</a> (any asymptotically normal estimator), <a href="#/learn/10.3">p-values</a>, <a href="#/learn/10.4">Pearson's χ² test</a>, the <a href="#/learn/10.5">permutation test</a>, the <a href="#/learn/10.6">likelihood ratio test</a>, and the most powerful test from <a href="#/learn/10.7">Neyman–Pearson</a>.`),
]);

DRILLS('10.1', [
{ k: 'a', lvl: 1, q: R`$X\sim N(\theta,1)$ (one observation). Test $H_0:\theta = 0$ by rejecting if $X>2$. Size? (4 decimals)`, a: '0.022750', s: R`$\beta(0) = P(Z>2) = 1 - \Phi(2) = 0.0228$.` },
{ k: 'b', lvl: 1, q: R`A test has power $0.85$ at the alternative $\theta_1$. What is the type II error probability at $\theta_1$?`, a: '0.15', s: R`$1 - \beta(\theta_1) = 0.15$.` },
{ k: 'c', lvl: 1, q: R`A test has size $0.03$. Does it have level $0.05$?`, a: { choice: ['Yes', 'No'], v: 0 }, s: R`Level $\alpha$ means size $\le\alpha$. $0.03\le0.05$, so yes (it also has level $0.03$, $0.1$, ...).` },
{ k: 'd', lvl: 2, q: R`$X_1,\dots,X_{16}\iid N(\mu,1)$, reject $H_0:\mu = 0$ if $\bar X>0.5$. Find (i) the size, (ii) the power at $\mu = 1$ (4 decimals each).`, a: [['(i)', '0.022750'], ['(ii)', '0.977250']],
  s: R`$\sqrt{16}\,\bar X = 4\bar X$. (i) $P_0(4\bar X>2) = 1 - \Phi(2) = 0.0228$. (ii) $P_1\big(4(\bar X - 1)>4(0.5 - 1)\big) = 1 - \Phi(-2) = \Phi(2) = 0.9772$.` },
{ k: 'e', lvl: 2, q: R`$X_1,\dots,X_{25}\iid N(\theta,1)$. Two-sided test of $H_0:\theta = 0$: reject if $|\bar X|>c$. Find $c$ for size $0.05$.`, a: '1.96/5', s: R`$P_0(|\bar X|>c) = P(|Z|>5c) = 0.05\iff5c = z_{0.025} = 1.96$, so $c = 0.392$.` },
{ k: 'f', lvl: 2, q: R`One observation $X\sim\Exp(\beta)$ (mean $\beta$). Test $H_0:\beta = 1$ vs $H_1:\beta>1$, reject if $X>c$. (i) Find $c$ for size $0.05$. (ii) Power at $\beta = 3$ (4 decimals).`, a: [['(i) c', 'log(20)'], ['(ii)', '20^(-1/3)']],
  s: R`$P_\beta(X>c) = e^{-c/\beta}$. (i) $e^{-c} = 0.05\Rightarrow c = \log20 = 2.996$. (ii) $e^{-\log 20/3} = 20^{-1/3} = 0.3684$.` },
{ k: 'g', lvl: 2, q: R`$X\sim\Unif(0,\theta)$, one observation. Test $H_0:\theta = 1$ vs $H_1:\theta>1$, reject if $X>0.95$. (i) Size. (ii) Power at $\theta = 2$.`, a: [['(i)', '0.05'], ['(ii)', '1-0.95/2']], s: R`(i) $P_1(X>0.95) = 0.05$. (ii) $P_2(X>0.95) = 1 - 0.95/2 = 0.525$.` },
{ k: 'h', lvl: 2, q: R`$X_1\sim\Unif(\theta,\theta+1)$. Test rejects $H_0:\theta = 0$ if $X_1>0.9$. Power at $\theta = 0.5$?`, a: '0.6', s: R`$P(X_1>0.9) = 1.5 - 0.9 = 0.6$.` },
{ k: 'i', lvl: 2, q: R`$U_1,U_2\iid\Unif(0,1)$. Compute $P(U_1 + U_2>1.5)$.`, a: '0.125', s: R`Triangle in the corner with legs $0.5$: area $0.5^2/2 = 0.125$.` },
{ k: 'j', lvl: 3, q: R`$H_0:\mu\le0$ vs $H_1:\mu>0$ for $N(\mu,\sigma^2)$, $\sigma$ known, test "reject if $\bar X>c$". Why is the size equal to $\beta(0)$?`, a: { choice: [R`$\beta(\mu)$ is increasing in $\mu$, so its sup over $\mu\le0$ is attained at $\mu = 0$`, R`Because $H_0$ is simple`, R`Because $\beta(0) = \alpha$ by definition for any test`], v: 0 },
  s: R`$\beta(\mu) = 1 - \Phi\big(\sqrt n(c - \mu)/\sigma\big)$ increases in $\mu$; the sup over the half-line is at the boundary.` },
{ k: 'k', lvl: 3, q: R`$X_1,\dots,X_n\iid N(\theta,1)$, $H_0:\theta = 0$ vs $H_1:\theta = 0.5$, reject if $\bar X>1.645/\sqrt n$. Smallest $n$ with power $\ge0.9$? (Use $z_{0.10} = 1.2816$.)`, a: '35',
  h: [R`$\beta(0.5) = \Phi(0.5\sqrt n - 1.645)$.`],
  s: R`$0.5\sqrt n - 1.645\ge1.2816\iff\sqrt n\ge5.853\iff n\ge34.26$, so $n = 35$. Halving the effect size roughly quadruples the sample size (compare $n = 9$ for $\theta = 1$).` },
{ k: 'l', lvl: 4, q: R`$X\sim\Bin(20,p)$. Test $H_0:p\le0.5$ vs $H_1:p>0.5$, reject if $X\ge15$. Size (4 decimals)?`, a: '0.020695', h: [R`Size $= P_{0.5}(X\ge15) = \sum_{k=15}^{20}\binom{20}k2^{-20}$.`],
  s: R`Power is increasing in $p$, so size $= P_{1/2}(X\ge15) = (15504 + 4845 + 1140 + 190 + 20 + 1)/2^{20} = 21700/1048576 = 0.0207$.` },
]);
