# Exercise bank: 120 small examples you implement

Use this as a growing practice library alongside the [22 guided labs](LABS.md).
The lab guide defines the learn/build/break/apply/recall workflow and the first six
sessions. This bank gives additional variants, not 120 extra prerequisites.

Each row is one independent assignment: implement the task, demonstrate the stated
observation, add meaningful tests where appropriate, and explain a tradeoff. No
solutions are supplied. Use synthetic data and disposable dependencies. Keep your
own code, run instructions and evidence in the lab harness described in LABS.md.

Start with E001, E041 and E051 as parts of L01, L05 and L06. Then select one or two
variants matching your current feature. Spend about 30-90 minutes per core example;
real-database, browser-identity and recovery examples may take 2-3 hours plus setup.
Split when needed. Reuse harnesses, not one project per row.

Status per example: not started / lab proven / applied / recalled. Link the real
issue when applied; explicitly mark interview-only or not applicable when no
production change is justified. A correct existing project implementation can
satisfy transfer through a characterization test and explanation.

## 1. C# asynchronous work and resource ownership

**Guided labs:** L01, L04, L13. **Transfer:** inspect BGAPI async paths; FIN-02/OPS-02.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E001 | Query three fake sources concurrently | All start before results are released; output identifies each source |
| E002 | Add caller cancellation to E001 | Cooperative work ends; cancellation is distinct from an ordinary failure |
| E003 | Add an overall deadline and a slower source | Remaining work stops under your documented policy; no hidden task fault |
| E004 | Fail one source while two remain pending | Show whether siblings continue; explain who owns cancellation |
| E005 | Process twenty fake requests with concurrency limited to three | Instrument maximum active work; limit and cancellation both hold |
| E006 | Implement a producer/consumer stream with bounded capacity | Slow consumer applies backpressure; shutdown completes without dropped work under your chosen policy |
| E007 | Enumerate asynchronous results and stop halfway | Cancellation/disposal reaches the producer; explain buffering costs |
| E008 | Compare an I/O-shaped asynchronous operation with CPU-bound work | Explain when offloading helps and when it merely adds scheduling overhead |
| E009 | Repeatedly attach short-lived subscribers to a long-lived event source | Demonstrate retention, then cleanup; distinguish deterministic counts from noisy GC measurements |
| E010 | Own and dispose an asynchronously acquired resource | Success, exception and cancellation all release the owned resource exactly once |

## 2. C# language, domain modeling and collections

**Guided labs:** L03, L12, L20. **Transfer:** ScroogeCorp domain tests and PREP-03;
no wholesale replacement of existing value objects.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E011 | Money value object with amount and currency | Reject invalid construction; test equality and currency mismatch |
| E012 | Draft/submitted/approved/rejected state machine | Enumerate allowed transitions; forbidden transition preserves state |
| E013 | Compare record equality with class identity | Show nested mutable collection behavior and avoid assuming deep immutability |
| E014 | Model missing/invalid/successful parse results | Caller handles every case without treating invalid input as a valid default |
| E015 | Write generic read-only and consuming interfaces | Demonstrate safe variance assignments and explain rejected ones |
| E016 | Query a collection, mutate it, then enumerate twice | Predict deferred execution and distinguish materialized snapshots |
| E017 | Deduplicate values using a custom equality policy | Specify case/culture/null behavior and hash consistency |
| E018 | Add decimal amounts under explicit rounding rules | Boundary/tie cases match the chosen rule; do not treat all currencies as two-decimal |
| E019 | Parse a small text format using a normal approach and a span-based variant | Equal results; measure before claiming reduced allocations or speed |
| E020 | Replace a hard-coded clock with a controllable time source | Expiry boundary tests are deterministic without sleeping |

## 3. ASP.NET Core, DI and API contracts

**Guided labs:** L02, L18, L19. **Transfer:** PREP-02, API-01, API-02, OPS-02.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E021 | Tiny host with transient/scoped/singleton instance IDs | Observe identities across two scopes and explain lifetime ownership |
| E022 | Singleton that incorrectly captures scoped request state | Scope validation catches the graph; corrected version isolates users |
| E023 | Background worker that needs a scoped dependency | A fresh scope has bounded lifetime and is disposed on failure |
| E024 | Two middleware components around one endpoint | Record entry/exit order, then demonstrate the effect of an exception |
| E025 | Endpoint with typed validation and Problem Details | Malformed body, invalid field and unexpected failure have explicit safe responses |
| E026 | Configuration with startup validation | Missing or invalid required setting fails clearly before serving requests |
| E027 | Outgoing HTTP call with a controllable handler | Verify cancellation, timeout and status handling without external network |
| E028 | Paged/sorted endpoint with bounded page size | Reject invalid sort fields and pathological limits; stable order on ties |
| E029 | Upload endpoint in a disposable host | Enforce size/type policy; handle truncated upload; never trust client filename as a storage path |
| E030 | Liveness and dependency readiness endpoints | Dependency failure affects readiness according to policy without confusing it with process death |

