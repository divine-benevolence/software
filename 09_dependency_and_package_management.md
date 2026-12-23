---
title: Pin what it leans on
tease: "Environments, version ranges and lock files."
dek: Nine lines of yours stand on more than a million lines written by other people. Write down exactly which ones.
hero: lock
quiz:
  - q: "What is the difference between pyproject.toml and uv.lock?"
    a: "The first is a wish: “pandas, 3 or newer”. People write it. The second is a receipt: every package, exact version and fingerprint. A tool writes it. Commit both."
  - q: "You publish a library. Should its dependencies be pinned to one exact version?"
    a: "No. Its users have other packages with their own wishes, and an exact pin makes them impossible to combine. Give the range you support. Pin exactly in applications, through the lock file."
  - q: "Why not install everything into the system’s Python?"
    a: "Two projects may need different versions, and the operating system uses that Python itself. One folder per project avoids both."
ten: |
  You bake a cake and it is great. You write in your book: flour, eggs, chocolate. Next year you bake it again and it tastes strange. The shop changed the chocolate, and you did not write down which one you used.

  A lock file is a very fussy shopping list. Not “chocolate” but “this chocolate, from this maker, this size”. With the fussy list, your friend in another town can bake exactly the same cake.
try: "Write down how to make your favourite sandwich, using only words like “bread” and “cheese”. Give it to someone else and see what you get. Then write the fussy version."
src: [uv-docs, pep621, pep751, pep668, pysurvey, astral-openai, py315, semver]
---
A year ago the script worked. Today it stops inside pandas. You changed nothing, and that is the point: something else changed, and nothing in your project said so.

## Three ideas

An **environment** is a folder with its own Python and its own packages. One project, one environment. Then two projects can disagree in peace.

A **requirement** is a wish. “pandas, version 3 or newer.”

A **lock file** is a receipt. It names every package that was really installed, also those you never asked for, with a fingerprint of each file.

## In practice

Several tools do this. We use **uv** here because it does all of it, including Python itself, and is fast. In the Python Developers Survey of 2026, 39% of people used it. Poetry, PDM and Hatch follow the same standard file.

```bash
uv init -q --bare --name umbrella
uv add -q "pandas>=3" "requests>=2.32"
cat pyproject.toml
uv tree --quiet --depth 1
grep -c '^name' uv.lock
```
```text
[project]
name = "umbrella"
version = "0.1.0"
requires-python = ">=3.13"
dependencies = [
    "pandas>=3",
    "requests>=2.32",
]
umbrella v0.1.0
├── pandas v3.1.2
└── requests v2.34.2
10
```

You asked for two packages. The lock file holds ten entries, one of them your own project. Someone else types two words, `uv sync`, and gets the same ten.

<div class="callout note" markdown="1">
**Who owns the tools?** Astral, the company behind uv and Ruff, announced in March 2026 that it is joining OpenAI, and that the tools stay open source. The project file they read is a common standard (PEP 621), and there is now a common lock format too (PEP 751, `pylock.toml`). So you can change tools later without changing the project.
</div>

## Why “install” is a puzzle

Every package has wishes of its own. The installer looks for one version of each that makes everyone happy.

<div class="lab" data-lab="solver"></div>

This is why the same command gives different results on different days, without any error. A lock file moves that decision from “whenever someone installs” to “when you choose to”.

## Reading a version number

`3.1.2` means major, minor, patch. The idea, called **semantic versioning**, is that a new major number may break your code and the others should not. It is a promise by people, not a law of nature. Many packages do not follow it strictly, and a repaired bug can break a program that relied on the bug.

| You write | You accept | Good for |
| --- | --- | --- |
| `pandas>=3` | 3.0 and everything after | Most projects, with a lock file |
| `pandas>=3,<4` | Any 3 | When you know 4 will break you |
| `pandas~=3.1.0` | 3.1.0, 3.1.1, … not 3.2 | A package that breaks often |
| `pandas==3.1.2` | Only this one | The lock file’s job, not yours |

## Update on purpose

A lock file that is never touched becomes a museum, and one day you must jump five years at once. Update in small steps: once a week or month, let a machine open a change with new versions, let the [tests](04_testing_for_ml_software.md) run, look, accept. Dependabot and Renovate do this. Let new versions rest for some days first. [Chapter 9](18_security_best_practices.md) shows why.

## When Python packages are not enough

Some projects need things that are not Python: a compiler, CUDA, video tools. Wheels on PyPI now include most of what machine learning needs, so try that first. If it does not work, **conda** packages cover the rest. Pixi uses the same packages and adds a lock file. The last resort always works: [a container](11_containerization_and_reproducibility.md).

One warning. Do not mix conda and pip in one environment by hand, back and forth. Neither knows what the other did.

The [package cookbook](appendix_a_package_management.md) has the commands for each tool side by side.
