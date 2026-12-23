---
title: Doors for others
tease: "Requests, answers, checking what comes in, and changing without breaking."
dek: Once others call your program, its door becomes a promise. Make it small, make it clear, and be careful how you change it.
hero: door
quiz:
  - q: "Which changes to an answer are safe: adding a field, renaming one, changing a unit?"
    a: "Usually only the first. Renaming breaks callers loudly. Changing a unit is the worst, because nothing breaks and every number is wrong."
  - q: "Why must a POST that costs money carry a key made by the caller?"
    a: "Because the caller cannot tell a lost request from a lost answer, and will send it again. With the key the server recognises the second one and returns the first result."
  - q: "A model takes 40 seconds to answer. How should the API look?"
    a: "Answer at once with 202 and an address for the result, or stream the output while it is made. Connections that stay silent for 40 seconds are cut by something in between."
ten: |
  At a restaurant you do not walk into the kitchen. There is a menu. You say number 12, and number 12 comes. The cook may buy a new oven or stand on their head, and you will not notice.

  But if the cook secretly changes what number 12 is, everybody gets the wrong lunch. So if you want something new on the menu, give it a new number.
try: "Write a menu of five things others may ask you to do, with what they must tell you for each. Let a friend order only from the menu. What was missing?"
src: [fastapi-docs, pydantic-docs, rfc9110, rfc9457, stripe-idem, hyrum, grpc-docs]
---
A colleague wants umbrella advice inside their own program. You could send them your code. Better to give them a door: an **API**. They send a question over the network and get an answer, and never need to know how you work.

## A small one

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI(title="Umbrella")

class Question(BaseModel):
    city: str = Field(min_length=1, max_length=80)
    humidity: float = Field(ge=0, le=100, description="percent")

class Answer(BaseModel):
    umbrella: bool
    line: float
    model: str

@app.post("/v1/forecasts")
def forecast(q: Question) -> Answer:
    return Answer(umbrella=q.humidity > 77.5, line=77.5, model="2026-12-01")

client = TestClient(app)
ok = client.post("/v1/forecasts", json={"city": "Oslo", "humidity": 81})
print(ok.status_code, ok.json())
bad = client.post("/v1/forecasts", json={"city": "Oslo", "humidity": 810})
print(bad.status_code, bad.json()["detail"][0]["loc"], bad.json()["detail"][0]["msg"])
```
```text
200 {'umbrella': True, 'line': 77.5, 'model': '2026-12-01'}
422 ['body', 'humidity'] Input should be less than or equal to 100
```

The type hints do three jobs here. They check what comes in, they shape what goes out, and they produce a description of the API that others can read and that tools can turn into client code.

Notice `"model"` in the answer. When someone reports a strange forecast next month, you will know which version made it.

## The language of the web

HTTP already has words for most situations. Use them, because the programs in between understand them too.

- **GET** reads. It changes nothing, so it can be repeated and stored in a cache.
- **PUT** sets something to a value. Doing it twice is the same as once.
- **DELETE** removes. Twice is the same as once.
- **POST** does anything else. Twice may mean two.

Addresses name things, not actions: `/cities/oslo/readings`, not `/getReadingsForCity`.

<div class="lab" data-lab="codes"></div>

For errors, return a small object with a stable code for programs and a sentence for people. There is a standard shape for it, RFC 9457.

## Did it arrive?

<div class="lab" data-lab="twice"></div>

## Long lists and long waits

Never return “all”. There will be a customer with four million rows. Return a page and a pointer to the next one. Pointers that say “after this item” stay correct when new items arrive. Page numbers do not.

If work takes longer than a few seconds, accept it with 202 and give an address where the result will be. For text from a language model, stream it piece by piece.

## Changing it

Hyrum’s law: with enough users, **everything your API does will be relied on by somebody**, whether you promised it or not. Even the order of the fields. Even the bug.

- Add, do not change. New fields are fine, if clients ignore what they do not know.
- Never give an old name a new meaning.
- If you must break something, open `/v2`, run both, say until when, and measure who still uses the old one.

## Other doors

**A Python function** is an API too, and the same rules hold. **gRPC** sends compact messages described in a contract file, and suits many small calls between your own services. **A file in an agreed place** is the simplest door of all. If the forecast is made once a day, a file is enough, and it never goes down.

Before the door goes on the internet, add three things: [who may come in](18_security_best_practices.md), how often, and [a window](13_logging_monitoring_and_observability.md) to see who did.
