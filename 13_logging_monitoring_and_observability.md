---
title: See inside
tease: "Logs, metrics, traces, alarms, and how reliable is reliable enough."
dek: The program now runs where you cannot see it. Build the windows before you need to look through them.
hero: three
quiz:
  - q: "The average response time looks fine and users complain. What do you look at?"
    a: "The slow end: p95 and p99, and split by city, version or customer. An average hides a group that is having a terrible time."
  - q: "What makes an alarm a good alarm?"
    a: "Someone must do something now, and knows what. If the usual reaction is to look and go back to sleep, it should be a chart."
  - q: "Why not put the user’s name in a metric label?"
    a: "Every new label value makes a new series that is stored for months. A million users make a million series. And names are personal data. Put the request number in the log."
ten: |
  When you go to the doctor, she asks three things. Do you have a fever? That is a number. Where does it hurt? That is a place. What did you eat yesterday? That is a story.

  A program that is far away needs to be able to answer the same three questions. It cannot say “ouch”, so you have to build the thermometer in before it gets ill.
try: "Keep a tiny diary for one day: each time you change what you are doing, write the time and one word. In the evening, find where the time went. Did you guess right?"
src: [sre, otel-docs, structlog-docs, prom-docs, dapper, otel-status]
---
## Three questions, three tools

**Metrics** are numbers over time: requests, errors, seconds. They are cheap and tell you *that* something is wrong. **Traces** follow one request through all its steps and tell you *where*. **Logs** record single events with all their details and tell you *what*.

## Logs a machine can search

`print("fetched data for station", n, "slowly")` can be read by a person who is looking at that moment. At night, with ten thousand lines a minute, you need fields.

```python
import structlog
structlog.configure(processors=[
    structlog.contextvars.merge_contextvars,
    structlog.processors.add_log_level,
    structlog.processors.JSONRenderer(sort_keys=True)])
log = structlog.get_logger()

structlog.contextvars.bind_contextvars(request="8f2a", version="2026-12-01")
log.info("station_read", station=17, ms=412)
log.warning("station_silent", station=17, tries=2, used="last reading")
```
```text
{"event": "station_read", "level": "info", "ms": 412, "request": "8f2a", "station": 17, "version": "2026-12-01"}
{"event": "station_silent", "level": "warning", "request": "8f2a", "station": 17, "tries": 2, "used": "last reading", "version": "2026-12-01"}
```

The event has a fixed name and the rest are fields. Now you can ask: how often was each station silent last week? The request number appears on every line by itself, so all lines of one request can be found together.

What not to log: keys, passwords, whole requests with personal data. Logs are copied to many places and live long.

**Levels** are for the reader. *Error*: someone should look. *Warning*: odd, and handled. *Info*: the normal story. *Debug*: off, until you need it.

## The average is nobody

<div class="lab" data-lab="percent"></div>

Four numbers describe the health of almost any service: how many requests come, how many fail, how long they take, and how full the machine is. Google calls them the four golden signals. Start there.

## Follow one request

<div class="lab" data-lab="waterfall"></div>

```python
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter

memory, provider = InMemorySpanExporter(), TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(memory))
tracer = provider.get_tracer("umbrella")

with tracer.start_as_current_span("forecast"):
    with tracer.start_as_current_span("fetch") as span:
        span.set_attribute("station", 17)
    with tracer.start_as_current_span("decide"):
        pass

for s in memory.get_finished_spans():
    print(s.name, dict(s.attributes), "inside another span" if s.parent else "the outermost")
```
```text
fetch {'station': 17} inside another span
decide {} inside another span
forecast {} the outermost
```

**OpenTelemetry** is the common language for all three. You put it in the code once and can change the tool that receives the data. For popular libraries it adds the spans by itself.

## How good is good enough?

“Always” is not a target. It costs endlessly, and users cannot tell the difference, because their own phone network fails more often. Write down a **service objective**: 99.9% of forecasts are answered in under 300 ms, counted over 30 days.

<div class="lab" data-lab="budget"></div>

What is left over is an **error budget**. As long as there is some, take risks and release. When it is gone, repair. The argument between “faster” and “safer” becomes a look at a number.

## Alarms

Wake people for what users feel, not for its causes. “Forecasts fail” is an alarm. “CPU at 90%” is a chart, because perhaps nobody suffers. Every alarm links to a page that says what to check first. Any alarm that rang three times and needed nothing is removed.

## A model needs one more window

A service can answer quickly, without errors, and be wrong every time. For that you must watch what goes in and what comes out. [Chapter 18](20_ml_system_design.md) continues there.
