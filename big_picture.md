---
title: The Big Picture
dek: Nine lines that work, and the sixteen parts that let other people rely on them. Scroll, and watch the machine grow.
wide: true
scripts: [/assets/js/bigpic.js]
ten: |
  You build a small boat from a milk carton, and it floats in the bath. Hooray!

  Now your friend wants one too. So you write down how you made it. Then someone wants to use it on a real lake. Now it needs a stronger floor, a rope, a whistle and a list of who is on board. The boat is still in there, in the middle. But most of the work was everything around it, so that people can trust it.
try: "Take something you made and imagine giving it to someone in another country who cannot ask you anything. What would you put in the parcel with it?"
src: [sculley, progit, uv-docs, docker-build, yuan, litellm-pypi, parnas, sre, dora25]
---
<div class="tour wide">
<div class="tour-stage"></div>
<div class="tour-cards">
<section class="stop-card"><h2>Nine lines</h2><p>They read old weather, learn from which humidity it usually rains, ask for today’s humidity, and say “umbrella!”.</p><p>For you, today, this is finished. Everything that follows is for other people and other days.</p></section>
<section class="stop-card"><h2>1. It gets a memory</h2><p><strong>Git</strong> keeps a snapshot of every state you were happy with. You can go back, and you can try an idea on a branch without risk.</p><p class="go-to"><a href="02_version_control_with_git.html">Remember every version</a></p></section>
<section class="stop-card"><h2>2. It says what it leans on</h2><p>Line 1 leans on two packages, and those bring seven more. A <strong>lock file</strong> writes down the exact version of all nine.</p><p class="go-to"><a href="09_dependency_and_package_management.html">Pin what it leans on</a></p></section>
<section class="stop-card"><h2>3. The knobs come outside</h2><p>There is only one desktop like yours. Paths, addresses and limits move out of the code and become <strong>settings</strong>, checked at the start.</p><p class="go-to"><a href="12_configuration_management.html">Take the settings out</a></p></section>
<section class="stop-card"><h2>4. It gets a box</h2><p>On a server even the operating system is different. A <strong>container</strong> carries the program and its little world together.</p><p class="go-to"><a href="11_containerization_and_reproducibility.html">Ship it in a box</a></p></section>
<section class="stop-card"><h2>5. Others can read it</h2><p>What is <code>line</code>? Good names, short functions and <strong>types</strong> answer before anyone has to ask. Commas are left to a formatter.</p><p class="go-to"><a href="03_code_quality_and_style.html">Code people can read</a></p></section>
<section class="stop-card"><h2>6. It is questioned all the time</h2><p>Someone turns <code>&gt;</code> into <code>&gt;=</code>. A <strong>test</strong> says at once that a day exactly on the line should stay dry.</p><p class="go-to"><a href="04_testing_for_ml_software.html">Tests that catch things</a></p></section>
<section class="stop-card"><h2>7. It fails loudly</h2><p>The weather service hangs. Now there is a time limit, a few polite tries, and then a clear message with the station’s number in it.</p><p class="go-to"><a href="14_error_handling_and_debugging.html">When it breaks</a></p></section>
<section class="stop-card"><h2>8. A machine checks every change</h2><p>Nobody has to remember to run the tests. A clean computer does it each time, the same way for everyone.</p><p class="go-to"><a href="10_build_systems_and_automation.html">Let a machine check</a></p></section>
<section class="stop-card"><h2>9. It gets locks</h2><p>The key in line 2 moves to a safe. New packages wait a week before they come in. Text from strangers never becomes a command.</p><p class="go-to"><a href="18_security_best_practices.html">Lock the workshop</a></p></section>
<section class="stop-card"><h2>10. Thinking and talking part</h2><p>The deciding moves into a small <strong>core</strong> that knows no files and no network. Around it, a thin shell deals with the world.</p><p class="go-to"><a href="06_oop_and_functional_design.html">Functions and objects</a> and <a href="16_software_architecture.html">where the walls go</a></p></section>
<section class="stop-card"><h2>11. It gets a door</h2><p>Other programs want the answer. An <strong>API</strong> is a promise: ask like this, and you get an answer like that, whatever changes behind it.</p><p class="go-to"><a href="07_api_design_and_rest.html">Doors for others</a></p></section>
<section class="stop-card"><h2>12. It gets a manual</h2><p>What it is, what it is not, one command that works, and why it was built this way.</p><p class="go-to"><a href="08_documentation.html">Write it down</a></p></section>
<section class="stop-card"><h2>13. It gets windows</h2><p>It runs where you cannot see it. <strong>Metrics</strong> say that something is wrong, <strong>traces</strong> say where, <strong>logs</strong> say what.</p><p class="go-to"><a href="13_logging_monitoring_and_observability.html">See inside</a></p></section>
<section class="stop-card"><h2>14. It is fast where it matters</h2><p>A profiler shows that one harmless line takes nearly all the time. That one is repaired. The others are left in peace.</p><p class="go-to"><a href="17_performance_and_profiling.html">Make it faster</a></p></section>
<section class="stop-card"><h2>15. Its food is checked</h2><p>One station sends “n/a”, another sends 0.83 and means 83. Rules at the entrance move such rows aside and count them.</p><p class="go-to"><a href="19_data_engineering_basics.html">Look after the data</a></p></section>
<section class="stop-card"><h2>16. Someone looks in on the model</h2><p>The world changes and the model does not. So its inputs and answers are watched, and a new version meets a few users first.</p><p class="go-to"><a href="20_ml_system_design.html">A model in production</a></p></section>
<section class="stop-card"><h2>And people, all the time</h2><p>You, a colleague, and nowadays an agent that writes code too. Small steps, and always a second pair of eyes. Every part above exists so that this works.</p><p class="go-to"><a href="01_software_development_lifecycle.html">Plan less at once</a>, <a href="15_code_review_and_collaboration.html">a second pair of eyes</a>, <a href="coding_agents.html">working with coding agents</a></p></section>
<section class="stop-card"><h2>The whole machine</h2><p>The nine lines are still there, in the middle. In 2015 a team at Google drew their own systems and found the same: the learning code was the small box.</p><p>You do not need all of this on Monday. Add a part when you feel the pain that it cures.</p><p class="go-to"><a href="wall.html">Go to the Tool Wall</a></p></section>
</div>
</div>