## 4. Persistence, EF Core and SQL access

**Guided labs:** L03, L09, L10, L20. **Transfer:** DB-01, FIN-01, API-01.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E031 | Read the same fixture with tracking and no tracking | Observe tracking state and justify the read path choice |
| E032 | Reproduce N+1 using an explicit query inside a loop | Count actual SQL commands; projection preserves results with bounded queries |
| E033 | Project a list DTO instead of loading full entities | Compare selected columns and payload, not just elapsed time |
| E034 | Load two related collections with two query strategies | Measure row multiplication/query count and discuss consistency tradeoffs |
| E035 | Save two related changes atomically | Inject failure between changes and verify fresh persisted state |
| E036 | Compete to update one row through two independent contexts | At most one wins under the selected concurrency policy |
| E037 | Implement a parameterized Dapper query | Hostile input remains data; result mapping handles nulls correctly |
| E038 | Add a nullable field, backfill, then tighten the constraint | Demonstrate old/new application compatibility at each migration step |
| E039 | Trigger a unique-constraint collision concurrently | Return a defined conflict; do not rely on a pre-insert existence check alone |
| E040 | Cancel a long-running database operation in a disposable database | Observe provider behavior and cleanup; distinguish request cancellation from transaction outcome |

## 5. TypeScript and JavaScript fundamentals

**Guided labs:** L05, L12, L18. **Transfer:** WEB-01, WEB-02, WEB-04.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E041 | Discriminated union for loading/empty/success/error | Exhaustive rendering; empty success is not an error |
| E042 | Parse untrusted course JSON from unknown | Reject wrong shapes without unchecked casts masquerading as validation |
| E043 | Contrast optional, undefined and null fields | Define how omission differs from clearing a field in an update request |
| E044 | Immutable update of a nested course collection | Old state stays unchanged; explain shallow-copy limits |
| E045 | Promise/microtask/timer ordering example | Predict then record order in the named runtime; do not generalize beyond it |
| E046 | Cancellable fetch wrapper with a fake transport | Abort and HTTP failure remain distinct; caller can retry deliberately |
| E047 | Validated API-origin/path matcher | Reject lookalike hosts, wrong schemes and misleading path prefixes |
| E048 | Locale-aware display of amount/date values | Domain values survive display formatting; date-only does not silently shift day |
| E049 | Small generic mapping function that preserves output types | Type errors catch misuse; explain where runtime checks still belong |
| E050 | Normalize error objects from several failure sources | Unknown values produce safe fallback text, never a crashed error handler |

## 6. RxJS and Angular behavior

**Guided labs:** L06, L07, L04. **Transfer:** WEB-01, WEB-03, WEB-04, WEB-05.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E051 | Debounced query stream with controllable delayed responses | Slow A cannot replace fast B; empty input behavior is specified |
| E052 | Fail one request inside the search stream | A later query still works; explain error-handler placement |
| E053 | Try switchMap/mergeMap/concatMap/exhaustMap on the same submissions | Observe cancellation/concurrency/queue/ignore behavior and select a policy |
| E054 | Destroy a component with pending subscriptions | Teardown releases work and prevents stale UI updates |
| E055 | Local signal state with a derived filtered view | Derived state stays consistent; avoid unnecessary duplicated mutable state |
| E056 | Asynchronous state change in a zoneless component | Demonstrate the notification mechanism instead of manually forcing every render |
| E057 | Form with cross-field validation and server errors | Error association, draft preservation and correction are keyboard-accessible |
| E058 | Route with a pending data load and changing parameter | Parameter B supersedes A; missing record is distinct from loading |
| E059 | Dialog with focus management and a recoverable save failure | Focus returns appropriately; keyboard operation and draft survive failure |
| E060 | Repeated list updates using stable item identity | Correct item state survives reorder; verify behavior before claiming performance gains |

## 7. SQL querying and optimization

