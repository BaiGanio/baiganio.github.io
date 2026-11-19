# Senior Full-Stack Interview Prep: 4-Week Plan
**Stack:** .NET, Angular, SQL Server, PostgreSQL, DevOps

---

## How to use this plan

- **Time:** about 2 hours on weekdays, 3-4 hours on weekends.
- **Daily habit (30 min):** 1-2 SQL or LeetCode problems, plus explain one concept aloud in 2 minutes. Speaking is the real skill tested in interviews.
- **One flagship project** runs through all four weeks. Depth beats quantity: interviewers will ask you to defend every decision.
- **Rule:** for every topic, be able to answer *what it is, why you'd use it, what the trade-offs are, and when you would not use it.*

### The flagship project: "TaskFlow" (or any domain you know well)

A multi-tenant work-management API + Angular SPA. Pick a domain you can talk about confidently; the domain matters less than the engineering.

**Final feature set**
- Users, teams, projects, tasks, comments
- JWT auth with role/policy-based authorization
- Real-time updates (SignalR or similar)
- Background job (e.g. daily digest email, overdue task processing)
- Redis caching for read-heavy endpoints
- Message queue for an async workflow (e.g. notification sending)
- Dockerised, CI/CD pipeline, deployed live
- Structured logging, tracing, health checks

You will not build everything perfectly. Build the core well in weeks 1-2, add the rest in weeks 3-4.

---

# WEEK 1: .NET and Angular Core

**Goal:** Working full-stack skeleton with auth, and solid answers on C#, ASP.NET Core, Angular and RxJS fundamentals.

## Day 1: C# depth

**Learn**
- `async/await`: what the compiler generates, `Task` vs `ValueTask`, `ConfigureAwait`, why `.Result` deadlocks, `CancellationToken`
- LINQ: deferred execution, `IEnumerable` vs `IQueryable`, multiple enumeration pitfalls
- Generics, constraints, covariance/contravariance
- Records, pattern matching, nullable reference types
- Memory: stack vs heap, value vs reference types, GC generations, `IDisposable`/`using`, `Span<T>`

**Tasks**
1. Write a small console app that calls 3 APIs in parallel with `Task.WhenAll`, with a timeout and cancellation.
2. Demonstrate deferred execution: create a LINQ query, modify the source list, then enumerate. Explain the result.
3. Reproduce a sync-over-async deadlock in a test (or understand why it happens in classic ASP.NET contexts) and fix it.

**Interview questions**
- What happens when you `await` a method? Which thread continues?
- Difference between `Task.Run` and `async`?
- When does `IQueryable` execute against the database?
- What causes memory leaks in a managed language?

## Day 2: ASP.NET Core fundamentals

**Learn**
- Request pipeline and middleware order (routing, auth, CORS, exception handling)
- Dependency injection lifetimes: transient, scoped, singleton, and the captive dependency problem
- Controllers vs minimal APIs, filters, model binding and validation
- Options pattern, configuration layering, `IHttpClientFactory`
- Global exception handling with `ProblemDetails`
- Health checks, API versioning, Swagger/OpenAPI

**Tasks**
1. Create the solution with **Clean Architecture** layout: `Domain`, `Application`, `Infrastructure`, `Api`.
2. Write a custom middleware that adds a correlation ID to every request and log entry.
3. Add global exception handling that returns RFC 7807 `ProblemDetails`.
4. Add `/health` endpoints (liveness and readiness).

**Interview questions**
- Why does middleware order matter? Give an example that breaks.
- What is a captive dependency and how do you detect it?
- Middleware vs filter vs action: when to use which?

## Day 3: EF Core and data access

**Learn**
- DbContext lifetime, change tracking, `AsNoTracking`
- Migrations workflow and how to handle them in CI/CD
- Relationships, owned types, value converters, global query filters (soft delete, multi-tenancy)
- N+1 problem, `Include` vs projection (`Select`), split queries
- Concurrency: row versioning and optimistic concurrency
- When to use Dapper or raw SQL instead

