# L01 — Async, cancellation and failure

**Status:** todo  ·  **Time:** 90-120 min for the lab + 30-60 min for the BGAPI part
**Card:** [LABS.md › L01](../../LABS.md#l01--async-cancellation-and-failure)

## What you build

A service that gets course info from 3 fake sources **at the same time**:
`catalogue`, `availability`, `rating`. No network, no database, no Docker.

## What is already here

| File | Who writes it | What it is |
| --- | --- | --- |
| `L01.Core/FakeSource.cs` | done | Fake source. It waits on a "gate". The test opens the gate. |
| `L01.Tests/CourseInfoServiceTests.cs` | done | 5 tests = the 5 cases below. They are the spec. |
| `L01.Core/CourseInfoService.cs` | **you** | The real work. Follow the 5 TODOs. |

Do not change the tests to make them pass. Change them only if you can explain why the test is wrong.

## How the fake source works

```
test calls GetAsync ──► source says "Started" ──► waits on gate
                                                    │
        test: _cat.Succeed("C# 101") ───────────────┤──► returns SourceResult
        test: _cat.Fail(ex)          ───────────────┤──► throws ex
        token cancelled              ───────────────┘──► WasCancelled = true, throws OperationCanceledException
```

The test decides **when** and **in which order** each source finishes. So there are no `Task.Delay`s and no flaky timing.
The deadline uses `FakeTimeProvider`: the test moves the clock with `_time.Advance(...)`.

## Steps

1. Open the folder: `cd docs/interview-prep/labs/L01-async`
2. Run the tests: `dotnet test` → all 5 fail. That is correct.
3. Read `CourseInfoServiceTests.cs` top to bottom. Understand each case before coding.
4. Write the policy below (already filled with option A — change it if you pick B, and change test 2 too).
5. Do TODO 1 + 2 in `CourseInfoService.cs` → tests 1 and 5 pass.
6. Do TODO 3 + 4 → test 2 passes. (First try only `Task.WhenAll`. See test 2 fail. That is the lesson.)
7. Do TODO 5 → tests 3 and 4 pass.
8. `dotnet test` → 5/5 green.
9. Answer the questions below in your own words.
10. Do the BGAPI part.
11. Tick the checklist. Mark L01 done in [../README.md](../README.md).

Stuck more than 20 min on one TODO? Ask for a hint, not the answer.

## Policy (write before coding)

> If one source fails, the whole call fails with that source's original exception.
> The other sources get cancelled, and the call waits for them to stop before it throws.
> Caller cancel → `OperationCanceledException`. Deadline → `TimeoutException`.

## Cases (= tests)

| # | Case | Test |
| --- | --- | --- |
| 1 | All 3 start before any result; output has all 3 | `All_three_start_before_any_result_and_all_are_returned` |
| 2 | One fails → call fails, siblings cancelled | `One_source_fails_whole_call_fails_and_siblings_are_cancelled` |
| 3 | Caller cancels → cancellation, not an error | `Caller_cancels_and_it_is_reported_as_cancellation` |
| 4 | Deadline passes → timeout, waiting source stops | `Deadline_passes_while_one_source_waits_and_it_is_a_timeout` |
| 5 | Other finish order → results keep their source | `Different_completion_order_keeps_each_result_with_its_source` |

## Explain (write your answers here)

1. Does `Task.WhenAll` cancel the other tasks when one fails? What does test 2 show?
   > …
2. Who is responsible for cancelling the siblings — the source, `WhenAll`, or your service?
   > …
3. How does your code tell "caller cancelled" apart from "deadline passed"?
   > …
4. Why do the tests use gates and `FakeTimeProvider` instead of `Task.Delay`?
   > …
5. `await` on a `WhenAll` task throws only the first exception. Where are the others?
   > …

## BGAPI part (real code)

Repo: `/Users/lk/Projects/TeamKepler/BGAPI`. Suggested path to trace (the upload / extraction flow):

- `APIs/BGAPI/Controllers/Public/ScroogeCorpController.cs` → `Upload(..., CancellationToken ct)`
- `Infrastructure/Services/BGAPI.ApplicationServices/ScroogeCorp/Commands/UploadTradeDocumentHandler.cs`
- `Infrastructure/Services/BGAPI.ApplicationServices/ScroogeCorp/Extraction/AperioVisionTradeDocumentExtractor.cs`

Answer:

1. Where does the token come from, and does it reach every awaited call?
   > …
2. Is there any call that ignores the token, or a `CancellationToken.None`?
   > …
3. What happens if the client disconnects in the middle of the upload? Is any work half done?
   > …
4. Is there a real gap? If yes, what is the smallest fix? If no, which test proves it?
   > …

Fix only a real gap, in a BGAPI branch. A library call that cannot be cancelled is a limit to write down, not a bug.

## Done checklist

- [ ] `dotnet test` → 5/5 pass (paste the summary line below)
- [ ] Policy written before coding
- [ ] Explain questions 1-5 answered
- [ ] BGAPI questions 1-4 answered
- [ ] Explained it aloud in 2 minutes without notes

Test result:

```
(paste here)
```

## Recall (one week after done)

- [ ] Without looking at your code: add a limit of max 2 sources running at the same time. Keep all 5 tests green. Add one test that proves the limit.
