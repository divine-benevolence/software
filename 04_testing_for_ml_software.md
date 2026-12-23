---
title: Tests that catch things
tease: "Which tests to write, how to test a model, and how to test the tests."
dek: A test is a question you ask once and a machine repeats for ever. The art is in choosing the question.
hero: nets
quiz:
  - q: "Coverage is 100%. What do you know?"
    a: "That every line ran during the tests. Not that anyone looked at the result. A test without an assert covers just as much."
  - q: "A test fails one time in fifty. What should you do?"
    a: "Repair it or remove it soon. Until then it teaches everyone to ignore red. Usual causes are waiting for a fixed time, a shared file, the clock, random numbers and the order of tests."
  - q: "How can you test a training loop in seconds?"
    a: "Let it learn five examples by heart. If the loss does not go near zero, something is broken: the labels, the loss, the gradient or the update."
ten: |
  Before a circus artist jumps, someone pulls hard on the rope. Nobody hopes the rope will break. But if it does, now is the best moment.

  Tests pull on a program. And there is a trick to find out if the pulling is any good: secretly swap in a bad rope and see if anyone notices.
try: "Write three questions to check that a friend really read a book. Now try to answer them by only looking at the cover. If you can, find better questions."
src: [pytest-docs, hypothesis-docs, mutmut-docs, flaky-google, mltest, checklist, tdd]
---
Someone changed `>` to `>=`. Which one was meant? A test would have said so: *on a line of 80, a day with exactly 80 needs no umbrella*. Tests find mistakes, and they also write down decisions.

## The first test

```bash
cat > umbrella.py <<'END'
def decide(humidity: float, line: float) -> str:
    return "umbrella" if humidity >= line else "none"
END
cat > test_umbrella.py <<'END'
import pytest
from umbrella import decide

@pytest.mark.parametrize("humidity, line, expected", [
    (90, 80, "umbrella"),
    (40, 80, "none"),
    (80, 80, "none"),        # exactly on the line: no umbrella
])
def test_decide(humidity, line, expected):
    assert decide(humidity, line) == expected
END
pytest -q --no-header --tb=short -p no:cacheprovider | sed 's/ in [0-9.]*s//'
```
```text
..F                                                                                          [100%]
============================================= FAILURES =============================================
_____________________________________ test_decide[80-80-none] ______________________________________
test_umbrella.py:10: in test_decide
    assert decide(humidity, line) == expected
E   AssertionError: assert 'umbrella' == 'none'
E
E     - none
E     + umbrella
===================================== short test summary info ======================================
FAILED test_umbrella.py::test_decide[80-80-none] - AssertionError: assert 'umbrella' == 'none'
1 failed, 2 passed
```

A good test has a name or a comment that states the decision, needs no network and no luck, and checks the **result**, not the way it was reached. A test that breaks whenever you tidy the code is a test of your handwriting.

## Would your tests notice?

Coverage counts the lines that ran. That is useful for finding forgotten corners and useless as a goal. A better question: if someone broke the code, would a test fail?

<div class="lab" data-lab="saboteur"></div>

This is **mutation testing**. It is slow, so use it on the parts where a mistake is expensive.

## Let the computer invent cases

You are bad at imagining odd inputs, because you know how the program is supposed to be used. State a rule instead and let the machine search.

<div class="lab" data-lab="shrink"></div>

```python
from hypothesis import given, settings, strategies as st

def decide(humidity, line):
    return "umbrella" if humidity > line else "none"

@settings(max_examples=500, database=None)
@given(h=st.floats(0, 100), extra=st.floats(0, 50), line=st.floats(0, 100))
def more_humid_never_drier(h, extra, line):
    if decide(h, line) == "umbrella":
        assert decide(h + extra, line) == "umbrella"

more_humid_never_drier()
print("500 cases, rule holds")
```
```text
500 cases, rule holds
```

Useful rules: writing and reading back gives the same thing. Sorting twice equals sorting once. The fast version agrees with the slow one. More rain in, never less rain out.

## Testing a model

You cannot write down the right answer for every picture. You can still test a lot.

| Test | Catches | Takes |
| --- | --- | --- |
| Shapes and types of one batch | Swapped axes, wrong units | Milliseconds |
| Learn five examples by heart | A broken loss, label or update | Seconds |
| Change what must not matter (a name, the background) | Learning the wrong thing | Seconds |
| Change what must matter (more humidity) | A wrong sign | Seconds |
| Save, load, compare | Lost parts, forgotten evaluation mode | Seconds |
| Score on a fixed set, above a floor | A worse model | Minutes |
| Important groups, one by one | A good average that hides a bad corner | Minutes |

Compare numbers with a tolerance, and choose it on purpose: `pytest.approx(0.8, abs=0.01)`. A floor that is too tight fails by chance, and then nobody believes it. The [metrics guide](https://divine-benevolence.github.io/metrics/) helps with the score, the [evals guide](https://divine-benevolence.github.io/evals/) with language models.

## Stand-ins

A test should not call the real weather service. Replace it at the border with a small **fake** that behaves like it. If you need many clever stand-ins to test one function, the function is talking to too many things. [Chapter 12](16_software_architecture.md) shows how to separate thinking from talking, and then most tests need no stand-in at all.

## Red must mean broken

<div class="lab" data-lab="flaky"></div>

## How many of each?

Many small tests that run in seconds, fewer that join real parts, a handful that run the whole thing from start to end. The exact shape is not important. What matters is that you run them all the time, and you only do that if they are fast.
