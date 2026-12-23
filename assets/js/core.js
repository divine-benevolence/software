/* Arithmetic for the labs. No DOM. Tested by tools/test_core.js. */
(function (root) {
  'use strict';
  var M = Math, C = {};
  C.rng = function (seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = M.imul(a ^ a >>> 15, 1 | a); t = t + M.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  C.norm = function (r) { return M.sqrt(-2 * M.log(1 - r())) * M.cos(2 * M.PI * r()); };
  C.quant = function (a, q) { a = a.slice().sort(function (x, y) { return x - y; }); var i = (a.length - 1) * q, l = M.floor(i), h = M.ceil(i); return a[l] + (a[h] - a[l]) * (i - l); };
  C.mean = function (a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; };
  /* p of the work made s times faster */
  C.amdahl = function (p, s) { return 1 / (1 - p + p / s); };
  /* one worker, random arrivals: time in system over service time */
  C.wait = function (u) { return u >= 1 ? Infinity : 1 / (1 - u); };
  C.chain = function (a, n) { return M.pow(a, n); };
  C.any = function (p, n) { return 1 - M.pow(1 - p, n); };
  C.down = function (a, days) { return (1 - a) * days * 1440; };
  C.little = function (wip, rate) { return wip / rate; };
  C.bisect = function (n) { return M.ceil(M.log2(n)); };
  /* waits before retry k = 0,1,2..., in seconds */
  C.backoff = function (k, base, cap, jit, r) { var t = M.min(cap, base * M.pow(2, k)); return jit ? r() * t : t; };
  /* a server falls over from t0 to t1; n clients retry; requests per second */
  C.herd = function (o) {
    var r = C.rng(5), h = Array(o.T).fill(0), tot = 0;
    for (var i = 0; i < o.n; i++) { var t = r() * 1, k = 0; while (t < o.T && k < 60) { h[M.floor(t)]++; tot++; if (t >= o.back) break; t += o.mode === 'now' ? .1 : o.mode === 'fixed' ? 5 : C.backoff(k, 1, 30, o.mode === 'jitter', r); k++; } }
    return { h: h, total: tot };
  };
  /* population stability index over bins */
  C.psi = function (p, q) { return p.reduce(function (s, a, i) { var x = M.max(a, 1e-4), y = M.max(q[i], 1e-4); return s + (y - x) * M.log(y / x); }, 0); };
  C.phi = function (x) { return M.exp(-x * x / 2) / M.sqrt(2 * M.PI); };
  /* requests on the new version until a rise from a to b shows at 5% and 80% power */
  C.need = function (a, b) { var z = 1.96 + .8416; return M.ceil(z * z * (a * (1 - a) + b * (1 - b)) / ((b - a) * (b - a))); };
  /* tests against broken copies: decide(humidity, line) */
  C.decide = {
    fn: function (h, l) { return h > l ? 'umbrella' : 'none'; },
    mut: [
      ['h >= line', 'compares with ≥', function (h, l) { return h >= l ? 'umbrella' : 'none'; }],
      ['h < line', 'turned round', function (h, l) { return h < l ? 'umbrella' : 'none'; }],
      ['h > 80', 'ignores the line', function (h) { return h > 80 ? 'umbrella' : 'none'; }],
      ['always "umbrella"', 'never says no', function () { return 'umbrella'; }],
      ['h > line * 100', 'mixes up 0.8 and 80%', function (h, l) { return h > l * 100 ? 'umbrella' : 'none'; }]
    ],
    tests: [[90, 80, 'umbrella', 'wet day'], [40, 80, 'none', 'dry day'], [80, 80, 'none', 'exactly on the line'], [65, 60, 'umbrella', 'another line']]
  };
  C.survive = function (on) { return C.decide.mut.filter(function (m) { return !C.decide.tests.some(function (t, i) { return on[i] && m[2](t[0], t[1]) !== t[2]; }); }); };
  /* layered image: steps in order, a change at one step rebuilds it and all below */
  C.rebuild = function (steps, change) { var hit = false, t = 0; return { rows: steps.map(function (s) { if (s.on.indexOf(change) >= 0) hit = true; if (hit) t += s.sec; return hit; }), sec: t }; };
  /* newest version of each package on a given day that fits every rule; tries newest first and goes back when stuck */
  C.solve = function (db, want, day) {
    var steps = 0;
    function fits(v, rules) { return rules.every(function (r) { return r[0] === '<' ? v < r[1] : v >= r[1]; }); }
    function go(todo, got, rules) {
      if (steps++ > 500) return null; if (!todo.length) return got; var n = todo[0], c = db[n].filter(function (x) { return x.day <= day && fits(x.v, rules[n] || []); }).sort(function (a, b) { return b.v - a.v; });
      for (var i = 0; i < c.length; i++) {
        var R = JSON.parse(JSON.stringify(rules)), T = todo.slice(1), ok = true, G = Object.assign({}, got); G[n] = c[i].v;
        Object.keys(c[i].needs || {}).forEach(function (d) { R[d] = (R[d] || []).concat([c[i].needs[d]]); if (G[d] != null && !fits(G[d], R[d])) ok = false; if (G[d] == null && T.indexOf(d) < 0) T.push(d); });
        if (ok) { var r = go(T, G, R); if (r) return r; }
      } return null;
    }
    var rules = {}; want.forEach(function (w) { rules[w[0]] = w[1] ? [w[1]] : []; }); return { got: go(want.map(function (w) { return w[0]; }), {}, rules), steps: steps };
  };
  C.db = {
    frames: [{ v: 2, day: 0, needs: { nums: ['<', 2] } }, { v: 3, day: 60, needs: { nums: ['>=', 2] } }],
    charts: [{ v: 1, day: 0, needs: { nums: ['<', 2] } }, { v: 2, day: 120, needs: { nums: ['>=', 2] } }],
    nums: [{ v: 1, day: 0 }, { v: 2, day: 40 }, { v: 3, day: 200 }]
  };
  /* text filters for the shell lab */
  C.sh = {
    'grep 500': function (L) { return L.filter(function (l) { return l.indexOf('500') >= 0; }); },
    "cut -d' ' -f3": function (L) { return L.map(function (l) { return l.split(' ')[2] === undefined ? (l.indexOf(' ') < 0 ? l : '') : l.split(' ')[2]; }); },
    'sort': function (L) { return L.slice().sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; }); },
    'uniq -c': function (L) { var o = []; L.forEach(function (l) { var e = o[o.length - 1]; if (e && e[1] === l) e[0]++; else o.push([1, l]); }); return o.map(function (e) { return String(e[0]).padStart(7) + ' ' + e[1]; }); },
    'sort -rn': function (L) { return L.map(function (l, i) { return [parseFloat(l) || 0, l, i]; }).sort(function (a, b) { return b[0] - a[0] || (a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0); }).map(function (x) { return x[1]; }); },
    'head -3': function (L) { return L.slice(0, 3); }, 'wc -l': function (L) { return [String(L.length)]; }
  };
  C.log = ['09:01 200 /home 12ms', '09:01 500 /pay 903ms', '09:02 200 /home 11ms', '09:02 500 /pay 899ms', '09:02 200 /cart 25ms', '09:03 500 /search 1500ms', '09:03 200 /pay 88ms', '09:04 500 /pay 910ms', '09:04 200 /home 14ms', '09:05 500 /cart 3021ms', '09:05 200 /search 95ms', '09:06 500 /search 1488ms'];
  /* does version v fit a rule such as ">=3,<4" or "~=3.1.0"? Final releases only */
  C.fits = function (v, spec) {
    var N = function (s) { return s.split('.').map(Number); }, cmp = function (a, b) { for (var i = 0; i < M.max(a.length, b.length); i++) { var d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; }, V = N(v);
    return spec.split(',').every(function (r) { var m = r.trim().match(/^(>=|<=|==|!=|~=|>|<)\s*([\d.]+?)(\.\*)?$/); if (!m) return false; var b = N(m[2]), c = cmp(V, b), pre = cmp(b.map(function (_, i) { return V[i] || 0; }), b) === 0;
      switch (m[1]) { case '>=': return c >= 0; case '<=': return c <= 0; case '>': return c > 0; case '<': return c < 0; case '==': return m[3] ? pre : c === 0; case '!=': return m[3] ? !pre : c !== 0; default: return c >= 0 && cmp(b.slice(0, -1).map(function (_, i) { return V[i] || 0; }), b.slice(0, -1)) === 0; } });
  };
  C.vers = ['2.2.3', '2.3.0', '2.3.3', '3.0.0', '3.0.1', '3.1.0', '3.1.1', '3.1.2', '3.2.0', '4.0.0'];
  root.C = C; if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