**Guided labs:** L08, L10, L03. **Transfer:** DB-01. Start with small fixtures,
then representative scale; run a second engine as a separate variant.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E061 | Top three contributors per month | Explicit ties policy and deterministic ordering |
| E062 | Running total by account/project | Same-time events have deterministic order; empty partitions are considered |
| E063 | Month-over-month activity using LAG | Define missing-month semantics rather than silently comparing wrong periods |
| E064 | Recursive category tree | Detect or bound cycles; enforce sensible maximum depth |
| E065 | Find duplicate rows and retain one deterministically | Preview affected rows; delete only in disposable fixture; preserve expected survivor |
| E066 | Compare EXISTS with a join for membership filtering | Same intended result without duplicate multiplication |
| E067 | Investigate a function applied to an indexed filter column | Compare actual plans and equivalent rewritten predicate |
| E068 | Add a covering/partial/filtered index where engine supports it | Measure reads and write/storage costs, documenting engine differences |
| E069 | Query a heavily skewed column with different parameters | Record plans/settings; demonstrate rather than assume parameter-sensitive behavior |
| E070 | Compare deep offset and keyset pagination | Equal stable-data results; latency/read measurements and insertion behavior |

## 8. Transactions and database operations

**Guided labs:** L09, L20, L22. **Transfer:** FIN-01, DB-01, OPS-02.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E071 | Two reads under a selected isolation level | Reproduce or rule out non-repeatable read using exact engine settings |
| E072 | Opposite lock acquisition order in two sessions | Capture bounded deadlock reproduction, then fix ordering |
| E073 | Two requests spending the same remaining balance | Persisted invariant survives contention; process-only checks are insufficient |
| E074 | Optimistic conflict with bounded retry | Re-read and recompute rather than blindly replay stale values |
| E075 | Slow transaction holding locks while calling a fake external dependency | Measure blocked work; reduce transaction duration without losing required atomicity |
| E076 | Exhaust a tiny disposable connection pool | Identify wait/timeout behavior and resource leak versus legitimate load |
| E077 | Parameterized JSON-field query and index in PostgreSQL | Compare plans; explain when normalized columns are clearer |
| E078 | Update/delete churn in disposable PostgreSQL data | Observe maintenance statistics and explain vacuum's role without fabricated timing claims |
| E079 | Restore a small database backup into a separate target | Validate row counts, selected values and application read behavior |
| E080 | Interrupt a data backfill then resume | Work is restartable and progress measurable without duplicate transformations |

## 9. Identity and application security

**Guided labs:** L17, L19, L15. **Transfer:** ID-01, WEB-03, API-01, WEB-04.
Real-token cases use disposable Keycloak and standard libraries, not handmade crypto.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E081 | Minimal browser login with code+PKCE | Callback restores internal route; cancelling login has a usable outcome |
| E082 | Protected endpoint called without a token and with insufficient role | Correct unauthenticated versus forbidden behavior; no frontend login loop |
| E083 | API receives a token issued for a different audience | Valid signature alone does not make it acceptable |
| E084 | Login as viewer, user and admin-only | Claims and application policy explain each outcome; admin inheritance is not assumed |
| E085 | Three requests encounter expiry together | One coordinated renewal; bounded replay/failure, not repeated refresh loops |
| E086 | Logout one browser tab while another is open | Document observed local/provider/API behavior and residual access-token lifetime |
| E087 | Submit external and encoded return-route inputs | Only permitted internal navigation survives validation |
| E088 | Two users edit the same article through a test endpoint | Non-owner cannot alter content or ownership fields |
| E089 | Bulk mutation includes another owner's record | Chosen atomic/partial policy is explicit and unauthorized state stays unchanged |
| E090 | Article preview receives hostile HTML and URL values | Safe rendering/navigation policy holds; test auth/sanitization shortcuts stay out of production |

## 10. HTTP, caching and distributed reliability

**Guided labs:** L11, L13, L21. **Transfer:** WEB-05, FIN-02, OPS-02.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E091 | Conditional GET with validator | Unchanged representation returns correct no-body response; changed content updates validator |
| E092 | Cache-aside read with explicit invalidation | Post-write reads obey documented freshness policy |
| E093 | Old cache fill finishes after a write invalidation | Stale value cannot silently overwrite the chosen freshness guarantee |
| E094 | Many simultaneous cache misses for one key | Measure origin calls; bounded coalescing respects failure/cancellation |
| E095 | Retry a fake transient dependency with backoff | Permanent errors do not retry; attempts and total deadline are bounded |
| E096 | Circuit breaker around a failing fake service | Demonstrate open/recovery behavior with controllable time |
| E097 | Duplicate command with the same idempotency key | Same payload returns defined result; different payload conflicts |
| E098 | Atomically persist change and outbox message | Crash before/after commit leaves an explainable recoverable state |
| E099 | Consumer receives duplicate message after acknowledgement loss | Durable deduplication prevents duplicate business effect within documented boundary |
| E100 | Poison item fails repeatedly while good items follow | Bounded retries isolate poison work and preserve observable progress |

