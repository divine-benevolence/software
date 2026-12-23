---
title: Functions and objects
tease: "Where thinking lives, where things live, and when a class earns its place."
dek: Put the thinking into functions that only depend on what you hand them. Put things that belong together into objects. Keep both small.
hero: core
quiz:
  - q: "A class has two methods, and one of them is __init__. What is it?"
    a: "A function in a costume. Write the function."
  - q: "Why is a function that reads the clock hard to test?"
    a: "It has an input that you cannot see in its signature. Hand the time in as an argument, and any moment can be tested."
  - q: "When is inheritance a good idea?"
    a: "When the child really can be used wherever the parent is, and the parent was designed for it. Library classes such as nn.Module are examples. To share a few lines of code, use a function."
ten: |
  A juice machine takes oranges and gives orange juice. Always. It does not phone anyone, it does not look at the clock. You can trust it completely, and you can test it with one orange.

  Somebody else has to buy the oranges and carry the juice to the table. That person has surprises: the shop is closed, the glass falls. Keep the machine and the person apart, and the surprises never get into the machine.
try: "Give someone rules for a game such as “I say a number, you say the next one”. That is a juice machine. Now change the rule to “…plus how many people are in the room”. Why is it harder to check?"
src: [boundaries, py-dataclass, pep544, moseley, gof, ousterhout]
---
Our script does four things in one breath: it fetches, learns, decides and prints. To test the decision you need a file, a network and a rainy day.

## Think here, talk there

Pull the thinking out into **pure functions**. A pure function depends only on its arguments and does nothing except return a result.

```python
from dataclasses import dataclass
from statistics import mean

@dataclass(frozen=True)
class Reading:
    day: str
    humidity: float      # percent
    rained: bool

def learn(history: list[Reading]) -> float:
    """The humidity at which rain becomes likely: half way between dry and wet days."""
    wet = [r.humidity for r in history if r.rained]
    dry = [r.humidity for r in history if not r.rained]
    return (mean(wet) + mean(dry)) / 2

def decide(humidity: float, line: float) -> str:
    return "umbrella" if humidity > line else "none"

history = [Reading("Mon", 91, True), Reading("Tue", 60, False), Reading("Wed", 88, True), Reading("Thu", 71, False)]
line = learn(history)
print(line, decide(80, line), decide(60, line))
```
```text
77.5 umbrella none
```

What is left over, the reading and printing, becomes a thin shell around it. The core is tested in milliseconds with plain values. The shell has few decisions, so there is little in it to test.

By the way, naming things found a mistake. The script took the average of wet days as its line, so it would have missed about half of them.

## Things that belong together

`Reading` is a **dataclass**: a few values with one name. Before, every function had to know that column 2 is humidity. Now the name says it. `frozen=True` means nobody can change a reading behind your back.

Use a dataclass for values inside the program, and [Pydantic](07_api_design_and_rest.md) at the doors, where data from outside must be checked.

## When a class earns its place

A class is worth it when there is **something to look after over time**: an open connection, a cache, a model with its weights. The object keeps it in order, and the methods are the only way to touch it.

```python
class Station:
    """Remembers the last good reading, so that a short silence does no harm."""
    def __init__(self, fetch, patience: int = 3):
        self._fetch, self._patience, self._last, self._misses = fetch, patience, None, 0

    def humidity(self) -> float:
        try:
            self._last, self._misses = self._fetch(), 0
        except TimeoutError:
            self._misses += 1
            if self._last is None or self._misses > self._patience:
                raise
        return self._last

answers = iter([71, TimeoutError, TimeoutError, 74])
def fake():
    a = next(answers)
    if a is TimeoutError: raise a
    return a
s = Station(fake)
print([s.humidity() for _ in range(4)])
```
```text
[71, 71, 71, 74]
```

Notice `fetch`. The station does not know how to reach the internet. It is **handed** something that can. In the test we hand it a fake. This is called dependency injection, a big name for an argument.

## Parts, not family trees

You could write `FileUmbrellaWithMail` and `WebUmbrellaWithMail` and so on.

<div class="lab" data-lab="mix"></div>

Inheritance ties two classes together for life, and a change in the parent reaches every child. Composition means that an object **has** parts that can be swapped. It is the better default.

If two parts should be interchangeable, describe what they must be able to do. In Python, a **Protocol** does this without any family relation:

```python
from typing import Protocol

class Source(Protocol):
    def humidity(self) -> float: ...

class Fixed:                     # does not mention Source at all
    def humidity(self) -> float:
        return 71.0

def report(source: Source) -> str:
    return f"{source.humidity():.0f}%"

print(report(Fixed()))
```
```text
71%
```

A type checker now verifies that `Fixed` fits. Write the protocol when the second real version exists. With one version, it is a promise to nobody.

## A test for the design

Describe the function to a colleague. If the description needs “and then it also”, there are two functions in it.
