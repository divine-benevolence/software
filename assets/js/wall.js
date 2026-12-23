/* The Tool Wall: every tool as a silhouette on a pegboard. An outline marks one that is being replaced. */
addEventListener('DOMContentLoaded', function () {
  'use strict';
  var root = document.getElementById('wall'); if (!root) return; var H = V.h, M = window.TOOLS, X = window.VERS, st = { q: '', s: '9' }, btn = {};
  /* bd steel, gp grip, dk detail; 48 by 48 */
  var I = {
    wrench: '<path class="bd" d="M30 4a9 9 0 0 0-8 12l-4 5 6 6 5-4a9 9 0 0 0 12-10l-6 5-6-2-1-6 5-5Z"/><path class="gp" d="M18 21l6 6-14 16a4 4 0 0 1-6-6Z"/>',
    hammer: '<path class="bd" d="M8 7h24c5 0 8 3 9 8h-9l-2 3H20v-3H8Z"/><path class="gp" d="M20 18h9l-1 26h-7Z"/>',
    driver: '<path class="bd" d="M22 24h4v16l-2 5-2-5Z"/><path class="gp" d="M18 3h12l1 14-4 7h-6l-4-7Z"/><path class="dk" d="M21 6h1.5v10H21Zm5 0h1.5v10H26Z"/>',
    pliers: '<path class="bd" d="M22 4c-6 3-7 11-3 17l5 3 5-3c4-6 3-14-3-17v12h-4Z"/><path class="gp" d="M19 21l7 5-9 19-6-2Zm10 0l-7 5 9 19 6-2Z"/><circle class="dk" cx="24" cy="23" r="2.4"/>',
    saw: '<path class="bd" d="M18 14L46 26v5l-3-2-2 3-3-3-2 3-3-3-2 3-3-3-2 3-3-3-5 2Z"/><path class="gp" d="M4 12l15 1 1 20-15 3c-3-8-3-16-1-24Zm5 6v11l6-1V18Z"/>',
    clamp: '<path class="bd" d="M8 4h26v7H16v26h18v7H8Z"/><path class="gp" d="M27 15h5v20h-5Zm-5-7h15v7H22Z"/>',
    gauge: '<circle class="bd" cx="24" cy="22" r="18"/><path class="dk" d="M23 23l10-11 2 2-10 11Z"/><path class="gp" d="M19 39h10v7H19Z"/><path class="dk" d="M9 21h4v2H9Zm26 0h4v2h-4ZM23 7h2v4h-2Z"/>',
    lens: '<path class="bd" fill-rule="evenodd" d="M20 3a16 16 0 1 0 .1 0Zm0 6a10 10 0 1 1-.1 0Z"/><path class="gp" d="M30 27l4 4 11 11-5 4-11-11-3-5Z"/>',
    lock: '<path class="bd" d="M13 22v-7a11 11 0 0 1 22 0v7h-5v-7a6 6 0 0 0-12 0v7Z"/><path class="gp" d="M8 21h32v23H8Z"/><path class="dk" d="M24 27a3.4 3.4 0 0 1 1.6 6.4V39h-3.2v-5.6A3.4 3.4 0 0 1 24 27Z"/>',
    crate: '<path class="bd" d="M5 15h38v28H5Z"/><path class="gp" d="M3 9h42v8H3Z"/><path class="dk" d="M18 5h12v4h-2.500V7.500h-7V9H18Zm1 19h10v3H19Z"/>',
    tape: '<path class="gp" d="M5 8h24a9 9 0 0 1 9 9v21H5Z"/><circle class="bd" cx="20" cy="23" r="8.500"/><path class="bd" d="M22 38h24v5h-3v4h-3v-4H22Z"/>',
    rule: '<path class="bd" d="M4 32L32 4l12 12-28 28Z"/><path class="dk" d="M10 28l5 5-1.500 1.500-5-5Zm6-6l3 3-1.500 1.500-3-3Zm6-6l5 5-1.500 1.500-5-5Zm6-6l3 3-1.500 1.500-3-3Z"/><path class="gp" d="M4 32l4-4 12 12-4 4Z"/>',
    level: '<path class="gp" d="M2 15h44v18H2Z"/><path class="bd" d="M15 19h18v10H15Z"/><path class="dk" d="M21 21h6v6h-6ZM5 22h5v4H5Zm33 0h5v4h-5Z"/>',
    plane: '<path class="bd" d="M3 33h42v7H3Z"/><path class="gp" d="M7 33c0-9 3-13 7-13 3 0 4 3 3 6l-1 7Zm25 0c0-6 1-10 4-10s5 4 4 10Z"/><path class="bd" d="M20 33l7-17 5 2-5 15Z"/>',
    brush: '<path class="gp" d="M20 3h8l1 17H19Z"/><path class="bd" d="M12 20h24v8H12Z"/><path class="dk" d="M13 29h22l-2 16-5-3-3 3-4-3-4 3-3-2Z"/>',
    drill: '<path class="gp" d="M4 9h25v13H18l3 20H9L8 22H4Z"/><path class="bd" d="M29 11h6v9h-6Zm6 3h11v3H35Z"/><path class="dk" d="M18 23h4v5h-3Z"/>',
    bell: '<path class="bd" d="M24 6c9 0 12 7 12 16v9l5 6H7l5-6v-9C12 13 15 6 24 6Z"/><path class="gp" d="M18 39h12a6 6 0 0 1-12 0ZM22 2h4v5h-4Z"/>',
    lamp: '<path class="gp" d="M17 24h14l-2 21H19Z"/><path class="bd" d="M9 5h30l-7 19H16Z"/><path class="dk" d="M22 29h4v6h-4Z"/>',
    book: '<path class="gp" d="M7 5h30a4 4 0 0 1 4 4v35H11a4 4 0 0 1-4-4Z"/><path class="bd" d="M11 37h30v5H12a2 2 0 0 1-1-5Z"/><path class="bd" d="M14 12h20v3H14Zm0 7h14v3H14Z"/>'
  };
  V.tool = function (i) { return H('span', { html: '<svg viewBox="0 0 48 48" aria-hidden="true">' + I[i] + '</svg>' }).firstChild; };
  var ST = [['9', 'All'], ['1', 'A script I want to keep'], ['2', 'A project we share'], ['3', 'A service others use'], ['4', 'A model in production']], since = ['Only when you feel the need', 'As soon as you want to keep the script', 'As soon as two people work on it', 'As soon as others rely on it', 'When a model answers real questions'];
  var plate = H('div', { class: 'wall-p', 'aria-live': 'polite' }), pegs = H('div', { class: 'pegs' }), note = H('p', { class: 'wall-n' });
  function show(m, move) {
    Object.keys(btn).forEach(function (k) { btn[k].setAttribute('aria-pressed', k === m.id); }); plate.textContent = ''; var v = m.v || X.v[m.id];
    plate.appendChild(H('h3', {}, [m.n, v ? H('small', {}, 'version ' + v) : null, m.old ? H('small', {}, 'being replaced') : null])); plate.appendChild(H('p', { class: 'pain', style: 'margin:0' }, m.q));
    plate.appendChild(H('dl', {}, [['When', m.w], ['You want it', since[m.s]], [m.old ? 'Use instead' : 'Others', m.a], ['First step', H('code', {}, m.c)]].reduce(function (a, q) { return a.concat([H('dt', {}, q[0]), H('dd', {}, q[1])]); }, []))); plate.appendChild(H('p', {}, H('a', { href: m.u + '.html' }, 'Read the chapter')));
    if (move) { try { history.replaceState(null, '', '#' + m.id); } catch (e) {} if (plate.getBoundingClientRect().bottom < 90 || plate.getBoundingClientRect().top > innerHeight - 160) plate.scrollIntoView({ block: 'center', behavior: V.still ? 'auto' : 'smooth' }); }
  }
  function filter() { var q = st.q.toLowerCase(), n = 0; M.forEach(function (m) { var t = [m.n, m.r, m.q, m.w, m.a].join(' ').toLowerCase(), on = (!q || t.indexOf(q) >= 0) && (q || st.s === '9' || m.s > 0 && m.s <= +st.s); if (on) n++; btn[m.id].classList.toggle('dim', !on); }); note.textContent = st.s === '9' && !q ? M.length + ' tools and habits. A dashed outline means: being replaced.' : n + ' of ' + M.length + (q || st.s === '9' ? ' match your search.' : ' are worth having at this point. The rest can wait.'); }
  var seg = H('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'What you have' }, ST.map(function (o) { return H('button', { type: 'button', role: 'radio', 'aria-checked': o[0] === '9', on: { click: function () { st.s = o[0]; [].forEach.call(seg.children, function (b) { b.setAttribute('aria-checked', b.textContent === o[1]); }); filter(); } } }, o[1]); }));
  root.appendChild(H('div', { class: 'wall-c' }, [H('div', {}, [H('span', {}, 'What do you have?'), seg]), H('div', {}, [H('span', {}, 'Search'), H('input', { type: 'search', placeholder: 'slow, key, table…', 'aria-label': 'Filter the tools', on: { input: function (e) { st.q = e.target.value; filter(); } } })])])); root.appendChild(note); root.appendChild(plate); root.appendChild(pegs);
  var R = []; M.forEach(function (m) { if (R.indexOf(m.r) < 0) R.push(m.r); });
  var col = ['#E5363B', '#F2A413', '#3C8FE0', '#35A86B', '#E5363B', '#F2A413', '#3C8FE0', '#35A86B', '#E5363B', '#F2A413', '#3C8FE0', '#35A86B', '#E5363B', '#F2A413', '#3C8FE0', '#35A86B'];
  R.forEach(function (r, i) { pegs.appendChild(H('section', { class: 'rack', style: '--tl:' + col[i] }, [H('h2', {}, r), H('div', { class: 'rack-g' }, M.filter(function (m) { return m.r === r; }).map(function (m) { return btn[m.id] = H('button', { type: 'button', class: 'tool' + (m.old ? ' old' : ''), 'aria-pressed': 'false', on: { click: function () { show(m, 1); } } }, [V.tool(m.i), m.n]); }))])); });
  var h = location.hash.slice(1); show(M.filter(function (m) { return m.id === h; })[0] || M.filter(function (m) { return m.id === 'lock'; })[0]); filter();
});
