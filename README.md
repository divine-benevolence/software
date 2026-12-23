---
title: Home
permalink: /
scripts: [/assets/js/home.js]
---
<section class="chest">
<div class="chest-t">
<h1>It works on my machine</h1>
<div><p>Then someone else needs it. This is a workshop manual for that moment: how nine lines that work become software that people can rely on.</p>
<div class="go2"><a href="{{ '/big_picture.html' | relative_url }}">See the Big Picture</a><a class="q" href="{{ '/wall.html' | relative_url }}">Open the Tool Wall</a></div></div>
</div>
<div class="trip" id="trip"></div>
</section>
<div class="idx">
{% for p in site.data.nav %}{% if p.line > 0 %}<section class="l-{{ p.line }}"><h2>{{ p.part }}</h2>
{% for it in p.pages %}{% assign u = it.url | append: ".html" %}{% assign pg = site.pages | where: "url", u | first %}<a href="{{ it.url | relative_url }}"><b>{{ it.n }}</b><span>{{ it.title }}</span><em>{{ pg.tease }}</em></a>
{% endfor %}</section>{% endif %}{% endfor %}
</div>
<div class="prose" markdown="1">

## Where to begin

**You have a script you want to keep.** Read chapters [1](02_version_control_with_git.md), [2](09_dependency_and_package_management.md) and [6](04_testing_for_ml_software.md). An afternoon, and it will still work next year.

**You are joining a team.** Add [review](15_code_review_and_collaboration.md), [automatic checks](10_build_systems_and_automation.md) and [planning](01_software_development_lifecycle.md).

**People will use it.** Then [failures](14_error_handling_and_debugging.md), [security](18_security_best_practices.md), [a door](07_api_design_and_rest.md) and [a window](13_logging_monitoring_and_observability.md) cannot wait.

**An agent writes part of the code.** Go to [chapter 21](coding_agents.md). You will be sent back to the others soon, because an agent needs good tests even more than you do.

## How this manual works

One small program runs through the whole book. It reads old weather, looks at today’s humidity and says whether to take an umbrella. It is simple enough to keep in your head, and everything that goes wrong with large systems goes wrong with it too.

The examples were run, and the output under each one is what they printed. Where a tool is named, there is a reason to reach for it and a reason not to. You will not need most of them today.

</div>
