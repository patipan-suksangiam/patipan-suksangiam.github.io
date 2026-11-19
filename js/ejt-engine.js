/* ============================================================
   EJT selection engine
   - Curves come as discrete points at discrete speeds (rpm).
   - Curves are collapsed into affinity-law invariant space:
       q* = Q / n      (m³/h per rpm)
       h* = H / n²     (m per rpm²)
       p* = P / n³
       npsh* = NPSHr / n²
     Efficiency is treated as invariant with speed (standard affinity assumption).
   - Any speed inside the tested range can then be reconstructed exactly,
     and a duty point (Q,H) is solved for the required speed by bisection.
   Works in the browser and in Node (module.exports).
   ============================================================ */
(function (root) {
  'use strict';

  const GRID = 240;          // resolution of the invariant table
  const RHO_G = 9.81;        // kW per (m³/s · m)

  const interp = (xs, ys, x) => {
    if (x <= xs[0]) return ys[0];
    const last = xs.length - 1;
    if (x >= xs[last]) return ys[last];
    let lo = 0, hi = last;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] <= x) lo = mid; else hi = mid;
    }
    const t = (x - xs[lo]) / (xs[hi] - xs[lo]);
    const a = ys[lo], b = ys[hi];
    if (a == null || b == null) return a == null ? b : a;
    return a + (b - a) * t;
  };

  /** Build the invariant table of one model. */
  function buildModel(m) {
    const curves = m.curves.map(c => ({
      n: c.n,
      pts: c.pts.map(p => ({ q: p[0], h: p[1], e: p[2], p: p[3], npsh: p[4] }))
    })).sort((a, b) => a.n - b.n);

    // per curve: q* = q/n ; h* = h/n^2
    const inv = curves.map(c => ({
      n: c.n,
      qs: c.pts.map(p => p.q / c.n),
      hs: c.pts.map(p => p.h / (c.n * c.n)),
      es: c.pts.map(p => p.e),
      ps: c.pts.map(p => (p.p == null ? null : p.p / (c.n * c.n * c.n))),
      ns: c.pts.map(p => (p.npsh == null ? null : p.npsh / (c.n * c.n)))
    }));

    // common q* range: use the widest range covered by at least two curves
    const qsMaxAll = Math.max(...inv.map(c => c.qs[c.qs.length - 1]));
    const qsMinAll = Math.min(...inv.map(c => c.qs[0]));
    const qsTop = qsMaxAll;   // allow single-curve coverage at the very top
    const grid = [];
    for (let i = 0; i <= GRID; i++) grid.push(qsMinAll + (qsTop - qsMinAll) * i / GRID);

    const avg = (arr) => {
      const v = arr.filter(x => x != null && isFinite(x));
      if (!v.length) return null;
      return v.reduce((a, b) => a + b, 0) / v.length;
    };

    const Hs = [], Es = [], Ps = [], Ns = [], Cov = [];
    for (const qs of grid) {
      const hs = [], es = [], ps = [], ns = [];
      for (const c of inv) {
        if (qs < c.qs[0] || qs > c.qs[c.qs.length - 1]) continue;
        hs.push(interp(c.qs, c.hs, qs));
        es.push(interp(c.qs, c.es, qs));
        ps.push(interp(c.qs, c.ps, qs));
        ns.push(interp(c.qs, c.ns, qs));
      }
      Hs.push(avg(hs)); Es.push(avg(es)); Ps.push(avg(ps)); Ns.push(avg(ns));
      Cov.push(hs.length);
    }

    // tidy grid: keep only from first index with head, trim nulls at the ends
    let start = 0, end = grid.length - 1;
    while (start < end && Hs[start] == null) start++;
    while (end > start && Hs[end] == null) end--;

    return {
      name: m.name,
      pumpModel: m.pumpModel,
      impeller_mm: m.impeller_mm,
      solids_mm: m.solids_mm,
      sizeDN: m.sizeDN,
      nMin: curves[0].n,
      nMax: curves[curves.length - 1].n,
      speeds: curves.map(c => c.n),
      qs: grid.slice(start, end + 1),
      hs: Hs.slice(start, end + 1),
      es: Es.slice(start, end + 1),
      ps: Ps.slice(start, end + 1),
      ns: Ns.slice(start, end + 1),
      cov: Cov.slice(start, end + 1),
      raw: curves
    };
  }

  /** Head vs flow of a model at a given speed (affinity scaled). */
  function headAt(model, q, n) {
    const qs = q / n;
    const hs = interp(model.qs, model.hs, qs);
    return hs == null ? null : hs * n * n;
  }

  /** Full curve at speed n, as [[q,h,e,p,npsh], ...]. */
  function curveAt(model, n) {
    return model.qs.map((qs, i) => {
      const h = model.hs[i] == null ? null : model.hs[i] * n * n;
      const p = model.ps[i] == null ? null : model.ps[i] * n * n * n;
      const npsh = model.ns[i] == null ? null : model.ns[i] * n * n;
      return [qs * n, h, model.es[i], p, npsh];
    }).filter(r => r[1] != null);
  }

  /** Solve the speed needed to pass through (Q,H). Returns null when infeasible. */
  function solveSpeed(model, Q, H) {
    const f = (n) => {
      const h = headAt(model, Q, n);
      return h == null ? null : h - H;
    };
    let lo = model.nMin, hi = model.nMax;
    // check flow inside the covered q* range at both ends
    const qsLo = Q / hi;   // smaller q* at hi
    if (qsLo > model.qs[model.qs.length - 1] || qsLo < model.qs[0]) return null;
    const fLo = f(lo), fHi = f(hi);
    if (fLo == null || fHi == null) return null;
    if (fLo * fHi > 0) return null;          // duty not bracketed by the tested speed range
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      const fm = f(mid);
      if (fm == null) return null;
      if (fLo * fm <= 0) { hi = mid; } else { lo = mid; }
    }
    return (lo + hi) / 2;
  }

  /** Performance at a duty point for a given speed. */
  function pointAt(model, Q, H, n) {
    const qs = Q / n;
    const e = interp(model.qs, model.es, qs);
    const npshS = interp(model.qs, model.ns, qs);
    const npsh = npshS == null ? null : npshS * n * n;
    const eff = (e == null || e <= 0.1) ? null : e;
    const pWater = RHO_G * (Q / 3600) * H;             // kW hydraulic
    const shaft = eff ? pWater / (eff / 100) : null;
    return { n, eff, shaft, npsh, head: headAt(model, Q, n) };
  }

  /** BEP of a model at its maximum speed. */
  function bep(model) {
    const c = curveAt(model, model.nMax);
    let best = null;
    for (const p of c) if (p[2] != null && (!best || p[2] > best[2])) best = p;
    return best ? { q: best[0], h: best[1], e: best[2], p: best[3], npsh: best[4], n: model.nMax } : null;
  }

  /** Select candidates for a duty point, ranked by efficiency. */
  function select(models, Q, H, opts) {
    const o = Object.assign({ margin: 0, vdsSpeed: null }, opts || {});
    const out = [];
    for (const m of models) {
      const be = bep(m);
      const nMin = m.nMin, nMax = m.nMax;
      if (o.vdsSpeed) {
        // fixed speed mode: never extrapolate above the highest tested speed
        if (o.vdsSpeed > nMax * 1.001) continue;
        const hAtQ = headAt(m, Q, o.vdsSpeed);
        if (hAtQ == null) continue;
        if (hAtQ < H * (1 - o.margin / 100)) continue;      // cannot reach duty head
        const pt = pointAt(m, Q, H, o.vdsSpeed);
        out.push({
          model: m.name, pumpModel: m.pumpModel, impeller: m.impeller,
          speed: o.vdsSpeed, pctMax: o.vdsSpeed / nMax * 100, mode: 'fixed',
          headAvail: hAtQ, headMargin: (hAtQ - H) / H * 100,
          eff: pt.eff, shaft: pt.shaft, npsh: pt.npsh, bep: be
        });
      } else {
        const n = solveSpeed(m, Q, H);
        if (n == null) continue;
        if (n < nMin * 0.999 || n > nMax * 1.001) continue;
        const pt = pointAt(m, Q, H, n);
        out.push({
          model: m.name, pumpModel: m.pumpModel, impeller: m.impeller,
          speed: n, pctMax: n / nMax * 100, mode: 'vsd',
          headAvail: H, headMargin: 0,
          eff: pt.eff, shaft: pt.shaft, npsh: pt.npsh, bep: be,
          bepFrac: be ? Q / be.q : null
        });
      }
    }
    out.sort((a, b) => (b.eff || 0) - (a.eff || 0));
    return out;
  }

  function load(json) {
    // เฉพาะรุ่นที่เปิดจำหน่าย (available !== false) — รุ่นที่ปิดไว้ยังเก็บข้อมูลในไฟล์
    const models = (json.models || []).filter(m => m.available !== false).map(buildModel);
    return { models, select, curveAt, bep, headAt, solveSpeed, pointAt };
  }

  const EJTEngine = { load, curveAt, bep, select, solveSpeed, pointAt, headAt };
  if (typeof module !== 'undefined' && module.exports) module.exports = EJTEngine;
  else root.EJTEngine = EJTEngine;
})(typeof globalThis !== 'undefined' ? globalThis : this);
