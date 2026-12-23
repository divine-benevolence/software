---
title: The editor
tease: "A small setup that knows your project, and the keys worth learning."
dek: An editor should format on save, point at mistakes, run your tests and let you stop inside a running program. The rest is taste.
quiz:
  - q: "Which editor settings belong in the project and which in your own?"
    a: "In the project: formatter, linter, test command, because everyone needs the same. In your own: theme, font, keys. Nobody else wants them."
  - q: "The editor underlines import pandas although the program runs. Why?"
    a: "It looks in another Python. Choose the interpreter in .venv for this folder."
ten: |
  A carpenter knows where every tool hangs and takes it without looking. That is worth more than having the most expensive hammer.

  Learn five moves with your keyboard so well that your fingers do them alone. Then you can keep thinking about what you are building.
try: "Hide your mouse for ten minutes and try to do everything with keys. Write down the three things that were hardest. Look up their shortcuts."
src: [vscode-docs, ruff-docs, editorconfig, neovim, devcontainer]
---
The examples are for **VS Code**, because most readers use it. Cursor, Windsurf and other relatives read the same files. PyCharm, Zed and Neovim do all of this too.

## Settings that belong to the project

Put these in the repository, and every colleague gets them.

```json
// .vscode/settings.json
{
  "python.defaultInterpreterPath": ".venv/bin/python",
  "editor.formatOnSave": true,
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.codeActionsOnSave": { "source.organizeImports": "explicit" }
  },
  "python.testing.pytestEnabled": true,
  "files.exclude": { "**/__pycache__": true, ".venv": true }
}
```

```json
// .vscode/extensions.json
{ "recommendations": ["ms-python.python", "charliermarsh.ruff", "ms-vscode-remote.remote-ssh"] }
```

Those three extensions are enough to begin: Python, Ruff, and Remote SSH. An extension is a program with your rights, so treat each one like [a parcel](18_security_best_practices.md#parcels-from-strangers).

## Stopping inside the program

Click left of a line number to set a red dot, then press F5. The program stops there, and you can look at every variable. With a right click you can add a condition, such as `humidity is None`, and stop only in the one case out of a thousand.

<div class="lab" data-lab="stopat"></div>

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    { "name": "Umbrella for Oslo", "type": "debugpy", "request": "launch",
      "module": "umbrella", "args": ["Oslo"], "justMyCode": true },
    { "name": "Look into a running one", "type": "debugpy", "request": "attach",
      "connect": { "host": "localhost", "port": 5678 } }
  ]
}
```

Set `justMyCode` to `false` when you suspect a library.

## Keys worth learning

| To do | Windows, Linux | Mac |
| --- | --- | --- |
| Do anything by name | Ctrl-Shift-P | ⌘⇧P |
| Open a file by a few letters | Ctrl-P | ⌘P |
| Search in all files | Ctrl-Shift-F | ⌘⇧F |
| Go to where this is defined | F12 | F12 |
| Who uses this? | Shift-F12 | ⇧F12 |
| Rename everywhere | F2 | F2 |
| Change several places at once | Ctrl-D, again and again | ⌘D |
| Back to where I was | Alt-Left (Linux: Ctrl-Alt-Minus) | ⌃- |
| Terminal | Ctrl-` | ⌃` |

Learn one a day. F12 and F2 will change how you read code.

## Working on another machine

With Remote SSH the window is on your laptop, and files, terminal and debugger are on the GPU machine. Use the name from your [SSH settings](appendix_b_unix_and_shell.md#another-machine). Start long training in `tmux`, not in the editor’s terminal, because it ends with the connection.

A **dev container** goes one step further and describes the whole machine in `.devcontainer/devcontainer.json`. New colleagues open the folder and have everything. It is also a good [closed room](coding_agents.md#keep-the-workshop-safe) for an agent.

## Large folders

If the editor becomes slow, it is watching your data. Exclude those folders from watching and search:

```json
{ "files.watcherExclude": { "**/data/**": true, "**/runs/**": true },
  "search.exclude": { "**/data": true, "**/runs": true } }
```
