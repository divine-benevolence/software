---
title: A model in production
tease: "Around the model: serving, comparing, releasing, watching, going back."
dek: The model is a small part of the machine. Most of what goes wrong is in the rest, and it goes wrong quietly.
hero: blackbox
quiz:
  - q: "Offline the new model is better. Online it is worse. Name two likely reasons."
    a: "The inputs are prepared differently in the two places. Or the test data came from what the old model chose to show, which is not what the new one will meet."
  - q: "The inputs have drifted. Should you retrain at once?"
    a: "First look why. A broken sensor also looks like drift, and retraining would teach the model the broken values. Repair the sensor."
  - q: "What do you need in order to go back to the old model in a minute?"
    a: "The old version still stored and still fitting the current inputs, a pointer that says which version is active, and someone who has tried it before."
ten: |
  You teach a parrot to say “rain!” when the sky is dark. It works well. You are proud and go away for a year.

  In that year someone paints the window blue. The parrot looks out, the sky is never dark, and it never says rain. It is not broken. It is doing exactly what it learned. Someone should have looked in now and then and asked: is it still right?
try: "Guess every morning whether it will rain and write it down. In the evening write what happened. After two weeks, count. Now you are watching a model in production."
src: [sculley, rules-ml, mlflow-docs, breck, psi-src, shadow, trackio-gh]
---
In 2015 a group at Google described what it costs to live with machine learning. Their drawing, above, became famous, because everyone recognised it. The learning code is the small box.

## Begin without a model

First rule of Google’s own list: **do not be afraid to launch without machine learning**. Our line, “above 77.5% take an umbrella”, is a start. It gives you the whole machine around it, and a score that a real model has to beat.

Then write one sentence about the use: *who does what differently because of this forecast, and what does a mistake cost?* It decides which [metric](https://divine-benevolence.github.io/metrics/) counts, how fast the answer must be, and whether you need a model at all.

## Now, or in advance?

| | Computed in advance | Computed on request |
| --- | --- | --- |
| Works when | You know the questions: one forecast per city per day | You do not: a text, a photo |
| If the model is down | Yesterday’s table still answers | Nothing answers |
| Cost | You also compute what nobody asks for | Machines must be ready for the busiest minute |

People jump to the second. If the first is possible, it is far easier to run.

## The same recipe in both places

The most common silent bug has a name: **training-serving skew**. In training, humidity was averaged over the day. In the service, someone took the last value. No error, just worse forecasts. Use one function for both, in one package. And log what the service really fed to the model, so that you can compare.

## Remember every run

For each training run keep the version of the code, the version of the data, the final settings, the scores and the resulting file. A table does it at first. **MLflow**, **Weights & Biases** and **Trackio** do it for a team.

A **registry** is a list of finished models. The service asks for a name, not a file:

```python
import logging, os, tempfile, warnings
warnings.filterwarnings("ignore"); logging.disable(logging.CRITICAL)
os.environ["MLFLOW_DISABLE_AGENT_HINT"] = "1"
from mlflow import MlflowClient
db = "sqlite:///" + tempfile.mkdtemp() + "/m.db"
client = MlflowClient(tracking_uri=db, registry_uri=db)
client.create_registered_model("umbrella")
for line in (80, 77.5):
    client.create_model_version("umbrella", source=f"/models/line-{line}", tags={"line": str(line)})

client.set_registered_model_alias("umbrella", "champion", "1")
print("serving version", client.get_model_version_by_alias("umbrella", "champion").version)
client.set_registered_model_alias("umbrella", "champion", "2")
print("serving version", client.get_model_version_by_alias("umbrella", "champion").version)
```
```text
serving version 1
serving version 2
```

Moving the name is the release. Moving it back is the way home. Older texts use MLflow’s “stages” for this. They have been discouraged since version 2.9.

## Let a few go first

Three careful ways to change a model, from safest to most telling.

- **Shadow.** The new model gets every request, and its answers are only written down.
- **Canary.** A small share of users really gets the new answers.
- **A/B test.** Two groups for long enough to measure what you care about, not only errors.

<div class="lab" data-lab="canary"></div>

In 2012 a trading firm, Knight Capital, put new software on its servers by hand and missed one. A setting that had been given a new meaning woke up old code there. It took about 45 minutes to stop, and the loss was 440 million dollars. Release by machine, to a few first, and know how to stop.

## The world moves

<div class="lab" data-lab="drift"></div>

Watch three things. **Inputs**: do they still look like the training data? **Outputs**: does it suddenly say “umbrella” every day? **Truth**: when the real answer arrives, was it right? Only the last one measures quality. The first two are early warnings, and they often ring for nothing.

Retrain when it helps, not because it is Monday. Every retrained model goes through the same gate as a new one: is it better than the current one, on recent data, in every group that matters?

## When the model is a language model

The same machine, with some parts larger. You do not own the model, so pin its version, because the maker will retire it. Prompts are code: keep them in Git, review them, test them. There is seldom one right answer, so you need a [set of examples and a way to judge](https://divine-benevolence.github.io/evals/). Cost and waiting time grow with the length of the text, as the [inference guide](https://divine-benevolence.github.io/inference/) explains.

## When it goes wrong

Decide now what the user gets when the model is late or silent: yesterday’s forecast, a simple rule, or an honest “we do not know today”. Try it once by switching the model off on a quiet afternoon.
