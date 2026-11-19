# Draft implementation backlog

Local issue drafts, 2026-09-28. Not published. Lyuben implements every assignment.
Estimates are focused hours including tests/review, excluding major environment
blockers. Split anything exceeding two workdays. These are programme IDs, not
GitHub issue numbers. Resolve dependencies to real links when publishing.

Every item inherits the [coding task's definition of done](../../CODING-TASK.md).
Baseline current behavior first: if acceptance already passes, document evidence
and choose the next unmet case instead of rebuilding it. Existing BGAPI Azure
Boards work must be reconciled before creating duplicate tickets.

## Standalone example before project change

Follow the [22 guided labs](LABS.md), with extra variants from the
[120-example bank](EXERCISE-BANK.md). Add lab/example, result, project transfer test
and recall date to each issue. Lab completion does not close the implementation
issue. Do not publish 120 separate issues by default: use example checklists in
the relevant feature issue, splitting only substantial independent work.

| Implementation issue | Preparation lab / bank examples |
| --- | --- |
| PREP-01, PREP-02 | L01 / E001-E004; trace existing behavior and record limits |
| WEB-01 | L05, L06 / E041-E043, E051-E054 |
| WEB-02 | L18 / E113 |
| ID-01, WEB-03 | L17 / E081-E087; API matcher E047 |
| API-01 | L19 / E088-E089 |
| API-02, WEB-04 | L07, L15 / E025, E057, E090 |
| QA-01 | E101-E109; real-infrastructure tests after isolated tests |
| OPS-01 | L22 release variant / E111-E113 |
| DB-01 | L03, L08, L10 / E031-E034, E061-E070 |
| FIN-01 | L09, L20 / E035-E039, E071-E075 |
| FIN-02 | L02, L13, L21 / E095-E100 |
| OPS-02 | L22 / E079-E080, E114-E116 |
| WEB-05 | L04, L11 / E055-E060, E091-E094, E109-E110 |
| AI-01 | L14 / E119-E120 |
| PREP-03 | L12, L16 / E117-E118; changed-requirement retests |

Start L01 on day one while PREP-01 is in progress. Then L05/L06 lead to WEB-01.
Budget small labs inside the programme's learning time; if a lab takes longer,
revise the feature date instead of adding hidden overtime.

## First milestone: evidence and a public journey

### PREP-01 — Establish baseline and personal diagnostic

**Owner:** website (cross-repository notes). **Priority:** P0. **Estimate:** 4-6h.
**Depends on:** none.

- [ ] Record revisions, dirty state, versions, startup commands and required services
  for all three repos; preserve unrelated changes.
- [ ] Run existing build/tests where feasible; record exact failures and missing
  prerequisites, distinguishing environment failures from application defects.
- [ ] Inventory routes and map CV strengths to observable evidence; score core skills.
- [ ] Trace a course request from component through API to storage.
- [ ] List three unknowns and choose the next issue using evidence.

**Edge cases:** stale instructions; missing database; successful build but no tests.
**Evidence:** baseline note with commands/results and no secrets.
**Explain:** what is working, what is only configured, and what is unverified?

### PREP-02 — Establish integration contracts and disposable setup

**Owner:** BGAPI; link Keycloak/website consumers. **P0. Estimate:** 4-8h.
**Depends on:** PREP-01.

- [ ] Start only dependencies needed for the core using existing guides.
- [ ] Record sanitized course list/detail contracts, null/missing behavior, auth
  responses, and profile/identity mapping assumptions.
- [ ] Check actual local browser origin/preflight; trace effective configuration.
- [ ] Choose repeatable synthetic data/reset and an explicit local port convention.
- [ ] Verify whether OpenAPI exposes the required contracts; draft smallest fix if not.

**Edge cases:** API unavailable, empty database, malformed ID, unexpected null,
CORS failure before a response is readable. **Evidence:** contract matrix and
local setup steps. **Explain:** transport error versus application error.

### WEB-01 — Replace one hardcoded course journey

**Owner:** website. **P0. Estimate:** 8-12h, split list/detail if needed.
**Depends on:** PREP-02.

- [ ] Typed list/detail from real BGAPI; success/loading/empty/error/not-found UI.
- [ ] External/local asset images replace embedded photos for this feature.
- [ ] Feature lazy-loaded; explicit state updates compatible with zoneless target.
- [ ] Old routes/content accounted for; keyboard controls and bg/en labels work.
- [ ] Component tests cover state transitions, retry and stale response suppression.

**Edge cases:** slow A after fast B, navigation during load, broken image, API down.
**Evidence:** demo and relevant test command. **Explain:** signal versus observable,
why cancellation is different for reads and writes.

### WEB-02 — Runtime config and static navigation

**Owner:** website. **P0. Estimate:** 5-8h. **Depends on:** PREP-01; integrates WEB-01.

- [ ] Validate public config before auth/API construction and expose it through DI.
- [ ] Same compiled JS/CSS hashes run with two public config files.
- [ ] Missing/invalid config offers readable recovery; no credentials in artifact.
- [ ] Direct URL, refresh and callback preserve path/query under static hosting.
- [ ] Document cache/fallback status behavior rather than assume host controls.

**Edge cases:** stale config, malformed JSON, missing field, callback query loss,
external return URL. **Explain:** build artifact versus deployment configuration.

## Second milestone: trustworthy identity and protected editing

### ID-01 — Validate local OIDC contract and test personas

**Owner:** Keycloak. **P0. Estimate:** 5-8h. **Depends on:** PREP-02, WEB-02.

- [ ] Inspect effective disposable realm: public client, code+S256, issuer, API
  audience, allowed origins, exact callback/logout URIs and role mappings.
- [ ] Establish no-role/viewer/user A/user B/admin-only personas; admin+user only
  where explicitly needed. Keep credentials out of committed realm/evidence.
- [ ] Verify real access-token claims without saving token strings.
- [ ] Document expiry, session/refresh settings, locale support and reset procedure.
- [ ] Distinguish initial realm import from migration of an existing realm.

**Edge cases:** role missing from scope, audience missing, admin lacks user,
provider unavailable, subject not mapped to application user.
**Evidence:** sanitized config matrix and smoke result.
**Explain:** realm role versus client role, ID token versus access token.
**Scope:** disposable environment; live trust/role changes follow owning repo review.

### WEB-03 — Real login, session lifecycle and role-aware profile

**Owner:** website. **P0. Estimate:** 10-16h; split login and failure handling.
**Depends on:** ID-01, WEB-02.

- [ ] Maintained library handles code+PKCE, callback and logout.
- [ ] Internal deep link and language restored; unsafe return URL rejected.
- [ ] Only intended API requests receive access tokens.
- [ ] Role matrix controls UI; profile missing/application access denied are explicit.
- [ ] Concurrent expiry coordinates refresh; repeated 401 stops; 403 never loops.
- [ ] Failed writes are not blindly replayed; reload/multi-tab behavior documented.

**Edge cases:** cancelled login, expired token, invalid audience, refresh failure,
lookalike API hostname, logout in another tab, unprovisioned user.
**Evidence:** focused interceptor/session tests plus real login.
**Explain:** why route guards cannot enforce backend authorization.

### API-01 — Enforce article ownership and prevent overposting

**Owner:** BGAPI. **P0 for editing. Estimate:** 8-12h.
**Depends on:** PREP-02; ID-01 for real identity tests.

- [ ] Trace controller/service/repository ownership handling before choosing fix.
- [ ] Write failing owner/non-owner update/delete tests, including bulk deletion.
- [ ] Define who may edit; do not invent admin override without an explicit policy.
- [ ] Use request DTO allowlists; ownership derived from trusted identity/persisted data.
- [ ] Test missing record, ownership spoof, mixed-owner bulk request and unchanged
  persisted data on failure. Document atomic bulk behavior and 403/404 policy.

**Evidence:** regression tests and persisted-state assertions.
**Explain:** role authorization versus resource authorization; mass assignment.
**Scope:** targeted article path, no unrelated service-manager rewrite.

### API-02 — Agree structured validation and failure contracts

**Owner:** BGAPI. **P1. Estimate:** 4-8h. **Depends on:** PREP-02.

- [ ] Selected feature has typed validation and stable safe error codes/field names.
- [ ] Problem Details status/type and correlation are consistent; no stack traces.
- [ ] Contract checks distinguish 400/401/403/404/conflict/unexpected failure.
- [ ] Document compatibility for existing consumers and generic legacy fallback.

**Edge cases:** malformed JSON, oversized/empty field, unknown error code,
validation failure after a stale edit. **Explain:** client validation is usability,
server validation is authority. **Scope:** one feature before global migration.

### WEB-04 — Article editor that survives real failures

**Owner:** website. **P1. Estimate:** 8-12h.
**Depends on:** API-01, API-02, WEB-03.

- [ ] Create/edit/delete own article; unauthorized attempt denied by API.
- [ ] Field errors localized and accessible; draft preserved on failure.
- [ ] Duplicate clicks suppressed, without claiming server idempotency.
- [ ] Missing/stale record behavior explicit; leave-with-unsaved-changes handled.
- [ ] Article content rendered safely; no bypass of sanitization for convenience.

**Edge cases:** save succeeds but response lost, malicious HTML, Unicode/long title,
role removed, navigation mid-save. **Evidence:** component and API-backed journey.
**Explain:** optimistic UI, recovery and ownership are separate concerns.

### QA-01 — A small reliable end-to-end suite

**Owner:** website; fixtures in owning repos. **P0. Estimate:** 6-10h.
**Depends on:** WEB-01, WEB-03; extend after WEB-04.

- [ ] Real disposable Keycloak form login, anonymous journey and forbidden persona.
- [ ] Deterministic users/data; parallel tests cannot corrupt each other's state.
- [ ] No production account dependency; no token/state artifacts committed.
- [ ] Session reuse proven with chosen adapter or login per worker documented.
- [ ] Keyboard and bg/en smoke checks; failure diagnostics sanitized.

**Edge cases:** expiry between tests, unavailable identity provider, leftover records.
**Explain:** mock boundary and what only a real integration test establishes.

### OPS-01 — Checks gate release

**Owner:** website initially; API checks stay in BGAPI. **P0. Estimate:** 5-8h.
**Depends on:** WEB-01, QA-01; preliminary checks can start earlier.

- [ ] Relevant build/tests run on PR; PR event cannot deploy.
- [ ] Agreed release branch/manual flow deploys only after required checks.
- [ ] Deliberate failing check blocks release; artifacts tied to revisions.
- [ ] Bundle baseline and reproducible compressed-size check recorded separately.
- [ ] Setup/demo and static-host rollback documented and rehearsed locally first.

**Edge cases:** failed E2E, wrong artifact path, stale config, concurrent releases.
**Explain:** build once/promote versus rebuild, what rollback does not undo.

## Third milestone: database and backend depth

### DB-01 — Reproducible SQL performance study

**Owner:** BGAPI lab. **P1. Estimate:** 8-12h for one engine; second engine separate.
**Depends on:** PREP-01.

- [ ] Seed synthetic dataset with documented scale/skew; begin small and scale when useful.
- [ ] Capture actual plan, row counts, latency and logical reads/buffers for one
  realistic query. Record server version, hardware, warmup and repeated runs.
- [ ] Improve index/projection/pagination without changing result semantics.
- [ ] Record before/after, index write/storage cost, and where optimization loses.
- [ ] Add a parameterized SQL/injection check and bounded result size.

**Edge cases:** skew, equal sort keys, deep pages, cold/warm cache, nulls.
**Explain:** why this index; why optimizer might still scan. SQL Server setup on
ARM must use a supported environment; PostgreSQL does not substitute for SQL Server
specific behavior. **Evidence:** runnable scripts and short case study.

### FIN-01 — Concurrent financing decisions cannot overwrite each other

**Owner:** BGAPI ScroogeCorp. **P1. Estimate:** 8-12h.
**Depends on:** PREP-01; existing integration infrastructure.

- [ ] Run existing tests and trace aggregate/handler/repository transaction boundary.
- [ ] Coordinate two independent DB contexts/connections reading the same submitted
  request, then competing approve/reject operations without timing-only sleeps.
- [ ] At most one transition wins; loser gets a defined conflict or equivalent
  policy; assert persisted state with a fresh read.
- [ ] Cover repeated command, missing request and failed-save behavior.
- [ ] Explain concurrency token/conditional update/locking choice and migration impact.

**Edge cases:** approval over credit limit, currency mismatch, stale read,
response lost after commit. Existing domain validation is not a substitute for a
concurrent DB test. **Evidence:** deterministic real-DB regression test.

### FIN-02 — Idempotent command and reliable notification

**Owner:** BGAPI ScroogeCorp. **P2. Estimate:** 16-24h; split into three issues.
**Depends on:** FIN-01.

1. Define idempotency key scope, same-key/same-payload result, same-key/different-
   payload conflict, concurrent duplicates and retention.
2. Persist business change and outbox record atomically; worker publishes to a
   disposable local sink/queue with bounded retries and poison-item handling.
3. Deduplicate consumer business effects durably; simulate crash before commit,
   after commit/before publish, and after delivery/before acknowledgement.

**Acceptance:** one intended business effect under replay, recoverable pending
work, visible retry state; no claim of globally exactly-once delivery. Do not send
real email/notifications during labs. Use a broker only when the exercise needs it.
**Evidence:** failure-injection integration tests and short sequence explanation.

## Fourth milestone: operation, frontend depth and portfolio

### OPS-02 — Trace, diagnose, rollback and restore

**Owner:** BGAPI, with separate Keycloak recovery child issue. **P2. 12-20h; split.**
**Depends on:** working core; FIN-02 for worker traces.

- [ ] Correlate an API request through database and worker where applicable.
- [ ] Measure rate/errors/p95 against a specified synthetic workload; log no tokens.
- [ ] Demonstrate dependency outage and distinct readiness/liveness behavior.
- [ ] Rehearse compatible application rollback; explain why DB migrations may need
  forward repair or expand/contract instead of a destructive down migration.
- [ ] Restore a disposable backup and validate application/identity behavior;
  record measured recovery time and potential data loss, not invented targets.

**Explain:** what alerts matter; why a single-node homelab is not high availability.
**Scope:** isolated environments, no unsolicited paid infrastructure.

### WEB-05 — Measured frontend hardening and cache semantics

**Owner:** website; API conditional-cache child if needed. **P2. 10-16h; split.**
**Depends on:** WEB-04, OPS-01.

- [ ] Finish zoneless migration, including tests and overlays; explain notifications.
- [ ] Repeat documented initial-resource/LCP measurement and enforce stable gates.
- [ ] Keyboard, focus, labels, responsive layout and automated a11y checks pass on
  named browser/viewport matrix; manual checks complement automation.
- [ ] Define cache key, TTL/revalidation and write invalidation; no private-data leak.
- [ ] Test stale refetch racing a write. Reload is not promised to bypass every cache.

**Evidence:** measurement report and behavior tests; choose no cache if unnecessary.
**Explain:** responsiveness versus stale data, raw size versus transferred bytes.

### AI-01 — Bounded extraction evaluation

**Owner:** BGAPI lab using existing integration seam. **Optional. 8-12h.**
**Depends on:** known ScroogeCorp intake contract.

- [ ] Synthetic labelled corpus includes missing/ambiguous fields and adversarial text.
- [ ] Evaluate field accuracy, failure classes and latency; record model/config version.
- [ ] Model output cannot bypass schema/domain validation or approve financing.
- [ ] Preserve provenance and correction path; cancellation/timeouts demonstrated.

**Explain:** confidence versus correctness, deterministic tests versus variable
outputs. **Scope:** no new Aperio implementation required; no private invoices.

### PREP-03 — Evidence portfolio and independent mock review

**Owner:** website index; evidence stays with implementation. **P1 throughout.**
**Estimate:** 2-4h/week, deeper final review in weeks 11-12.

- [ ] Weekly five-minute demo and changed-requirement retest without assistance.
- [ ] Four design exercises, six factual STAR stories and two technical case studies.
- [ ] Ten-minute final demo covers allowed/denied/failure/recovery journeys.
- [ ] Fresh setup check; passing evidence linked by revision; limitations explicit.
- [ ] Mock rubric records requirements/correctness/testing/tradeoffs/communication.

**Explain:** strongest decision, biggest mistake, what you would remove, and what
would change at 10x scale. Completion means you can defend and modify the work,
not merely that the documents exist.