**Tasks**
1. Model `User`, `Team`, `Project`, `TaskItem`, `Comment` with proper relationships and indexes.
2. Deliberately create an N+1 query, capture it in the SQL log, then fix it with projection.
3. Add optimistic concurrency (`RowVersion`) and write a test that triggers a `DbUpdateConcurrencyException`.
4. Implement a repository-free approach (use DbContext directly in handlers) and be ready to explain why.

**Interview questions**
- How do you find and fix N+1 queries?
- Repository pattern over EF Core: good idea or not?
- How do you handle concurrent updates to the same record?

## Day 4: Authentication and authorization

**Learn**
- JWT structure, signing, expiry, refresh tokens, and revocation strategies
- OAuth2 flows (authorization code + PKCE), OIDC basics
- ASP.NET Core Identity vs external provider (Keycloak, Entra ID, Auth0)
- Role-based vs **policy-based** vs resource-based authorization
- Common attacks: token theft, XSS/CSRF, where to store tokens in an SPA

**Tasks**
1. Implement registration, login, and refresh-token rotation.
2. Add a policy `CanEditProject` that checks team membership, and apply it via an `IAuthorizationHandler`.
3. Write integration tests: unauthorized returns 401, forbidden returns 403, authorized returns 200.

**Interview questions**
- Where should an SPA store a JWT and what are the trade-offs?
- How do you revoke a JWT?
- 401 vs 403?

## Day 5: Angular modern fundamentals

**Learn**
- Standalone components, new control flow (`@if`, `@for`), signals (`signal`, `computed`, `effect`)
- Dependency injection in Angular, `inject()`
- Routing, lazy loading, route guards (functional guards), resolvers
- Reactive forms, custom validators
- HTTP interceptors (auth header, error handling, retry)
- Change detection and `OnPush`

**Tasks**
1. Scaffold the Angular app with feature folders (`auth`, `projects`, `tasks`).
2. Implement login, an auth interceptor that attaches the token, and a functional guard.
3. Build a project list page with a reactive form to create projects, with validation and server-error display.

**Interview questions**
- How does Angular's change detection work, and what does `OnPush` change?
- Signals vs RxJS: when do you use which?
- How do you structure a large Angular app?

## Day 6 (weekend): RxJS

**Learn**
- Cold vs hot observables, `Subject`, `BehaviorSubject`, `shareReplay`
- Operators: `map`, `switchMap`, `mergeMap`, `concatMap`, `exhaustMap`, `combineLatest`, `debounceTime`, `distinctUntilChanged`, `catchError`, `retry`
- Unsubscription: `async` pipe, `takeUntilDestroyed`
- Error handling patterns

**Tasks**
1. Build a **search-as-you-type** box: debounce, ignore duplicates, cancel stale requests (`switchMap`), show loading and error state.
2. Build a form submit button protected against double-clicks using `exhaustMap`.
3. Write a marble test for a simple stream.

**Interview questions**
- `switchMap` vs `mergeMap` vs `concatMap` vs `exhaustMap`: one real use case each.
- How do you prevent memory leaks from subscriptions?

## Day 7 (weekend): Integrate and review

- Connect Angular to the API end to end (register, login, CRUD projects and tasks).
- Push to GitHub with a first README.
- Answer aloud, without notes, the interview questions from Days 1-6. Note the ones you stumbled on.

**Week 1 deliverable:** running API + SPA with auth, EF Core, and clean architecture.

---

# WEEK 2: Databases and Testing

**Goal:** Confident on indexing, query plans, transactions, and both SQL Server and PostgreSQL specifics. Backed by a benchmark repo.

## Day 8: Indexing and execution plans (SQL Server)

**Learn**
- Clustered vs non-clustered indexes, covering indexes (`INCLUDE`), filtered indexes
- Reading execution plans: seek vs scan, key lookup, estimated vs actual rows
- Statistics, parameter sniffing, plan cache
- Index fragmentation and maintenance

**Tasks**
1. Generate 1-5 million rows of test data for `TaskItem` (script or tool).
2. Run a slow query, capture the plan, add the right index, and record before/after timings and logical reads (`SET STATISTICS IO ON`).
3. Reproduce parameter sniffing with a skewed column and fix it (`OPTION (RECOMPILE)`, better index, or `OPTIMIZE FOR`).

