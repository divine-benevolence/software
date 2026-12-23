---
title: Let a machine check
tease: "Quick hooks, continuous integration, releases, and short names for long commands."
dek: Rules that depend on people remembering them are not rules. Give the dull part to a machine that never gets bored.
hero: belt
quiz:
  - q: "Why run the checks on another machine when they pass on yours?"
    a: "Your machine has files you forgot to commit, packages you forgot to list and settings you forgot you made. A clean machine has only what is in the project."
  - q: "What should a hook before each commit do, and what not?"
    a: "Things that take a second or two: format, simple mistakes, keys. Tests that take minutes make people skip the hook."
  - q: "What is the difference between continuous delivery and continuous deployment?"
    a: "With delivery, every change is ready to go live and a person presses the button. With deployment, nobody presses anything."
ten: |
  At the airport everybody walks through the same gate. The pilot too. The gate does not think “I know her, she is nice”. It just checks, every time.

  A project can have such gates for changes. They are not there because we do not trust each other. They are there because everyone forgets things, mostly on Fridays.
try: "Make a list for leaving the house: keys, lunch, shoes, lights. Let someone else check it at the door for a week. What did they catch?"
src: [actions-docs, precommit-docs, prek, dora25, semrel, pypi-trusted, sha-pin]
---
“Did you run the tests?” is a question that should never be asked. **Continuous integration**, CI for short, is the habit of joining changes to main often, and letting a clean machine check every one.

## Three gates

**In the editor.** Format on save, underline what looks wrong. Costs nothing.

**Before the commit.** A hook that runs for a second or two.

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.17.8
    hooks:
      - id: ruff-check
        args: [--fix]
      - id: ruff-format
  - repo: https://github.com/Yelp/detect-secrets
    rev: v1.5.0
    hooks:
      - id: detect-secrets
```

`pre-commit` reads this file. So does **prek**, a faster newcomer. The Python project itself changed to prek in January 2026.

**On the server.** Everything, on a machine that has never seen your laptop.

```yaml
# .github/workflows/check.yml
name: Check
on: [push, pull_request]
permissions:
  contents: read            # the least it needs
jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@<commit fingerprint>    # the version it belongs to
      - uses: astral-sh/setup-uv@<commit fingerprint>
      - run: uv sync --frozen
      - run: uv run ruff check
      - run: uv run mypy src
      - run: uv run pytest -q
```

The fingerprints are not decoration. A version tag can be moved to other code by whoever controls that project, and in March 2026 [this happened](18_security_best_practices.md).

<div class="lab" data-lab="pipeline"></div>

Ten minutes is a good limit for the whole run. Above that, people start something else and forget what they were waiting for.

## Short names for long commands

A new colleague should need five commands, and find them in one place.

```bash
cat > Makefile <<'END'
.PHONY: setup check test
setup:   ## install everything
	@echo uv sync
check:   ## format, lint, types
	@echo "ruff check && mypy src"
test:    ## run the tests
	@echo pytest -q
help:
	@grep -E '^[a-z]+:.*##' Makefile | sed -E 's/:.*##/  /'
END
make help
make test
```
```text
setup   install everything
check   format, lint, types
test   run the tests
pytest -q
```

`make` is on nearly every machine and nobody loves it. `just` is a friendlier version. In Python projects, `nox` and `tox` also run the tests with several Python versions. Which one does not matter much. That the names are the same in CI and on your laptop does.

## Releases

A release is a promise, so let the machine make it the same way every time.

1. Someone changes the version number, by hand or from the commit messages.
2. CI builds the package or image **once**.
3. The same file goes to the test system and later to production. Never build again in between, or you test one thing and ship another.
4. CI writes down what was in it, and from which commit.

To publish on PyPI, use **trusted publishing**. PyPI then believes a short-lived proof from your CI, and there is no password left to steal.

## Machine learning adds two gates

Data gets [checked](19_data_engineering_basics.md) before training, and a new model is compared with the current one before it takes over. Training on every commit is usually too expensive. Do a tiny training run on each change and a full one at night.

## Does this help?

DORA has asked thousands of teams every year for over a decade. Small changes, joined often and checked by machines, keep coming with both faster and steadier delivery. Their 2025 report adds a warning: AI tools let teams produce more changes, and where the checks were weak, more things broke.
