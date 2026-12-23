/* The home page: nine lines, carried further and further from the laptop they were written on. */
addEventListener('DOMContentLoaded', function () {
  'use strict';
  var root = document.getElementById('trip'); if (!root) return; var H = V.h;
  var CODE = ['import pandas as pd, requests', 'KEY = "wx-7f3a91"', 'rain = pd.read_csv("/Users/me/Desktop/rain.csv").dropna()', 'line = rain[rain.rain == 1].humidity.mean()', 'now = requests.get("https://api.weather.example/now?key=" + KEY).json()', 'if now["humidity"] > line:', '    print("umbrella!")', 'else:', '    print("no umbrella")'];
  /* [name, heading, [line numbers, message, what happened, chapter, link text]] */
  var S = [
    ['Your laptop, today', 'It works.', [[[], '', 'Nine lines. It reads old weather, learns where rain usually starts, asks for today’s humidity and decides. For one person on one afternoon this is good software.']]],
    ['Six months later', 'It gives another answer.', [[[3], '', 'Which rain.csv was it in June? You saved over it. Which version of the script?', '02_version_control_with_git', 'Git remembers'], [[1], '', 'pandas went from 2 to 3 in between. Nothing in the script says which one you had.', '09_dependency_and_package_management', 'Lock files remember']]],
    ['A colleague’s laptop', 'It does not start.', [[[1], "ModuleNotFoundError: No module named 'pandas'", 'The script never said what it needs.', '09_dependency_and_package_management', 'Pin what it leans on'], [[3], "FileNotFoundError: No such file or directory: '/Users/me/Desktop/rain.csv'", 'There is only one desktop like yours.', '12_configuration_management', 'Take the settings out']]],
    ['Two people editing', 'It changed, and nobody meant it.', [[[6], '', 'Someone wrote >= instead of >. Both look right, and no test says which is.', '04_testing_for_ml_software', 'Tests that catch things'], [[4], '', '“What is line?” One line does the learning, and its name does not say so.', '03_code_quality_and_style', 'Code people can read'], [[7, 9], '', 'Two of you changed the messages at the same time.', '15_code_review_and_collaboration', 'A second pair of eyes']]],
    ['A server', 'It hangs, silently.', [[[5], '', 'The weather service is slow today. requests waits for ever unless you give it a limit.', '14_error_handling_and_debugging', 'When it breaks'], [[7, 9], '', 'print() goes to a screen that nobody looks at.', '13_logging_monitoring_and_observability', 'See inside'], [[1, 3], '', 'Other system, other Python, no Desktop at all.', '11_containerization_and_reproducibility', 'Ship it in a box']]],
    ['The internet', 'Strangers can use it.', [[[2], '', 'The key is in the code, and the code is public. Programs search for such keys all day.', '18_security_best_practices', 'Lock the workshop'], [[6, 7, 8, 9], '', 'Other programs want the answer, not a line on a screen.', '07_api_design_and_rest', 'Doors for others']]],
    ['Next year, 3 a.m.', 'It is wrong, and says nothing.', [[[6], "TypeError: '>' not supported between instances of 'str' and 'float'", 'Station 17 now sends "n/a". That one at least is loud.', '19_data_engineering_basics', 'Look after the data'], [[4], '', 'A new sensor reads eight points higher. The program recommends umbrellas in the sunshine, without one error.', '20_ml_system_design', 'A model in production']]]
  ];
  var i = 0, inp = H('input', { type: 'range', min: 0, max: 6, step: 1, value: 0, 'aria-label': 'Distance from your laptop', on: { input: function () { go(+inp.value); } } });
  var tabs = H('div', { class: 'trip-s' }, S.map(function (s, k) { return H('button', { type: 'button', on: { click: function () { go(k); } } }, s[0]); })), code = H('div', { class: 'trip-c' }), ev = H('div', { class: 'trip-e', 'aria-live': 'polite' });
  root.appendChild(H('div', { class: 'trip-r' }, [H('label', {}, 'Carry it away from your laptop'), inp, tabs])); root.appendChild(code); root.appendChild(ev);
  function go(k) {
    i = k; inp.value = k; inp.style.setProperty('--p', k / 6 * 100 + '%'); inp.setAttribute('aria-valuetext', S[k][0]); [].forEach.call(tabs.children, function (b, j) { b.className = j === k ? 'on' : ''; });
    var bad = {}; S[k][2].forEach(function (e) { e[0].forEach(function (n) { bad[n] = 1; }); }); code.textContent = ''; code.appendChild(V.code(CODE.map(function (c, j) { return [c, bad[j + 1] ? 'bad' : k ? '' : 'ok']; })));
    ev.textContent = ''; ev.appendChild(H('h2', {}, S[k][1])); ev.appendChild(H('ul', {}, S[k][2].map(function (e) { return H('li', {}, [e[1] ? H('code', {}, e[1]) : null, H('span', {}, [(e[0].length ? (e[0].length > 1 ? 'Lines ' : 'Line ') + e[0].join(', ').replace(/, (\d)$/, ' and $1') + '. ' : '') + e[2]]), e[3] ? H('a', { href: e[3] + '.html' }, e[4]) : null]); })));
    if (!k) ev.appendChild(H('p', { style: 'margin-top:1rem' }, 'Now move the slider.'));
  }
  go(0);
});
