CHEATSHEET({
  intro: R`Eleven A4 sides in the instructor's notation. Sides 1–4: **Chapters 5–9** (convergence, estimation, empirical CDF and plug-in, bootstrap, method of moments, maximum likelihood, and the end of Chapter 9: Cramér–Rao, sufficiency, efficiency, with the 2026 Midterm 2 templates). Sides 5–6: **Chapter 10, hypothesis testing**: how every test works (6-step recipe, errors, power, size), p-values, the Wald test, t-tests, a "which test?" table, the likelihood ratio test, χ² tests, Neyman–Pearson, permutation and multiple testing, with worked numbers and z/t/χ² critical values. Sides 7–8: **14 solved test examples** (z, t, paired t, two proportions, Wald and LRT for an MLE, power and size, exact binomial, Neyman–Pearson, Pearson, χ² independence and variance, permutation, Bonferroni/BH), each written in the same 6 steps so you can follow them on the exam. Sides 9–10: the Midterm 1 sheet for **Chapters 1–4**. Side 11: **derived distributions**, a catalog of distributions built from other distributions (sums like Unif + Unif, products and quotients, max/min, mixtures), with the CDF/conditioning method that derives each one. Every formula and number on sides 5–8 and 11 was checked in R. The final allows **three** double-sided A4 sheets (six sides), so choose: sides 5–6 matter most if tests are your weak spot; condense sides 9–10 and pick lines from side 11. The sheets must be **handwritten (no photocopies)**, so copy them **by hand**: writing them is half the revision. Press **Print** for a paper copy to learn from.`,
  pages: [
R`<h3>Ch.5 Modes of convergence</h3>
<div class="k"><b>In probability</b> $X_n\xrightarrow{P}X$: $\forall\varepsilon>0$, $P(|X_n-X|>\varepsilon)\to0$.</div>
<div class="k"><b>In distribution</b> $X_n\xrightarrow{D}X$: $F_n(x)\to F(x)$ at every <b>continuity point</b> $x$ of $F$. (Only the CDFs matter: $X_n$, $X$ need not live together.)</div>
<div class="k"><b>Quadratic mean</b> $X_n\xrightarrow{\text{qm}}X$: $E(X_n-X)^2\to0$. <b>Almost surely</b>: $P(\{\omega:\lim X_n(\omega)=X(\omega)\})=1$.</div>
<div class="k box-mini"><b>Relations</b>: qm ⇒ P ⇒ D; a.s. ⇒ P. D to a <b>constant</b> $c$ ⇒ P. Proof qm⇒P: $P(|X_n-X|>\varepsilon)\le\frac{E(X_n-X)^2}{\varepsilon^2}$ (Markov). <b>Converses fail</b>: $X_n=e^n$ w.p. $\frac1n$, else $X$ ⇒ P yes, qm no ($E=\frac{e^{2n}+1}{n}\to\infty$). $X\sim N(0,1)$, $X_n=-X$ ⇒ D yes, P no.</div>
<div class="k"><b>qm to a constant</b>: $E(X_n-b)^2=\var X_n+(EX_n-b)^2$ (bias–variance) ⇒ $X_n\xrightarrow{\text{qm}}b$ ⇔ $EX_n\to b$ and $\var X_n\to0$.</div>
<div class="k"><b>Integer-valued</b>: $X_n\xrightarrow{D}X$ ⇔ $P(X_n=k)\to P(X=k)\ \forall k$ (use $F_n(k\pm\frac12)$).</div>
<div class="k"><b>Via CDFs</b>: max of $\Unif(0,\theta)$: $P(|M_n-\theta|>\varepsilon)=(1-\frac\varepsilon\theta)^n\to0$. $Z_i\ge0$ iid, $f(0^+)=\lambda>0$: $n\min Z_i\xrightarrow{D}\Exp(\beta=\frac1\lambda)$ since $P(n\min>x)=(1-\int_0^{x/n}f)^n\to e^{-\lambda x}$. $(1-\frac{a_n}n)^n\to e^{-a}$ if $a_n\to a$.</div>
<h3>LLN &amp; CLT</h3>
<div class="k"><b>WLLN</b>: $X_i$ iid, $E|X_1|<\infty$ ⇒ $\bar X_n\xrightarrow{P}\mu$. Proof ($\sigma^2<\infty$): Chebyshev $P(|\bar X_n-\mu|>\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$. Also $\frac1n\sum g(X_i)\xrightarrow{P}E\,g(X_1)$ (e.g. $\frac1n\sum X_i^2\to\mu^2+\sigma^2$). Cauchy: $\bar X_n\sim$ Cauchy, no LLN.</div>
<div class="k"><b>CLT</b>: $X_i$ iid, mean $\mu$, $\sigma^2<\infty$: $Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{D}N(0,1)$. So $\bar X_n\approx N(\mu,\frac{\sigma^2}n)$, $\sum X_i\approx N(n\mu,n\sigma^2)$, $P(\bar X_n\le x)\approx\Phi\big(\frac{\sqrt n(x-\mu)}\sigma\big)$. Also true with $S_n$ for $\sigma$. Bernoulli: $\sqrt n(\hat p-p)\xrightarrow{D}N(0,p(1-p))$. <b>Multivariate</b>: $\sqrt n(\bar{\mathbf X}-\boldsymbol\mu)\xrightarrow{D}N(0,\Sigma)$. Proof idea: MGF of $Z_n\to e^{t^2/2}$.</div>
<div class="k"><b>Chebyshev vs CLT interval</b> for $\bar X-\mu$ w.p. $\ge1-\alpha$: Chebyshev $\pm\frac{\sigma}{\sqrt{n\alpha}}$ (any $n$, any $F$) vs CLT $\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$ (approx., much shorter).</div>
<div class="k">$\Phi(1.282)=.90$, $\Phi(1.645)=.95$, $\Phi(1.96)=.975$, $\Phi(2.326)=.99$, $\Phi(2.576)=.995$, $\Phi(1)=.8413$, $\Phi(2)=.9772$, $\Phi(3)=.9987$. $\Phi(-x)=1-\Phi(x)$.</div>
<h3>Theorem 5.5 / Slutsky / CMT</h3>
<div class="k">(a) $X_n\xrightarrow{P}X$, $Y_n\xrightarrow{P}Y$ ⇒ $X_n+Y_n\xrightarrow{P}X+Y$, $X_nY_n\xrightarrow{P}XY$. Same for qm sums.</div>
<div class="k">(b) <b>Slutsky</b>: $X_n\xrightarrow{D}X$, $Y_n\xrightarrow{D}c$ (constant) ⇒ $X_n+Y_n\xrightarrow{D}X+c$, $X_nY_n\xrightarrow{D}cX$, $X_n/Y_n\xrightarrow{D}X/c$ ($c\ne0$).</div>
<div class="k">(c) <b>CMT</b>: $g$ continuous: $X_n\xrightarrow{P}X$ ⇒ $g(X_n)\xrightarrow{P}g(X)$; $X_n\xrightarrow{D}X$ ⇒ $g(X_n)\xrightarrow{D}g(X)$. Deterministic $a_n\to a$ count as $\xrightarrow{P}a$.</div>
<div class="k"><b>Trap</b>: $X_n\xrightarrow{D}X$, $Y_n\xrightarrow{D}Y$ does <b>not</b> give $X_n+Y_n\xrightarrow{D}X+Y$ (need one limit constant).</div>
<div class="k box-mini"><b>Delta method</b>: $\sqrt n(Y_n-\mu)\xrightarrow{D}N(0,\sigma^2)$, $g$ differentiable, $g'(\mu)\ne0$ ⇒ $\sqrt n\big(g(Y_n)-g(\mu)\big)\xrightarrow{D}N\big(0,g'(\mu)^2\sigma^2\big)$, i.e. $g(Y_n)\approx N\big(g(\mu),\frac{g'(\mu)^2\sigma^2}n\big)$. Proof: Taylor $g(Y_n)=g(\mu)+g'(\mu)(Y_n-\mu)+o_P(|Y_n-\mu|)$ + Slutsky.<br>
<b>Multivariate</b>: $\sqrt n(g(\bar{\mathbf X})-g(\boldsymbol\mu))\xrightarrow{D}N(0,\nabla g^T\Sigma\nabla g)$. Ratio $\bar X_1/\bar X_2$: $\frac{\sigma_{11}}{\mu_2^2}-\frac{2\mu_1\sigma_{12}}{\mu_2^3}+\frac{\mu_1^2\sigma_{22}}{\mu_2^4}$.<br>
<b>$g'(\mu)=0$</b>: second order. E.g. $p=\frac12$: $\frac14-\hat p(1-\hat p)=(\hat p-\frac12)^2$, so $4n[\frac14-\hat p(1-\hat p)]=[2\sqrt n(\hat p-\frac12)]^2\xrightarrow{D}\chi^2_1$ by CMT.</div>
<div class="k"><b>Common $g$</b> (asympt. var $=g'(\mu)^2\sigma^2$): $x^2$: $4\mu^2\sigma^2$; $\log x$: $\frac{\sigma^2}{\mu^2}$; $\frac1x$: $\frac{\sigma^2}{\mu^4}$; $\sqrt x$: $\frac{\sigma^2}{4\mu}$; $e^x$: $e^{2\mu}\sigma^2$; $x(1-x)$ (Ber): $(1-2p)^2p(1-p)$; logit (Ber): $\frac{1}{p(1-p)}$. Exp(β), $g=\frac1x$: $\sqrt n(\frac1{\bar X}-\frac1\beta)\to N(0,\frac1{\beta^2})$.</div>
<h3>Ch.5 exam templates</h3>
<div class="k box-mini"><b>Show $X_n\xrightarrow{P}c$</b>: compute $P(|X_n-c|>\varepsilon)$ exactly (max/min ⇒ CDF power), or bound it by Chebyshev/Markov, or show $EX_n\to c$ & $\var X_n\to0$ (qm ⇒ P). <b>Show $\xrightarrow{D}$</b>: CDF limit at continuity points, MGF limit, or CLT + Slutsky. <b>Not qm</b>: compute $E(X_n-X)^2$. Always name the theorem used (WLLN, Thm 5.5, CMT, Slutsky, CLT, delta).</div>`,
R`<h3>Ch.6 Models, estimators</h3>
<div class="k"><b>Model</b> $\mathfrak F$ = family of distributions. <b>Parametric</b>: $\{F(x;\theta):x\in\mathcal X,\theta\in\Theta\subset\R^p\}$ (e.g. $N$: $\theta=(\mu,\sigma)\in\R\times\R_+$; regression $Y_i=\beta_0+\beta_1X_i+\varepsilon_i$, $\varepsilon_i\iid N(0,\sigma^2)$: $\Theta=\R^2\times\R_+$). <b>Nonparametric</b>: not finitely parametrized ({all CDFs}, $\{f:\int f''^2<\infty\}$). <b>Functional</b> $T(F)$: $\mu=\int x\dd F$, $\sigma^2=\int x^2\dd F-(\int x\dd F)^2$.</div>
<div class="k"><b>Statistic</b> $T=g(X_1..X_n)$, must not depend on $\theta$. <b>Estimator</b> $\hat\theta_n$ = statistic aimed at $\theta$ ($\hat\mu=3$ is one, a bad one).</div>
<div class="k box-mini"><b>bias</b> $=E\hat\theta_n-\theta$ (unbiased: $=0$). <b>se</b> $=\sqrt{\var\hat\theta_n}$; $\widehat{\text{se}}$ = plug estimates in. <b>MSE</b> $=E(\hat\theta_n-\theta)^2=\text{bias}^2+\var$. Proof: $\hat\theta-\theta=(\hat\theta-E\hat\theta)+(E\hat\theta-\theta)$; cross term has $E(\hat\theta-E\hat\theta)=0$.</div>
<div class="k box-mini"><b>Consistent</b>: $\hat\theta_n\xrightarrow{P}\theta$. MSE $\to0$ ⇒ consistent (qm ⇒ P); i.e. bias $\to0$ & se $\to0$ suffice. Or LLN + CMT: $g(\bar X_n)\xrightarrow{P}g(\mu)$ for continuous $g$. Consistent ⇏ unbiased ($\frac1n(1+\sum X_i)$); unbiased ⇏ consistent ($X_1$); $\frac1n\sum(X_i+1)\to1+\mu$: neither. $\text{logit}(\hat p)$: consistent, biased (nonlinear, Jensen).</div>
<div class="k"><b>Asympt. normal</b>: $\frac{\hat\theta_n-\theta}{\text{se}}\xrightarrow{D}N(0,1)$ ⇔ $\hat\theta_n\approx N(\theta,\text{se}^2)$.</div>
<div class="k box-mini"><b>$1-\alpha$ CI</b> $C_n=(a_n,b_n)$, endpoints statistics, $P(\theta\in C_n)\ge1-\alpha\ \forall\theta$ ($C_n$ random, $\theta$ fixed). <b>Wald</b> (asympt.): $\hat\theta_n\pm z_{\alpha/2}\widehat{\text{se}}$, $z_{\alpha/2}=\Phi^{-1}(1-\frac\alpha2)$. Coverage: $P(-z\le\frac{\hat\theta-\theta}{\text{se}}\le z)\to\Phi(z)-\Phi(-z)=1-\alpha$. Bernoulli: $\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}n}$. <b>Hoeffding</b> (exact, every $n$): $\hat p\pm\varepsilon_n$, $\varepsilon_n=\sqrt{\frac1{2n}\log\frac2\alpha}$. Size for half-width $w$ (worst $p=\frac12$): $n\ge\frac{z^2}{4w^2}$.</div>
<h3>Standard estimator results</h3>
<table>
<tr><th>Model, $\hat\theta$</th><th>$E\hat\theta$</th><th>$\var\hat\theta$</th><th>MSE</th></tr>
<tr><td>any, $\bar X$</td><td>$\mu$</td><td>$\frac{\sigma^2}n$</td><td>$\frac{\sigma^2}n$</td></tr>
<tr><td>Ber, $\hat p=\bar X$</td><td>$p$</td><td>$\frac{p(1-p)}n$</td><td>same</td></tr>
<tr><td>Pois, $\bar X$</td><td>$\lambda$</td><td>$\frac\lambda n$</td><td>same</td></tr>
<tr><td>$N$, $S^2$</td><td>$\sigma^2$</td><td>$\frac{2\sigma^4}{n-1}$</td><td>same</td></tr>
<tr><td>$N$, $\frac{n-1}nS^2$</td><td>$\frac{n-1}n\sigma^2$</td><td>$\frac{2(n-1)\sigma^4}{n^2}$</td><td>$\frac{(2n-1)\sigma^4}{n^2}$</td></tr>
<tr><td>$U(0,\theta)$, $2\bar X$</td><td>$\theta$</td><td>$\frac{\theta^2}{3n}$</td><td>same</td></tr>
<tr><td>$U(0,\theta)$, $M=\max$</td><td>$\frac{n\theta}{n+1}$</td><td>$\frac{n\theta^2}{(n+1)^2(n+2)}$</td><td>$\frac{2\theta^2}{(n+1)(n+2)}$</td></tr>
<tr><td>$U(0,\theta)$, $\frac{n+1}nM$</td><td>$\theta$</td><td>$\frac{\theta^2}{n(n+2)}$</td><td>same</td></tr>
<tr><td>Exp(β), $\frac1{\bar X}$ for $\lambda=\frac1\beta$</td><td>$\frac{n\lambda}{n-1}$</td><td>$\frac{n^2\lambda^2}{(n-1)^2(n-2)}$</td><td></td></tr>
</table>
<div class="k">$(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$ (normal). General: $\var S^2=\frac1n\big(\mu_4-\frac{n-3}{n-1}\sigma^4\big)$, $\mu_4=E(X-\mu)^4$ ($=3\sigma^4$ normal). Min-MSE $cS^2$: $c^*=\frac{\sigma^4}{\sigma^4+\var S^2}$; normal: $c^*=\frac{n-1}{n+1}$. $\max$ of $U(0,\theta)$: $F_M(m)=(\frac m\theta)^n$, $f_M=\frac{nm^{n-1}}{\theta^n}$. $\bar X_n$ of Exp(β) $\sim\Gam(n,\frac\beta n)$; $E\frac1{X_1}=\infty$.</div>
<h3>Ch.7 Empirical CDF, plug-in</h3>
<div class="k"><b>EDF</b> $\hat F_n(x)=\frac1n\sum_i\1(X_i\le x)$: step $\frac1n$ at each data point. $n\hat F_n(x)\sim\Bin(n,F(x))$ ⇒ $E=F(x)$, $\var=\frac{F(x)(1-F(x))}n$, MSE $\to0$ ⇒ consistent. CLT: $\sqrt n(\hat F_n(x)-F(x))\xrightarrow{D}N(0,F(1-F))$. Delta: $\sqrt n(\sqrt{\hat F_n}-\sqrt F)\xrightarrow{D}N(0,\frac{1-F}4)$.</div>
<div class="k"><b>Glivenko–Cantelli</b>: $\sup_x|\hat F_n-F|\xrightarrow{\text{a.s.}}0$. <b>DKW</b>: $P(\sup_x|\hat F_n-F|>\varepsilon)\le2e^{-2n\varepsilon^2}$ ⇒ band $\max(\hat F_n-\varepsilon_n,0)\le F\le\min(\hat F_n+\varepsilon_n,1)$, $\varepsilon_n=\sqrt{\frac1{2n}\log\frac2\alpha}$.</div>
<div class="k box-mini"><b>Plug-in</b> $\hat\theta=T(\hat F_n)$. Linear $T=\int r\dd F$ ⇒ $\frac1n\sum r(X_i)$. Mean $\bar X$; variance $\frac1n\sum(X_i-\bar X)^2$ (1/n!); quantile $\hat F_n^{-1}(p)=\inf\{x:\hat F_n(x)\ge p\}$; corr: sample corr. $\theta=F(b)-F(a)$: $\hat\theta$ = fraction in $(a,b]$, $n\hat\theta\sim\Bin(n,\theta)$, $\widehat{\text{se}}=\sqrt{\frac{\hat\theta(1-\hat\theta)}n}$, CI $\hat\theta\pm z_{\alpha/2}\widehat{\text{se}}$.</div>
<h3>Ch.6–7 exam templates</h3>
<div class="k box-mini"><b>Estimator analysis</b>: (1) $E\hat\theta$ by linearity (or the density of max/min); (2) bias; (3) $\var$ (independence ⇒ variances add; $\var(aX)=a^2\var X$); (4) se $=\sqrt{\var}$; (5) MSE = bias²+var; (6) consistent? MSE $\to0$. <b>Compare</b>: smaller MSE wins (biased max beats unbiased $2\bar X$: $\frac{2}{(n+1)(n+2)}<\frac1{3n}$ for $n\ge3$). <b>CI</b>: state model, estimator, se, $z$, then numbers; interpret in words.</div>`,
R`<h3>Ch.7 Linear functionals, plug-in theory</h3>
<div class="k"><b>Linear</b> $T$: $T(aF+(1-a)G)=aT(F)+(1-a)T(G)$. $T(F)=\int r\dd F$ is linear ⇒ $T(\hat F_n)=\frac1n\sum r(X_i)$. Mean, moments $E X^k$, $P(X\in A)$: linear. Median: <b>not</b> ($F=\delta_0,G=\delta_1,a=.3$: median 1 ≠ 0.7). Variance $=a(T_1,T_2)=T_2-T_1^2$; skewness $\kappa=\frac{E(X-\mu)^3}{\sigma^3}$, plug-in $\hat\kappa=\frac{\frac1n\sum(X_i-\bar X)^3}{(\frac1n\sum(X_i-\bar X)^2)^{3/2}}$. Consistent by LLN + CMT.</div>
<div class="k box-mini"><b>Theorem</b>: $\theta=\int r\dd F$, $E r(X)^2<\infty$ ⇒ $\hat\theta=\frac1n\sum r(X_i)\xrightarrow{P}\theta$ (LLN) and $\sqrt n(\hat\theta-\theta)\xrightarrow{D}N(0,\var r(X))$ (CLT). CI: $\hat\theta\pm z_{\alpha/2}\hat\sigma_n$, $\hat\sigma_n^2=\frac1{n^2}\sum(r(X_i)-\hat\theta)^2$. E.g. $\frac1n\sum X_i^2$, $N(0,\sigma^2)$: avar $2\sigma^4$; Exp(β): $20\beta^4$.</div>
<div class="k"><b>Two points</b>: $\cov(\hat F_n(x),\hat F_n(y))=\frac{F(\min(x,y))-F(x)F(y)}n$ (only $i=j$ terms). <b>Two samples</b> (Ber $p$, $q$): $\widehat{\text{se}}(\hat p-\hat q)=\sqrt{\frac{\hat p(1-\hat p)}n+\frac{\hat q(1-\hat q)}m}$ (independent ⇒ variances add).</div>
<h3>Ch.8 Bootstrap</h3>
<div class="k box-mini"><b>Algorithm</b>: (1) $X_1^*..X_n^*\iid\hat F_n$ = resample data <b>with replacement</b>; (2) $T_n^*=g(X^*)$; (3) repeat $B$ times; (4) $\hat v_{\text{boot}}=\frac1B\sum(T_b^*-\bar T^*)^2$, $\widehat{\text{se}}_{\text{boot}}=\sqrt{\hat v}$. Error: $\var_F(T_n)\approx\var_{\hat F_n}(T_n)$ (statistical, fixed by $n$) $\approx\hat v_{\text{boot}}$ (simulation, $\downarrow$ as $B\uparrow$). Real world $F\to X\to T_n$; bootstrap world $\hat F_n\to X^*\to T_n^*$.</div>
<div class="k"><b>Exact for $\bar X^*$</b>: given data $X_i^*\sim$ Unif$\{X_1..X_n\}$: $E^*\bar X^*=\bar X$, $\var^*\bar X^*=\frac{\hat\sigma^2}n$, $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$. Unconditional: $E\bar X^*=\mu$, $\var\bar X^*=\frac{\sigma^2}n+\frac{(n-1)\sigma^2}{n^2}=\frac{(2n-1)\sigma^2}{n^2}$ (total variance).</div>
<div class="k"><b>Counting</b>: $\binom{2n-1}{n}$ distinct samples (stars & bars), not equally likely (multinomial $\frac{n!}{\prod c_i!}n^{-n}$). $P(X_i\notin$ sample$)=(1-\frac1n)^n\to e^{-1}$. <b>Median, $n=3$, $b<c<d$</b>: $P^*(m^*=b)=P^*(m^*=d)=\frac7{27}$, $P^*(m^*=c)=\frac{13}{27}$, bias $=\frac{7(b+d-2c)}{27}$. <b>Bias</b>: $\widehat{\text{bias}}=\bar T^*-T_n$; corrected $2T_n-\bar T^*$.</div>
<div class="k"><b>Failure (max of Unif(0,θ))</b>: $P(\hat\theta=\theta)=0$ but $P^*(\hat\theta^*=\hat\theta)=1-(1-\frac1n)^n\to1-e^{-1}\approx.632$: atom ⇒ bootstrap inconsistent for extremes/non-smooth stats. $F_{\max}(t)=(t/\theta)^n$, $f=nt^{n-1}/\theta^n$.</div>
<div class="k box-mini"><b>Intervals</b> ($\hat\theta^*_\beta$ = bootstrap quantile): <b>Normal</b> $\hat\theta\pm z_{\alpha/2}\widehat{\text{se}}_{\text{boot}}$. <b>Percentile</b> $(\hat\theta^*_{\alpha/2},\hat\theta^*_{1-\alpha/2})$; respects monotone $g$. <b>Pivotal</b> $(2\hat\theta-\hat\theta^*_{1-\alpha/2},\ 2\hat\theta-\hat\theta^*_{\alpha/2})$. Why: $R=\hat\theta-\theta\sim H$ ⇒ $(\hat\theta-H^{-1}(1-\frac\alpha2),\hat\theta-H^{-1}(\frac\alpha2))$ has coverage $1-\alpha$; estimate $H$ by $\hat\theta^*_b-\hat\theta$. Symmetric bootstrap dist. ⇒ percentile = pivotal. $B=2000$: 95% ends ≈ 50th, 1950th sorted values.</div>
<h3>Ch.9 Method of moments</h3>
<div class="k box-mini"><b>MoM</b>: solve $\mu_j(\theta)=E_\theta X^j=\hat\mu_j=\frac1n\sum X_i^j$, $j=1..k$ ($k$ = # params). 2 params: match mean and $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$. <b>Properties</b>: exists w.p.→1; consistent (LLN+CMT); $\sqrt n(\hat\theta-\theta)\xrightarrow{D}N(0,\Sigma)$ (CLT + delta). One param: $\hat\theta=\mu_1^{-1}(\bar X)$, avar $=\frac{\var_\theta X}{\mu_1'(\theta)^2}$.</div>
<table>
<tr><th>Model</th><th>MoM</th><th>avar</th></tr>
<tr><td>Ber$(p)$, Pois$(\lambda)$</td><td>$\bar X$</td><td>$p(1-p)$, $\lambda$</td></tr>
<tr><td>Exp(β) mean β / rate λ</td><td>$\bar X$ / $1/\bar X$</td><td>$\beta^2$ / $\lambda^2$</td></tr>
<tr><td>Geom$(p)$ on $\{1,..\}$</td><td>$1/\bar X$</td><td>$p^2(1-p)$</td></tr>
<tr><td>Unif$(0,\theta)$</td><td>$2\bar X$ (can be $<\max$!)</td><td>$\theta^2/3$</td></tr>
<tr><td>$\theta x^{\theta-1}$ on $(0,1)$</td><td>$\frac{\bar X}{1-\bar X}$</td><td>$\frac{\theta(\theta+1)^2}{\theta+2}$</td></tr>
<tr><td>$N(\mu,\sigma^2)$</td><td>$\bar X$, $\hat\sigma^2$ (1/n)</td><td></td></tr>
<tr><td>Gamma$(\alpha,\beta)$</td><td>$\hat\beta=\frac{\hat\sigma^2}{\bar X}$, $\hat\alpha=\frac{\bar X^2}{\hat\sigma^2}$</td><td></td></tr>
<tr><td>Unif$(a,b)$</td><td>$\bar X\mp\sqrt3\hat\sigma$</td><td></td></tr>
<tr><td>Bin$(k,p)$ both</td><td>$\hat p=1-\frac{\hat\sigma^2}{\bar X}$, $\hat k=\frac{\bar X}{\hat p}$</td><td></td></tr>
</table>
<div class="k"><b>Template</b> (40 pts): $E X$ (and $\var X$) → solve for $\hat\theta$ → consistency: WLLN + CMT (name both, check continuity at $\mu_1$) → CLT + delta ($h=\mu_1^{-1}$, check $h'\ne0$) → plug in $\hat\theta$ for se → $\hat\theta\pm1.96\widehat{\text{se}}$ (Slutsky).</div>`,
R`<h3>Ch.9 Maximum likelihood</h3>
<div class="k box-mini"><b>Recipe</b> (label each line): likelihood $L_n(\theta)=\prod f(X_i;\theta)$ → log-lik $\ell_n=\sum\log f(X_i;\theta)$ → score $\ell_n'(\theta)$ → score eq. $\ell_n'(\hat\theta)=0$ → check $\ell_n''<0$. Products of powers → powers of sums; constants (e.g. $\log X_i!$) vanish.</div>
<div class="k box-mini"><b>Support depends on θ</b> ⇒ <b>don't differentiate</b>: write the indicator. $\Unif(0,\theta)$: $L=\theta^{-n}\1(\max X_i\le\theta)$, 0 below max, decreasing above ⇒ $\hat\theta=\max$. $F=(x/\theta)^2$: $L=\theta^{-2n}2^n\prod X_j\,\1(\max\le\theta)$ ⇒ max. $e^{-(x-\theta)}$, $x\ge\theta$ ⇒ min. $\Unif(a,b)$ ⇒ (min, max). Laplace ⇒ median.</div>
<table>
<tr><th>Model</th><th>MLE</th><th>$I_1(\theta)$</th><th>avar $=I_1^{-1}$</th></tr>
<tr><td>Ber$(p)$</td><td>$\bar X$</td><td>$\frac1{p(1-p)}$</td><td>$p(1-p)$</td></tr>
<tr><td>Pois$(\lambda)$</td><td>$\bar X$</td><td>$\frac1\lambda$</td><td>$\lambda$</td></tr>
<tr><td>Exp(β) mean β</td><td>$\bar X$</td><td>$\frac1{\beta^2}$</td><td>$\beta^2$</td></tr>
<tr><td>Exp rate λ: $\lambda e^{-\lambda x}$</td><td>$1/\bar X$</td><td>$\frac1{\lambda^2}$</td><td>$\lambda^2$; $\log\hat\lambda$: 1</td></tr>
<tr><td>Geom$(p)$ on $\{1,..\}$</td><td>$1/\bar X$</td><td>$\frac1{p^2(1-p)}$</td><td>$p^2(1-p)$</td></tr>
<tr><td>$\theta x^{\theta-1}$ on $(0,1)$</td><td>$-n/\sum\log X_i$</td><td>$\frac1{\theta^2}$</td><td>$\theta^2$ (MoM worse)</td></tr>
<tr><td>Pareto $\alpha x^{-\alpha-1}$, $x\ge1$</td><td>$n/\sum\log X_i$</td><td>$\frac1{\alpha^2}$</td><td>$\alpha^2$</td></tr>
<tr><td>$N(\mu,\sigma^2)$</td><td>$\bar X$, $\frac1n\sum(X_i-\bar X)^2$</td><td>$\operatorname{diag}(\frac1{\sigma^2},\frac1{2\sigma^4})$</td><td>$\sigma^2$, $2\sigma^4$</td></tr>
<tr><td>Bin$(m,p)$, $m$ known</td><td>$\bar X/m$</td><td></td><td></td></tr>
<tr><td>Unif$(0,\theta)$</td><td>$\max$</td><td colspan="2">not regular: $\frac{n(\theta-\hat\theta)}\theta\xrightarrow{D}\Exp(1)$</td></tr>
</table>
<div class="k box-mini"><b>Fisher info</b> $I_n(\theta)=-E[\ell_n''(\theta)]=nI_1(\theta)$, $I_1=-E[\partial_\theta^2\log f(X;\theta)]$: differentiate twice, flip sign, replace $X_i$ by $EX_i$. <b>Properties</b> (regular: support free of θ): (1) consistent; (2) $\sqrt n(\hat\theta-\theta)\xrightarrow{D}N(0,I_1^{-1})$ ⇔ $\frac{\hat\theta-\theta}{\sqrt{1/I_n(\theta)}}\xrightarrow{D}N(0,1)$ ⇔ $\hat\theta\approx N(\theta,\frac1{I_n})$; $k$ params: inverse matrix; (3) <b>equivariant</b>: MLE of $g(\theta)$ is $g(\hat\theta)$; (4) efficient (smallest avar). CI: $\hat\theta\pm z_{\alpha/2}\sqrt{1/I_n(\hat\theta)}$.</div>
<div class="k"><b>Delta</b>: $\sqrt n(g(\hat\theta)-g(\theta))\xrightarrow{D}N(0,g'(\theta)^2I_1^{-1})$, $g'\ne0$. Rate exp, $\psi=\log\lambda$: $\hat\psi=-\log\bar X$, avar $\frac1{\lambda^2}\lambda^2=1$. Pois $e^{-\lambda}$: $\lambda e^{-2\lambda}$. Odds $\frac p{1-p}$: $\frac p{(1-p)^3}$. $\hat\sigma=\sqrt{\hat\sigma^2}$: $\frac{\sigma^2}2$.</div>
<div class="k box-mini"><b>Consistency of max</b>: $F_{\max}(x)=\{F(x)\}^n$; $(x/\theta)^{2n}\to0$ for $x<\theta$, 1 for $x\ge\theta$ = point mass at θ ⇒ $\xrightarrow{D}\theta$ ⇒ $\xrightarrow{P}\theta$ (constant). Or $P(|\max-\theta|>\varepsilon)=(1-\frac\varepsilon\theta)^{2n}\to0$. <b>MoM consistency</b>: LLN + CMT. <b>General proof</b>: $M_n(\theta)=\frac1n\sum\log\frac{f(X_i;\theta)}{f(X_i;\theta_\star)}$, $M(\theta)=E\log\frac{f(X;\theta)}{f(X;\theta_\star)}\le0=M(\theta_\star)$ (Jensen; $-M$ = KL); $\sup|M_n-M|\xrightarrow{P}0$ + well-separated max ⇒ $\hat\theta\xrightarrow{P}\theta_\star$.</div>
<h3>Ch.9 end: why normal, efficiency, CRLB, sufficiency</h3>
<div class="k"><b>MLE normality proof</b>: $0=\ell_n'(\hat\theta)\approx\ell_n'(\theta)+(\hat\theta-\theta)\ell_n''(\theta)$ ⇒ $\sqrt n(\hat\theta-\theta)\approx\frac{\ell_n'(\theta)/\sqrt n}{-\ell_n''(\theta)/n}$; numerator $\xrightarrow{D}N(0,I_1)$ (CLT: score has mean 0, var $I_1$), denominator $\xrightarrow{P}I_1$ (LLN) ⇒ Slutsky: $N(0,1/I_1)$.</div>
<div class="k"><b>ARE</b> of $T_n$ to $U_n$ (both $\sqrt n$-normal, avars $\sigma_T^2,\sigma_U^2$): $\frac{\sigma_U^2}{\sigma_T^2}$. Normal: median avar $\frac{\pi\sigma^2}2$ ⇒ ARE(median : mean) $=\frac2\pi\approx0.64$.</div>
<div class="k box-mini"><b>Cramér–Rao</b>: $T$ unbiased for $g(\theta)$ ⇒ $\var T\ge\frac{g'(\theta)^2}{I_n(\theta)}$ ($g=\theta$: $\frac1{I_n}$). Proof: score $S=\ell_n'$ has $E S=0$, $\var S=I_n$, $\cov(T,S)=g'(\theta)$; Cauchy–Schwarz $\cov^2\le\var T\var S$. Equality iff $\ell_n'(\theta)=a(\theta)(T-g(\theta))$. <b>Efficient</b> = unbiased and attains it (Pois/Ber/Normal-mean $\bar X$). Rate exp: $\frac{n-1}{\sum X_i}$ unbiased, var $\frac{\lambda^2}{n-2}>\frac{\lambda^2}n$: not efficient, asympt. efficient. $k$ params: $\var T\ge e_1^TI_n^{-1}e_1$.</div>
<div class="k box-mini"><b>Sufficient</b> $T$: law of $X|T$ free of θ. <b>Factorization</b>: $f(x^n;\theta)=g(T(x^n);\theta)\,h(x^n)$. <b>Minimal</b>: $\frac{f(x;\theta)}{f(y;\theta)}$ free of θ ⇔ $T(x)=T(y)$. Ber/Pois/Exp: $\sum X_i$; $N(\mu,\sigma^2)$: $(\sum X_i,\sum X_i^2)$; $\Unif(0,\theta)$: $\max$. <b>Rao–Blackwell</b>: $\tilde\theta=E[\hat\theta\mid T]$ unbiased if $\hat\theta$ is, $\var\le$. Ber, θ²: $\frac{S(S-1)}{n(n-1)}$.</div>
<h3>2026 Midterm 2 templates</h3>
<div class="k">Pois: $e^{-\bar X}$ for $P(X=0)$: LLN+CLT (iid, finite mean/var), delta avar $\lambda e^{-2\lambda}$, CMT for consistency. $W_n=(-1)^nZ$: $\xrightarrow{D}Z$ (symmetry) but $P(|W_n-Z|>\varepsilon)=2\Phi(-\varepsilon/2)$ for odd $n$ ⇒ not P. Bootstrap at a point: $n\hat p_n^*\mid\text{data}\sim\Bin(n,\hat p_n)$, $\frac{\var^*}{\var}=\frac{\hat p(1-\hat p)}{p(1-p)}\xrightarrow{P}1$. $\Bet(\theta,1)$: $-\log X\sim$ Exp(rate θ), MoM $\frac{\bar X}{1-\bar X}$, MLE $\frac{-n}{\sum\log X_i}$, bias $\frac\theta{n-1}$, MSE $\frac{(n+2)\theta^2}{(n-1)(n-2)}$.</div>`,
R`<h3>Ch.10 (I) How every test works</h3>
<div class="k box-mini"><b>Idea in words</b>: <b>pretend $H_0$ is true</b>. Then you know how the test statistic $T$ should behave. If the observed $t_{\text{obs}}$ lands far out in the tail of that distribution, the data are hard to explain under $H_0$ ⇒ <b>reject $H_0$</b>. Otherwise <b>"do not reject $H_0$"</b> (never "accept $H_0$": no evidence against ≠ evidence for).</div>
<div class="k box-mini"><b>6-step recipe (write all 6 on the exam)</b>: (1) $H_0:\theta=\theta_0$ (the "=" / boundary always goes in $H_0$) vs $H_1:\theta\ne\theta_0$, $>$ or $<$. (2) Statistic $T$ whose law <b>under $H_0$</b> is known (exact or approx.). (3) Which values of $T$ favour $H_1$: two-sided ⇒ $|T|$ large; $H_1:\theta>\theta_0$ ⇒ $T$ large; $\theta<\theta_0$ ⇒ $T$ small. (4) Rejection region at level α: $R=\{|T|>c\}$, with $c$ from $P_{H_0}(|T|>c)=\alpha$. (5) Compute $t_{\text{obs}}$ and the p-value. (6) Sentence: "Since $p=0.041<0.05$ we reject $H_0$ at the 5% level: the data give strong evidence that $p\ne\frac12$."</div>
<table>
<tr><th></th><th>$H_0$ true</th><th>$H_1$ true</th></tr>
<tr><td>retain $H_0$</td><td>✓ (prob. $1-\alpha$)</td><td><b>type II</b> error, prob. $1-\beta(\theta)$</td></tr>
<tr><td>reject $H_0$</td><td><b>type I</b> error, prob. $\le\alpha$</td><td>✓ prob. = <b>power</b> $\beta(\theta)$</td></tr>
</table>
<div class="k"><b>Power function</b> $\beta(\theta)=P_\theta(\text{reject})=P_\theta(X\in R)$, a function of the true θ. <b>Size</b> $=\sup_{\theta\in\Theta_0}\beta(\theta)$ (worst type I error); <b>level α</b> ⇔ size $\le\alpha$. Power grows with $n$, with $|\theta-\theta_0|$ and with α. <b>Simple</b> hypothesis = one value; <b>composite</b> = several (then size = sup, usually at the boundary $\theta_0$ because $\beta$ is monotone).</div>
<div class="k box-mini"><b>Power/size template</b> $X_i\iid N(\theta,\sigma^2)$, $H_0:\theta\le\theta_0$, reject if $\bar X>c$: $\beta(\theta)=P_\theta(\bar X>c)=1-\Phi\big(\frac{\sqrt n(c-\theta)}\sigma\big)$, increasing in θ ⇒ size $=\beta(\theta_0)=\alpha$ ⇒ $c=\theta_0+z_\alpha\frac\sigma{\sqrt n}$, $\beta(\theta)=1-\Phi\big(z_\alpha-\frac{\sqrt n(\theta-\theta_0)}\sigma\big)\to1$ for $\theta>\theta_0$. <b>Sample size</b> for power $1-\gamma$ at $\theta_\star$: $n=\big(\frac{(z_\alpha+z_\gamma)\sigma}{\theta_\star-\theta_0}\big)^2$ (round up; $\sigma=1$, $\theta_\star-\theta_0=.5$, α=.05, power .8: $n=24.7\to25$). Max/min statistics: $P(\max\le x)=F^n$, $P(\min>x)=(1-F)^n$. $\Unif(\theta,\theta+1)$: $X_1+X_2$ triangular on $[2\theta,2\theta+2]$, top tail $P(>2\theta+2-t)=\frac{t^2}2$.</div>
<h3>p-value</h3>
<div class="k box-mini"><b>Definition</b>: $p=P_{H_0}(T\text{ at least as extreme as }t_{\text{obs}})$ = the smallest α at which you would reject. <b>Rule</b>: reject at level α ⇔ $p<\alpha$. <b>How to compute</b>: $H_1:>$: $P_{H_0}(T\ge t_{\text{obs}})$; $H_1:<$: $P_{H_0}(T\le t_{\text{obs}})$; two-sided, symmetric $T$: $2P_{H_0}(T\ge|t_{\text{obs}}|)$. Normal: $2\Phi(-|w|)$, $1-\Phi(w)$, $\Phi(w)$. $\chi^2$/LRT/Pearson: always <b>one tail</b> $P(\chi^2_r>t_{\text{obs}})$. <b>Discrete</b>: $X\sim\Bin(10,\frac12)$, $x=9$, $H_1:p>\frac12$: $p=P(X\ge9)=\frac{10+1}{1024}=0.011$.</div>
<div class="k"><b>Meaning</b>: small $p$ = data unlikely under $H_0$. $p$ is <b>not</b> $P(H_0\text{ true})$; large $p$ is <b>not</b> evidence for $H_0$ (maybe low power); statistically significant ≠ practically important. Under $H_0$, continuous $T$: $p\sim\Unif(0,1)$ ⇒ $P(p<\alpha)=\alpha$. Scale: $<.01$ very strong, $.01$–$.05$ strong, $.05$–$.10$ weak, $>.10$ little or none.</div>
<h3>Wald test (the default large-sample test)</h3>
<div class="k box-mini"><b>Use</b>: one parameter θ, estimator $\hat\theta$ approx. normal (MLE, $\bar X$, $\hat p$), $n$ large. $W=\frac{\hat\theta-\theta_0}{\widehat{\text{se}}}\approx N(0,1)$ under $H_0$. Two-sided: reject $|W|>z_{\alpha/2}$, $p=2\Phi(-|w|)$. One-sided $>$: reject $W>z_\alpha$, $p=1-\Phi(w)$. <b>Why size → α</b>: under $H_0$, $W\xrightarrow{D}N(0,1)$ (asympt. normality + Slutsky), so $P(|W|>z_{\alpha/2})\to\alpha$. <b>CI duality</b>: reject ⇔ $\theta_0\notin\hat\theta\pm z_{\alpha/2}\widehat{\text{se}}$.</div>
<table>
<tr><th>θ</th><th>$\hat\theta$</th><th>$\widehat{\text{se}}$</th></tr>
<tr><td>mean μ</td><td>$\bar X$</td><td>$\sigma/\sqrt n$ or $S/\sqrt n$</td></tr>
<tr><td>Bernoulli $p$</td><td>$\hat p=\bar X$</td><td>$\sqrt{\hat p(1-\hat p)/n}$</td></tr>
<tr><td>Poisson λ</td><td>$\bar X$</td><td>$\sqrt{\bar X/n}$</td></tr>
<tr><td>Exp(β) mean β</td><td>$\bar X$</td><td>$\bar X/\sqrt n$</td></tr>
<tr><td>any MLE</td><td>$\hat\theta$</td><td>$1/\sqrt{nI(\hat\theta)}$</td></tr>
<tr><td>$g(\theta)$</td><td>$g(\hat\theta)$</td><td>$|g'(\hat\theta)|\,\widehat{\text{se}}(\hat\theta)$ (delta)</td></tr>
<tr><td>$\mu_1-\mu_2$ (indep.)</td><td>$\bar X-\bar Y$</td><td>$\sqrt{s_1^2/m+s_2^2/n}$</td></tr>
<tr><td>$p_1-p_2$</td><td>$\hat p_1-\hat p_2$</td><td>$\sqrt{\frac{\hat p_1(1-\hat p_1)}m+\frac{\hat p_2(1-\hat p_2)}n}$</td></tr>
</table>
<div class="k"><b>Example</b>: 100 tosses, 60 heads, $H_0:p=\frac12$. $\hat p=.6$, $\widehat{\text{se}}=\sqrt{.6\cdot.4/100}=.049$, $w=\frac{.1}{.049}=2.04$, $p=2\Phi(-2.04)=.041$ ⇒ reject at 5%, not at 1%. <b>Power</b> at $\theta_\star$: $1-\Phi\big(\frac{\theta_0-\theta_\star}{\text{se}}+z_{\alpha/2}\big)+\Phi\big(\frac{\theta_0-\theta_\star}{\text{se}}-z_{\alpha/2}\big)$ (proof: under $\theta_\star$, $W=Z+\frac{\theta_\star-\theta_0}{\text{se}}$); se $=.1$, $\theta_\star-\theta_0=.25$: power $.705$.</div>
<h3>t-tests (normal data, σ unknown, small n)</h3>
<div class="k box-mini"><b>One-sample</b>: $T=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t_{n-1}$ <b>exactly</b> under $H_0$. Reject $|T|>t_{n-1,\alpha/2}$; $p=2P(t_{n-1}>|t|)$. <b>Why</b>: $Z=\frac{\sqrt n(\bar X-\mu_0)}\sigma\sim N(0,1)$, $V=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$, $Z\indep V$ ⇒ $\frac Z{\sqrt{V/(n-1)}}=T\sim t_{n-1}$ (σ cancels). Large $n$: $t\approx z$ = Wald. <b>Paired</b> (before/after, same unit): $W_i=X_i-Y_i$, one-sample t on the $W_i$, $\text{df}=n-1$ (pairs, not $2n$). <b>Two indep. samples</b>, equal variances: $S_p^2=\frac{(m-1)S_1^2+(n-1)S_2^2}{m+n-2}$, $T=\frac{\bar X-\bar Y}{S_p\sqrt{1/m+1/n}}\sim t_{m+n-2}$; unequal / large: Wald with $\sqrt{s_1^2/m+s_2^2/n}$. <b>Example</b>: $n=9$, $\bar x=10.8$, $s=1.5$, $H_0:\mu=10$: $t=\frac{.8}{.5}=1.6<t_{8,.025}=2.306$ ⇒ do not reject, $p=.148$.</div>
<h3>Critical values</h3>
<table>
<tr><th>α</th><th>.10</th><th>.05</th><th>.025</th><th>.01</th><th>.005</th></tr>
<tr><td>$z_\alpha$</td><td>1.282</td><td>1.645</td><td>1.960</td><td>2.326</td><td>2.576</td></tr>
</table>
<div class="k">One-sided at α uses $z_\alpha$; two-sided at α uses $z_{\alpha/2}$ (5%: 1.96, 10%: 1.645, 1%: 2.576).</div>
<table>
<tr><th>df</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>$\chi^2$ .10</td><td>2.71</td><td>4.61</td><td>6.25</td><td>7.78</td><td>9.24</td><td>10.64</td></tr>
<tr><td>$\chi^2$ .05</td><td>3.84</td><td>5.99</td><td>7.81</td><td>9.49</td><td>11.07</td><td>12.59</td></tr>
<tr><td>$\chi^2$ .01</td><td>6.63</td><td>9.21</td><td>11.34</td><td>13.28</td><td>15.09</td><td>16.81</td></tr>
</table>
<table><tr><th>df</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>$t$ .05</td><td>6.31</td><td>2.92</td><td>2.35</td><td>2.13</td><td>2.02</td><td>1.94</td><td>1.89</td></tr><tr><td>$t$ .025</td><td>12.71</td><td>4.30</td><td>3.18</td><td>2.78</td><td>2.57</td><td>2.45</td><td>2.36</td></tr></table>
<table><tr><th>df</th><th>8</th><th>9</th><th>10</th><th>15</th><th>20</th><th>30</th><th>∞</th></tr><tr><td>$t$ .05</td><td>1.86</td><td>1.83</td><td>1.81</td><td>1.75</td><td>1.72</td><td>1.70</td><td>1.645</td></tr><tr><td>$t$ .025</td><td>2.31</td><td>2.26</td><td>2.23</td><td>2.13</td><td>2.09</td><td>2.04</td><td>1.96</td></tr></table>
<div class="k">$t_{\nu,\alpha}$ = upper-α point; two-sided 5% t-test uses the .025 row.</div>`,
R`<div class="wide"><h3>Ch.10 (II) Which test?</h3>
<table>
<tr><th>Situation</th><th>Test, statistic</th><th>Under $H_0$</th></tr>
<tr><td>mean; <b>σ given</b> as a number in the question (e.g. $N(\mu,4)$, "σ = 2")</td><td>z: $\frac{\bar X-\mu_0}{\sigma/\sqrt n}$ (the given σ)</td><td>$N(0,1)$</td></tr>
<tr><td>mean; <b>σ not given</b>, only data / $s$; normal data</td><td>t: $\frac{\bar X-\mu_0}{S/\sqrt n}$, $S$ = sample sd from the data</td><td>$t_{n-1}$ exact</td></tr>
<tr><td>mean; σ not given but $n$ large</td><td>Wald: same as t, $S$ for σ</td><td>$\approx N(0,1)$ ($t\approx z$)</td></tr>
<tr><td>before/after pairs</td><td>paired t on $X_i-Y_i$</td><td>$t_{n-1}$</td></tr>
<tr><td>two groups' means / proportions</td><td>Wald (two-sample se) or pooled t</td><td>$N(0,1)$ / $t_{m+n-2}$</td></tr>
<tr><td>one parameter, model given, MLE</td><td>Wald $\frac{\hat\theta-\theta_0}{\widehat{\text{se}}}$ or LRT λ</td><td>$N(0,1)$ / $\chi^2_1$</td></tr>
<tr><td>several parameters / a restriction</td><td>LRT λ</td><td>$\chi^2_{r}$, $r$ = # restrictions</td></tr>
<tr><td>counts in $k$ categories vs $p_0$</td><td>Pearson $\sum\frac{(O-E)^2}E$</td><td>$\chi^2_{k-1}$</td></tr>
<tr><td>two-way table: independent?</td><td>χ² independence</td><td>$\chi^2_{(r-1)(c-1)}$</td></tr>
<tr><td>variance of normal data</td><td>$\frac{(n-1)S^2}{\sigma_0^2}$</td><td>$\chi^2_{n-1}$</td></tr>
<tr><td>two samples, no model</td><td>permutation</td><td>exact by relabelling</td></tr>
<tr><td>simple vs simple, "most powerful"</td><td>Neyman–Pearson $\frac{L(\theta_1)}{L(\theta_0)}>k$</td><td>exact law of the stat.</td></tr>
</table>
<div class="k"><b>z or t?</b> μ is always unknown (it is what you test; $\mu_0$ is the value $H_0$ claims). The question is <b>σ</b>, the true sd: if the question hands it to you, plug it in ⇒ z. If you must estimate it from the data ($S$, "sample sd", $s=1.5$) ⇒ t with $n-1$ df: $S$ is random too, so the tails are fatter than $N(0,1)$. Large $n$: $S\approx\sigma$, so t ≈ z. <b>z vs Wald</b>: the z-test <i>is</i> the Wald test for a mean when the se $\sigma/\sqrt n$ is known exactly ⇒ $N(0,1)$ <b>exact</b> (normal data). Wald = any $\frac{\hat\theta-\theta_0}{\widehat{\text{se}}}$ with an <b>estimated</b> se ⇒ $N(0,1)$ <b>approximate</b> (CLT + Slutsky). Same cutoffs (1.96) and p-values $2\Phi(-|w|)$.</div></div>
<h3>Likelihood ratio test (LRT)</h3>
<div class="k box-mini">$\lambda=2\log\frac{\sup_{\Theta}L}{\sup_{\Theta_0}L}=2\big[\ell(\hat\theta)-\ell(\hat\theta_0)\big]\ge0$ ($\hat\theta$ = MLE, $\hat\theta_0$ = MLE under $H_0$; simple $H_0$: $\hat\theta_0=\theta_0$). Big λ = $H_1$ fits much better ⇒ reject. <b>Steps</b>: (1) $\ell(\theta)$; (2) $\hat\theta$; (3) $\hat\theta_0$; (4) plug in, simplify; (5a) <b>Wilks</b>: $\lambda\approx\chi^2_r$, $r=\dim\Theta-\dim\Theta_0$ = number of parameters $H_0$ fixes; reject $\lambda>\chi^2_{r,\alpha}$ (1 param, 5%: 3.84); $p=P(\chi^2_r>\lambda)$. (5b) <b>Exact</b>: show λ is a monotone (or U-shaped) function of a statistic with a known law and use that law. Equivalent form: $\Lambda=\frac{\sup_{\Theta_0}L}{\sup_\Theta L}\in[0,1]$, reject $\Lambda$ small, $\lambda=-2\log\Lambda$.</div>
<table>
<tr><th>Model, $H_0$</th><th>λ</th></tr>
<tr><td>$N(\mu,\sigma^2)$, σ known, $\mu=\mu_0$</td><td>$\frac{n(\bar X-\mu_0)^2}{\sigma^2}=Z^2\sim\chi^2_1$ exactly (= z-test)</td></tr>
<tr><td>$N(\mu,\sigma^2)$, both unknown, $\mu=\mu_0$</td><td>$n\log\big(1+\frac{T^2}{n-1}\big)$: increasing in $|T|$ ⇒ = t-test</td></tr>
<tr><td>Poisson, $\lambda=\lambda_0$</td><td>$2n\big[\bar X\log\frac{\bar X}{\lambda_0}-\bar X+\lambda_0\big]$</td></tr>
<tr><td>Bernoulli, $p=p_0$</td><td>$2n\big[\hat p\log\frac{\hat p}{p_0}+(1-\hat p)\log\frac{1-\hat p}{1-p_0}\big]$</td></tr>
<tr><td>Exp(β), $\beta=\beta_0$</td><td>$2n\big[\frac{\bar X}{\beta_0}-1-\log\frac{\bar X}{\beta_0}\big]$</td></tr>
<tr><td>$N$, μ known, $\sigma=\sigma_0$</td><td>$V-n-n\log\frac Vn$, $V=\frac{\sum(X_i-\mu)^2}{\sigma_0^2}\sim\chi^2_n$: reject $V$ small or large</td></tr>
</table>
<div class="k"><b>Derivation (Poisson)</b>: $\ell(\lambda)=\sum x_i\log\lambda-n\lambda+c$, $\hat\lambda=\bar X$ ⇒ $\ell(\bar X)-\ell(\lambda_0)=n\bar X\log\frac{\bar X}{\lambda_0}-n(\bar X-\lambda_0)$, times 2. <b>Example</b>: $n=20$, $\bar x=3$, $\lambda_0=2$: $\lambda=40(3\log1.5-1)=8.66>3.84$ ⇒ reject, $p=P(\chi^2_1>8.66)=.003$ (Wald: $w=\frac{3-2}{\sqrt{3/20}}=2.58$, same verdict). <b>df</b>: $N(\mu,\sigma^2)$, $H_0:\mu=0$: $2-1=1$; $H_0:\mu=0,\sigma=1$: 2; multinomial $p=p_0$: $k-1$. Wald, LRT, score are asymptotically equivalent ($W^2/\lambda\xrightarrow{P}1$, Taylor of ℓ). Shifted exp: LRT statistic is $X_{(1)}$, $\frac{n(X_{(1)}-a)}\theta\sim\Exp(1)$.</div>
<h3>χ² tests</h3>
<div class="k box-mini"><b>Goodness of fit (Pearson)</b>: $n$ items in $k$ categories, counts $O_j$, $H_0:p=p_0$. Expected $E_j=np_{0j}$, $T=\sum_j\frac{(O_j-E_j)^2}{E_j}\approx\chi^2_{k-1}$ (df $=k-1$: counts sum to $n$; $k-1-s$ if $s$ parameters are estimated). Reject large $T$, $p=P(\chi^2_{k-1}>T)$, one tail. Need all $E_j\ge5$. <b>Example</b>: die, 60 rolls, $O=(5,8,9,8,10,20)$, $E_j=10$: $T=\frac{25+4+1+4+0+100}{10}=13.4>11.07$ ($\chi^2_{5,.05}$) ⇒ not fair, $p=.020$. Pearson = Rao score test; multinomial Wald puts $\hat p_j$ (not $p_{0j}$) in the denominator.</div>
<div class="k"><b>Independence</b> ($r\times c$ table): $E_{ij}=\frac{(\text{row }i)(\text{col }j)}n$, $T=\sum\frac{(O-E)^2}E\approx\chi^2_{(r-1)(c-1)}$. Ex: rows $(30,20)$, $(10,40)$: $E=(20,30;20,30)$, $T=2(\frac{100}{20}+\frac{100}{30})=16.7>3.84$ ⇒ dependent. <b>Variance</b> (normal): $\frac{(n-1)S^2}{\sigma_0^2}\sim\chi^2_{n-1}$; two-sided reject outside the 2.5% / 97.5% quantiles: df 4: (0.484, 11.14), df 9: (2.70, 19.02), df 19: (8.91, 32.85). $\chi^2_k$: sum of $k$ squared iid $N(0,1)$, $=\Gam(\frac k2,2)$, mean $k$, var $2k$; $Z^2\sim\chi^2_1$ so $W^2\approx\chi^2_1$.</div>
<h3>Other tests</h3>
<div class="k"><b>Neyman–Pearson</b>: $H_0:\theta=\theta_0$ vs $H_1:\theta=\theta_1$; most powerful size-α test rejects when $\frac{L(\theta_1)}{L(\theta_0)}>k$; simplify to "$T>c$" and get $c$ from the law of $T$ under $\theta_0$. <b>Permutation</b> ($H_0:F_X=F_Y$): pool the $N=m+n$ values, $T=|\bar X-\bar Y|$ for all $N!$ (or $B$ random) relabellings, $p=$ fraction with $T_j\ge t_{\text{obs}}$; exact, no distribution assumed. <b>Multiple tests</b> ($m$): $P(\ge1\text{ false rejection})=1-(1-\alpha)^m$ (10 tests: .40). Bonferroni: reject $p_i<\frac\alpha m$ (FWER ≤ α). BH: sort $p_{(1)}\le\dots\le p_{(m)}$, $\ell=\max\{i:p_{(i)}<\frac{i\alpha}m\}$, reject $p_{(1)},\dots,p_{(\ell)}$ (FDR ≤ α).</div>
<div class="k"><b>Traps</b>: write $H_0$ with the parameter, not the estimate ($H_0:p=.5$, not $\hat p=.5$); choose one- vs two-sided from the question <b>before</b> looking at data; χ² tests are one-tailed; t df $=n-1$ (paired: number of pairs); Wald se uses $\hat\theta$; say "do not reject", never "accept".</div>`,
R`<h3>Ch.10 (III) Solved examples: copy this layout on the exam</h3>
<div class="k">Every solution: <b>(1)</b> hypotheses <b>(2)</b> statistic and its law under $H_0$ <b>(3)</b> rejection rule <b>(4)</b> compute <b>(5)</b> p-value <b>(6)</b> conclusion in words. α = 0.05 unless stated.</div>
<div class="k box-mini"><b>E1. z-test (σ given).</b> Bottles $X_i\iid N(\mu,\sigma^2)$, <b>σ = 4 given</b>, $n=16$, $\bar x=502.5$. Is the mean 500?<br>
(1) $H_0:\mu=500$ vs $H_1:\mu\ne500$. (2) $Z=\frac{\bar X-500}{\sigma/\sqrt n}\sim N(0,1)$ under $H_0$ (exact: normal data, σ known). (3) Reject if $|Z|>z_{.025}=1.96$. (4) $z=\frac{2.5}{4/4}=2.5$. (5) $p=2\Phi(-2.5)=2(1-.9938)=.012$. (6) $2.5>1.96$ ⇒ reject $H_0$ at 5% (not at 1%, $p>.01$): mean ≠ 500.<br>
<i>One-sided</i> $H_1:\mu>500$: reject if $z>1.645$; $p=1-\Phi(2.5)=.006$.</div>
<div class="k box-mini"><b>E2. One-sample t-test (σ not given).</b> $n=12$ normal observations, $\bar x=24.6$, $s=3.0$. Test μ = 23.<br>
(1) $H_0:\mu=23$ vs $H_1:\mu\ne23$. (2) $T=\frac{\bar X-23}{S/\sqrt n}\sim t_{n-1}=t_{11}$ under $H_0$ (normal data, σ estimated by $S$). (3) Reject if $|T|>t_{11,.025}=2.201$. (4) $\frac{s}{\sqrt n}=\frac{3}{\sqrt{12}}=0.866$, $t=\frac{1.6}{0.866}=1.85$. (5) $p=2P(t_{11}>1.85)=.092$ (table: between .05 and .10 two-sided since $1.796<1.85<2.201$). (6) $1.85<2.201$ ⇒ do not reject: no significant evidence that μ ≠ 23.</div>
<div class="k box-mini"><b>E3. Paired t-test.</b> 5 patients, before − after differences $d=(3,5,-1,4,4)$.<br>
(1) $\mu_D$ = mean difference; $H_0:\mu_D=0$ vs $H_1:\mu_D\ne0$. (2) $T=\frac{\bar D}{S_D/\sqrt n}\sim t_{n-1}=t_4$ (differences iid normal). (3) Reject if $|T|>t_{4,.025}=2.776$. (4) $\bar d=3$; $s_D^2=\frac{\sum(d_i-\bar d)^2}{n-1}=\frac{0+4+16+1+1}{4}=5.5$, $s_D=2.345$, $\frac{s_D}{\sqrt5}=1.049$, $t=\frac3{1.049}=2.86$. (5) $p=.046$. (6) $2.86>2.776$ ⇒ reject: the treatment changes the mean. <i>df = pairs − 1, not $2n-2$.</i></div>
<div class="k box-mini"><b>E4. Wald, two proportions.</b> Group A: 45/100 succeed; group B: 30/100.<br>
(1) $H_0:p_1=p_2$ ($\delta=p_1-p_2=0$) vs $H_1:p_1\ne p_2$. (2) $W=\frac{\hat p_1-\hat p_2}{\widehat{\text{se}}}\approx N(0,1)$, $\widehat{\text{se}}=\sqrt{\frac{\hat p_1(1-\hat p_1)}{m}+\frac{\hat p_2(1-\hat p_2)}{n}}$ (CLT, independent samples). (3) Reject if $|W|>1.96$. (4) $\widehat{\text{se}}=\sqrt{\frac{.45\cdot.55}{100}+\frac{.3\cdot.7}{100}}=\sqrt{.004575}=.0676$, $w=\frac{.15}{.0676}=2.22$. (5) $p=2\Phi(-2.22)=.027$. (6) Reject at 5%: success rates differ. 95% CI $.15\pm1.96(.0676)=(.017,.283)$ excludes 0 ✓.</div>
<div class="k box-mini"><b>E5. Wald for an MLE (Poisson).</b> $n=50$ counts, $\bar x=2.4$. Test λ = 2.<br>
(1) $H_0:\lambda=2$ vs $H_1:\lambda\ne2$. (2) MLE $\hat\lambda=\bar X$; $I(\lambda)=\frac1\lambda$ ⇒ $\widehat{\text{se}}=\frac1{\sqrt{nI(\hat\lambda)}}=\sqrt{\frac{\hat\lambda}n}$; $W=\frac{\hat\lambda-2}{\widehat{\text{se}}}\approx N(0,1)$ (MLE asympt. normal). (3) Reject if $|W|>1.96$. (4) $\widehat{\text{se}}=\sqrt{2.4/50}=.219$, $w=\frac{.4}{.219}=1.83$. (5) $p=2\Phi(-1.83)=.068$. (6) Do not reject at 5% (would at 10%): weak evidence λ ≠ 2.</div>
<div class="k box-mini"><b>E6. LRT + Wilks (same data).</b><br>
(1) $H_0:\lambda=2$ vs $H_1:\lambda\ne2$. (2) $\ell(\lambda)=\sum x_i\log\lambda-n\lambda$ (+ const). $\hat\lambda=\bar x$, $\hat\lambda_0=2$. $\lambda_{LR}=2[\ell(\bar x)-\ell(2)]=2n\big[\bar x\log\frac{\bar x}{2}-(\bar x-2)\big]\approx\chi^2_1$ under $H_0$ (Wilks; $r=1-0=1$ parameter fixed). (3) Reject if $\lambda_{LR}>\chi^2_{1,.05}=3.84$. (4) $100[2.4\log1.2-0.4]=100[2.4(.1823)-.4]=3.76$. (5) $p=P(\chi^2_1>3.76)=.053$. (6) $3.76<3.84$ ⇒ do not reject (agrees with E5, borderline).</div>`,
R`<h3>Ch.10 (IV) Solved examples, continued</h3>
<div class="k box-mini"><b>E7. Size, cutoff and power.</b> $X_i\iid N(\theta,1)$, $n=25$, test $H_0:\theta\le0$ vs $H_1:\theta>0$, reject if $\bar X>c$.<br>
(a) <b>Power function</b>: $\bar X\sim N(\theta,\frac1{25})$ ⇒ $\beta(\theta)=P_\theta(\bar X>c)=1-\Phi\big(5(c-\theta)\big)$, increasing in θ. (b) <b>Size</b> $=\sup_{\theta\le0}\beta(\theta)=\beta(0)=1-\Phi(5c)$; set $=.05$ ⇒ $5c=1.645$ ⇒ $c=.329$. (c) <b>Power</b> at θ = .5: $1-\Phi(5(.329-.5))=1-\Phi(-.855)=\Phi(.855)=.80$. (d) <b>Type II</b> error at θ = .5: $1-.80=.20$.</div>
<div class="k box-mini"><b>E8. Exact binomial p-value (small n).</b> 20 trials, 15 successes. Is $p>\frac12$?<br>
(1) $H_0:p=\frac12$ vs $H_1:p>\frac12$. (2) $X\sim\Bin(20,\frac12)$ under $H_0$ (exact). (3) Large $X$ favours $H_1$. (4) $x=15$. (5) $p=P(X\ge15)=\sum_{k=15}^{20}\binom{20}k2^{-20}=.021$. (6) $.021<.05$ ⇒ reject: $p>\frac12$. (Wald check: $w=\frac{.75-.5}{\sqrt{.75\cdot.25/20}}=2.58$.)</div>
<div class="k box-mini"><b>E9. Neyman–Pearson (simple vs simple).</b> $X_1..X_5\iid\Exp(\beta)$, $H_0:\beta=1$ vs $H_1:\beta=2$.<br>
(1) Ratio $\frac{L(2)}{L(1)}=\frac{2^{-5}e^{-\sum x_i/2}}{e^{-\sum x_i}}=2^{-5}e^{\sum x_i/2}$, increasing in $S=\sum X_i$ ⇒ most powerful test rejects for $S>c$. (2) Under $H_0$: $S\sim\Gam(5,1)$, so $2S\sim\chi^2_{10}$. (3) Size .05: $P(2S>2c)=.05$ ⇒ $2c=\chi^2_{10,.05}=18.31$ ⇒ $c=9.15$. (4) Power: under $\beta=2$, $S\sim\Gam(5,2)$, $S\sim\chi^2_{10}$ ⇒ $P(\chi^2_{10}>9.15)=.52$.</div>
<div class="k box-mini"><b>E10. Pearson goodness of fit.</b> 100 plants: 84 tall, 16 short. Theory says 3 : 1.<br>
(1) $H_0:(p_1,p_2)=(.75,.25)$ vs $H_1$: not. (2) $T=\sum\frac{(O-E)^2}E\approx\chi^2_{k-1}=\chi^2_1$ under $H_0$. (3) Reject if $T>3.84$. (4) $E=(75,25)$; $T=\frac{9^2}{75}+\frac{9^2}{25}=1.08+3.24=4.32$. (5) $p=P(\chi^2_1>4.32)=.038$. (6) Reject: the 3 : 1 ratio does not fit. All $E_j\ge5$ ✓.</div>
<div class="k box-mini"><b>E11. χ² independence.</b> Preference by group: row 1 $(20,30,50)$, row 2 $(30,30,40)$; $n=200$.<br>
(1) $H_0$: row and column independent vs $H_1$: not. (2) $E_{ij}=\frac{\text{row}_i\cdot\text{col}_j}n$; $T\approx\chi^2_{(r-1)(c-1)}=\chi^2_2$. (3) Reject if $T>5.99$. (4) Rows 100, 100; cols 50, 60, 90 ⇒ $E=(25,30,45)$ both rows. $T=2\big[\frac{25}{25}+0+\frac{25}{45}\big]=3.11$. (5) $p=.21$. (6) Do not reject: no evidence preference depends on group.</div>
<div class="k box-mini"><b>E12. χ² test for a normal variance.</b> $n=10$, $s^2=6.5$. Test $\sigma^2=4$.<br>
(1) $H_0:\sigma^2=4$ vs $H_1:\sigma^2\ne4$. (2) $V=\frac{(n-1)S^2}{\sigma_0^2}\sim\chi^2_9$. (3) Reject if $V<2.70$ or $V>19.02$. (4) $v=\frac{9(6.5)}4=14.6$. (5) $p=2\min\{P(\chi^2_9>14.6),P(\chi^2_9<14.6)\}=.20$. (6) Do not reject.</div>
<div class="k box-mini"><b>E13. Permutation test.</b> $X=(4,7)$, $Y=(1,2,3)$, $H_0:F_X=F_Y$.<br>
(1) Statistic $T=|\bar X-\bar Y|$, $t_{\text{obs}}=|5.5-2|=3.5$. (2) Under $H_0$ every choice of which 2 of the 5 values are "X" is equally likely: $\binom52=10$ splits. (3) List $T$ for all 10: 0.17, 0.67, 1, 1.5, 1.5, 1.83, 2.33, 2.67, 3.17, <b>3.5</b>. (4) $p=\frac{\#\{T_j\ge3.5\}}{10}=\frac1{10}=.10$. (5) Do not reject at 5% (the smallest possible p here is .1: too few data).</div>
<div class="k box-mini"><b>E14. Multiple testing.</b> 5 tests, p-values $.003,.012,.020,.045,.30$, α = .05.<br>
<b>Bonferroni</b>: cut $\frac{.05}5=.01$ ⇒ reject only $.003$ (1 rejection). <b>BH</b>: lines $\frac{i(.05)}5=.01,.02,.03,.04,.05$; compare sorted: $.003<.01$ ✓, $.012<.02$ ✓, $.020<.03$ ✓, $.045<.04$ ✗, $.30<.05$ ✗ ⇒ $\ell=3$, reject the 3 smallest.</div>
<div class="k"><b>Write-up phrases</b>: "under $H_0$, by the CLT / exactly since the data are normal"; "since $|w|=2.5>1.96$, we reject $H_0$ at the 5% level"; "the p-value .012 means: if $H_0$ were true, a result this extreme would happen 1.2% of the time"; "we do not reject $H_0$; the data are consistent with μ = 23".</div>`,
R`<div class="wide"><h3>Distributions (this course uses the scale β: Exp(β) has mean β)</h3>
<table>
<tr><th>Dist.</th><th>PMF/PDF, support</th><th>Mean</th><th>Var</th><th>MGF $\psi(t)$</th></tr>
<tr><td>$\delta_a$</td><td>$P(X=a)=1$</td><td>$a$</td><td>0</td><td>$e^{at}$</td></tr>
<tr><td>Unif$\{1..k\}$</td><td>$\frac1k$</td><td>$\frac{k+1}2$</td><td>$\frac{k^2-1}{12}$</td><td></td></tr>
<tr><td>Ber$(p)$</td><td>$p^x(1-p)^{1-x}$, $\{0,1\}$</td><td>$p$</td><td>$p(1-p)$</td><td>$1-p+pe^t$</td></tr>
<tr><td>Bin$(n,p)$</td><td>$\binom nxp^x(1-p)^{n-x}$</td><td>$np$</td><td>$np(1-p)$</td><td>$(1-p+pe^t)^n$</td></tr>
<tr><td>Geom$(p)$</td><td>$(1-p)^{x-1}p$, $x\ge1$</td><td>$\frac1p$</td><td>$\frac{1-p}{p^2}$</td><td>$\frac{pe^t}{1-(1-p)e^t}$</td></tr>
<tr><td>Pois$(\lambda)$</td><td>$e^{-\lambda}\frac{\lambda^x}{x!}$, $x\ge0$</td><td>$\lambda$</td><td>$\lambda$</td><td>$e^{\lambda(e^t-1)}$</td></tr>
<tr><td>Hypergeo</td><td>$\binom Kx\binom{N-K}{n-x}/\binom Nn$</td><td>$\frac{nK}N$</td><td></td><td></td></tr>
<tr><td>Unif$(a,b)$</td><td>$\frac1{b-a}$</td><td>$\frac{a+b}2$</td><td>$\frac{(b-a)^2}{12}$</td><td>$\frac{e^{tb}-e^{ta}}{t(b-a)}$</td></tr>
<tr><td>Exp$(\beta)$</td><td>$\frac1\beta e^{-x/\beta}$, $x>0$</td><td>$\beta$</td><td>$\beta^2$</td><td>$(1-\beta t)^{-1}$</td></tr>
<tr><td>Gamma$(\alpha,\beta)$</td><td>$\frac{x^{\alpha-1}e^{-x/\beta}}{\beta^\alpha\Gamma(\alpha)}$</td><td>$\alpha\beta$</td><td>$\alpha\beta^2$</td><td>$(1-\beta t)^{-\alpha}$, $t<\frac1\beta$</td></tr>
<tr><td>Beta$(\alpha,\beta)$</td><td>$\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}x^{\alpha-1}(1-x)^{\beta-1}$</td><td>$\frac\alpha{\alpha+\beta}$</td><td>$\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$</td><td></td></tr>
<tr><td>$N(\mu,\sigma^2)$</td><td>$\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$</td><td>$\mu$</td><td>$\sigma^2$</td><td>$e^{\mu t+\sigma^2t^2/2}$</td></tr>
<tr><td>$\chi^2_p$</td><td>Gamma$(\frac p2,2)$; $\sum_1^pZ_i^2$</td><td>$p$</td><td>$2p$</td><td>$(1-2t)^{-p/2}$</td></tr>
<tr><td>Cauchy</td><td>$\frac1{\pi(1+x^2)}$ ($=t_1$)</td><td>undef.</td><td>—</td><td>none</td></tr>
<tr><td>Pareto$(\alpha)$</td><td>$\alpha x^{-\alpha-1}$, $x>1$; $P(X>x)=x^{-\alpha}$</td><td>$\frac{\alpha}{\alpha-1}$ ($\alpha>1$)</td><td></td><td></td></tr>
</table></div>
<h3>Ch.1 Probability</h3>
<div class="k"><b>Axioms</b>: $P(A)\ge0$, $P(\Omega)=1$, $P(\cup A_i)=\sum P(A_i)$ for disjoint $A_i$. ⇒ $P(\emptyset)=0$, $P(A^c)=1-P(A)$, $A\subseteq B\Rightarrow P(A)\le P(B)$, $P(A\cup B)=P(A)+P(B)-P(AB)$; $P(AB)\ge P(A)+P(B)-1$.</div>
<div class="k"><b>Continuity</b>: $A_n\uparrow A$ or $A_n\downarrow A\Rightarrow P(A_n)\to P(A)$. Proof: $B_1=A_1$, $B_i=A_i\setminus A_{i-1}$ disjoint.</div>
<div class="k"><b>De Morgan</b>: $(A\cup B)^c=A^cB^c$, $(AB)^c=A^c\cup B^c$. Partition: disjoint, union $=\Omega$.</div>
<div class="k"><b>Uniform finite Ω</b>: $P(A)=|A|/|\Omega|$; $n!$; $\binom nk=\frac{n!}{k!(n-k)!}$; with replacement $n^k$.</div>
<div class="k"><b>Conditional</b>: $P(A|B)=\frac{P(AB)}{P(B)}$; $P(\cdot|B)$ is a probability. Chain: $P(ABC)=P(A|BC)P(B|C)P(C)$. $P(A|B)\ne P(B|A)$!</div>
<div class="k"><b>Independent</b>: $P(AB)=P(A)P(B)$ ⇔ $P(A|B)=P(A)$. Then $A^c\indep B^c$ etc. Disjoint & both $P>0$ ⇒ NOT indep. Mutual: every sub-collection factorizes.</div>
<div class="k"><b>Total prob.</b> ($A_i$ partition): $P(B)=\sum_iP(B|A_i)P(A_i)$. <b>Bayes</b>: $P(A_i|B)=\frac{P(B|A_i)P(A_i)}{\sum_jP(B|A_j)P(A_j)}$.</div>
<h3>Ch.2 Random variables</h3>
<div class="k"><b>CDF</b> $F(x)=P(X\le x)$: non-decreasing, $F(-\infty)=0$, $F(\infty)=1$, right-continuous (these 3 ⇔ valid CDF). $P(X=x)=F(x)-F(x^-)$, $P(x<X\le y)=F(y)-F(x)$, $P(X>x)=1-F(x)$, $P(X<x)=F(x^-)$.</div>
<div class="k"><b>PMF</b> $f(x)=P(X=x)$, $\sum f=1$. <b>PDF</b> $f\ge0$, $\int f=1$, $P(a<X<b)=\int_a^bf$, $F'=f$; $P(X=x)=0$; $f$ may exceed 1.</div>
<div class="k"><b>Quantile</b> $F^{-1}(q)=\inf\{x:F(x)\ge q\}$; median $F^{-1}(\frac12)$. $X=F^{-1}(U)\sim F$; $F(X)\sim U(0,1)$. Exp: $-\beta\log(1-q)$.</div>
<div class="k"><b>Joint</b>: $P((X,Y)\in A)=\iint_Af$. <b>Marginal</b> $f_X(x)=\int f(x,y)\dd y$ (limits for fixed $x$!). <b>Conditional</b> $f_{X|Y}(x|y)=\frac{f(x,y)}{f_Y(y)}$; $f(x,y)=f_{Y|X}(y|x)f_X(x)$.</div>
<div class="k"><b>Indep.</b> $f(x,y)=f_X(x)f_Y(y)\ \forall x,y$. Shortcut: $f=g(x)h(y)$ on a <b>product</b> support ⇒ indep. Non-product support (triangle, $x<y$) ⇒ NOT indep. $X\indep Y\Rightarrow g(X)\indep h(Y)$, $f_{X|Y}=f_X$.</div>
<div class="k"><b>Transform $Y=t(X)$</b>: CDF method $F_Y(y)=P(t(X)\le y)$, solve for $X$, differentiate. Monotone: $f_Y(y)=f_X(s(y))\,|s'(y)|$, $s=t^{-1}$. Non-monotone: $A_y=\{x:t(x)\le y\}$, $F_Y=\int_{A_y}f_X$. Discrete: $f_Y(y)=\sum_{x:t(x)=y}f_X(x)$.</div>
<div class="k"><b>$Z=t(X,Y)$</b>: $F_Z(z)=\iint_{t\le z}f$; or condition: $P(Z\le z)=\int P(t(X,y)\le z|Y=y)f_Y(y)\dd y$. Sum (indep.): $f_{X+Y}(z)=\int f_X(z-y)f_Y(y)\dd y$. U+U: tent $z$ / $2-z$. Exp+Exp: Gamma(2,β).</div>
<div class="k"><b>Max/min iid</b>: $F_{\max}=F^n$, $f_{\max}=nF^{n-1}f$; $P(\min>z)=(1-F)^n$, $f_{\min}=n(1-F)^{n-1}f$. Max of $n$ Unif(0,1): $ny^{n-1}$. Min of Exp(β): Exp(β/n).</div>
<div class="k"><b>Ratio</b> $Z=X/Y$: split $Y>0$ / $Y<0$ (flip!). If $f_X,f_Y$ symmetric: $f_Z(z)=2\int_0^\infty yf_X(yz)f_Y(y)\dd y$. $N/N$ ⇒ Cauchy. U/U: $\frac12$ on (0,1), $\frac1{2w^2}$ for $w\ge1$.</div>
<div class="k"><b>Multinomial</b> $\frac{n!}{\prod x_j!}\prod p_j^{x_j}$, $X_j\sim\Bin(n,p_j)$, $\cov=-np_ip_j$. <b>MVN</b> $N_k(\mu,\Sigma)$: $\frac{e^{-\frac12(x-\mu)^T\Sigma^{-1}(x-\mu)}}{(2\pi)^{k/2}|\Sigma|^{1/2}}$; marginals normal; $X_2|X_1\sim N(\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(x_1-\mu_1),\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12})$; $a^TX\sim N(a^T\mu,a^T\Sigma a)$; $(X-\mu)^T\Sigma^{-1}(X-\mu)\sim\chi^2_k$; uncorrelated ⇔ indep.</div>
<h3>Integrals &amp; series</h3>
<div class="k">$\int_0^\infty x^{\alpha-1}e^{-x/\beta}\dd x=\beta^\alpha\Gamma(\alpha)$; $\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$, $\Gamma(n)=(n-1)!$, $\Gamma(\frac12)=\sqrt\pi$.</div>
<div class="k">$\int_0^1x^{a-1}(1-x)^{b-1}\dd x=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$. $\int_{\R}e^{-\frac{(x-m)^2}{2\sigma^2}}\dd x=\sigma\sqrt{2\pi}$. $\int_0^\infty xe^{-ax^2/2}\dd x=\frac1a$.</div>
<div class="k">$\sum_{k\ge0}r^k=\frac1{1-r}$, $\sum_{k\ge1}kr^{k-1}=\frac1{(1-r)^2}$, $\sum\frac{\lambda^k}{k!}=e^\lambda$, $(1-\frac\lambda n)^n\to e^{-\lambda}$. $\int\frac{2x}{1+x^2}=\log(1+x^2)$, $\int\frac{1}{1+x^2}=\arctan x$. $\int f_ZF_Z=\frac12F_Z^2$.</div>

<div class="k">$t_\nu$: $\propto(1+\frac{x^2}\nu)^{-\frac{\nu+1}2}$, $\to N(0,1)$. Exp memoryless: $P(X>s+t|X>s)=P(X>t)$; Geom too. $\Bin(n,p_n)$, $np_n\to\lambda$ ⇒ Pois$(\lambda)$. $Z=\frac{X-\mu}\sigma$. CLT: $\sum X_i\approx N(n\mu,n\sigma^2)$.</div>
<div class="k"><b>Closure (indep.)</b>: Bin$(n_1,p)$+Bin$(n_2,p)$=Bin$(n_1{+}n_2,p)$; Pois+Pois: λ's add; $N$+$N$: means & variances add; Gamma$(\alpha_i,\beta)$ sum: Gamma$(\sum\alpha_i,\beta)$; $\sum$Exp$(\beta)$=Gamma$(n,\beta)$; $\bar X_n$ of Exp$(\beta)$ = Gamma$(n,\beta/n)$. $X|X{+}Y{=}n\sim\Bin(n,\frac\lambda{\lambda+\mu})$ for Poissons. Thinning: $\Bin(N,p)$, $N\sim$Pois$(\lambda)$ ⇒ Pois$(\lambda p)$.</div>`,
R`<h3>Ch.3 Expectation</h3>
<div class="k"><b>Mean</b> $E(X)=\int x\dd F$, defined iff $E|X|<\infty$. Cauchy: $\frac1{2\pi}[\log(1+x^2)]_{-\infty}^\infty=\infty-\infty$ <b>undefined</b>; Pareto(1): $+\infty$.</div>
<div class="k"><b>Lazy statistician</b>: $E\,t(X)=\int t(x)f(x)\dd x$; $E\,t(X,Y)=\iint t f$. $E\,\1_A(X)=P(X\in A)$. Tail: $X\ge0\Rightarrow E(X)=\int_0^\infty P(X>x)\dd x$.</div>
<div class="k"><b>Moments</b> $m_k=E(X^k)$; $k$-th finite ⇒ $j$-th finite ($j<k$). Exp: $E X^k=k!\beta^k$; Gamma: $\beta^k\frac{\Gamma(\alpha+k)}{\Gamma(\alpha)}$; $U(0,1)$: $\frac1{k+1}$; $N(0,1)$: $E Z^4=3$.</div>
<div class="k"><b>Linearity</b> $E\sum a_iX_i=\sum a_iEX_i$ (always). <b>Indep.</b> ⇒ $E\prod X_i=\prod EX_i$. Indicator trick: count $=\sum\1_{A_i}$.</div>
<div class="k"><b>Var</b> $=E(X-\mu)^2=E X^2-(EX)^2$; $\var(aX+b)=a^2\var X$; $\sd=\sqrt{\var}$. Discrete: $E[X(X-1)]$ (Pois: $\lambda^2$). $\min_aE(X-a)^2$ at $a=EX$: $E(X-a)^2=\var X+(a-EX)^2$.</div>
<div class="k"><b>Cov</b> $=E[(X-\mu_X)(Y-\mu_Y)]=E XY-EXEY$; bilinear; $\cov(X,X)=\var X$. $\corr=\frac{\cov}{\sigma_X\sigma_Y}\in[-1,1]$; $\pm1$ iff linear. Indep ⇒ cov $=0$, NOT conversely ($Y=X^2$, $X\sim U(-1,1)$).</div>
<div class="k">$\var(\sum a_iX_i)=\sum a_i^2\var X_i+2\sum_{i<j}a_ia_j\cov(X_i,X_j)$. Indep: $\var(X\pm Y)=\var X+\var Y$.</div>
<div class="k"><b>Sample</b> $\bar X_n=\frac1n\sum X_i$: $E=\mu$, $\var=\frac{\sigma^2}n$. $S_n^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$, $E S^2=\sigma^2$ (use $\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$, $E\bar X^2=\frac{\sigma^2}n+\mu^2$).</div>
<div class="k"><b>Conditional</b> $E(X|Y=y)=\int xf_{X|Y}(x|y)\dd x$; $E(X|Y)$ is a r.v. $g(Y)$. <b>Tower</b> $EX=E[E(X|Y)]$. $E[r(X)s(Y)|X]=r(X)E[s(Y)|X]$. $E(X|Y)\equiv c\Rightarrow\cov=0$.</div>
<div class="k"><b>Total var.</b> $\var X=E[\var(X|Y)]+\var[E(X|Y)]$; $\var(X|Y)=E(X^2|Y)-E(X|Y)^2$. Total cov: $\cov(X,Y)=E\cov(X,Y|Z)+\cov(E(X|Z),E(Y|Z))$. Random sum $S=\sum_1^NX_i$: $ES=EN\,EX$, $\var S=EN\var X+\var N(EX)^2$.</div>
<div class="k"><b>MGF</b> $\psi(t)=E e^{tX}$ ($t$ near 0). $\psi(0)=1$, $\psi^{(k)}(0)=E X^k$. $\psi_{aX+b}(t)=e^{bt}\psi_X(at)$. Indep: $\psi_{\sum X_i}=\prod\psi_{X_i}$; $\psi_{\bar X_n}(t)=[\psi_X(t/n)]^n$ (iid). <b>Uniqueness</b>: equal MGFs near 0 ⇒ same distribution. <b>CGF</b> $\varphi=\log\psi$: $\varphi'(0)=E X$, $\varphi''(0)=\var X$.</div>
<div class="k box-mini"><b>MGF exam template</b>: $\psi_{\bar X_n}(t)=E e^{\frac tn\sum X_i}=E\prod e^{\frac tnX_i}\overset{\text{indep}}=\prod Ee^{\frac tnX_i}\overset{\text{iid}}=\psi_X(\frac tn)^n$. Exp(β): $\psi=(1-\beta t)^{-1}$ for $t<\frac1\beta$ ⇒ $\bar X_n\sim$Gamma$(n,\frac\beta n)$, $E=\beta$, $\var=\frac{\beta^2}n$.</div>
<h3>Ch.4 Inequalities</h3>
<div class="k"><b>Markov</b>: $X\ge0$, $EX<\infty$: $P(X>t)\le\frac{EX}t$. (Proof: $E X\ge\int_t^\infty xf\ge tP(X>t)$.) Also $P(|X|>t)\le\frac{E|X|^k}{t^k}$.</div>
<div class="k"><b>Chebyshev</b>: $P(|X-\mu|>t)\le\frac{\sigma^2}{t^2}$; $P(|X-\mu|>k\sigma)\le\frac1{k^2}$. (Markov on $(X-\mu)^2$.) $\bar X_n$: $\le\frac{\sigma^2}{nt^2}$; Bernoulli: $\le\frac{p(1-p)}{n\varepsilon^2}\le\frac1{4n\varepsilon^2}$. Pois: $P(X\ge2\lambda)\le\frac1\lambda$.</div>
<div class="k"><b>Cantelli</b> ($EX=0$): $P(X\ge t)\le\frac{\sigma^2}{\sigma^2+t^2}$. (Markov on $(X+u)^2$, $u=\sigma^2/t$.)</div>
<div class="k"><b>Hoeffding</b>: $Y_i$ indep, $EY_i=0$, $a_i\le Y_i\le b_i$: $P(\sum Y_i\ge\varepsilon)\le e^{-t\varepsilon}\prod e^{t^2(b_i-a_i)^2/8}$; best $t$: $\exp(-\frac{2\varepsilon^2}{\sum(b_i-a_i)^2})$. <b>Bernoulli</b>: $P(|\bar X_n-p|>\varepsilon)\le2e^{-2n\varepsilon^2}$ ($Y_i=\frac{X_i-p}n$, $t^*=4n\varepsilon$). <b>CI</b>: $\bar X_n\pm\varepsilon_n$, $\varepsilon_n=\sqrt{\frac1{2n}\log\frac2\alpha}$.</div>
<div class="k"><b>Mill</b> $Z\sim N(0,1)$: $P(|Z|>t)\le\sqrt{\frac2\pi}\frac{e^{-t^2/2}}t=\frac2tf_Z(t)$. (Use $\frac xt>1$ on $x>t$.) $P(|Z|>t)=2(1-\Phi(t))$.</div>
<div class="k"><b>Jensen</b>: $g$ convex ⇒ $Eg(X)\ge g(EX)$; concave ⇒ $\le$. (Tangent line at $EX$.) $EX^2\ge(EX)^2$, $E\frac1X\ge\frac1{EX}$, $E\log X\le\log EX$, $E|X|\ge|EX|$. HM ≤ GM ≤ AM.</div>
<div class="k"><b>Cauchy–Schwarz</b>: $E|XY|\le\sqrt{EX^2EY^2}$ ⇒ $|\cov|\le\sigma_X\sigma_Y$. <b>Young</b>: $ab\le\frac{a^p}p+\frac{b^q}q$, $\frac1p+\frac1q=1$ (log concave). <b>Hölder</b>: $E|XY|\le\|X\|_p\|Y\|_q$ (normalize + Young). <b>Lyapunov</b>: $\|X\|_r\le\|X\|_s$, $r<s$ (Hölder with $p=s/r$ on $|X|^r\cdot1$). <b>Minkowski</b>: $\|X+Y\|_p\le\|X\|_p+\|Y\|_p$ (split $|X+Y|^p$, Hölder, divide). <b>Association</b>: $f,g\uparrow$ ⇒ $E f(X)g(X)\ge Ef\,Eg$.</div>
<h3>Exam checklist</h3>
<div class="k box-mini"><b>Find $c$</b>: $f\ge0\Rightarrow c>0$; draw support; integrate with explicit limits. <b>Marginal</b>: limits for fixed $x$; state support. <b>Indep?</b> $f_Xf_Y\ne f$ at a point, or non-product support. <b>Transform</b>: start from CDF; flip inequality for negative divisors; differentiate; support. <b>$E$</b>: say "lazy statistician"; check existence. <b>MGF</b>: domain of $t$; justify indep/ident.; "by uniqueness". <b>Bounds</b>: check $X\ge0$, finite moments.</div>
<div class="k"><b>Pitfalls</b>: triangle supports; Cauchy mean ≠ 0; $\var(X-Y)$ adds; Exp(β) has mean β (scale); Geom starts at 1; $|s'(y)|$; $<$ vs $\le$ for discrete; uncorrelated ⇏ indep.</div>`,
R`<h3>Derived distributions: the methods (CDF method / conditioning, as in the Ch.2 notes)</h3>
<div class="k box-mini"><b>Always</b>: (1) support of $Z$; (2) $F_Z(z)=P(t(X,Y)\le z)$ as a region; (3) integrate or condition; (4) differentiate; (5) check $\int f_Z=1$. <b>Uniforms</b>: probability = <b>area</b> of $\{t(x,y)\le z\}$ in the square (draw it, split at the kinks). <b>Indep. sums</b>: MGFs multiply, then match the table (uniqueness).</div>
<div class="k"><b>Sum</b> $Z=X+Y$ (indep.): $F_Z(z)=\int F_X(z-y)f_Y(y)\dd y$ ⇒ $f_Z(z)=\int f_X(z-y)f_Y(y)\dd y$; limits where <b>both</b> densities $>0$ (e.g. $\max(0,z-1)<y<\min(1,z)$ for uniforms). Discrete: $P(Z=k)=\sum_jP(X=j)P(Y=k-j)$. <b>Difference</b>: $f_{X-Y}(z)=\int f_X(z+y)f_Y(y)\dd y$.</div>
<div class="k"><b>Product</b> $Z=XY$, $Y>0$: $F_Z(z)=\int F_X(\frac zy)f_Y(y)\dd y$, $f_Z(z)=\int\frac1yf_X(\frac zy)f_Y(y)\dd y$. <b>Ratio</b> $Z=X/Y$, $Y>0$: $F_Z(z)=\int F_X(zy)f_Y(y)\dd y$, $f_Z(z)=\int y\,f_X(zy)f_Y(y)\dd y$. $Y$ of both signs: split, on $Y<0$ the inequality <b>flips</b>: $P(X\ge zY)$. Positive r.v.s: $P(\frac XY\le w)=P(X\le wY)=E\,F_X(wY)$.</div>
<div class="k"><b>Max/min</b> (indep., not nec. identical): $P(\max\le z)=\prod F_i(z)$, $P(\min>z)=\prod(1-F_i(z))$. iid: $F^n$, $(1-F)^n$.</div>
<h3>One variable</h3>
<table>
<tr><th>From</th><th>$Y=$</th><th>Result</th></tr>
<tr><td>any continuous $F$</td><td>$F(X)$; $F^{-1}(U)$</td><td>$\Unif(0,1)$; $\sim F$ (simulation)</td></tr>
<tr><td>$U\sim\Unif(0,1)$</td><td>$-\beta\log U$</td><td>$\Exp(\beta)$ (also $-\beta\log(1-U)$)</td></tr>
<tr><td>$U$</td><td>$1/U$; $U^n$</td><td>Pareto(1): $P(Y>y)=\frac1y$, $y>1$; $F=y^{1/n}$, $f=\frac1ny^{\frac1n-1}$</td></tr>
<tr><td>$U$</td><td>$a+(b-a)U$; $1-U$</td><td>$\Unif(a,b)$; $\Unif(0,1)$</td></tr>
<tr><td>$X\sim\Exp(\beta)$</td><td>$cX$; $e^{-X/\beta}$</td><td>$\Exp(c\beta)$; $\Unif(0,1)$</td></tr>
<tr><td>$X\sim\Exp(\beta)$</td><td>$\lfloor X\rfloor+1$</td><td>$\Geom(p)$, $p=1-e^{-1/\beta}$</td></tr>
<tr><td>$X\sim\Exp(1)$</td><td>$\sqrt{2X}$</td><td>Rayleigh: $P(Y>y)=e^{-y^2/2}$, $f=ye^{-y^2/2}$</td></tr>
<tr><td>$X\sim\Gam(\alpha,\beta)$</td><td>$cX$</td><td>$\Gam(\alpha,c\beta)$; $\frac2\beta X\sim\chi^2_{2\alpha}$</td></tr>
<tr><td>$X\sim N(\mu,\sigma^2)$</td><td>$aX+b$; $\frac{X-\mu}\sigma$</td><td>$N(a\mu+b,a^2\sigma^2)$; $N(0,1)$</td></tr>
<tr><td>$Z\sim N(0,1)$</td><td>$Z^2$; $|Z|$</td><td>$\chi^2_1=\Gam(\frac12,2)$; $f=2\phi(z)$, $z>0$, $E|Z|=\sqrt{2/\pi}$</td></tr>
<tr><td>$X\sim N(\mu,\sigma^2)$</td><td>$e^X$</td><td>lognormal, $E=e^{\mu+\sigma^2/2}$, $f=\frac{\phi((\log y-\mu)/\sigma)}{\sigma y}$</td></tr>
<tr><td>Pareto$(\alpha)$</td><td>$\log X$</td><td>$\Exp(\frac1\alpha)$ since $P(\log X>t)=e^{-\alpha t}$</td></tr>
<tr><td>Cauchy; $\Bet(a,b)$</td><td>$1/X$; $1-X$</td><td>Cauchy; $\Bet(b,a)$</td></tr>
</table>
<h3>Sums and differences (independent)</h3>
<table>
<tr><th>$X,Y$</th><th>Result</th></tr>
<tr><td>$U_1+U_2$, $\Unif(0,1)$</td><td>tent: $f=z$ on $[0,1]$, $2-z$ on $[1,2]$; $F=\frac{z^2}2$, $1-\frac{(2-z)^2}2$</td></tr>
<tr><td>$U_1-U_2$; $|U_1-U_2|$</td><td>$f=1-|z|$ on $(-1,1)$; $f=2(1-z)$ on $(0,1)$, $F=1-(1-z)^2$</td></tr>
<tr><td>$\Unif(0,a)+\Unif(0,b)$, $a\le b$</td><td>trapezoid: $\frac z{ab}$ on $[0,a]$, $\frac1b$ on $[a,b]$, $\frac{a+b-z}{ab}$ on $[b,a+b]$</td></tr>
<tr><td>$U_1+U_2+U_3$</td><td>$\frac{z^2}2$ on $[0,1]$, $\frac{-2z^2+6z-3}2$ on $[1,2]$, $\frac{(3-z)^2}2$ on $[2,3]$</td></tr>
<tr><td>$\Exp(\beta)+\Exp(\beta)$; $n$ of them</td><td>$\Gam(2,\beta)$: $\frac z{\beta^2}e^{-z/\beta}$; $\Gam(n,\beta)$</td></tr>
<tr><td>$\Exp(\beta_1)+\Exp(\beta_2)$, $\beta_1\ne\beta_2$</td><td>$f=\frac{e^{-z/\beta_1}-e^{-z/\beta_2}}{\beta_1-\beta_2}$, $z>0$</td></tr>
<tr><td>$\Exp(\beta)-\Exp(\beta)$</td><td>Laplace: $\frac1{2\beta}e^{-|z|/\beta}$ (also $|X-Y|\sim\Exp(\beta)$)</td></tr>
<tr><td>$\Gam(\alpha_1,\beta)+\Gam(\alpha_2,\beta)$</td><td>$\Gam(\alpha_1+\alpha_2,\beta)$; $\chi^2_p+\chi^2_q=\chi^2_{p+q}$; $Z_1^2+Z_2^2=\chi^2_2=\Exp(2)$</td></tr>
<tr><td>$N(\mu_1,\sigma_1^2)\pm N(\mu_2,\sigma_2^2)$</td><td>$N(\mu_1\pm\mu_2,\sigma_1^2+\sigma_2^2)$ (variances <b>add</b> for $-$ too)</td></tr>
<tr><td>Pois$(\lambda)$+Pois$(\mu)$; Bin$(n,p)$+Bin$(m,p)$</td><td>Pois$(\lambda+\mu)$; Bin$(n+m,p)$; $n$ Ber$(p)$: Bin$(n,p)$</td></tr>
<tr><td>$r$ iid $\Geom(p)$</td><td>neg. binomial: $P(k)=\binom{k-1}{r-1}p^r(1-p)^{k-r}$, $k\ge r$</td></tr>
<tr><td>Cauchy: $\bar X_n$</td><td>Cauchy again (no LLN)</td></tr>
</table>
<h3>Max, min, order</h3>
<div class="k">$\min_i\Exp(\beta_i)$: $\Exp\big(1/\sum\frac1{\beta_i}\big)$ (rates add); $P(X_1\text{ is the min})=\frac{1/\beta_1}{\sum1/\beta_i}$; two: $P(X<Y)=\frac{\beta_2}{\beta_1+\beta_2}$. iid $\Exp(\beta)$: $\min\sim\Exp(\frac\beta n)$; $\max-\min$ of two $\sim\Exp(\beta)$ (memoryless); $F_{\max}=(1-e^{-z/\beta})^n$. $\Unif(0,1)$: $\max\sim\Bet(n,1)$ ($nz^{n-1}$), $\min\sim\Bet(1,n)$ ($n(1-z)^{n-1}$), $k$-th smallest $\sim\Bet(k,n-k+1)$, $E=\frac k{n+1}$. $\Unif(0,\theta)$: $F_{\max}=(\frac z\theta)^n$. $\min(\Geom(p),\Geom(q))=\Geom(1-(1-p)(1-q))$. Limits: $n\min U_i\xrightarrow{D}\Exp(1)$, $n(1-\max U_i)\xrightarrow{D}\Exp(1)$.</div>
<h3>Products and quotients</h3>
<table>
<tr><th>$X,Y$ indep.</th><th>$Z=$</th><th>Result</th></tr>
<tr><td>$U_1,U_2$</td><td>$U_1U_2$</td><td>$F=z-z\log z$, $f=-\log z$ on $(0,1)$</td></tr>
<tr><td>$U_1,U_2$</td><td>$U_1/U_2$</td><td>$f=\frac12$ on $(0,1)$, $\frac1{2z^2}$ for $z\ge1$; $P(Z\le1)=\frac12$</td></tr>
<tr><td>iid $\Exp(\beta)$</td><td>$X/Y$</td><td>$F=\frac z{1+z}$, $f=\frac1{(1+z)^2}$, $z>0$ (no mean)</td></tr>
<tr><td>$\Exp(\beta_1),\Exp(\beta_2)$</td><td>$X/Y$</td><td>$F=1-\frac{1}{1+z\beta_2/\beta_1}$ (via $E\,F_X(zY)=1-Ee^{-zY/\beta_1}$)</td></tr>
<tr><td>iid $\Exp(\beta)$</td><td>$\frac X{X+Y}$</td><td>$\Unif(0,1)$, indep. of $X+Y$. General: $\frac{\Gam(a,\beta)}{\Gam(a,\beta)+\Gam(b,\beta)}\sim\Bet(a,b)$</td></tr>
<tr><td>iid $N(0,1)$</td><td>$Z_1/Z_2$</td><td>Cauchy $\frac1{\pi(1+z^2)}$ (also $Z_1/|Z_2|$)</td></tr>
<tr><td>$Z$, $V\sim\chi^2_\nu$</td><td>$\frac Z{\sqrt{V/\nu}}$</td><td>$t_\nu$ (definition); $t_1$ = Cauchy</td></tr>
<tr><td>$\chi^2_p,\chi^2_q$</td><td>$\frac{V_p/p}{V_q/q}$</td><td>$F_{p,q}$ (definition); $t_\nu^2\sim F_{1,\nu}$</td></tr>
<tr><td>iid $N(0,1)$</td><td>$\sqrt{Z_1^2+Z_2^2}$</td><td>Rayleigh, $P(R>r)=e^{-r^2/2}$</td></tr>
</table>
<h3>Hierarchical (mixtures): condition, then tower</h3>
<div class="k">$Y|N\sim\Bin(N,p)$, $N\sim$Pois$(\lambda)$ ⇒ $Y\sim$Pois$(\lambda p)$ (thinning). $X|p\sim\Bin(n,p)$, $p\sim\Unif(0,1)$ ⇒ $P(X=k)=\frac1{n+1}$, $k=0..n$. $X|\lambda\sim$Pois$(\lambda)$, $\lambda\sim\Gam(\alpha,\beta)$ ⇒ neg. bin.: $P(k)=\frac{\Gamma(\alpha+k)}{\Gamma(\alpha)k!}\big(\frac\beta{1+\beta}\big)^k\big(\frac1{1+\beta}\big)^\alpha$, $E=\alpha\beta$, $\var=\alpha\beta+\alpha\beta^2$. $X|Y\sim N(Y,\sigma^2)$, $Y\sim N(\mu,\tau^2)$ ⇒ $X\sim N(\mu,\sigma^2+\tau^2)$. Poissons: $X|X{+}Y{=}n\sim\Bin(n,\frac\lambda{\lambda+\mu})$. Moments: $EX=E[E(X|Y)]$, $\var X=E\var(X|Y)+\var E(X|Y)$.</div>
<h3>Normal samples</h3>
<div class="k">$X_i\iid N(\mu,\sigma^2)$: $\bar X\sim N(\mu,\frac{\sigma^2}n)$, $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$, $\bar X\indep S^2$, $\frac{\sqrt n(\bar X-\mu)}S\sim t_{n-1}$, $\sum\frac{(X_i-\mu)^2}{\sigma^2}\sim\chi^2_n$. Exp$(\beta)$: $\bar X\sim\Gam(n,\frac\beta n)$, $\frac{2n\bar X}\beta\sim\chi^2_{2n}$.</div>`,

  ],
});