**Interview questions**
- Why did the optimizer ignore my index?
- What is a key lookup and how do you remove it?
- What is parameter sniffing?

## Day 9: Transactions, locking, isolation

**Learn**
- ACID, isolation levels, and the anomalies each one prevents (dirty read, non-repeatable read, phantom)
- SQL Server: locking vs `READ_COMMITTED_SNAPSHOT`, deadlocks and how to read a deadlock graph
- Postgres: MVCC, no read locks, serialization failures
- Optimistic vs pessimistic concurrency

**Tasks**
1. Open two sessions and reproduce a dirty read, a non-repeatable read, and a deadlock. Write down each.
2. Fix the deadlock by consistent lock ordering.
3. Implement an "assign task" operation that is safe under concurrent requests.

**Interview questions**
- Explain each isolation level with an example.
- How would you diagnose and prevent deadlocks?
- How does MVCC differ from lock-based concurrency?

## Day 10: Advanced SQL

**Learn**
- Window functions (`ROW_NUMBER`, `RANK`, `LAG/LEAD`, running totals)
- CTEs, recursive CTEs (hierarchies), `APPLY`/`LATERAL`
- Stored procedures vs inline SQL vs ORM: trade-offs
- Partitioning, temporal tables (SQL Server)

**Tasks**
Solve these in both SQL Server and PostgreSQL syntax:
1. Top 3 most active users per team per month.
2. Running total of tasks completed per project.
3. Recursive CTE that returns a task's full sub-task tree.
4. Find duplicate records and delete all but the latest.

## Day 11: PostgreSQL specifics

**Learn**
- `EXPLAIN (ANALYZE, BUFFERS)`, reading the output
- Index types: B-tree, GIN, GiST, BRIN, partial and expression indexes
- JSONB: querying, indexing with GIN
- MVCC, dead tuples, `VACUUM`/autovacuum, bloat
- Full-text search, extensions (`pg_trgm`)
- Connection pooling (PgBouncer)

**Tasks**
1. Move the same schema to Postgres (using Npgsql/EF Core) and compare plans for the same query.
2. Store task metadata as JSONB, add a GIN index, and benchmark with and without.
3. Add a trigram index and make `LIKE '%text%'` search fast.

**Interview questions**
- Why does Postgres need VACUUM?
- When do you choose JSONB vs normalized tables?
- SQL Server vs PostgreSQL: how do you decide?

## Day 12: Testing strategy

**Learn**
- Test pyramid: unit, integration, end-to-end
- xUnit, Moq/NSubstitute, FluentAssertions
- `WebApplicationFactory` for API tests
- **Testcontainers** for real SQL Server/Postgres in tests
- Angular: Jest or Karma for components/services, Playwright or Cypress for E2E

**Tasks**
1. Write unit tests for 2 application handlers with mocked dependencies.
2. Write integration tests using `WebApplicationFactory` + Testcontainers (real database).
3. Write 1 Playwright test: login, create project, create task.
4. Enforce a minimal coverage gate later in CI.

**Interview questions**
- What do you mock and what do you not mock?
- Why prefer a real database in integration tests over in-memory providers?

## Day 13 (weekend): Build the DB performance case study repo

Create a separate repo: `db-performance-lab`.
- Scripts to generate data
- 5-6 slow query scenarios (missing index, key lookup, parameter sniffing, N+1, bad pagination with `OFFSET`, function on indexed column)
- For each: problem, plan screenshot, fix, before/after numbers
- Do it for both SQL Server and PostgreSQL where relevant
- Include keyset pagination vs offset pagination comparison

## Day 14 (weekend): Review

- Redo the daily interview questions aloud.
- Refactor Week 1 code with what you learned (indexes, concurrency handling).

**Week 2 deliverable:** tests running, DB performance repo published, flagship project supports Postgres or SQL Server.

---

# WEEK 3: DevOps and Distributed Basics

**Goal:** Everything containerised and deployed via CI/CD, with caching, messaging, and observability.

## Day 15: Docker

**Learn**
- Images vs containers, layers, caching, multi-stage builds
- `.dockerignore`, non-root user, small base images
- docker-compose: networking, volumes, environment, health checks