## 11. Testing, diagnosis, accessibility and performance

**Guided labs:** L06, L07, L16, L22. **Transfer:** QA-01, WEB-05, PREP-03.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E101 | Fix a regression using a test that fails on the old behavior | Test captures requirement rather than private implementation details |
| E102 | Test a handler with a fake clock and controlled dependency | Repeatability without sleep; state assertions survive refactoring |
| E103 | Test persistence against the real database provider | Constraint/transaction behavior unavailable from a simplistic fake is exercised |
| E104 | Check client expectations against a recorded/generated API contract | Renamed or missing required field produces an actionable failure |
| E105 | Run real-login browser tests with isolated synthetic personas | Parallel workers cannot mutate each other's fixtures; no committed auth state |
| E106 | Introduce a controlled flaky race into a lab test | Replace timing guesses with coordination and demonstrate stable repetition |
| E107 | Generate many inputs for a domain invariant | Property-style test reports a reproducible failing input/seed |
| E108 | Inject a harmless deliberately wrong branch into a lab implementation | Relevant tests fail; discuss uncovered behavior rather than relying on coverage percentage |
| E109 | Complete form/dialog/list journey using keyboard only | Labels, focus, error announcements and recovery are observed, not assumed from an automated score |
| E110 | Measure one page before/after image or lazy-load change | Fixed profile/data, repeated runs, initial asset list; separate raw/gzip/actual transfer |

## 12. Delivery, operations, algorithms and AI boundaries

**Guided labs:** L12, L14, L16, L22. **Transfer:** OPS-01, OPS-02, AI-01, PREP-03.

| ID | Build this small example | Prove or explain |
| --- | --- | --- |
| E111 | Minimal container build for an existing lab | Explain layers, dependency cache and runtime user; reproduce the artifact |
| E112 | PR check and release workflow in a disposable workflow exercise | Failed checks block release; PR events never deploy |
| E113 | Public runtime config separate from compiled files | Hashes stay identical between environments; bad config gets readable recovery |
| E114 | Structured request logs correlated with a failing database call | Locate root cause from sanitized evidence without logging secrets |
| E115 | Dependency outage, readiness change and restoration | Service recovers under a stated policy; liveness is not used to hide dependency failure |
| E116 | Roll back an application artifact in an isolated environment | Document database compatibility and what rollback cannot undo |
| E117 | Bounded LRU cache | Capacity zero/one, repeated key and eviction order; explain time/space cost |
| E118 | Interval overlap or dependency topological sort | Boundary-touching intervals or cycle detection has an explicit rule and tests |
| E119 | Validate fake extraction output before a domain command | Missing/contradictory fields or injected instructions cannot trigger approval |
| E120 | Compare two extraction configurations on synthetic labelled examples | Record field accuracy, failure classes and latency; preserve provenance and human correction |

## Turning a small example into project evidence

For each selected example, answer: what is the equivalent real boundary, what
changes when real infrastructure is involved, and what new integration test is
required? Use this transfer note in the implementation issue:

```markdown
Example: E___ / guided lab: L__
What the standalone example proved:
What it did NOT prove:
Target file/endpoint/component:
Smallest justified project change (or existing behavior verified):
New integration/failure test:
Evidence link and revision:
Changed requirement to retry next week:
```

For example, E051 proves stream ordering using controlled responses. WEB-01 must
also prove that the component uses the stream correctly, the real DTO is mapped,
loading/error states render and navigation tears down the work. E036 proves a
race in a tiny schema; FIN-01 must prove its actual mapping, handlers and persisted
financing state. Do not copy lab architecture into production without assessing it.

## Growing beyond 120

Vary one dimension at a time: input size/skew; empty/malformed/boundary input;
concurrent actor; cancellation; dependency failure; restart; permission; locale;
changed requirement. A new variant needs a new prediction or failure mode, not
just renamed variables. Keep your own index with ID, run command, status, project
link and recall date. Revisit weak examples before collecting new ones.
