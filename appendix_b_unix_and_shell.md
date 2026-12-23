---
title: Shell and SSH
tease: "Pipes, files, processes, remote machines, and scripts that stop when they should."
dek: Small programs, each good at one thing, joined by a pipe. Fifty years old, and still the quickest way to ask a question of a pile of text.
quiz:
  - q: "What does set -euo pipefail do at the top of a script?"
    a: "It stops at the first command that fails, stops when a variable was never set, and treats a pipe as failed if any part of it failed. Without it, a script walks on after an error."
  - q: "You start training over SSH and close the laptop. What happens?"
    a: "The training usually dies with the connection. Start it inside tmux, or as a job of the cluster’s scheduler."
  - q: "Why quote \"$name\"?"
    a: "Because file names can have spaces. Without quotes, “my data.csv” becomes two words, and rm would look for two files."
ten: |
  Think of a line of friends passing buckets. The first fills the bucket, the second takes out the leaves, the third counts the fish. Nobody has to know what the others do. If you want something else, you change one friend.

  The little line &#124; between two commands is one friend handing the bucket to the next.
try: "Play it with paper: one person writes ten animals, the next crosses out all without an E, the next sorts them, the last reads out the first three."
src: [gnu-core, bashfaq, ssh-man, tmux-gh, ripgrep, shellcheck, slurm]
---
<div class="lab" data-lab="pipe"></div>

## The ones you will use daily

| Question | Command |
| --- | --- |
| Where am I, what is here? | `pwd`, `ls -lah` |
| Find a word in all files | `rg "humidity"`, or `grep -rn "humidity" .` |
| Find a file by name | `fd rain`, or `find . -name "*rain*"` |
| Look at the end while it grows | `tail -f app.log` |
| What fills the disk? | <code>du -sh * &#124; sort -h</code> |
| What is running? | `ps aux`, or `htop` |
| Who is using this port? | `ss -ltnp` on Linux, `lsof -i :8000` |
| Stop it kindly, then firmly | `kill 4711`, then `kill -9 4711` |
| Ask JSON a question | <code>curl -s … &#124; jq '.now.humidity'</code> |
| What did I type last week? | Ctrl-R and a few letters |

`man` explains each one. `tldr tar` shows the five uses you want.

## Where the output goes

Every program has two outputs, one for results and one for complaints. You can send them to different places.

```bash
ls umbrella.py nothing.py > found.txt 2> trouble.txt
touch umbrella.py
ls umbrella.py nothing.py > found.txt 2> trouble.txt
echo "found: $(cat found.txt)"
wc -l < trouble.txt
```
```text
found: umbrella.py
1
```

## A script that stops when it should

```bash
cat > careless.sh <<'END'
cd /data/old_run
echo "deleting everything in $PWD"
END
cat > careful.sh <<'END'
#!/usr/bin/env bash
set -euo pipefail
target="${1:?give me a folder}"
cd "$target"
echo "deleting everything in $PWD"
END
echo "--- careless"; bash careless.sh
echo "--- careful";  bash careful.sh /data/old_run
echo "--- no folder"; bash careful.sh
```
```text
--- careless
careless.sh: line 1: cd: /data/old_run: No such file or directory
deleting everything in ~/umbrella
--- careful
careful.sh: line 4: cd: /data/old_run: No such file or directory
--- no folder
careful.sh: line 3: 1: give me a folder
```

The careless script failed to change folder and went on, in the wrong place. Imagine a real `rm -rf` in that line. Run **ShellCheck** over every script. When a script grows beyond a page, or needs a list of lists, write it in Python.

## Another machine

Make a key once, and give each machine a short name.

```text
# ~/.ssh/config
Host gpu
    HostName gpu-04.example.org
    User you
    IdentityFile ~/.ssh/id_ed25519
    ServerAliveInterval 30

Host inside
    HostName 10.0.0.12
    ProxyJump gpu
```

| Job | Command |
| --- | --- |
| Make a key | `ssh-keygen -t ed25519`, with a passphrase |
| Put it on the machine | `ssh-copy-id gpu` |
| Go there | `ssh gpu` |
| Copy, only what changed | `rsync -avP data/ gpu:data/`, first with `--dry-run` |
| See its web page on your laptop | `ssh -L 8888:localhost:8888 gpu` |
| Keep working when you leave | `tmux new -s train`, leave with Ctrl-B D, return with `tmux attach -t train` |

The private key never leaves your machine. Avoid `ForwardAgent`, because whoever controls the other machine can use your keys while you are connected. `ProxyJump` does the job without that.

## On a cluster

You do not start programs, you ask for a place.

```text
#!/bin/bash
#SBATCH --job-name=umbrella
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=04:00:00
#SBATCH --output=logs/%x-%j.out
set -euo pipefail
srun uv run python train.py --resume
```

`sbatch job.sh` sends it, `squeue --me` shows the line, `scancel 4711` stops it. Ask for a little more time than you need, not ten times more. Short jobs find a gap sooner. And let training save its state regularly, because every job is stopped some day.
