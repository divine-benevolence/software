---
title: Package commands
tease: "The same job in uv, pip, conda, Poetry and npm, side by side."
dek: Find the job on the left and your tool at the top. Chapter 2 explains the ideas behind them.
quiz:
  - q: "How do you run a tool once without installing it into your project?"
    a: "`uvx ruff check`, or `pipx run`. In the JavaScript world, `npx`."
  - q: "pip says “externally managed environment”. What does it mean?"
    a: "You tried to install into the Python that belongs to your operating system. Make an environment for the project and install there."
ten: |
  In every country the plug looks different, but the electricity is the same. If you know what you want, light, you only need the right adapter.

  This page is a box of adapters.
try: "Ask three people how they make tea. The steps are the same and the words are different. Make a table like the one on this page."
src: [uv-docs, pip-docs, conda-docs, pep668, poetry-docs, npm-docs]
---
## Python projects

| Job | uv | pip and venv | Poetry | conda |
| --- | --- | --- | --- | --- |
| New project | `uv init` | write `pyproject.toml` | `poetry new app` | `conda create -n app python=3.14` |
| Add a package | `uv add pandas` | `pip install pandas`, then write it down | `poetry add pandas` | `conda install pandas` |
| Only for developers | `uv add --dev pytest` | a `dev` group | `poetry add -G dev pytest` | a second file |
| Lock | `uv lock` | `pip lock` (experimental) | `poetry lock` | `conda-lock` |
| Install exactly the lock | `uv sync --frozen` | `pip install -r requirements.txt` | `poetry sync` | `conda-lock install` |
| Update one package | `uv lock -P pandas` | `pip install -U pandas` | `poetry update pandas` | `conda update pandas` |
| Run something | `uv run python app.py` | activate, then `python app.py` | `poetry run python app.py` | `conda run -n app python app.py` |
| Why is this here? | `uv tree --invert --package six` | `pipdeptree -r -p six` | `poetry show --why six` | `conda repoquery whoneeds six` |
| Get a Python | `uv python install 3.14` | from python.org | uses what you have | part of the environment |

## Reading a rule

<div class="lab" data-lab="range"></div>

## One file, no project

A single script can carry its own list. This is the smallest way to send someone a program that works.

```bash
cat > hello.py <<'END'
# /// script
# requires-python = ">=3.11"
# dependencies = ["idna"]
# ///
import idna
print(idna.encode("bücher.example").decode())
END
uv run --quiet hello.py
```
```text
xn--bcher-kva.example
```

## Wait some days

```bash
uv init -q --bare --name umbrella
printf '\n[tool.uv]\nexclude-newer = "2026-03-15"\n' >> pyproject.toml
uv add -q pandas
uv tree -q
```
```text
umbrella v0.1.0
└── pandas v3.0.1
    ├── numpy v2.4.3
    └── python-dateutil v2.9.0.post0
        └── six v1.17.0
```

A date gives you the world as it was then, which is a fine way to revive an old project. A duration such as `"7 days"` works as a [cooldown](18_security_best_practices.md#parcels-from-strangers).

## PyTorch and CUDA

On Linux, `uv add torch` gives you wheels that bring their CUDA libraries along. You need only a driver. For another CUDA version or for CPU only, tell uv which index to use:

```toml
[[tool.uv.index]]
name = "torch-cpu"
url = "https://download.pytorch.org/whl/cpu"
explicit = true

[tool.uv.sources]
torch = { index = "torch-cpu" }
```

## Other worlds

| Job | JavaScript (npm) | Rust (cargo) | Linux (apt) | Mac (Homebrew) |
| --- | --- | --- | --- | --- |
| Add | `npm install lodash` | `cargo add serde` | `sudo apt install jq` | `brew install jq` |
| Exactly the lock | `npm ci` | `cargo build --locked` | – | `brew bundle` |
| Known holes | `npm audit` | `cargo audit` | `apt list --upgradable` | `brew outdated` |
| Run once | `npx cowsay hi` | – | – | – |

## When it does not work

- **“externally managed environment”.** You are outside an environment. Do not force it with `--break-system-packages`. Make an environment.
- **No matching distribution.** There is no wheel for your Python version or processor. The newest Python is often too new for a few weeks. Try one version older.
- **Two packages cannot agree.** Read the message from the bottom. Loosen your own rule first. If that fails, the two may have to live in separate environments.
- **It works in the terminal and not in the notebook.** The notebook uses another Python. Print `sys.executable` in both.
