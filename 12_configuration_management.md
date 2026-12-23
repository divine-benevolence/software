---
title: Take the settings out
tease: "What may change without changing the code, and who has the last word."
dek: The path to the file, the humidity line, the address of the service. Whatever differs from place to place does not belong in the program.
hero: drawers
quiz:
  - q: "Which of these is a setting: the database address, the formula for humidity, the page title?"
    a: "The database address, because it differs between your laptop and the server. The formula is part of the program. The title is too, unless you really run the program under several names."
  - q: "Why check all settings at the start?"
    a: "A mistake then costs a second. If a wrong output folder is noticed when the result is saved, it costs the whole night."
  - q: "What is wrong with if ENV == 'production' spread over the code?"
    a: "Your tests never run the lines that production runs. Make one setting for each thing that differs, and give it a value in each place."
ten: |
  A toy car has a switch underneath: slow or fast. You do not open the car and change wires to make it fast. The people who built it thought about what you might want to change, and put a switch there.

  Programs need switches too, on the outside, with names. And a good program says at once when a switch is in a silly place, before it drives into the wall.
try: "Find a machine at home, like a washing machine. Which things can you set and which are fixed? Is there a setting nobody ever uses?"
src: [twelve, pydset, hydra-docs, fowler-flags]
---
`/Users/me/Desktop/rain.csv` is correct on exactly one computer. The number that decides about umbrellas is hidden in the middle of a formula. Both are **settings**, and they are welded in.

A useful question decides what a setting is: **does it differ between two places where the same code runs?** If yes, take it out. If no, leave it in the code, where it is easier to find.

## Who has the last word

A setting can come from several places. The usual order is: the command line beats the environment, the environment beats a file, a file beats the default in the code. The closer to the person running it, the stronger.

<div class="lab" data-lab="stack"></div>

## Settings with a shape

Read them all in one place, give them types, and refuse nonsense before any work starts.

```python
import os
from pathlib import Path
from pydantic import Field, ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="UMBRELLA_")
    rain_file: Path = Path("data/rain.csv")
    line: float = Field(80, ge=0, le=100, description="humidity in percent")
    timeout_s: float = Field(5, gt=0)

os.environ["UMBRELLA_LINE"] = "70"
print(Settings())
os.environ["UMBRELLA_LINE"] = "700"
try:
    Settings()
except ValidationError as e:
    print(e.errors()[0]["loc"], e.errors()[0]["msg"])
```
```text
rain_file=PosixPath('data/rain.csv') line=70.0 timeout_s=5.0
('line',) Input should be less than or equal to 100
```

Now the program has a single list of everything that can be changed, with units and limits. Pass this object to the functions that need it. A function that reads the environment by itself has a hidden input, and hidden inputs make [tests](04_testing_for_ml_software.md) hard.

**Keys are not ordinary settings.** They never go in a file that Git sees. [Chapter 9](18_security_best_practices.md) says where they go.

## Experiments have many settings

A training run may have eighty. Two habits help more than any tool.

- **Save the final settings with the result**, after all overrides. “config.yaml plus what I typed” cannot be repeated.
- **Change one thing per run**, or use a sweep that records what it changed.

Hydra builds large settings from small files and can override any value on the command line, such as `line=70 model=tree`. It is good at sweeps. It also adds a language of its own, so for a service with ten settings it is too much. Its last release line, 1.3, is old but still widely used.

## Flags

A **feature flag** is a setting that turns a part of the program on or off, often while it runs. It lets you release code that is not yet visible, show it to a few people, and switch it off in seconds.

<div class="lab" data-lab="flags"></div>

Old flags are the ones that hurt. Nobody remembers what happens if they are turned, and everybody is afraid to remove them.
