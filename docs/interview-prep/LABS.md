# Small labs, then real implementation

The working sequence is **learn a little -> build a small example -> break it ->
explain it -> apply it -> revisit it**. You write all code and tests. These are
assignments, not completed examples or a second application to maintain.

Start with [L01](#l01--async-cancellation-and-failure), then L05 and L06. This gives
you a small C# success first, followed by the TypeScript/RxJS behavior needed for
WEB-01. Do enough baseline work to identify the real integration point; the whole
three-repository setup does not have to work before your first lab.

## How to run a lab

1. Spend 15-20 minutes learning the named concepts. Write your prediction before
   running anything. Consult official docs for your installed version as needed.
2. Build the smallest runnable example yourself. Start with one success case.
3. Introduce the specified failure; capture a failing behavioral test or a repeatable
   observation. Correct the behavior, then refactor.
4. Explain what happened in two minutes. Include one alternative and its drawback.
5. Apply the relevant idea in the linked project issue. Write a separate integration
   test there; a passing toy example does not establish application correctness.
6. A week later, implement the changed requirement without opening your solution.

Timebox the first attempt to 60-120 minutes unless stated otherwise. If setup takes
more than 30 minutes, record the blocker and reduce the harness. Database and real
identity labs need their real dependencies; a fake is only an explicitly labelled
preliminary exercise. Multi-part labs are separate sessions, not one long day.

Record four distinct states: **not started / lab proven / applied / recalled**.
A lab can be proven while application is deferred to a later issue. Keep no more
than two proven-but-unapplied labs waiting, except deliberate interview-only drills.
Never add an unnecessary production feature just to tick off a lab. If the project
already handles it, demonstrate that with a test and explain its implementation.

## Where the code goes

Proposed locations, created by you when you start:

| Stack | Location relative to repository | Minimal harness |
| --- | --- | --- |
| C#/.NET | BGAPI: `Labs/InterviewPrep/` | One small solution with console examples and a test project; add API host only when needed |
| TypeScript/RxJS | Website: `labs/typescript/` | Small isolated package/test command, outside application `src` |
| Angular behavior | Website: `labs/angular/` | One reusable small workspace with a route/component per exercise |
| SQL | BGAPI: `Labs/InterviewPrep/sql/` | Seed/query/reset scripts for a disposable lab database |
| Identity | Keycloak: `labs/oidc/` | Disposable client/environment plus checks and sanitized notes |
| Operations | Owning repository: `labs/operations/` | Isolated manifests/scripts and a recovery report |

Reuse harnesses; do not scaffold 22 applications. Keep lab dependencies/build
outputs separate from production bundles and deployment workflows. Match existing
repository toolchain conventions. Put deliberately broken variants only in labs,
with a bounded reproduction command; keep the normal fixed test command passing.
Store no tokens, credentials, private data or machine-specific connection strings.
Follow the owning repository instructions when creating files there.

Each lab directory has your `README.md`, source, relevant tests or scripts and a
short result note. You choose the implementation and test names. Record:

```markdown
Lab / date / runtime versions:
Question and prediction:
How to run the fixed example and reproduce the failure:
Observed behavior and explanation:
Meaningful tests or measurements:
Alternative and tradeoff:
Project issue / integration location / evidence link:
Status: not started | lab proven | applied | recalled
One-week changed requirement and result:
```

## The first six sessions

A session is a 4-6-hour day, including breaks. This sequence replaces spending an
entire first day writing baseline documentation. Reserve 30 minutes each day for
PREP-01/02 until startup/contracts are known. Extend a session rather than skip
its acceptance checks.

| Session | Standalone work | Real-project work | End-of-session result |
| --- | --- | --- | --- |
| 1 | L01: async, cancellation and failure, using fake sources | Inspect BGAPI startup/test commands and trace an existing async call; do not force an async refactor | Runnable C# example, cancellation test, partial baseline |
| 2 | L05: typed API states with synthetic course data | Finish public endpoint contract check from PREP-02; compare fixture with real response | State model plus verified contract or explicit blocker |
| 3 | L06a: stale search responses and cancellation | Start WEB-01 course list using verified contract and meaningful UI states | First live list, or clearly labelled local adapter if API blocked |
| 4 | L06b: failure recovery and teardown | Finish WEB-01 detail/error/cancellation behavior and component tests | Live list/detail with reproducible failure case |
| 5 | L18: runtime config validation | WEB-02 config loading, malformed-config screen and static-link checks | Same compiled assets, two configurations |
| 6 | No new lab: review, repeat a changed requirement, close gaps | Complete baseline, live integration and initial measurements | Five-minute demo and next milestone selected |

Use the first 60-120 minutes for the lab, 90-150 minutes for project application,
30 minutes for explanation/evidence, and the remainder for breaks/setup. Lab setup
can take the project block on day 1; this is not failure. Day 7 is light recall/rest.
If the API is blocked, the lab still progresses, but WEB-01 stays incomplete.

### Your exact first assignment: L01

Create a console/test example that queries three fake course-information sources:
**catalogue**, **availability**, and **rating**. This is synthetic lab composition,
not a claim that BGAPI has these three endpoints.

Each source accepts cancellation and returns a simple typed result. You control
when each completes or fails. Before coding, choose and document a policy for a
source failure: fail the whole operation or return explicitly labelled partial
results. Do not silently substitute a default value for a failed source.

Write the success path, then demonstrate these cases:

- All three sources start before you release any result; output contains all three.
- One source fails. The output/failure matches your documented policy; explain
  whether siblings continue and who is responsible for cancelling them.
- Caller cancels while work is outstanding. Cancellation is observed rather than
  reported as an ordinary server error.
- Overall deadline expires while one source is still waiting. Remaining cooperative
  work terminates; no orphaned task exception is hidden.
- Completion order changes. Results still identify their source correctly.

Prefer controllable completion gates or fake time over assertions such as “must
finish in 99 milliseconds.” Do not use a shared EF DbContext for parallel work.
No real network, Keycloak, database, Docker, retry framework or architecture layers
are needed for this first example. Expected artefacts: one runnable example,
behavior tests, one short README and your explanation. No solution is supplied.

Then find one existing asynchronous BGAPI path. Explain its cancellation behavior.
Apply a targeted improvement only if you find a real gap; otherwise link a passing
characterization test. A library call that cannot be cancelled is a limitation to
record, not proof that passing a token elsewhere cancels it.

## Lab cards

IDs L01-L16 match the existing roadmap catalogue. L17-L22 fill the identity,
configuration, ownership, concurrency and operations gaps. Time estimates below
are for the standalone lab; project integration uses its existing issue estimate.

### L01 — Async, cancellation and failure

**Learn:** await/Task, concurrent I/O, exception propagation, cooperative
cancellation, overall versus per-operation deadlines. **Time:** 90-120 min.
**Build/break:** the first assignment above. **Prove:** controlled success, fault,
caller cancellation and timeout; source identity survives reordered completion.
**Apply:** PREP-02 trace first; targeted BGAPI gap if found, later FIN-02/OPS-02 work.
**Explain:** does `Task.WhenAll` itself cancel sibling work when one task fails?
**Recall:** add a concurrency limit of two without losing cancellation behavior.

### L02 — Dependency lifetimes and request isolation

**Learn:** transient/scoped/singleton, ownership/disposal, captive dependencies.
**Time:** 60-90 min. **Build:** a tiny DI host with a request-scoped context and
service. **Break:** register a consumer with an incompatible lifetime; run two
independent scopes with different synthetic users.
**Prove:** scope validation catches the bad graph; corrected scopes retain distinct
state and owned disposable resources are released. **Apply:** audit the touched
BGAPI handler registration, not every legacy singleton.
**Explain:** thread safety and lifetime correctness are related but different.
**Recall:** consume scoped work from a background worker. **Issue:** FIN-02.

### L03 — LINQ and actual database work

**Learn:** deferred execution, IEnumerable/IQueryable, projection, tracking, N+1.
**Time:** two 90-minute sessions. **Build:** first an in-memory query/enumeration
example, then a small real relational EF query with parent/child rows.
**Break:** enumerate twice; add an explicit per-parent query to reproduce N+1
without assuming lazy loading is enabled. **Prove:** instrument query counts and
result equivalence after projection. **Apply:** DB-01 on one actual query.
**Explain:** where evaluation happens and what remains provider-dependent.
**Recall:** add a field from a related row while keeping query count bounded.

### L04 — Memory, subscriptions and ownership

**Learn:** reachability, event subscriptions, resource disposal, measurement noise.
**Time:** 90-120 min. **Build:** a long-lived publisher with short-lived subscribers.
**Break:** repeatedly add subscribers without removing them.
**Prove:** retained handlers/objects accumulate; cleanup prevents accumulation.
Use deterministic subscription counts alongside memory observations; avoid brittle
GC-timing assertions. **Apply:** WEB-05 subscription teardown or a measured BGAPI
resource-ownership gap. **Explain:** managed memory can still be retained forever.
**Recall:** add cancellation/disposal during a callback.

### L05 — TypeScript states and runtime boundaries

**Learn:** discriminated unions, narrowing, unknown versus any, runtime validation.
**Time:** 60-90 min. **Build:** a course-list state model and a parser for synthetic
input; no Angular needed. **Break:** malformed objects, null, wrong field types and
an unknown status. **Prove:** exhaustive state handling; invalid input does not
silently become a valid course; empty success differs from error.
**Apply:** WEB-01 models after checking the real DTO, then WEB-02 config validation.
**Explain:** what TypeScript cannot guarantee about incoming JSON.
**Recall:** add an explicit refreshing state that retains previous data.

### L06 — RxJS ordering, recovery and teardown

**Learn:** switch/merge/concat/exhaust mapping, cold streams, inner versus outer
errors, subscription ownership. **Time:** two 60-90 min sessions.
**Build:** (a) typed search input plus fake delayed responses; (b) submit stream.
**Break:** A returns after B; one request errors; user double-clicks; consumer leaves.
**Prove:** only current search renders; subsequent search survives an error;
chosen submit policy is observed; abandoned subscriptions release resources.
Use virtual scheduling or controlled streams. **Apply:** WEB-01 selection/search
where supported; WEB-04 submit handling. Do not add a search API merely for the lab.
**Explain:** unsubscribing does not promise server-side write rollback.
**Recall:** clear input while a request is pending.

### L07 — Forms, validation and recoverable drafts

**Learn:** reactive validation, touched/dirty state, server-field errors, date-only
versus instant. **Time:** 90-120 min. **Build:** small article editor with fake save.
**Break:** empty/long title, failed save, unknown field error and repeated submit.
**Prove:** accessible errors; draft retained; successful correction possible.
Keep timezone/date-input behavior as a separate short variant rather than invent
an article scheduling feature. **Apply:** WEB-04 and API-02 field contract.
**Explain:** which rules belong on both client and server? **Recall:** navigate away
with unsaved changes, then cancel that navigation without losing data.

### L08 — SQL window queries and indexing

**Learn:** grouping versus window functions, partitions, ties, plans and indexes.
**Time:** 90-120 min per engine. **Build:** synthetic course activity table and top
three authors per month. **Break:** equal counts, missing months, null values.
**Prove:** choose exactly three deterministic rows versus all tied ranks explicitly;
verify expected rows, then inspect plan on larger data.
**Apply:** DB-01 methodology to a real query, without adding an unused report.
**Explain:** why an index can speed reads but cost writes/storage.
**Recall:** return prior-month change using a window function.

### L09 — Transactions, locks and deadlocks

**Learn:** engine-specific isolation, transaction boundaries, lock ordering, retry.
**Time:** two 90-min sessions. **Build:** two SQL sessions modifying the same small
fixture. **Break:** coordinated reverse lock order and a selected read anomaly.
**Prove:** bounded reproduction and observed engine response; consistent lock order
or justified retry fixes the chosen behavior. **Apply:** FIN-01/DB-01.
**Explain:** state exact engine/settings; do not assume all anomalies exist under all
isolation levels. **Recall:** cancellation while a transaction waits for a lock.

### L10 — Pagination under changing data

**Learn:** offset/keyset, stable ordering, cursor validation, consistency limits.
**Time:** 90-120 min. **Build:** ordered rows with duplicate timestamps.
**Break:** insert/delete between pages and supply an invalid cursor.
**Prove:** deterministic tiebreaker and stated behavior under change, with equal
result sets on stable data. **Apply:** DB-01; a separate API contract change if a
real list needs paging. **Explain:** keyset pagination is not automatically a
snapshot. **Recall:** reverse navigation or a changed sort/filter.

### L11 — HTTP caching and invalidation

**Learn:** validators/ETags, 304, cache keys, TTL and stale-data races.
**Time:** two 60-90 min sessions. **Build:** tiny read endpoint/client cache.
**Break:** update while an old read is in flight; switch user; unavailable origin.
**Prove:** invalidated old response cannot silently become fresh data; private
responses do not cross identities. **Apply:** WEB-05 with an API child issue only
if caching is justified. **Explain:** choose no cache when that is simpler.
**Recall:** cached item is deleted before revalidation.

### L12 — Data structures with a project connection

**Learn:** complexity, invariants, boundary cases. **Time:** 45-90 min per problem.
**Build:** choose interval overlap, bounded LRU or dependency topological ordering.
**Break:** empty input, duplicates, capacity zero or cycles as relevant.
**Prove:** tests plus time/space analysis. **Apply:** explain a relevant scheduling,
cache or build-dependency decision under PREP-03; do not replace a proven library
with a toy algorithm just to integrate the lab.
**Recall:** change the capacity/order/tie rule without consulting the old solution.

### L13 — Bounded resilience

**Learn:** time budgets, retry eligibility/backoff, jitter, circuit state.
**Time:** two 60-90 min sessions. **Build:** fake dependency with scripted responses.
**Break:** transient failure, permanent validation error, cancellation, retry storm.
**Prove:** bounded attempts/deadline, no retry of permanent errors, cancellation
stops waiting; deterministic fake time where possible.
**Apply:** FIN-02 worker or OPS-02 dependency boundary.
**Explain:** why retries at multiple layers multiply load.
**Recall:** response lost after a successful write; require reconciliation/idempotency.

### L14 — Extraction with untrusted output

**Learn:** schema/domain validation, provenance, evaluation and uncertainty.
**Time:** two 90-min sessions. **Build:** stub extractor and small synthetic labelled
corpus first; evaluate real model separately when available.
**Break:** missing currency, conflicting totals, malformed output, instruction text.
**Prove:** model text cannot approve financing or bypass validation; correction path
retains provenance. **Apply:** AI-01. **Explain:** fixture tests versus measured
model accuracy. **Recall:** introduce a new document format and assess regressions.

### L15 — Safe browser rendering

**Learn:** text versus HTML, sanitization, URL validation, host policy constraints.
**Time:** 60-90 min. **Build:** disposable article preview with hostile synthetic
HTML/link inputs. **Break:** scripts, event handlers and unsafe URL schemes.
**Prove:** no execution or unsafe navigation in tested cases; do not bypass framework
protections to make a fixture render. **Apply:** WEB-04.
**Explain:** client rendering and server content policy are separate boundaries.
**Recall:** external images/links added to an otherwise safe document.

### L16 — Reviewing an imperfect change

**Learn:** prioritize correctness, risk, maintainability and style appropriately.
**Time:** 45-60 min. **Build:** a lab-only flawed change with swallowed error,
unbounded query or wrong lifetime. **Break/prove:** demonstrate the highest-impact
problem before proposing a fix. **Apply:** PREP-03 review of your next real diff.
**Explain:** one blocking comment and one optional improvement respectfully.
**Recall:** review the corrected diff for a regression introduced by the fix.

### L17 — Real identity in a tiny client

**Learn:** OIDC code+PKCE, access versus ID token, audience, client roles, 401/403.
**Time:** two 90-min sessions after disposable setup; setup time separate.
**Build:** minimal browser client using a maintained library plus a protected test
endpoint and disposable Keycloak. **Break:** viewer calls a user route; validly
signed token for the wrong API; session expires; provider becomes unavailable.
**Prove:** API enforces validation/role policy, UI handles denial without loops.
Claims-decoding exercises alone are not authentication tests.
**Apply:** ID-01 and WEB-03. **Explain:** login is not application authorization.
**Recall:** admin-only identity lacks user role. Never handwrite the OIDC protocol.

### L18 — Runtime configuration and boot failure

**Learn:** runtime parsing, initialization order, DI boundary, public configuration.
**Time:** 60-90 min. **Build:** tiny bootstrap harness loading a local JSON fixture
before constructing a dependent service. **Break:** missing file, bad JSON, wrong
URL/field types. **Prove:** dependency is not used before valid config; accessible
retry recovers; two configs require no source rebuild.
**Apply:** WEB-02. **Explain:** compiled artifact versus deployment package.
**Recall:** cached config refers to a removed endpoint.

### L19 — Resource ownership and overposting

**Learn:** authenticated identity, role versus ownership, request DTO allowlist.
**Time:** 90-120 min. **Build:** small in-memory article endpoint with a test auth
scheme and two synthetic users; that scheme stays strictly in the test harness.
**Break:** user B edits A's article; request spoofs owner; mixed-owner bulk delete.
**Prove:** rejected operation changes no records; explicit missing-resource/bulk
policy. **Apply:** API-01 with real persistence and auth integration tests.
**Explain:** what the isolated fake-auth test cannot prove.
**Recall:** role changes between loading editor and submitting.

### L20 — Persisted optimistic concurrency

**Learn:** aggregate invariants versus database race protection, expected version,
conflict semantics. **Time:** two 90-min sessions.
**Build:** tiny real-DB submitted request with approve/reject transitions, independent
contexts and a controlled race. **Break:** both callers read the same version.
**Prove:** at most one persists; fresh connection reads the winner; loser is explicit.
**Apply:** FIN-01, choosing the mechanism compatible with its actual provider.
**Explain:** process locks do not protect multiple service instances.
**Recall:** winning response is lost and the client retries the command.

### L21 — Idempotency and outbox crash points

**Learn:** atomic persistence, at-least-once delivery, durable deduplication.
**Time:** three 90-min sessions: command dedupe, outbox, consumer replay.
**Build:** one business row, outbox row and fake notification sink; then add durable
consumer-effect tracking. **Break:** crash before/after commit and before ack.
**Prove:** recoverable work and one intended business effect under duplicate delivery;
key reuse with different payload rejected. **Apply:** FIN-02.
**Explain:** limits of the guarantee if a remote provider lacks idempotency support.
**Recall:** two workers select the same pending item.

### L22 — Observability and recovery

**Learn:** correlation, useful measurements, readiness, compatible rollback,
backup verification. **Time:** three 60-90 min sessions.
**Build:** instrument a small existing lab; make its disposable dependency fail;
back up and restore its disposable data into a separate target.
**Prove:** locate a failed request from evidence, distinguish readiness from process
health, compare restored records and record recovery time/data loss.
**Apply:** OPS-02 runbooks and OPS-01 release checks.
**Explain:** a backup file existing is not a successful restore.
**Recall:** old application version starts against a newer schema.

## When to select each lab

This is a menu aligned with project work, not 22 mandatory exercises before coding.
Foundation labs can be shortened when you demonstrate mastery unaided.

| Stage | Lab -> project transfer |
| --- | --- |
| First public journey | L01 -> async trace; L05/L06 -> WEB-01; L18 -> WEB-02 |
| Identity and editing | L17 -> ID-01/WEB-03; L19 -> API-01; L07/L15 -> API-02/WEB-04 |
| Database and correctness | L03/L08/L10 -> DB-01; L09/L20 -> FIN-01 |
| Reliability and operation | L02/L13/L21 -> FIN-02; L22 -> OPS-01/OPS-02 |
| Frontend depth | L04/L11 -> WEB-05; repeat L06/L07 with harder variants |
| Optional AI and continuous interview work | L14 -> AI-01; L12/L16 -> PREP-03 |

Every feature issue gets a lab link (or an explicit “already demonstrated” note),
a project integration test/evidence link, and a recall date. Lab time replaces
part of the daily learning allocation; it is not added on top of the roadmap.
