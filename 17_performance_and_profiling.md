---
title: Make it faster
tease: "Measure, find the slow part, change one thing, measure again."
dek: Programs are slow in one or two places, and they are almost never the places you suspect.
quiz:
  - q: "A function takes 5% of the time. How much can you win by making it ten times faster?"
    a: "At most 4.5% of the run. Leave it alone."
  - q: "What is the difference between a sampling and a tracing profiler?"
    a: "A sampling profiler looks at the program many times a second and notes where it is. It costs almost nothing. A tracing profiler records every call. It is exact about counts and makes programs with many small calls look slower than they are."
  - q: "Threads did not make your pandas loop faster. Why?"
    a: "In the usual Python build, only one thread runs Python code at a time. Threads help when the program waits for the network or disk, or inside libraries that release the lock. For calculation, use processes, vectorized code, or the free-threaded build."
ten: |
  You are always late for school. You decide to put on your shoes faster. You train, and you can do it in four seconds! And you are still late, because you spend twenty minutes looking for your bag.

  First find out where the time goes. Then make that part shorter.
try: "Use a stopwatch for each step of your morning: getting up, washing, eating, dressing, finding things. Which one is the biggest? What if it took half as long?"
src: [py-profile, py315, pyspy-gh, scalene-gh, memray-gh, amdahl, gregg, pep703, measured]
---
<div class="lab" data-lab="amdahl"></div>

This rule, named after Gene Amdahl, gives the order of work: **measure, find the largest part, change it, measure again.**

## Find the slow part

Here is a program that cleans 20,000 readings. It takes a quarter of a second. Where?

```python
import cProfile, io, pstats, random
random.seed(1)
stations = [f"st-{i}" for i in range(4000)]
readings = [(random.choice(stations), random.random() * 100) for _ in range(20000)]

def known(name):
    return name in stations

def clean(rows):
    return [(s, h) for s, h in rows if known(s) and h > 1]

p = cProfile.Profile()
p.runcall(clean, readings)
top = sorted(pstats.Stats(p).stats.items(), key=lambda kv: -kv[1][2])
whole = sum(v[2] for _, v in top)
for (file, line, name), v in top[:1]:
    print(f"{name}: {v[1]} calls, more than nine tenths of the time: {v[2] / whole > 0.9}")
```
```text
known: 20000 calls, more than nine tenths of the time: True
```

A harmless line. `stations` is a **list**, so Python walks through it from the start for each of the 20,000 readings. Make it a set, which jumps to the right place, and nothing else needs to change:

```python
stations = set(stations)
```

On the machine that built this page, `clean` went from 220 milliseconds to 1.4. That is more than 150<!--n:220/1.4=157--> times faster, from one word.

## Which profiler?

| Your question | Tool |
| --- | --- |
| Which of two lines is faster? | `python -m timeit` |
| Which function takes the time? | `cProfile`, built in |
| It is slow now, on the server | `py-spy top --pid …`, needs no restart |
| Same, with Python 3.15 | `python -m profiling.sampling attach …`, built in |
| Which line, and is it Python or a library? | Scalene |
| Who takes the memory? | Memray |
| Is the GPU waiting? | The PyTorch profiler, see the [NVIDIA guide](https://divine-benevolence.github.io/nvidia/) |

Profile with real data. With ten rows everything is fast.

## What usually helps

In this order, because the first ones are cheaper and win more.

1. **Do not do it.** Is the result used at all? Was it computed a moment ago? Keep it.
2. **Choose a better structure.** A set, a dictionary, a sorted list, an index in the database. This beats everything below, as you just saw.
3. **Ask once, not a thousand times.** One request for a hundred stations instead of a hundred requests. This is the most common cause of slow web pages.
4. **Leave Python’s loop.** NumPy, pandas and Polars run the loop in compiled code. Counting humid values in a million rows took 47 ms with a Python loop here and 1 ms with NumPy. The [vectorization guide](https://divine-benevolence.github.io/vectorization/) is about nothing else.
5. **Do things at the same time.** Waiting for many answers: `asyncio` or threads. Calculating: several processes. Python also has a build without the global lock, in which threads can calculate side by side. Check first that your libraries support it.
6. **Compile it.** Python 3.15 has a built-in JIT compiler that you can switch on, with gains of around 10%. For one hot function, Numba, Cython or Rust can give far more.

## Latency under load

A test with one user tells you little. Requests have to line up, and the line grows suddenly.

<div class="lab" data-lab="queue"></div>

## Stop in time

Decide before you begin what is fast enough: “under 300 ms for 95 of 100 requests”. When you are there, stop. Fast code is often harder to read, and it is read [far more often](03_code_quality_and_style.md) than it is changed.

Then keep what you won. Put a small speed test in CI, with a generous limit, so that a slow change is noticed the day it is made.
