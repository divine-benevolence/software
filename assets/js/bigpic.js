/* The Big Picture: an exploded view. Nine lines in the middle, one part added at every stop. */
(function () {
  'use strict';
  var R = V.rect, T = V.t, L = V.line, D = V.dot, P = V.path, A = V.arrow, W = 1000, H = 800, M = Math;
  var CODE = ['import pandas as pd, requests', 'KEY = "wx-7f3a91"', 'rain = pd.read_csv("/Users/me/Desktop/rain.csv").dropna()', 'line = rain[rain.rain == 1].humidity.mean()', 'now = requests.get("https://api.weather.example/now?key=" + KEY).json()', 'if now["humidity"] > line:', '    print("umbrella!")', 'else:', '    print("no umbrella")'];
  function r(n, f) { var a = []; for (var i = 0; i < n; i++) a.push(f(i)); return a; }
  /* each part draws into 180 by 140; the title sits below */
  var PT = [
    ['History', function () { return [L(22, 62, 160, 62, 'ln th2')].concat(r(5, function (i) { return D(24 + i * 33, 62, 8, i === 4 ? 'f5' : 'fi'); }), [P('M90 62q14 -30 40 -30h12', 's1'), D(146, 32, 7, 'f1')]); }],
    ['Exact versions', function () { return ['pandas 3.1.2', 'requests 2.34', 'numpy 2.5.1'].reduce(function (a, s, i) { return a.concat([R(24, 16 + i * 26, 132, 21, 't2', { rx: 2 }), T(32, 31 + i * 26, s, 'mo sm')]); }, []).concat([P('M150 10h14v82h-14', 'ln th2'), P('M30 10h-14v82h14', 'ln th2')]); }],
    ['Settings outside', function () { return r(3, function (i) { return V.g(24, 22 + i * 26, [L(0, 6, 132, 6, 'ax'), D([84, 40, 108][i], 6, 8, 'f' + [5, 4, 1][i])]); }).reduce(function (a, g) { return a.concat([g]); }, []); }],
    ['A box', function () { return [R(38, 20, 104, 70, 't4', { rx: 2 }), L(38, 42, 142, 42, 'ln'), R(76, 34, 28, 16, 'fi', { rx: 2 }), T(90, 72, 'runs anywhere', 'm xs')]; }],
    ['Readable code', function () { return r(5, function (i) { return L(26 + [0, 14, 14, 28, 14][i], 22 + i * 16, [150, 122, 140, 116, 98][i], 22 + i * 16, 's' + [6, 1, 1, 2, 5][i], { 'stroke-width': 6 }); }); }],
    ['Tests', function () { return r(3, function (i) { return V.g(24, 16 + i * 27, [R(0, 0, 20, 20, 't2', { rx: 2 }), P('M4 10l5 6l9 -12', 's2', { 'stroke-width': 3 }), L(32, 10, 110 + i * 10, 10, 'gr', { 'stroke-width': 5 })]); }); }],
    ['Fails loudly', function () { return [P('M70 70q0 -46 20 -46t20 46Z', 't5'), R(62, 70, 56, 10, 'f5', { rx: 2 }), P('M52 38q-12 16 0 32M128 38q12 16 0 32M40 30q-18 24 0 48M140 30q18 24 0 48', 's5')]; }],
    ['A conveyor belt', function () { return [L(16, 76, 164, 76, 'ln th2')].concat(r(5, function (i) { return D(24 + i * 33, 84, 5, 'sk'); }), r(3, function (i) { return P('M' + (30 + i * 44) + ' 76V30h32v46', 's' + [5, 4, 2][i], { 'stroke-width': 3 }); }), [R(37, 56, 18, 18, 't1')]); }],
    ['Locks', function () { return [P('M72 50v-12a18 18 0 0 1 36 0v12', 'ln', { 'stroke-width': 7 }), R(60, 48, 60, 44, 'f5', { rx: 3 }), D(90, 66, 6, 'fi'), R(87, 68, 6, 14, 'fi')]; }],
    ['Core and shell', function () { return [R(26, 14, 128, 80, 'sk', { rx: 3 }), R(60, 34, 60, 40, 't2', { rx: 3 }), T(90, 58, 'decide', 'm sm b'), A(32, 54, 58, 54), A(122, 54, 148, 54)]; }],
    ['A door', function () { return [R(66, 12, 48, 80, 't4'), D(104, 54, 4, 'fi'), A(22, 40, 62, 40), A(62, 66, 22, 66), T(140, 58, '200', 'm mo b')]; }],
    ['A manual', function () { return [P('M90 26q-28 -14 -62 -6v66q34 -8 62 6q28 -14 62 -6v-66q-34 -8 -62 6Z', 'bx'), L(90, 26, 90, 92, 'ln')].concat(r(3, function (i) { return L(40, 38 + i * 13, 78, 41 + i * 13, 's1', { 'stroke-width': 3 }); }), r(3, function (i) { return L(102, 41 + i * 13, 140, 38 + i * 13, 's6', { 'stroke-width': 3 }); })); }],
    ['A window', function () { return [R(22, 14, 136, 80, 'pn', { rx: 3 }), P('M30 74l18 -6l16 4l18 -10l16 6l14 -30l12 10l24 -14', 's5'), L(30, 84, 150, 84, 'ax')]; }],
    ['A stopwatch', function () { return [D(90, 58, 34, 'bx'), R(84, 12, 12, 12, 'fi'), L(90, 58, 106, 38, 's5', { 'stroke-width': 4 }), D(90, 58, 4, 'fi')].concat(r(12, function (i) { var a = i * M.PI / 6; return L(90 + 28 * M.cos(a), 58 + 28 * M.sin(a), 90 + 33 * M.cos(a), 58 + 33 * M.sin(a), 'ax'); })); }],
    ['A sieve for data', function () { return [P('M30 20h120l-40 40v32l-40 -14v-18Z', 't4')].concat(r(5, function (i) { return D(48 + i * 21, 12, 5, i === 3 ? 'f5' : 'f2'); }), [D(90, 96, 5, 'f2'), D(150, 60, 6, 'f5'), T(150, 80, 'aside', 'm xs')]); }],
    ['Care for the model', function () { return [P('M22 80q20 -62 40 0', 's1'), P('M22 80h136', 'ax'), P('M80 80q24 -62 48 0', 's5'), A(54, 24, 98, 24), T(76, 16, 'drift', 'm xs')]; }]
  ];
  /* sixteen parts make a ring of 5 by 5 in a wide frame and of 4 by 6 in a tall one */
  var CX, CY, SC, POS, ST;
  function plan(tall) {
    W = tall ? 800 : 1000; H = tall ? 960 : 800; CX = W / 2; CY = H / 2; SC = tall ? .94 : 1;
    POS = (tall ? [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [2, 5], [1, 5], [0, 5], [0, 4], [0, 3], [0, 2], [0, 1]] : [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4], [0, 3], [0, 2], [0, 1]]).map(function (p) { return [10 + p[0] * 200, 10 + p[1] * 160]; });
    ST = stops();
  }
  function draw(svg) {
    var edge = function (x, y, dx, dy, w, h) { var k = M.min(dx ? w / M.abs(dx) : 9, dy ? h / M.abs(dy) : 9); return (x + dx * k) + ' ' + (y + dy * k); };
    PT.forEach(function (p, i) { var x = POS[i][0] + 90, y = POS[i][1] + 70, dx = CX - x, dy = CY - y;
      svg.appendChild(V.s('g', { id: 'l' + i, class: 'away' }, P('M' + edge(x, y, dx, dy, 94, 74) + 'L' + edge(CX, CY, -dx, -dy, 207 * SC, 104 * SC), 'lead'))); });
    PT.forEach(function (p, i) { var q = POS[i]; svg.appendChild(V.s('g', { id: 'p' + i, class: 'away' }, V.g(q[0], q[1], [R(0, 0, 180, 140, 'cell', { rx: 5 })].concat(p[1](), [T(12, 128, i + 1, 'pt'), T(168, 126, p[0], 'e b')])))); });
    var c = V.s('g', { id: 'script', style: 'transform-origin:' + CX + 'px ' + CY + 'px;transform:scale(' + SC + ')' }, [V.g(CX - 500, CY - 400, [R(297, 300, 406, 200, 'bx', { rx: 5 }), R(297, 300, 406, 24, 'f5', { rx: 5 }), T(309, 317, 'umbrella.py', 'b on-c')].concat(CODE.map(function (l, i) { return T(309, 344 + i * 17.4, l, 'mo', { style: 'font-size:9.2px;white-space:pre' }); })))]); svg.appendChild(c);
    svg.appendChild(V.s('g', { id: 'people', class: 'away' }, [[CX - 160, CY - 175], [CX - 40, CY - 175], [CX + 80, CY - 175]].map(function (p, i) { return V.g(p[0], p[1], [D(40, 0, 15, 't' + [1, 4, 6][i]), P('M12 46q0 -28 28 -28t28 28Z', 't' + [1, 4, 6][i]), T(40, 64, ['you', 'a colleague', 'an agent'][i], 'm b')]); }).concat([T(CX, CY + 128, 'Small changes, looked at by someone else', 'm b')])));
    svg.appendChild(V.s('g', { id: 'end', class: 'away' }, [T(CX, CY + 62, 'nine lines', 'm b'), T(CX, CY + 83, 'and everything that lets others rely on them', 'm')]));
  }
  function stops() {
    var s = [CX - 210 * SC, CY - 110 * SC, CX + 210 * SC, CY + 110 * SC];
    return [{ box: [s[0] - 20, s[1] - 20, s[2] - s[0] + 40, s[3] - s[1] + 40] }].concat(POS.map(function (q) { var a = M.max(0, M.min(q[0] - 14, s[0])), b = M.max(0, M.min(q[1] - 14, s[1])); return { box: [a, b, M.min(W, M.max(q[0] + 194, s[2])) - a, M.max(q[1] + 154, s[3]) - b + 44] }; }), [{ box: [0, 0, W, H + 34] }, { box: [0, 0, W, H + 34] }]);
  }
  function enter(i, svg) {
    var q = function (s) { return svg.querySelector('#' + s); }, end = i === ST.length - 1, pe = i === ST.length - 2;
    PT.forEach(function (p, k) { var on = k < i; q('p' + k).classList.toggle('away', !on); q('l' + k).classList.toggle('away', !on); q('p' + k).style.opacity = i > k + 1 && !end && !pe ? .5 : 1; q('p' + k).style.transform = on ? 'none' : 'translate(' + (CX - POS[k][0] - 90) * .4 + 'px,' + (CY - POS[k][1] - 70) * .4 + 'px)'; });
    q('people').classList.toggle('away', !pe); q('end').classList.toggle('away', !end); q('script').style.transform = end ? 'scale(.36)' : pe ? 'translate(0,36px) scale(.7)' : 'scale(' + SC + ')';
  }
  addEventListener('DOMContentLoaded', function () { var el = document.querySelector('.tour'); if (!el) return; var b = el.querySelector('.tour-stage'); plan(b.clientWidth < b.clientHeight); V.tour(el, { w: W, h: H, draw: draw, enter: enter, stops: ST }); });
})();
