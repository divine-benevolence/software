---
title: A second pair of eyes
tease: "What to look for, how to say it, and how to send a change people like to read."
dek: Review finds mistakes. Even more, it makes sure that at least two people understand every part.
hero: eyes
quiz:
  - q: "You receive a change of 1,400 lines. What do you do?"
    a: "Ask for it in pieces, kindly and at once. Offer to talk through it. Nobody reviews 1,400 lines well. They scroll and approve."
  - q: "The author did it differently from how you would, and it works. Do you ask for a change?"
    a: "No. Ask whether the code gets better overall by joining this change. If yes, approve. You may mention your idea and mark it as optional."
  - q: "After an outage, someone says “Kim should have been more careful”. What do you answer?"
    a: "Careful people make mistakes every day. Ask what made the mistake easy to make and hard to see, and change that."
ten: |
  You read your own story five times and it is perfect. Then your sister reads it and laughs, because you wrote “the hose ran over the field”.

  You could not see it, because your head knew what you meant. Another head does not know, so it sees what is really there. That is why two people look at everything important. And your sister should say it nicely, because next time you read hers.
try: "Swap a drawing or a story with a friend. Say one thing you like, ask one question, and suggest one change. Which was hardest?"
src: [smartbear, google-review, bacchelli, conventional, sre, agent-review]
---
Try it first. This change was sent to you.

<div class="lab" data-lab="spot"></div>

## What to look for, in this order

1. **Should this exist?** Does it solve the right problem? Everything below is wasted if not.
2. **Is it right?** The odd cases, the failures, two things at once.
3. **Is it safe?** Data from outside, keys, who may do what.
4. **Is there a test that would fail without it?**
5. **Will the next person understand it?**

Commas are not on the list. A formatter has already dealt with them. If you find yourself writing the same remark for the third time, make it a [check](10_build_systems_and_automation.md).

When Microsoft asked its people why they do reviews, finding defects came first. When researchers then looked at the actual comments, few were about deep bugs. What teams really got was shared knowledge, better solutions and someone else who knows the code.

## Small, please

A well-known study at Cisco, done by a maker of review tools, found that reviewers miss much more once a change has over 200 to 400 lines, or once they have been reading for more than an hour. At Google, half of all changes touch about 24 lines or fewer, and half are approved within four hours.

Small changes are read quickly, so they are not left waiting, so people send small changes. It works in the other direction too.

## Sending a change

```markdown
**What:** use the last reading when a station is silent
**Why:** station 17 stops for minutes, and the page shows an error (#41)
**How to check:** `make demo-silent`, or test_station.py
**Not sure about:** three misses, then we give up. Is that right for Bergen?
```

Read your own change first, on the review page. You will find something. Keep moving code and changing code in separate changes, because together they cannot be read.

## Writing comments

Talk about the code, not the person. Ask when you do not know. Say how much it matters.

| Instead of | Write |
| --- | --- |
| Why did you do this?? | What happens here if the station sends nothing? |
| This is wrong. | *Must fix:* with 80 on a line of 80 we now say umbrella. On purpose? |
| I would use a dict. | *Optional:* a dict would save the second loop. Fine either way. |
| (nothing) | Nice, this is much easier to follow than before. |

If three rounds of comments have not settled it, talk. Then write the result under the change, for those who were not there.

Answer within a working day. A change that waits blocks a person and grows old.

## When the author is a machine

Coding agents write more changes than people can read well. That moves the work to you, so be strict about the entry: small, with a reason, with a test, checked by the person who sends it. **Whoever sends it answers for it**, whatever wrote it.

Tools that review automatically are useful as a first pass. Do not let them be the last one. In a test with 192 changes that each repaired one real bug and quietly added a security hole, AI reviewers stopped a quarter.

## After something broke

Write down what happened, with times. Why did each step make sense to the person who did it? What made it hard to notice? What will we change, by whom, until when? No names as causes. If people fear the meeting, you will not hear what really happened, and it will happen again.
