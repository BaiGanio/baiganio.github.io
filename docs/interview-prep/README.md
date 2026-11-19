# Interview preparation through the BaiGanio ecosystem

Updated 2026-09-28. No imminent interview. Available time: 4-6 hours/day.
Target inferred from the CV: senior full-stack .NET/Angular roles, with strong
SQL, Azure/operations and end-to-end ownership. Fintech/Svelte is an optional
specialization, not an assumed current application.

## Start here

1. Read the revised [coding task](../../CODING-TASK.md).
2. Follow the [first four weeks](../../senior-fullstack-4-week-plan.md).
3. Start the [first six lab-first sessions](LABS.md#the-first-six-sessions): L01,
   L05, L06, then their project applications. Complete PREP-01/02 alongside them.
4. Select additional variants from the [120-example bank](EXERCISE-BANK.md).
5. Save evidence in the repository where you did the work. Link it from the issue.
6. Every week, demonstrate the feature, explain the failure paths, and redo one
   small part without assistance. Reprioritize based on that result.

The goal is not to memorize the entire ecosystem. It is to independently deliver,
debug and defend a realistic feature from UI to data, then demonstrate depth in
performance, correctness and operations. Each stage leaves something usable.

## Why these projects fit your experience

Your CV describes 12+ years across .NET/Angular, SQL performance, Azure delivery,
homelab operations, open-source work and teaching. These are claims to demonstrate,
not reasons to skip a diagnostic. No private CV contact details belong in issues.

| Existing strength/claim | Practice evidence to build |
| --- | --- |
| Search reduced from >30 s to <3 s over a large dataset | Synthetic, reproducible query case study with plans, reads and timings; explain how it differs from the historical project |
| End-to-end .NET/Angular delivery | Typed API-driven UI, real OIDC, tests, release and one recovery exercise |
| Azure/DevOps and k3s | Explain existing deployment boundaries; diagnose failed readiness; restore disposable data and rehearse rollback |
| Backend and distributed-service experience | Concurrent state transition, transaction boundary, idempotent processing and outbox failure drill |
| Open-source/AI tooling | One bounded extraction-evaluation exercise with provenance and human review; separate model output from trusted decisions |
| Teaching/mentoring | Review a flawed change constructively; explain one difficult topic in two minutes and then ten |

Aperio is useful interview material from your CV, but it is not a fourth required
implementation project here. We did not inspect its repository. Use the existing
ScroogeCorp integration seam for an optional AI exercise.

## The daily rhythm

Plan five focused build days, one integration/review day, and one light recall/rest
day. At 4-6 hours on focused days this is roughly 24-36 hours/week, plus optional
light review. Availability is a ceiling, not a requirement to work seven full days.

A four-hour session: 15 min recall; 75 min standalone lab; 15 min break;
90 min project transfer; 15 min break; 20 min explanation; 10 min notes.
On integration days, use the lab block to finish or deepen the existing feature.
With six hours, add a second focused block and breaks, not another simultaneous
feature. Allocate approximately 60% building, 20% fundamentals/labs, 20% review,
system design and speaking. Adjust based on the weekly diagnostic.

Do one difficult thing at a time. Finish a small vertical slice before broadening.
An issue larger than two focused days becomes child issues with independent evidence.

## Twelve-week roadmap, with gates

This is an initial 12-week programme, approximately 288-432 hours of planned focused
work. Estimates include learning/debugging and will be revised after week 1. Gates
matter more than the calendar; extend a stage if its core evidence is weak.

| Stage | Weeks | Deliverable | Exit gate |
| --- | --- | --- | --- |
| Foundations in the real stack | 1-2 | Baseline, public course journey, runtime config, real login | Start locally, demonstrate success/failure/denial, explain trust boundary |
| Protected feature and test discipline | 3-4 | Article ownership/validation and usable editing; PR checks; initial SQL or financing depth | Owner/non-owner API tests; real login E2E; repeatable demo; no blind write retries |
| SQL and concurrency | 5-6 | SQL Server/PostgreSQL labs; financing concurrency and retry semantics | Real DB contention test; fair query measurements; explain isolation and tradeoffs |
| Reliability and operations | 7-8 | Outbox/consumer exercise, observability, rollback and restore | Kill/restart worker without duplicate business effect; trace failure; restore disposable data |
| Frontend depth and system design | 9-10 | Accessible, responsive, measured UI; cache/invalidation lab; two architecture studies | Keyboard/browser matrix; stale-state tests; measured performance; defend simpler alternatives |
| Interview and portfolio evidence | 11-12 | Evidence index, four design write-ups, six STAR stories, repeated mocks | Unaided implementation/debugging, ten-minute demo, two deep case studies and honest limits |

Dependency order is flexible between independent tracks. Bring a weak Angular
area forward; go deeper in SQL if the diagnostic confirms it is your differentiator.
Do not wait until week 11 to speak: use one mock/review session every week.

## What belongs where

| Repository | Implementation and evidence |
| --- | --- |
| `baiganio.github.io` | Angular, component/E2E tests, static hosting, accessibility, i18n and frontend performance; programme index lives here |
| `BGAPI` | API contracts, authorization, persistence, domain/concurrency, SQL labs, outbox and API observability; follow existing layout and agent instructions |
| `keycloak` | Disposable environment setup/validation, effective configuration checks, identity smoke tests, migration and recovery runbooks |

Proposed paths, to be created by you as needed: `docs/evidence/<issue-id>/`,
`docs/adr/` in the website; `Docs/interview-prep/` and `Labs/` in BGAPI. Use the
Keycloak repository's prescribed `trash/plans/` and existing deployment guides
for its local plans. Evidence should record revision, command, environment,
expected/actual result and limitations. Never publish raw tokens or private data.

Existing BGAPI work may already be tracked on Azure Boards according to its agent
brief. Before publishing GitHub issues, reconcile those items. Choose one canonical
tracker per work item and link the other; do not maintain duplicate status boards.

## Issue workflow

The [backlog](BACKLOG.md) is a local draft, not published GitHub issues. Publish the
first milestone only after PREP-01/02 establish scope and existing-ticket matches.
Future stages stay as brief draft cards until their dependencies are understood.
No automatic issue creation, external messages, commits, pushes or deployment
were performed in this planning pass.

Use one cross-repository project board if useful, with repository issues as the
source of truth. Fields: Stage, Priority, Skill, Estimate, Dependency, Evidence,
Review score, Lab/example, Lab status, Recall date. Status: Backlog -> Ready -> In progress -> Review -> Done; Blocked
requires a reason and next action. Labels can be `prep`, `frontend`, `backend`,
`identity`, `database`, `operations`, `lab`; avoid excessive classification.

One implementation issue in progress; one independent drill allowed. A weekly
milestone needs a demonstrable result, not a count of merged PRs. Parent items
close only when their acceptance checks have evidence. A passing existing feature
is marked verified, not reimplemented to produce commits.

Issue body template:

```markdown
Outcome and user-visible behavior:
Repository / prerequisite issue links:
What source inspection established / what remains unknown:
Acceptance criteria (observable):
Failure and edge cases:
Standalone lab/example and what it proves:
Project transfer and what still needs an integration test:
Tests and evidence to attach:
Out of scope:
Timebox and split point:
Explain aloud: decision, rejected alternative, failure mode:
Retest after one week with this changed requirement:
```

## Exercise catalogue: you write the examples

The [lab guide](LABS.md) expands these into 22 assignments with learning topics,
build/break steps, acceptance evidence, project transfer and recall variants.
The [exercise bank](EXERCISE-BANK.md) supplies 120 concrete small examples.
Use the sequence in the lab guide; the table here is a quick topic index.

These are problem statements, not solved code. Store each small runnable example
near its owning stack with a README, test command, expected observation and your
explanation. Select two or three guided labs per week, plus relevant short bank variants;
never start them all in parallel. Each usually takes
45-120 minutes; split longer experiments.

| ID / area | Exercise | Adversarial input or failure | Evidence/question |
| --- | --- | --- | --- |
| L01 C# async | Fetch three independent sources with bounded timeout/cancellation | One slow, one fails, user cancels | Which work continues? Propagate tokens; distinguish cancellation from fault |
| L02 C# DI | Reproduce a singleton capturing scoped state in a disposable example | Two requests/users | Scope validation and isolation; choose correct ownership/lifetime |
| L03 LINQ/EF | Compare deferred enumerable execution and provider query execution | Enumerate twice; N+1; disposed context | SQL count and allocations; when does evaluation happen? |
| L04 C# memory | Diagnose retained objects/event subscriptions; dispose owned resources | Repeated screen/service creation | Memory before/after; value types are not synonymous with stack allocation |
| L05 TypeScript | Model API states with discriminated unions and exhaustive handling | Unknown server enum, null/malformed payload | Compile-time guarantees vs runtime validation; no unchecked `any` |
| L06 RxJS | Debounced search and duplicate-submit protection | A responds after B; inner request fails | Chosen mapping operators, surviving stream, teardown test |
| L07 Angular forms | Cross-field/date validation and server errors | DST boundary, invalid locale input, failed save | Accessible field errors; preserve draft; distinguish date-only from instant |
| L08 SQL query | Top three courses/authors per month with deterministic ties | Equal counts, no rows, null values | Window query in both engines; indexes and complexity |
| L09 SQL isolation | Coordinate two transactions to demonstrate anomalies/deadlock | Reverse lock order; retry | Exact engine/isolation settings, bounded harness, no indefinite hang |
| L10 Pagination | Compare offset/keyset under concurrent insertion | Duplicate timestamps, deleted rows | Stable tiebreaker, cursor validation; document snapshot guarantees |
| L11 HTTP/cache | Conditional read with ETag and documented staleness | Write then read; stale cache; private vs public data | 304 handling, invalidation race, auth-aware cache boundary |
| L12 Algorithms | Interval overlap, bounded LRU or dependency ordering | Empty, duplicates, cycle, capacity zero | Tests plus time/space complexity; tie to scheduling/cache/dependency domain |
| L13 Resilience | Timeout, bounded retries/backoff and circuit breaking around a fake dependency | 429, 503, permanent 400, cancellation | Avoid retry multiplication; observe attempts and deadlines |
| L14 AI boundary | Evaluate extraction against synthetic labelled documents | Missing currency, contradictory totals, injected instructions | Accuracy by field, latency/cost, provenance; human confirmation before domain command |
| L15 Browser security | Review article HTML rendering and external image/link handling | Stored script payload, unsafe URL | Prove safe rendering without bypassing sanitization; explain CSP limitations of host |
| L16 Code review | Review a deliberately flawed small diff you wrote in a lab | Captive dependency, unbounded query, swallowed error | Prioritized comments with reproduction and respectful explanation |

Corrections to the old topic catalogue: `.Result` does not universally deadlock
in ASP.NET Core; synchronization context and blocking/thread-pool starvation are
different issues. PostgreSQL supports locks and deadlocks; its Read Uncommitted
behaves as Read Committed. Record the actual isolation behavior using the
[PostgreSQL documentation](https://www.postgresql.org/docs/current/transaction-iso.html).
Do not assume each database reproduces every anomaly identically.

## System design and senior communication

Use a 45-minute format: 5 requirements and constraints; 5 rough load/storage
estimates with explicit assumptions; 10 API/data model; 10 architecture; 10 failure
and consistency deep dive; 5 alternatives and evolution. Never start by adding
microservices or a queue before naming the requirement.

Four designs: (1) course search platform; (2) financing approval with audit and
concurrent reviewers; (3) notification delivery under duplicate processing;
(4) document intake with uncertain extraction and human correction. Discuss tenant
isolation as a design extension; do not claim current apps are multi-tenant.
For each: what changes at 10x, what fails, what can be stale, and what you would omit.

Six STAR stories: SQL optimization, incident/recovery, disagreement, mentoring,
ambiguous requirements and a mistake. Use real events. Do not invent outcomes;
distinguish your contribution from the team's. Rehearse in English, then handle
follow-up questions without memorized prose.

Mock rubric (0-4 each): clarify requirements, implementation correctness,
failure/testing, tradeoffs, explanation. Keep recordings private. Repeat a changed
problem a week later; remember-and-repeat is weaker evidence than transfer.

## What makes the result ready to show

- One working core journey and one protected write journey with meaningful tests.
- A reproducible SQL performance study and a concurrency/reliability case study.
- A clear setup and demo script: anonymous -> login -> allowed action -> denied
  action -> one injected failure -> recovery -> evidence.
- Passing relevant CI; known limitations and deployment status stated accurately.
- Two-minute and ten-minute architecture explanations; four design exercises;
  six true STAR stories; several mock scores showing the weak spots improved.
- Ability to modify/debug a small requirement unaided after a week away.

Polish means understandable, reliable and defensible. It does not require every
technology in the CV to appear in one application.

## First session: a small C# example and a little baseline work

Start with [L01's exact assignment](LABS.md#your-exact-first-assignment-l01): three
fake information sources, concurrent work, cancellation and a controlled failure.
You need only a small console/test harness, not a running database or Keycloak.
Spend 60-120 minutes implementing and testing it yourself. Then inspect one real
BGAPI async path and record what the lab does and does not establish about it.

Use 30-60 minutes for PREP-01 startup/version notes; complete the rest over the
following sessions. Next do L05 typed states and L06 stream ordering, then apply
them to the course list/detail. The first working project feature is WEB-01.

Bring your code, test results and explanation to review. We will challenge the
behavior and introduce one changed requirement before moving on. The full
[first-six-session schedule](LABS.md#the-first-six-sessions) gives the next steps.
