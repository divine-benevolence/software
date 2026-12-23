---
title: Code people can read
tease: "Names, shape, types, and tools that end arguments about commas."
dek: Code is read far more often than it is written. Most of the work of changing a program is finding out what it does.
hero: reading
quiz:
  - q: "Your team argues about line length. What do you do?"
    a: "Let a formatter decide, accept its defaults and stop talking about it. Any consistent style is better than the argument."
  - q: "When is a comment good?"
    a: "When it says why, or warns of something the code cannot show: “the service counts hours from 1”. A comment that repeats the code will be wrong after the next change."
  - q: "Does a type checker replace tests?"
    a: "No. It proves that the pieces fit together, for all inputs. It does not know whether the answer is right. decide(80, 75) with swapped arguments passes."
ten: |
  Think of a friend’s room. If everything has a place, you find the scissors at once. If everything is in one big pile, you can find them too, but it takes all afternoon, and you will step on something.

  Programs are rooms where many people look for scissors. Giving things good names and putting them where others expect them is a kind of politeness.
try: "Write instructions for tying a shoelace, but call the two ends “thing” and “other thing”. Give them to someone. Then call them “left” and “right”. What changed?"
src: [xia, ruff-docs, pep8, mypy-docs, ty-docs, ousterhout, py315]
---
In a study that watched 78 professional developers for more than 3,000 hours, understanding code took 58% of the time. If you want to work faster, make code easier to understand. Yours included: after three months you are a stranger to it.

## Four repairs, cheapest first

<div class="lab" data-lab="tidy"></div>

1. **Names.** A good name answers “what is it?” and, for numbers, “in what unit?”. `timeout_s` has prevented more accidents than any comment. A name may be short if its life is short: `i` in a two-line loop is fine.
2. **Shape.** Deal with odd cases first and leave. What remains is the normal story, at the left edge.
3. **Size.** A function should do one thing you can name. Length is only a hint. Splitting a clear page of code into nine tiny functions makes the reader jump around nine times.
4. **Types.** Say what goes in and what comes out.

## Let a tool have the opinions

A **formatter** rewrites the layout. A **linter** looks for likely mistakes. **Ruff** does both, and is fast enough to run on every save. Let us show it the script.

```bash
cat > umbrella.py <<'END'
import json, os
import requests
def fetch(url, seen=[]):
    seen.append(url)
    r = requests.get(url)
    if r.status_code == None: return
    return r.json()["humidity"]
END
ruff check --select E,F,B,S --output-format concise umbrella.py
```
```text
umbrella.py:1:1: E401 [*] Multiple imports on one line
umbrella.py:1:8: F401 [*] `json` imported but unused
umbrella.py:1:14: F401 [*] `os` imported but unused
umbrella.py:3:21: B006 Do not use mutable data structures for parameter defaults
umbrella.py:5:9: S113 Probable use of `requests` call without timeout
umbrella.py:6:25: E711 Comparison to `None` should be `cond is None`
umbrella.py:6:29: E701 Multiple statements on one line (colon)
Found 7 errors.
[*] 3 fixable with `--fix` (2 unsafe fixes available with `--fix --unsafe-fixes`).
```

Look at what these are. Unused imports are untidy. A **default list** is a real bug: Python makes it once, so all calls share it and it keeps growing. A request **without a timeout** can hang for ever. A linter knows hundreds of such traps, and it does not get tired on Friday.

Start with the default rules, add `B` (likely bugs) and `S` (security), and turn off a rule when it is wrong for you, with a word on why.

## Types

<div class="lab" data-lab="types"></div>

Python ignores hints while running. A checker reads them before. They pay off most at the borders between people: the functions others call.

Four checkers are in use. **mypy** is the oldest, **Pyright** is the one behind many editors, and **ty** and **Pyrefly** are newer and much faster. They disagree in details, so choose one for the project. You can begin with a single file and grow from there.

For arrays, a hint such as `np.ndarray` says little, because the mistakes are in the shapes. Write the shape in the name or a comment, `images  # (batch, 3, height, width)`, or use a library such as jaxtyping.

## What to write in comments

```python
# Bad: repeats the code
# add 1 to hour
# Good: says what the code cannot
# The service counts hours from 1 to 24. We count from 0.
hour = 23
print({"hour": hour + 1})
```
```text
{'hour': 24}
```

## Notebooks

A notebook is a fine place to think and a poor place to keep things. Cells run in any order, so the page may show a result that no fresh run would give. Two habits: restart and run all before you believe it, and move every function you use twice into a module. If you want notebooks that behave like programs, look at **marimo**, which stores them as plain Python and reruns what depends on a change.

<div class="callout note" markdown="1">
**New in Python 3.15.** `lazy import pandas` loads the package only when it is first used, which makes command-line tools start faster. It works at the top level of a module. Files are now read as UTF-8 by default on every system, which removes an old source of broken letters.
</div>
