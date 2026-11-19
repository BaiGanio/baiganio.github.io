namespace L01.Core;

public sealed record SourceResult(string Source, string Value);

public interface ICourseSource
{
    string Name { get; }
    Task<SourceResult> GetAsync(int courseId, CancellationToken ct);
}

/// <summary>
/// A fake source that never finishes on its own. It waits on a "gate".
/// The test opens the gate with Succeed(...) or Fail(...), so the test
/// decides when and in which order sources complete. No delays, no real time.
/// </summary>
public sealed class FakeSource(string name) : ICourseSource
{
    private readonly TaskCompletionSource<string> _gate =
        new(TaskCreationOptions.RunContinuationsAsynchronously);
    private readonly TaskCompletionSource _started =
        new(TaskCreationOptions.RunContinuationsAsynchronously);

    public string Name { get; } = name;

    /// <summary>Completes when GetAsync has been called.</summary>
    public Task Started => _started.Task;

    /// <summary>True when the source stopped because its token was cancelled.</summary>
    public bool WasCancelled { get; private set; }

    public void Succeed(string value) => _gate.TrySetResult(value);
    public void Fail(Exception ex) => _gate.TrySetException(ex);

    public async Task<SourceResult> GetAsync(int courseId, CancellationToken ct)
    {
        _started.TrySetResult();
        try
        {
            // Wait for the gate to open OR for the token to be cancelled.
            var value = await _gate.Task.WaitAsync(ct);
            return new SourceResult(Name, value);
        }
        catch (OperationCanceledException)
        {
            WasCancelled = true;
            throw;
        }
    }
}
