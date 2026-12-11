/* Answer checking with math.js: numbers (fractions, e, pi, sqrt…) and expressions (compared at random points). */
window.Check = (function () {
  const GREEK = { 'α': 'alpha', 'β': 'beta', 'λ': 'lambda', 'μ': 'mu', 'σ': 'sigma', 'θ': 'theta', 'π': 'pi', 'ε': 'eps', 'ν': 'nu', 'ψ': 'psi', 'φ': 'phi' };

  function clean(s) {
    s = String(s).trim();
    s = s.replace(/Φ/g, 'Phi');
    s = s.replace(/[αβλμσθπενψφ]/g, (c) => ' ' + GREEK[c] + ' ');
    s = s.replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/√/g, 'sqrt');
    s = s.replace(/²/g, '^2').replace(/³/g, '^3');
    s = s.replace(/\bln\b/g, 'log');
    s = s.replace(/\*\*/g, '^');
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, ''); // 1,000 -> 1000 (whole input only, so f(110,100,15) keeps its commas)
    // decimal comma "0,25" -> "0.25" (only when it looks like a single number)
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.');
    return s.trim();
  }

  // Normal distribution helpers available in every answer box:
  // Phi(x) = pnorm(x) = P(Z <= x); pnorm(x, mu, sd); qnorm(p) = z with Phi(z) = p; qnorm(p, mu, sd).
  function erfc(x) { // Numerical Recipes erfcc, fractional error < 1.2e-7
    const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  function num(v) { return typeof v === 'number' ? v : Number(v && v.valueOf ? v.valueOf() : v); }
  function pnorm(x, mu, sd) {
    x = num(x); mu = mu === undefined ? 0 : num(mu); sd = sd === undefined ? 1 : num(sd);
    if (!(sd > 0)) throw new Error('pnorm: sd must be > 0');
    return 0.5 * erfc(-(x - mu) / (sd * Math.SQRT2));
  }
  function qnorm(p, mu, sd) { // Acklam's algorithm + one Newton step
    p = num(p); mu = mu === undefined ? 0 : num(mu); sd = sd === undefined ? 1 : num(sd);
    if (!(p > 0 && p < 1)) throw new Error('qnorm: p must be in (0, 1)');
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    let x;
    if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p > 1 - 0.02425) { const q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else { const q = p - 0.5, r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    const e = pnorm(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2);
    x = x - u / (1 + x * u / 2);
    return mu + sd * x;
  }
  const FUNCS = { Phi: pnorm, pnorm, qnorm };

  function evalAt(expr, scope) {
    const v = math.evaluate(clean(expr), Object.assign({}, FUNCS, scope));
    if (typeof v === 'number') return v;
    if (v && typeof v.re === 'number' && Math.abs(v.im) < 1e-12) return v.re;
    if (v && typeof v.valueOf === 'function' && typeof v.valueOf() === 'number') return v.valueOf();
    throw new Error('Not a number');
  }

  function close(u, e, rel) {
    if (!isFinite(e)) return u === e;
    const tol = (rel || 2e-3) * Math.abs(e) + 1e-9;
    return Math.abs(u - e) <= Math.max(tol, 1e-9);
  }

  // Deterministic pseudo-random so a check is reproducible
  function rng(seed) { let x = seed || 123456789; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 1e6) / 1e6; }; }

  function samplePoints(vars, n) {
    const r = rng(987654321);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const sc = {};
      Object.keys(vars).forEach((k) => {
        const [lo, hi, kind] = vars[k];
        let v = lo + (hi - lo) * (0.05 + 0.9 * r());
        if (kind === 'int') v = Math.round(v);
        sc[k] = v;
      });
      pts.push(sc);
    }
    return pts;
  }

  // Returns {ok:boolean, msg?:string}
  function part(spec, input) {
    if (spec.kind === 'choice') {
      return { ok: Number(input) === Number(spec.v) };
    }
    if (input === undefined || String(input).trim() === '') return { ok: false, msg: 'empty' };
    try {
      if (spec.kind === 'num') {
        const e = evalAt(spec.v, {});
        const u = evalAt(input, {});
        // If user typed a short decimal, allow rounding to the digits they gave (min 3 significant digits)
        const m = String(input).trim().match(/^-?\d*\.(\d+)$/);
        let rel = 2e-3;
        if (m) {
          const absTol = 0.5 * Math.pow(10, -m[1].length);
          const sig = Math.abs(e) >= 1e-12 ? Math.floor(Math.log10(Math.abs(e))) : 0;
          // require at least 3 significant figures
          if (m[1].length + sig + 1 >= 3 && Math.abs(u - e) <= absTol + 1e-12) return { ok: true };
        }
        return { ok: close(u, e, rel) };
      }
      // expression
      const pts = samplePoints(spec.vars, 6);
      for (const sc of pts) {
        const e = evalAt(spec.v, sc);
        const u = evalAt(input, sc);
        if (!close(u, e, 1e-6)) return { ok: false };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, msg: 'parse', err: String(err.message || err) };
    }
  }

  return { part, clean, evalAt, samplePoints, pnorm, qnorm };
})();
