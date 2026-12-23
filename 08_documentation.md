---
title: Write it down
tease: "Four kinds of page, a README that works, and decisions with reasons."
dek: People do not read documentation. They look for one thing, find it or give up. Write for that person.
hero: compass
quiz:
  - q: "Your tutorial has a table of all options in step 2. What is wrong?"
    a: "Two kinds of page are mixed. A learner cannot use the table yet and loses the thread. Link to a reference page."
  - q: "How do you keep examples from going stale?"
    a: "Run them. Let CI execute every example and compare the output. An example that is never run is wrong sooner or later."
  - q: "What belongs in a decision record that is not in the code?"
    a: "The choices you did not take, and why. The code only shows the winner."
ten: |
  You get a new board game. First you want someone to play one round with you. Later you want to look up one rule, fast, in the middle of the game. And one evening you wonder why the game is made like that at all.

  Those are different wishes, and one booklet that mixes them all makes everyone cross.
try: "Write the instructions for a game you know on one card. Give the card and the game to people who do not know it, and say nothing. Write down every question they ask. Those are the missing sentences."
src: [diataxis, adr-nygard, doctest, sphinx-docs, zensical, goog-docs]
---
## Four kinds of page

Daniele Procida’s Diátaxis starts from the reader. Is she learning, or working? Does she need steps, or knowledge? That gives four kinds of page, and each is good at only one thing.

<div class="lab" data-lab="four"></div>

A small project does not need four folders. It needs you to know which kind you are writing at the moment.

## The README

Someone arrives from a search and gives you thirty seconds. Answer in this order.

```markdown
# Umbrella

Tells you whether to take an umbrella today, from the humidity
at your nearest weather station. Not a weather model.

## Try it
    uvx umbrella Oslo
    umbrella (humidity 81%, line 77.5%)

## Good to know
- Works for Norway only. Other countries: see #12.
- Forecasts are for the next 6 hours.

## Change it
`make setup`, `make test`. How it is built: docs/how-it-works.md
Questions: open an issue.
```

What it is. What it is **not**. One command that works, with its output. Limits. Where to go next. Then test it: give it to someone with a clean laptop, and be silent.

## Examples that cannot lie

```python
import doctest

def to_percent(value: float) -> float:
    """Turn a share into percent. Values above 1 are already percent.

    >>> to_percent(0.71)
    71.0
    >>> to_percent(71)
    71
    >>> to_percent(1)
    1
    """
    return round(value * 100, 6) if value <= 1 else value

result = doctest.run_docstring_examples(to_percent, globals(), name="to_percent")
```
```text
**********************************************************************
File "__main__", line 10, in to_percent
Failed example:
    to_percent(1)
Expected:
    1
Got:
    100
```

The machine read the examples and compared. The last one fails, and it shows more than a typo: a function that *guesses* the unit has no right answer for 1. The documentation found a design mistake.

Every example in this guide is run the same way, and the output you see is what came out.

## Docstrings

Say what the caller needs: what it does in one line, units, what happens in odd cases, what it raises. Do not repeat the types, they are in the signature. If a docstring needs a page, the function does too much.

## Decisions

```markdown
# 3. Use a humidity line instead of a neural network
2026-12-01, accepted

We need a yes or no per city each morning. We have two years of
readings from 40 stations.

A line per city is right on 81 days of 100. A small network was
right on 83. The difference is within the noise of our test, and
nobody on the team could explain its mistakes to a customer.

We use the line. We lose the possible two points, and any use of
wind or pressure. We look at this again when we have five years.
```

One page, with a date, never changed afterwards. If you decide differently later, write number 9, which replaces number 3. The figures in this example are invented. The form, proposed by Michael Nygard in 2011, is widely used.

## Tools

Markdown files next to the code are enough for a long time. When you need a site with search, **Sphinx** is strong for Python references. **MkDocs** with the Material theme was the friendly choice for years. Its makers now only repair it and put their work into a successor, **Zensical**, which reads the same settings file. For a new project, look at that first.

## A new reader

Coding agents read your documentation too, and they follow it literally. A wrong command in the README costs a person five minutes of doubt. An agent will run it. [Chapter 21](coding_agents.md) is about writing for them.
