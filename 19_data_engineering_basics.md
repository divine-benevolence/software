---
title: Look after the data
tease: "Storing, checking, moving and repeating, without quiet mistakes."
dek: Code that breaks tells you. Data that breaks just goes on. So data needs guards of its own.
hero: stages
quiz:
  - q: "A nightly job failed half way and you run it again. What must be true for that to be safe?"
    a: "It must be idempotent: running it twice leaves the same result as running it once. Replace the whole day’s part instead of adding rows to it."
  - q: "Why keep the raw data when you have the clean version?"
    a: "Because one day you find a mistake in the cleaning. With the raw copy you can do it again. Without it, the mistake is permanent."
  - q: "You train on data from January to June and test on random rows from the same months. What is the problem?"
    a: "Neighbouring days look alike, so the test is too easy. The model will be used on days after the last training day. Test on July."
ten: |
  You collect stamps. Every week a friend brings you some, and you put them straight into the album. One day you see that some are torn, some are double, and three are stickers.

  So you make a rule: first they go on a plate. You look. Torn ones go in a box, with a note. Only the good ones go in the album. And you keep the envelope they came in, in case you got something wrong.
try: "Take ten coins or buttons and write down three rules for “good” ones. Ask a friend to sort by your rules only. Did something get through that you do not like? What rule was missing?"
src: [pandera-docs, parquet-docs, duckdb-docs, polars-docs, kleppmann, dvc-docs, leak, measured]
---
## Three shelves

Keep data at three stages, and never write back into an earlier one.

1. **Raw.** Exactly as it came, with the date. Never edited.
2. **Checked.** Rules applied, names and units translated, bad rows moved aside.
3. **Ready.** The columns the model or the report wants.

You can throw away the second and third shelf at any time and make them again.

## Rules as code

<div class="lab" data-lab="rules"></div>

```python
import pandas as pd
import pandera.pandas as pa

schema = pa.DataFrameSchema({
    "city": pa.Column(str, pa.Check.isin(["Oslo", "Bergen"])),
    "humidity": pa.Column(float, pa.Check.in_range(1, 100)),
}, unique=["day", "city"])

df = pd.DataFrame({
    "day": ["03-01", "03-01", "03-02", "03-02", "03-02"],
    "city": ["Oslo", "Bergen", "Oslo", "Bergen", "Bergen"],
    "humidity": [71, 94, 0.83, 940, 91]})
try:
    schema.validate(df, lazy=True)
except pa.errors.SchemaErrors as e:
    bad = e.failure_cases
    for row, check in sorted({(int(i), c) for i, c in zip(bad["index"], bad["check"])}):
        print("row", row, "breaks", check)
```
```text
row 2 breaks in_range(1, 100)
row 3 breaks in_range(1, 100)
row 3 breaks multiple_fields_uniqueness
row 4 breaks multiple_fields_uniqueness
```

`lazy=True` collects all complaints instead of stopping at the first. Move the bad rows to a side table and count them. Three odd rows are a Tuesday. Three thousand are a broken sensor, and then the job should stop.

The most useful rule is about the whole table: **how many rows came today, compared with last week?** Missing data makes no noise at all.

## Rows or columns

<div class="lab" data-lab="columns"></div>

CSV has no types. Is `007` a number? Is `NA` missing, or Namibia? Every reader guesses. **Parquet** stores types and is much smaller. A test table with two million readings took 64 MB as CSV and 4.8 MB as Parquet here, and reading one column took 14 ms instead of 63.

```python
import io
import pandas as pd
text = "station,country,code\n17,NA,007\n18,NO,012\n"
df = pd.read_csv(io.StringIO(text))
print(df.to_string(index=False))
```
```text
 station country  code
      17     NaN     7
      18      NO    12
```

Namibia is gone and agent 007 is number 7. Nothing complained.

**Which tool?** pandas for a table that fits in memory. **Polars** or **DuckDB** when it is large or slow. They look at the whole question first and read only what they need. A database when many people change single records. A cluster such as Spark when one large machine is truly not enough, which is rarer than it used to be.

## Moving it every night

A **pipeline** is a list of steps with arrows. Three properties make it calm to live with.

- **It can be repeated.** Each run replaces its own part, for example one day. Running twice does no harm.
- **It can catch up.** The date is an input, not `today()`. Then you can compute last March again.
- **It stops at the check.** A step that failed its rules does not hand on its result.

For one job, `cron` is enough. When jobs depend on each other and need retries and a history, use an orchestrator: **Airflow** is the most common, **Dagster** and **Prefect** are friendlier to begin with.

## Which data made this model?

Give every version of a data set a name that never changes its meaning: a dated folder that nobody edits, or a tool such as DVC, which stores a fingerprint in Git and the files elsewhere. Write that name into the model’s record.

## The quiet mistake

**Leakage** means that the training data contains something the model will not have when it is used. The file has a column “umbrellas sold that day”. It predicts rain wonderfully, and it is not known in the morning.

Kapoor and Narayanan collected cases from 17 fields of science in which leakage had led to conclusions that were too good, affecting 294 papers. Ask about each column: **at the moment of the forecast, would I know this?** And split by time, or by person or station, whenever neighbours are alike.
