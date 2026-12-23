---
title: When it breaks
tease: "Failing loudly, trying again politely, and finding the cause."
dek: Everything outside your program will fail one day. Decide now what happens then, while it is quiet.
hero: early
quiz:
  - q: "What is wrong with except Exception: pass?"
    a: "It hides every mistake, also those you never thought of, such as a misspelled variable. The program goes on with half the truth. Catch the one error you expect, around the one line that can raise it."
  - q: "Should you retry a request that was answered with 422?"
    a: "No. It means that the request itself is wrong, and it will be wrong the next time. Retry what can pass by itself: timeouts, 429, 503."
  - q: "The bug disappears when you add a print. What does that suggest?"
    a: "Timing. Printing takes time and changes the order in which things happen. Look for two threads or processes that share something."
ten: |
  A smoke alarm is annoying. It is loud, and it always rings at a bad moment. But a polite smoke alarm that whispers “excuse me, maybe later” would be terrible.

  Good programs are loud when something is wrong, and they say what, and where. And when they knock on a door and nobody opens, they wait a little before they knock again. If a thousand friends all knock at the same second, nobody can open the door at all.
try: "Hide an object and let someone find it by asking only “is it in this half?” of the house, the floor, the room, the shelf. Count the questions."
src: [yuan, tenacity-docs, aws-jitter, py-errors, bisect-docs, agans, py315]
---
A team from Toronto took 198 failures reported by users of large data systems. In the worst group, those that took everything down, **92% came from errors that the software had noticed and then handled badly**. The alarm rang. The code behind the alarm had never been tested.

## Loud and early

The picture above is the whole lesson. An error that stops the program costs a minute. An error saved as 0 travels, and is found by a shop with too many umbrellas.

```python
import json

class StationSilent(Exception):
    """The station answered, but without a reading."""

def humidity(text: str, station: int) -> float:
    try:
        value = json.loads(text)["humidity"]
    except (json.JSONDecodeError, KeyError) as e:
        raise StationSilent(f"station {station}: no humidity in {text!r}") from e
    if not isinstance(value, (int, float)) or not 0 <= value <= 100:
        raise ValueError(f"station {station}: humidity must be 0 to 100, got {value!r}")
    return value

for reply in ['{"humidity": 71}', '{"rh": 71}', '{"humidity": "n/a"}']:
    try:
        print(humidity(reply, 17))
    except (StationSilent, ValueError) as e:
        print(type(e).__name__, "|", e)
```
```text
71
StationSilent | station 17: no humidity in '{"rh": 71}'
ValueError | station 17: humidity must be 0 to 100, got 'n/a'
```

- **Catch narrowly.** Name the error you expect. Let the others through.
- **Say what you saw.** “Invalid input” helps nobody. The station number and the value do.
- **Keep the cause.** `raise … from e` shows both the small error and what it meant.
- **Decide what a failure means.** Station 17 is silent: use the last reading, or give no forecast? That is a question for people, not for an `except` line.

## Trying again

Networks lose things. Trying again is right, if it is limited, slow and a little random.

<div class="lab" data-lab="herd"></div>

```python
import random
from tenacity import retry, retry_if_exception_type, stop_after_attempt, wait_random_exponential
random.seed(3)
tries = []

@retry(stop=stop_after_attempt(4), wait=wait_random_exponential(multiplier=0.01, max=0.1),
       retry=retry_if_exception_type(TimeoutError), reraise=True)
def fetch():
    tries.append(1)
    if len(tries) < 3:
        raise TimeoutError("weather service")
    return 71

print(fetch(), "after", len(tries), "tries")
```
```text
71 after 3 tries
```

Three conditions before you retry anything. There is a **timeout**, because a call that never returns is never retried. The action may safely happen **twice**, or it carries a [ticket number](07_api_design_and_rest.md). And only one layer retries: three layers with three tries each make 27 calls.

## Reading the report

<div class="lab" data-lab="trace"></div>

## Finding the cause

Debugging is a search. Good searchers do four things.

1. **Make it happen again.** Save the input that broke it. A bug you can repeat is nearly solved.
2. **Make it smaller.** Remove half of the input. Still broken? Remove half again.
3. **Guess, then test the guess.** Write it down: “I think humidity is text here”. Then look. Changing things at random until it works leaves you with a program nobody understands.
4. **Write the test.** The input from step 1 becomes a test that fails today and passes tomorrow.

If it worked last month, let Git do the search.

<div class="lab" data-lab="bisect"></div>

## Looking inside

Write `breakpoint()` where you want to stop. The program waits there, and you can ask for any variable. `n` goes to the next line, `s` steps into a function, `c` continues. After a crash, `python -m pdb umbrella.py` leaves you at the place of the accident.

For a program that is running and stuck, `py-spy dump --pid 4711` shows what each thread is doing, without stopping it. Since Python 3.14 you can also attach the ordinary debugger to a running process with `python -m pdb -p 4711`.

For models that learn badly instead of crashing, begin with the [five examples](04_testing_for_ml_software.md#testing-a-model).
