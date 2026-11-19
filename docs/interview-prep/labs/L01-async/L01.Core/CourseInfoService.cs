namespace L01.Core;

public sealed record CourseInfo(SourceResult Catalogue, SourceResult Availability, SourceResult Rating);

/// <summary>
/// YOU WRITE THIS. Policy (see README): if one source fails, the whole call fails.
/// </summary>
public sealed class CourseInfoService(
    ICourseSource catalogue,
    ICourseSource availability,
    ICourseSource rating,
    TimeProvider time)
{
    public async Task<CourseInfo> GetAsync(int courseId, TimeSpan deadline, CancellationToken ct)
    {
        // TODO 1: Make a deadline token that uses the (fake) clock:
        //           using var deadlineCts = new CancellationTokenSource(deadline, time);
        //         Link it with the caller's token:
        //           using var linked = CancellationTokenSource.CreateLinkedTokenSource(ct, deadlineCts.Token);

        // TODO 2: Start all 3 tasks first, with linked.Token. Do NOT await them one by one.

        // TODO 3: When one task fails, cancel the other two (linked.Cancel()).
        //         Task.WhenAll does NOT do this for you.
        //         Hint: loop with Task.WhenAny over the tasks that are still running.

        // TODO 4: Make sure all 3 tasks have finished before you return or throw
        //         (no orphaned tasks). Build CourseInfo from the task variables,
        //         not from the order in which they finished.

        // TODO 5: Decide what to throw:
        //           - a source failed           -> throw that ORIGINAL exception
        //           - caller cancelled (ct)     -> OperationCanceledException
        //           - deadline passed           -> TimeoutException

        await Task.CompletedTask; // remove this line when you start
        throw new NotImplementedException();
    }
}