**Tasks**
1. Write multi-stage Dockerfiles for the API and the Angular app (nginx to serve it).
2. Write `docker-compose.yml` running API, Angular, database, Redis, and RabbitMQ with one command.
3. Reduce image size and document before/after.

**Interview questions**
- Why multi-stage builds?
- How do containers talk to each other?
- How do you handle secrets in containers?

## Day 16: CI/CD

**Learn**
- GitHub Actions (or Azure DevOps): workflows, jobs, caching, matrices, secrets, environments
- Pipeline stages: build, test, lint, security scan, build image, push, deploy
- Deployment strategies: rolling, blue/green, canary; rollback

**Tasks**
1. Pipeline that on every PR builds, runs unit and integration tests, and checks formatting.
2. On merge to main: build and push Docker image to a registry (GHCR), then deploy.
3. Add dependency scanning (Dependabot) and a container scan (Trivy).

**Interview questions**
- Walk me through your ideal pipeline.
- How do you do zero-downtime deployments and rollbacks?
- How do you handle database migrations in a deployment?

## Day 17: Cloud and Infrastructure as Code

**Learn**
- Azure basics: App Service, Container Apps or AKS, Azure SQL / Postgres Flexible Server, Key Vault, Application Insights (or the AWS equivalents)
- Terraform or Bicep: state, modules, plan vs apply
- Kubernetes basics: pod, deployment, service, ingress, config maps, secrets, probes, HPA

**Tasks**
1. Provision infrastructure with Terraform or Bicep (resource group, database, container host).
2. Store secrets in Key Vault and load them via configuration.
3. Deploy the API to Azure (or a free-tier alternative) and expose a live URL.
4. (Optional) Run the stack on a local Kubernetes cluster (kind/minikube) with manifests.

**Interview questions**
- Why Infrastructure as Code?
- Explain Kubernetes readiness vs liveness probes.
- How do you manage secrets and environment configuration?

## Day 18: Caching and background work

**Learn**
- Cache-aside pattern, TTL, invalidation strategies, cache stampede
- Redis data types, distributed cache in ASP.NET Core, output caching
- HTTP caching (ETag, Cache-Control)
- Background jobs: `BackgroundService`, Hangfire, Quartz

**Tasks**
1. Cache the "project dashboard" endpoint with Redis, and invalidate it on task updates.
2. Measure latency with and without cache (k6 or bombardier).
3. Add a Hangfire job for daily overdue-task digests, with a retry policy.

**Interview questions**
- What are the hardest problems with caching?
- How do you prevent a cache stampede?

## Day 19: Messaging and reliability

**Learn**
- Queues vs topics, at-least-once delivery, idempotent consumers
- **Outbox pattern**: why dual writes fail
- Retries, dead-letter queues, poison messages
- MassTransit with RabbitMQ (or Azure Service Bus)
- Eventual consistency, saga basics

**Tasks**
1. When a task is assigned, publish an event via the outbox table.
2. Build a notification consumer that is idempotent (safe to receive the same message twice).
3. Simulate failure: kill the consumer mid-processing and confirm the message is retried, then lands in the dead-letter queue after N failures.

**Interview questions**
- How do you guarantee a database write and a message publish both happen?
- What is idempotency and how do you implement it?
- Monolith vs microservices: what would make you split a service out?

## Day 20 (weekend): Observability and real-time

**Learn**
- Structured logging (Serilog), log levels, correlation IDs
- OpenTelemetry: traces, metrics, exporters; Prometheus + Grafana or Application Insights
- The three pillars and the four golden signals
- SignalR: hubs, groups, scaling with a backplane (Redis)

**Tasks**
1. Add Serilog with JSON output and correlation IDs.
2. Add OpenTelemetry tracing across API, database, and queue, and view a trace in Jaeger or Grafana.
3. Build a Grafana dashboard: request rate, error rate, p95 latency.
4. Add a SignalR hub so Angular receives live task updates.

## Day 21 (weekend): Polish and deploy

- Finish the live deployment.
- Write the README (see checklist below).
- Redo the daily interview questions aloud.

**Week 3 deliverable:** dockerised system with CI/CD, live URL, cache, queue, and observability.

---

