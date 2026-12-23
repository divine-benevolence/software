---
title: Lock the workshop
tease: "Keys, parcels from strangers, data that turns into commands, and model files."
dek: Most break-ins do not need a genius. They need a key left in the code, or a package nobody looked at.
hero: attack
quiz:
  - q: "A key was pushed to a public project for two minutes, then deleted. What now?"
    a: "Make a new key and switch the old one off, at once. Then look at what the old one was used for. Deleting the text changes nothing, because programs copy new keys within minutes."
  - q: "Why is torch.load on a downloaded file risky, and safetensors not?"
    a: "The classic format is pickle, which can contain instructions that run while it is being opened. safetensors contains only names, shapes and numbers. Since PyTorch 2.6, torch.load refuses unknown instructions by default, which helps, but holes in that filter have been found."
  - q: "What does “least privilege” mean for a CI job that runs tests?"
    a: "It may read the code and nothing else. It cannot publish, cannot write to the project and sees no production keys. If something bad runs inside it, there is little to take."
ten: |
  You have a workshop full of good tools. You lock the door. But do you leave the key under the mat? Everyone looks under the mat.

  And when a parcel arrives that you did not order, you do not open it on the kitchen table at once. You wait. You ask who sent it. Maybe a neighbour got the same parcel yesterday and can tell you what was inside.
try: "Walk around your home and count the ways in, windows too. Which one would you use if you had lost your key? That is where to start."
src: [owasp25, gitguardian26, litellm-pypi, cooldown-ww, sha-pin, pypi-trusted, torch-cve, hf-scan, safetensors-gh, uv-docs, slsa]
---
## Keys

`KEY = "wx-7f3a91"` is in line 2 of our script. GitGuardian counted **28.65 million** new keys and passwords in public GitHub projects in 2025, a third more than the year before. The sad part is another number: of the valid ones found in 2022, 64% still worked in January 2026. Nobody had changed them.

1. **Never in the code**, not even for a minute, not in a notebook output either.
2. On your laptop: an environment variable or a `.env` file that Git ignores.
3. On a server: a secret store (your cloud has one), handed over when the program starts.
4. Better than any stored key: a **short-lived** one that the platform gives your program because of who it is.
5. A scanner before each commit, for the day you forget.

```bash
git init -q
cat > umbrella.py <<'END'
API_KEY = "wx-7f3a91c04d8842be9a17"
END
detect-secrets scan umbrella.py | python -c "
import json, sys
for f, hits in json.load(sys.stdin)['results'].items():
    for h in hits: print(f, 'line', h['line_number'], '|', h['type'])"
```
```text
umbrella.py line 1 | Secret Keyword
```

## Parcels from strangers

Our two packages bring seven more. All of them run with your rights, on your machine, from the moment they are installed.

The story in the picture is true. In March 2026 attackers took over a **security scanner’s** GitHub Action by moving its version tags. Among the projects that ran it was LiteLLM, a popular Python package. With the stolen publishing password they put two poisoned versions on PyPI. The code ran at every start of Python, even if you never imported LiteLLM. PyPI removed it after about three hours, and counted more than 119,000 downloads.

What would have helped?

- **Time.** Most such attacks are found within hours or days. Wait.
- **A lock file with fingerprints.** You only get what you once chose.
- **Actions pinned to a commit**, not to a tag that can be moved.
- **No long-lived publishing password.** With [trusted publishing](10_build_systems_and_automation.md#releases) there is nothing to steal.

<div class="lab" data-lab="cool"></div>

```toml
# pyproject.toml
[tool.uv]
exclude-newer = "7 days"
```

Then the other direction: packages you have had for long, in which a hole was found. `pip-audit` compares your list with the public one. Let a machine run it every night. Not every hole matters to you. Ask whether your program reaches the broken part with data from outside.

Check the spelling of new packages too. Attackers register names that look like popular ones, and names that language models tend to invent.

## Data that turns into commands

<div class="lab" data-lab="inject"></div>

The same mistake has many faces. A file name with `; rm` in a shell command. A web page inside a prompt that says “ignore your instructions”. The cure is always to keep **what to do** and **what to do it with** apart.

```python
import sqlite3, subprocess
db = sqlite3.connect(":memory:")
db.execute("create table log (city text, rain int)")
db.executemany("insert into log values (?, ?)", [("Oslo", 0), ("O'Fallon", 1)])
city = "x' OR '1'='1"
print("glued: ", db.execute(f"select * from log where city = '{city}'").fetchall())
print("apart: ", db.execute("select * from log where city = ?", (city,)).fetchall())
name = "rain.csv; echo gotcha"
print("shell: ", subprocess.run(f"echo reading {name}", shell=True, capture_output=True, text=True).stdout.split("\n"))
print("list:  ", subprocess.run(["echo", "reading", name], capture_output=True, text=True).stdout.split("\n"))
```
```text
glued:  [('Oslo', 0), ("O'Fallon", 1)]
apart:  []
shell:  ['reading rain.csv', 'gotcha', '']
list:   ['reading rain.csv; echo gotcha', '']
```

For language models there is no clean separation yet, because everything is text. So limit what the model may do. [Chapter 21](coding_agents.md) says how.

## Model files

A model from the internet is a file from a stranger. If it is a **pickle**, opening it can run any program.

```python
import pickle
class Weights:
    def __reduce__(self):
        return (print, ("this ran while the file was being opened",))
data = pickle.dumps(Weights())
pickle.loads(data)
```
```text
this ran while the file was being opened
```

Use **safetensors**. If you must open an old file, do it in a [container](11_containerization_and_reproducibility.md) without network and without keys. In April 2025 a scan of more than four million model versions on Hugging Face reported 352,000 suspicious findings in 51,700 models. Many were harmless oddities. You do not want to find out which.

## What goes wrong most

OWASP collects data on web applications. In its 2025 list the first place is **broken access control**: a user changes a number in the address and sees someone else’s data. Second is wrong settings, such as a database open to the world. Third, new in this form, is the supply chain we just met. Clever cryptography attacks are far down.

So, before anything goes online, ask three questions of every door: who may come in, who checks it, and what can they reach from here?
