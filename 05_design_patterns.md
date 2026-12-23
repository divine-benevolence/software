---
title: Patterns worth knowing
tease: "A short list, what each one cures, and when to leave it out."
dek: A pattern is a name for a solution that many people found. The name is the useful part, because you can say it in a review.
hero: sockets
quiz:
  - q: "Your code has one way to load data. Should you write an interface so that others can be added?"
    a: "Not yet. You do not know in what way the second one will differ, so you will guess wrong. Write it when the second one comes. It will take an hour."
  - q: "Which pattern is behind callbacks in training frameworks?"
    a: "Observer. The training loop announces “epoch finished”, and whoever is interested reacts: save, log, stop early."
  - q: "What is the danger of a global singleton for settings?"
    a: "Every function can read it, so nothing in a signature tells you who depends on it. Tests influence each other. Hand the settings in."
ten: |
  Everyone who builds with bricks finds out the same trick: put the bricks so that they overlap, and the wall is strong. Somebody gave the trick a name, and now builders can say one word and not explain it every time.

  But nobody starts a sandcastle by saying “today I want to use the overlap trick”. You want a castle. The trick comes when the wall falls over.
try: "Look for tricks with names in your own life: in cooking, in football, in tying knots. What pain does each one cure?"
src: [gof, norvig, py-context, ousterhout]
---
There is a famous book of 23 patterns from 1994. It was written for languages in which functions could not be handed around. Peter Norvig showed soon after that 16 of the 23 become simpler or disappear in a more dynamic language. In Python, many of them are one line.

What is left is still worth knowing, for two reasons. You will meet the names in other people’s code. And they help you see that a pain is an old one.

<div class="lab" data-lab="pains"></div>

## Two that you will use every week

**The adapter at the edge.** Outside data comes in other people’s words: `rh`, `hum`, `relativeHumidity`. Translate once, right behind the door, and use your own word everywhere else.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Reading:
    station: int
    humidity: float      # percent, always

def from_acme(raw):  return Reading(raw["id"], raw["rh"] * 100)
def from_nordic(raw): return Reading(int(raw["stn"]), float(raw["hum"]))

ADAPTERS = {"acme": from_acme, "nordic": from_nordic}
for source, raw in [("acme", {"id": 17, "rh": 0.71}), ("nordic", {"stn": "4", "hum": "94"})]:
    print(ADAPTERS[source](raw))
```
```text
Reading(station=17, humidity=71.0)
Reading(station=4, humidity=94.0)
```

That dictionary is a **registry**, and choosing a function from it is a **strategy**. Three patterns in a dozen lines, and no class hierarchy.

**The context manager.** Something must be put back, whatever happens in between.

```python
from contextlib import contextmanager

class Model:
    training = True

@contextmanager
def evaluating(model):
    before, model.training = model.training, False
    try:
        yield model
    finally:
        model.training = before

m = Model()
try:
    with evaluating(m):
        print("inside:", m.training)
        raise RuntimeError("bad batch")
except RuntimeError:
    print("after: ", m.training)
```
```text
inside: False
after:  True
```

Forgetting to switch a model back is a classic bug that makes no noise. With this, it cannot happen.

## The rule of three

First time, write it. Second time, copy it and feel bad. Third time, you have three real examples, and you can see what is the same and what differs. Now pull it out.

A little repetition costs less than the wrong abstraction. Repeated code can be joined later. A wrong abstraction has ten users before you notice, and each has added a special case.

## Go deeper

The [design patterns guide](https://divine-benevolence.github.io/design-patterns/) goes through the whole collection, with machine learning examples.
