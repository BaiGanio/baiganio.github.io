# Labs

> **Moved (2026-10-01).** The BGAPI labs now live in the BGAPI repo:
> `/Users/lk/Projects/TeamKepler/BGAPI/Docs/labs/` — 14 labs (B01-B14), each one a
> migration of real BGAPI code with the file paths and the tests to write.
>
> What stays here: the website-only labs (L05 TypeScript states, L06 RxJS, L07 Angular
> forms, L15 safe browser rendering, L17 OIDC in the browser) and the finished
> `L01-async/` sandbox, which is the warm-up for BGAPI lab **B09**.
>
> The progress table below is history. Track progress in the BGAPI labs README.

One folder per lab: `Lxx-<topic>/`. Each folder has a `README.md` with the steps,
the questions and a **Done checklist**. The lab cards are in [../LABS.md](../LABS.md).

## How to mark a lab as done

1. Tick every box in the lab's **Done checklist**.
2. In the table below: set **Status** to `done`, fill **Done on** (YYYY-MM-DD) and **Recall on** (+7 days).
3. Set `**Status:** done` at the top of the lab's README.
4. On the recall date, do the lab's **Recall** task. Then set **Recall** to `ok` or `redo`.

Status values: `todo` → `doing` → `done`. Only one lab is `doing` at a time.

## Progress

| Lab | Topic | Status | Done on | Recall on | Recall |
| --- | --- | --- | --- | --- | --- |
| [L01](L01-async/) | Async, cancellation and failure | todo | | | |
| L02 | Dependency lifetimes and request isolation | todo | | | |
| L03 | LINQ and actual database work | todo | | | |
| L04 | Memory, subscriptions and ownership | todo | | | |
| L05 | TypeScript states and runtime boundaries | todo | | | |
| L06 | RxJS ordering, recovery and teardown | todo | | | |
| L07 | Forms, validation and recoverable drafts | todo | | | |
| L08 | SQL window queries and indexing | todo | | | |
| L09 | Transactions, locks and deadlocks | todo | | | |
| L10 | Pagination under changing data | todo | | | |
| L11 | HTTP caching and invalidation | todo | | | |
| L12 | Data structures with a project connection | todo | | | |
| L13 | Bounded resilience | todo | | | |
| L14 | Extraction with untrusted output | todo | | | |
| L15 | Safe browser rendering | todo | | | |
| L16 | Reviewing an imperfect change | todo | | | |
| L17 | Real identity in a tiny client | todo | | | |
| L18 | Runtime configuration and boot failure | todo | | | |
| L19 | Resource ownership and overposting | todo | | | |
| L20 | Persisted optimistic concurrency | todo | | | |
| L21 | Idempotency and outbox crash points | todo | | | |
| L22 | Observability and recovery | todo | | | |

Suggested order (from [LABS.md](../LABS.md#the-first-six-sessions)): L01 → L05 → L06 → L18, then by milestone.
