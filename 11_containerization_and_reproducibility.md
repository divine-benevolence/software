---
title: Ship it in a box
tease: "Containers, layers, small images, and what “the same result” means."
dek: A container carries your program together with the little world it needs. The other machine only has to know how to open boxes.
hero: sizes
quiz:
  - q: "Is a container a small virtual machine?"
    a: "No. A virtual machine brings its own operating system kernel. A container is an ordinary process that sees its own files and its own network, on the kernel of the host. That is why it starts in a moment, and why a hole in the kernel is a hole in the wall."
  - q: "Why copy the lock file before the code?"
    a: "Because layers are reused until the first one that changed. Code changes all day and packages rarely. In this order a changed line does not install everything again."
  - q: "You fixed the seed and still get a slightly different loss on another GPU. Why?"
    a: "Sums of floating-point numbers depend on the order in which they are added, and different hardware uses different orders. The seed fixes which random numbers you draw, not how they are added up."
ten: |
  You want to send your hamster to grandma for a week. You could write a long letter: buy this cage, this food, this wheel. Or you send the hamster in its own house, with its food and its wheel inside. Grandma only needs a free place on the table.

  A container is that house, for a program.
try: "Pack a box so that someone could play your favourite game without asking you anything and without fetching anything. What did you forget the first time?"
src: [docker-build, docker-hardened, oci, uv-docker, torch-repro, sizes-measured]
---
The lock file fixes the Python packages. The program also leans on things below them: the system’s libraries, the time zone data, a certificate folder, the version of Linux. On a server they are different. A **container image** is a file with all of that inside. A **container** is a running copy of it.

The picture shows what must be downloaded for four images, measured in the registry on 23 December 2026. The same nine lines can travel in 44 MB or in 3.66 GB.

## The recipe

```dockerfile
# 1. a workbench: has the tools, will be thrown away
FROM ghcr.io/astral-sh/uv:python3.14-trixie-slim AS build
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project
COPY src ./src

# 2. the box: only what is needed to run
FROM python:3.14-slim
WORKDIR /app
COPY --from=build /app /app
RUN useradd --create-home runner
USER runner
ENV PATH="/app/.venv/bin:$PATH" PYTHONPATH="/app/src"
CMD ["python", "-m", "umbrella"]
```

Four habits are hidden in it.

- **Two stages.** The tools for building stay behind. The box is smaller, and there is less in it to attack.
- **Slow things first, changing things last.** See the lab.
- **Not as root.** If someone breaks in, they are nobody.
- **`--frozen`.** Install what the lock file says, or fail. Never look for something newer.

<div class="lab" data-lab="layers"></div>

Add a `.dockerignore` with `.git`, `.venv`, `data` and `.env`. Without it, `COPY . .` puts your keys in the box, and everyone who gets the box gets the keys.

## Name the exact box

`python:3.14-slim` is a label, and labels move. Next month it points at a newer image. To get the very same one, use its fingerprint: `python:3.14-slim@sha256:…`. Then let a bot update the fingerprint, so that repairs still reach you.

## Smaller, or without a shell

There are images with nothing but the program’s needs: no shell, no package manager. Docker’s hardened images come in pairs, one variant to build with and one to run. An attacker inside finds no tools. Neither do you, so plan [how you will look inside](13_logging_monitoring_and_observability.md) before you need to.

Alpine Linux images are small but use a different C library. Some Python packages have no ready-made wheel for it and must be compiled. For Python, `slim` is usually less trouble.

## GPUs

The driver belongs to the host and stays outside the box. The CUDA libraries go inside. The driver must be new enough for the libraries. The [NVIDIA guide](https://divine-benevolence.github.io/nvidia/) shows which fits which.

## The same result?

People say “reproducible” and mean three different things.

| Promise | What you need |
| --- | --- |
| It runs again | Lock file, image |
| It gives about the same answer | The same, plus data version, settings and seed |
| It gives the same bits | The same, plus the same hardware, and slower deterministic operations |

The second is what science and debugging usually need. For the third, PyTorch offers `torch.use_deterministic_algorithms(True)`, and its documentation still promises nothing across versions or platforms.

```python
import random
def train(seed):
    r = random.Random(seed)
    return round(0.80 + r.gauss(0, 0.01), 4)
print("same seed twice:", train(7), train(7))
print("five seeds:     ", [train(s) for s in range(5)])
```
```text
same seed twice: 0.7974 0.7974
five seeds:      [0.8094, 0.8129, 0.8234, 0.8009, 0.8004]
```

Be careful with a single seed. It makes a result repeat. It does not make it true. If one method beats another by less than the spread between seeds, you have measured luck. The [metrics guide](https://divine-benevolence.github.io/metrics/doubt.html) shows how to tell.

## You may not need one

A script that you run on your own laptop needs a lock file, not a container. Reach for the box when the program has to run on a machine that is not yours.
