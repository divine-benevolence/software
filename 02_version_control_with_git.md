---
title: Remember every version
tease: "Git: snapshots, branches, and how to get out of trouble."
dek: Git is a memory. It keeps every state your project was ever in, and lets you try something without risking what works.
hero: snapshots
quiz:
  - q: "What is a branch, physically?"
    a: "A small file with the name of one commit in it. Making a branch copies nothing, so make as many as you like."
  - q: "A bad change is on main and others have already pulled it. Reset or revert?"
    a: "Revert. It adds a new commit that undoes the bad one, so everybody’s history still fits together. Reset would remove a commit that other people have."
  - q: "You pushed a key by accident and deleted it in the next commit. Are you safe?"
    a: "No. The old commit still has it, and so has everyone who fetched it. Change the key first, then clean up."
ten: |
  When you draw a picture on paper and rub something out, it is gone. Git is like a camera next to your drawing. Every time you like what you see, you press the button. Later you can look at any photo and say: I want it to be like that again.

  You can even make a copy of the drawing and try a wild idea on it. If the idea is good, you add it to the real one. If not, you throw the copy away and nothing happened.
try: "Build something from bricks and take a photo after every five bricks. Then ask a friend to change one brick while you are out of the room. Can you find the brick with your photos?"
src: [progit, git-docs, git3, trunk, cbeams, gitlfs]
---
Our script has been called `umbrella.py`, `umbrella_new.py` and `umbrella_new_FINAL2.py`. Everyone has done this. It is version control done by hand, and it fails at the moment you need it, because the names do not say what changed.

## Three places

A file in a Git project can be in three places. The **working folder** is what you see and edit. The **staging area** is a tray where you lay out what the next snapshot will contain. The **history** is the row of snapshots, called **commits**.

```bash
git init -q
echo 'line = 80' > umbrella.py
git status --short
git add umbrella.py
git commit -q -m "Say umbrella above 80 percent humidity"
echo 'line = 75' > umbrella.py
git diff
```
```text
?? umbrella.py
diff --git a/umbrella.py b/umbrella.py
index d4d0fd6..7d36b4c 100644
--- a/umbrella.py
+++ b/umbrella.py
@@ -1 +1 @@
-line = 80
+line = 75
```

The tray looks like an extra step. It lets you change ten things in an afternoon and still record them as three commits that each make sense.

A commit holds the whole project, not only the difference. Git stores files that did not change once, so this costs little. Each commit also knows the one before it. Its name, such as `9c0e1f2`, is a fingerprint computed from its content and its past. Change anything and the name changes too.

## Branches are labels

<div class="lab" data-lab="commits"></div>

A **branch** is a movable label on a commit. `main` is an ordinary one that everybody agreed to treat with care.

To bring two lines of work together you can **merge** or **rebase**. A merge ties them with a new commit and leaves the past alone. A rebase writes your commits again on top of the others, so that the history reads like one straight story.

> Rebase what only you have. Merge what others have too.

## Commits worth having

Good commits are small and do one thing. The test is simple: can you describe it in one line without the word “and”?

The first line says what the change does. The text below says **why**, because the code already shows what.

```text
Ask for the humidity with a 5 second limit

The weather service hung on Sunday and the job was stuck
until Monday. If it is late we now use the last reading.
```

Nobody reads this today. Someone will read it in two years, at the exact line that puzzles them, by asking `git blame`. That person is often you.

## Keep branches short

A branch that lives for three weeks drifts away from main, and the day of the merge becomes a day of pain. Most teams now make small branches that live for a day or two, look at them together, and join them to main. This is called **trunk-based development**. Unfinished work can go in too, switched off by a [flag](12_configuration_management.md).

## What does not belong in Git

| Leave out | Because | Put it |
| --- | --- | --- |
| Data and model files | Every version stays for ever, and the project becomes huge | In storage, with a [version tool](19_data_engineering_basics.md) |
| Keys and passwords | History never forgets | In a [secret store](18_security_best_practices.md) |
| Installed packages, caches | They can be made again | Nowhere. List them in `.gitignore` |
| Notebook outputs | Pictures and numbers drown the real change | Remove them with `nbstripout` |

GitHub refuses single files above 100 MB. Long before that, the project is slow for everyone.

## Getting out of trouble

Git’s bad name comes from the moment something goes wrong. There are only a few such moments.

<div class="lab" data-lab="undo"></div>

What you have committed is very hard to lose. What you have not committed is very easy to lose. When you are unsure, commit first.

```bash
git init -q && echo a > notes && git add . && git commit -q -m "First"
git switch -q -c idea && echo b >> notes && git commit -q -am "A good idea"
git switch -q main && git branch -D idea
git reflog
git switch -q -c rescued HEAD@{1} && cat notes
```
```text
Deleted branch idea (was daca2fd).
57b3ea4 HEAD@{0}: checkout: moving from idea to main
daca2fd HEAD@{1}: commit: A good idea
57b3ea4 HEAD@{2}: checkout: moving from main to idea
57b3ea4 HEAD@{3}: commit (initial): First
a
b
```

The **reflog** is Git’s diary of where you have been. The branch was deleted. The commit was still there.

## What is changing

Git 3.0 has no date yet. When it comes, new projects will use SHA-256 for fingerprints instead of SHA-1, and a faster way of storing branches. Projects you have now will keep working.