# WEEK 4: System Design and Interview Polish

**Goal:** Think and communicate like a senior engineer; tighten weak spots.

## Days 22-25: One system design per day

Use this structure every time (spend 45 minutes):

1. **Clarify requirements** (functional and non-functional, scale, users)
2. **Estimate** (requests per second, storage, bandwidth)
3. **API and data model**
4. **High-level architecture**
5. **Deep dive** on the hardest part
6. **Bottlenecks, failure modes, trade-offs**

**Designs to practice**
| Day | Design | Key concepts |
|---|---|---|
| 22 | URL shortener | ID generation, hashing, caching, read-heavy scaling |
| 23 | Notification service | queues, retries, idempotency, fan-out, rate limits |
| 24 | Real-time chat or live dashboard | WebSockets/SignalR, presence, scaling connections, ordering |
| 25 | E-commerce checkout | transactions, inventory consistency, sagas, payments idempotency |

**Concepts to be fluent in:** horizontal vs vertical scaling, load balancing, CDN, sharding vs replication, read replicas, CAP theorem, consistency models, rate limiting, API gateway, circuit breaker, event-driven architecture.

**For each design, record:** your diagram, the trade-offs you chose, and what you would change at 10x scale.

## Day 26: Behavioural and senior-level questions

Prepare 6-8 stories in **STAR** format (Situation, Task, Action, Result):
- A production incident you handled
- A technical disagreement and how you resolved it
- A time you mentored someone
- A project you led or a decision you owned
- A failure and what you learned
- Improving performance, quality, or process
- Handling unclear requirements or pressure

**Also prepare answers for**
- "How do you do code reviews?"
- "How do you estimate work?"
- "How do you balance tech debt vs features?"
- "Tell me about the architecture of your project and what you would do differently."

## Day 27: Mock interviews

1. Do a full **mock technical interview** with a friend or an AI tool: 20 min coding, 20 min database, 20 min system design.
2. Do a **project walkthrough** (10 minutes): problem, architecture diagram, key decisions, trade-offs, what went wrong.
3. Record yourself and note filler words and unclear explanations.

## Day 28: Final review

- Review your weak-spot list.
- Re-read your README and be ready to explain every technology choice.
- Prepare 5 questions to ask the interviewer (team structure, deployment process, on-call, tech debt, growth).
- Rest.

---

# README Checklist (for every GitHub repo)

- One-paragraph description of the problem
- **Architecture diagram**
- Tech stack with a short reason for each choice
- Setup in three commands (`docker compose up`)
- Live demo link and screenshots
- **"Design decisions and trade-offs"** section (this is what interviewers read)
- Testing and CI badge
- "What I would improve next" section

---

# Weekly Self-Check

At the end of each week, answer 10 questions per topic without notes:

- Cannot explain it aloud in 2 minutes: study it again.
- Can explain but not the trade-offs: dig deeper.
- Can explain, give trade-offs, and give an example from your project: done.

---

# Final Deliverables

| Deliverable | Status |
|---|---|
| Flagship full-stack project (live URL, CI/CD, tests, README) | ☐ |
| DB performance lab repo (SQL Server + PostgreSQL benchmarks) | ☐ |
| 4 system design write-ups | ☐ |
| 6-8 STAR stories | ☐ |
| Project walkthrough rehearsed | ☐ |

---

# Suggested Resources

- **C# / .NET:** Microsoft Learn, *C# in Depth* (Jon Skeet), Nick Chapsas and Milan Jovanovic (YouTube)
- **Angular:** angular.dev, Deborah Kurata, RxJS Marbles
- **SQL:** Use The Index, Luke; Brent Ozar (SQL Server); *The Art of PostgreSQL*
- **System design:** *Designing Data-Intensive Applications* (read selectively), ByteByteGo
- **DevOps:** Docker docs, GitHub Actions docs, Kubernetes basics tutorial
- **Practice:** LeetCode (easy/medium), SQLZoo, StrataScratch or DataLemur for SQL

---

**If time is short, cut in this order:** Kubernetes, Terraform, SignalR, advanced Postgres extensions. **Never cut:** the flagship project, indexing and transactions, system design practice, and speaking your answers aloud.
