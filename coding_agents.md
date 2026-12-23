---
title: Working with coding agents
tease: "What to hand over, how to say it, and how to keep your workshop safe."
dek: A coding agent reads your project, edits files and runs commands until it thinks the goal is reached. All the habits of the last twenty chapters now have a second reader.
hero: leash
quiz:
  - q: "An agent reports “fixed, all tests pass”. What do you look at first?"
    a: "The change itself, beginning with the tests. Was one deleted, skipped or loosened? Then whether a new test fails without the repair."
  - q: "Which three things together make an agent dangerous?"
    a: "It can read private data, it reads text written by strangers, and it can send something out. A hidden sentence on a web page can then make it post your keys. Take away at least one of the three."
  - q: "Your AGENTS.md has 600 lines. Is that good?"
    a: "Probably not. The agent reads all of it every time. It costs money and hides the five lines that matter. Keep what it cannot find out by looking."
ten: |
  Imagine a helper who is very fast, knows a lot of books by heart and never gets tired. But the helper has never been in your kitchen, believes every note lying around, and says “done!” even when the cake is still raw.

  You would like such a helper. You would also tell them clearly what cake, look into the oven yourself, and not leave the key to the safe on the table.
try: "Be a robot for ten minutes. Someone gives you orders for making a sandwich and you do exactly what was said, nothing more. Then swap. Which orders worked at the first try?"
src: [dora25, metr25, metr26, agentsmd-census, agentsmd-eth, agentsmd-speed, trifecta, rulefile, gitguardian26, agent-review, litellm-pypi]
---
## What we know, and what we do not

In DORA’s 2025 survey 90% of the people asked used AI at work, and only about a quarter trusted its output a lot. Teams that used it more delivered more, and also broke more.

METR ran an experiment in early 2025. Sixteen experienced developers worked on projects they knew well. With AI they were **19% slower**, and believed they had been 20% faster. A follow-up with newer tools, published in February 2026, leaned the other way, but many tasks could not be compared fairly and the authors call the result uncertain.

So be careful with your own feeling of speed. And look at the date of any claim, because this changes every few months.

## What to hand over

A good task has two properties. **You can say what you want**, and **something other than your eyes can tell whether it worked**.

| Hand over gladly | Stay close | Do it yourself |
| --- | --- | --- |
| A test for this bug, then the repair | A new feature in a known style | Deciding what to build |
| Change this pattern in 40 files | Speeding something up, with a measurement | Anything about access or money without a second look |
| Explain how this module works | Moving to a new library version | What you want to learn |

<div class="lab" data-lab="ask"></div>

## Give it checks, not trust

<div class="lab" data-lab="steps"></div>

An agent that can run tests notices its own mistakes and tries again. One that cannot will stop when the code looks right. So everything that makes a project good for people pays twice now: one command to set up, one to test, fast answers, clear errors, types.

Ask for the smallest change. Ask for the plan first if the task is large. Commit before you start, so that you can always go back. After an hour in the wrong direction, start fresh with a better order. It is usually faster than steering.

## The note at the door

Many agents read a file called `AGENTS.md` in the project. Claude Code reads `CLAUDE.md`.

```markdown
# Umbrella
- Set up: `make setup`. Test: `make test`. Both must pass before you finish.
- Humidity is always in percent, 0 to 100. Convert in adapters.py only.
- Do not edit files in data/raw. They cannot be made again.
- The public API in web.py is a promise. Add fields, never rename them.
- Dependencies: ask before adding one.
```

Does it help? The studies disagree. One found no more tasks solved and over 20% more cost. Another found agents finishing in less time with fewer words. A fair reading: long general advice is a burden, short facts that cannot be seen in the code are useful. Do not write “write clean code”. Do write what a new colleague gets wrong in the first week, and what can be checked, put in a check instead.

## Keep the workshop safe

An agent runs commands with your rights, and it cannot reliably tell your wishes from text it happens to read. An instruction hidden in an issue, a web page or a rules file of a project you downloaded may be followed. Simon Willison calls the dangerous mix the **lethal trifecta**: private data, text from strangers, and a way to send something out.

1. **Closed room.** A container or a machine of its own, with only this project inside.
2. **Few keys.** Test keys, short-lived, never the ones for production.
3. **Few roads out.** A list of allowed addresses.
4. **A person before anything that cannot be undone**: publishing, deleting, paying, joining to main.
5. **New packages are looked at.** Models sometimes invent names, and attackers register them.

Asking for permission at every step does not work. After the thirtieth question everyone presses yes. Fence the room, and ask only at the door.

Watch out for keys, too. GitGuardian found that commits written with AI help contained a secret about twice as often as others.

## What stays yours

You still answer for what you send. Read every line that joins the main branch, and if you do not understand one, do not send it. And keep a few things to do by hand. You need the skill to judge the work, and it fades when it is not used.
