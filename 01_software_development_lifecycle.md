---
title: Plan less at once
tease: "Small steps, honest guesses, and what “done” means."
dek: Nobody knows at the beginning what the finished thing should be. So arrange the work so that you find out early and cheaply.
hero: batch
quiz:
  - q: "Everyone in the team is busy and nothing gets finished. What do you change?"
    a: "Allow fewer open tasks. Someone who has nothing to start helps to finish something. It feels slower and it is faster."
  - q: "Your manager wants a date for a research project. What can you honestly give?"
    a: "A date for the next decision: “in two weeks we know whether humidity alone is good enough”. And a range for the rest, which gets narrower as you learn."
  - q: "What is technical debt, and is it bad?"
    a: "A shortcut that makes every later change a little slower. Taken on purpose, written down and paid back, it is a tool. Taken without noticing, it only grows."
ten: |
  You want to build a huge tree house. You could draw plans all summer. In September you start, it rains, and you find out that the branch does not hold.

  Or you nail up one board on the first day and sit on it. Is this a good place? Can we climb up here? On day two you add another. In August you may have a different tree house from the one you dreamed of, but you are sitting in it.
try: "Before you do your next three tasks, guess how many minutes each will take and write it down. Then measure. Are you always wrong in the same direction?"
src: [little, flyvbjerg, crispdm, dora25, shapeup, brooks, agile]
---
## Finish, then start

The picture shows four jobs of four days. Doing them together or one after the other takes the same sixteen days. One after the other, the first is in use on day 4, and the average job is done on day 10<!--n:(4+8+12+16)/4=10--> instead of 14 or 15<!--n:(13+14+15+16)/4=14.5-->. And you learn something from the first before you do the second.

<div class="lab" data-lab="wip"></div>

## Small slices

Cut work so that each piece can be used by someone. Not “first the database, then the logic, then the page”, because nothing works until the end. Instead: “the forecast for one city, on an ugly page”. Then a second city. Then a nicer page.

A good task fits in a day or two and has a clear end. When it is too large to imagine the end, the first task is to find out more.

## Research is different, but not that different

An experiment can fail and still be done, because its result is knowledge. So plan questions, not features:

1. **Question.** Is humidity alone good enough?
2. **How we will know.** At least 75 of 100 days right on last autumn, and better than always saying “no”.
3. **How long we give it.** Three days.
4. **What we do then.** If yes, build the page. If no, try pressure.

Write number 2 **before** you look at results. Afterwards every result seems to be a reason to go on.

CRISP-DM, a process from the year 2000, already said that data projects run in circles: understanding the problem, understanding the data, preparing, modelling, judging, using, and back. It has aged well.

## Guessing

<div class="lab" data-lab="guess"></div>

This is not only a drawing. A study of 5,392 IT projects found a long tail: most were a little over budget, and 18% were over by more than half, some by several times. A buffer of 20% covers the ordinary bad luck. It does not cover the tail. Small projects that can be stopped do.

So give ranges, say what they depend on, and correct them every week. And if a date is fixed, leave the scope open.

## What “done” means

Agree on it once, and write it down. For example:

- It works for a real user, not only in the demo.
- A second person has [looked at it](15_code_review_and_collaboration.md).
- The [checks](10_build_systems_and_automation.md) are green, with a test for the new thing.
- Someone can tell from [outside](13_logging_monitoring_and_observability.md) whether it works.
- What we left out is written in an issue.

“It works on my machine” is a good moment for coffee, and it is about half way.

## Methods

Scrum works in fixed rounds of one to four weeks. Kanban limits the open tasks and lets work flow. Shape Up works in six-week bets. Teams succeed and fail with each. They all try to give you the same three things: something real in front of users often, few things open at once, and a regular moment to ask what should change. If a meeting gives you none of these, drop it.

## Debt

Sometimes the quick way is right. Then say so, in the code and in an issue: what is wrong, why we did it, what will make it hurt. Look at the list every few weeks and repair what is in your way now. Pieces nobody touches can stay ugly.

Adding people late helps less than you hope. They need time to learn, and the ones who know must teach them. Fred Brooks wrote that down in 1975, and it is still true.
