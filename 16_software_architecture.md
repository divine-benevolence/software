---
title: Where the walls go
tease: "Modules, arrows, layers, and when to split into services."
dek: Architecture is the set of decisions that are expensive to change later. The most important one is who is allowed to know about whom.
hero: walls
quiz:
  - q: "How do you find out whether two modules are badly entangled?"
    a: "Look at the history. If changes to one nearly always come with changes to the other, they are one module that happens to live in two places. Join them, or find the real border."
  - q: "A team of four starts with twelve microservices. What will they spend their time on?"
    a: "On everything between the services: deployment, versions, network errors, tracing. The borders are guesses, and wrong borders between services are far harder to move than wrong borders between folders."
  - q: "What does “arrows point down” mean?"
    a: "Parts that change often, such as web pages, may use parts that change rarely, such as the rules. Not the other way round. Then daily changes at the top disturb nobody below."
ten: |
  In a house, the walls and pipes are hard to move and the furniture is easy. So you think longer about the walls.

  A good wall has a door. You can paint the kitchen without waking someone in the bedroom. In a house without walls, every noise wakes everyone.
try: "Draw your home as boxes and draw a line between two rooms if a smell in one reaches the other. Which door would you close first?"
src: [parnas, fowler-monolith, team-topo, c4, adr-nygard, tail, ousterhout]
---
The umbrella script has grown. It has a web page, a nightly job, mails and several stations. Each new feature takes longer than the last one. Nobody wrote bad code. The parts just know too much about each other.

## Hide what may change

In 1972 David Parnas asked how to cut a program into modules. Not by the steps it goes through, he said. **Each module should hide one decision that may change.** How readings are stored is one. Which weather service we use is another. If only one module knows, only one module changes.

A good module has a small door and much behind it. `store.save(reading)` may hide a file, a database or a cluster. A module whose door is as complicated as its inside has not hidden anything.

## Watch the arrows

<div class="lab" data-lab="ripple"></div>

Two rules catch most of the trouble.

- **No circles.** If A uses B and B uses A, they are one thing. You cannot test, understand or replace one without the other.
- **Rules do not know about tools.** `decide()` must not know that there is a web page or a database. The page and the database may know about `decide()`.

A drawing on the wall does not enforce this. A check in CI does. With `import-linter`:

```toml
[tool.importlinter]
root_package = "umbrella"

[[tool.importlinter.contracts]]
name = "Arrows point down"
type = "layers"
layers = ["umbrella.web | umbrella.jobs", "umbrella.forecast", "umbrella.units"]
```

## One program or many?

A **monolith** is one program, deployed as one. **Microservices** are many small ones that talk over the network. Splitting buys independence: teams can release without waiting for each other, and one part can get more machines. It costs this:

<div class="lab" data-lab="chain"></div>

A function call takes nanoseconds and does not fail. A network call takes a million times longer and sometimes gets no answer.

So start with one program that has clear walls inside, a **modular monolith**. Take out a service when there is a reason you can name: it needs a GPU and the rest does not, it must keep running when the rest is down, or another team owns it. The wall is already there, so the cut is clean.

Machine learning often has one natural cut. Training and serving have different machines, rhythms and libraries. But they must share the code that prepares the inputs. If each has its own copy, they [drift apart](20_ml_system_design.md).

## Talking without waiting

If the caller does not need the answer now, put a **queue** between. The web page writes “make a forecast for Oslo” on a list and returns. A worker takes it from there. A slow worker or a short outage no longer reaches the user. In exchange, results arrive later, sometimes [twice](07_api_design_and_rest.md), and errors are harder to follow.

## Write down why

In a year someone will ask why there is a queue. Keep one page per big decision: the situation, what you chose, what you gave up. [Chapter 14](08_documentation.md) has an example.

## How to know that it works

Count the places you must touch for a typical wish. “Add wind to the forecast” should change one or two modules. If it changes nine, the walls are in the wrong place.
