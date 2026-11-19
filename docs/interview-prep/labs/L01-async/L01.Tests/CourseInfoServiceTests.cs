using L01.Core;
using Microsoft.Extensions.Time.Testing;

namespace L01.Tests;

public class CourseInfoServiceTests
{
    // Safety net: a bug makes the test FAIL after 2 s instead of hanging forever.
    // This is not a timing assertion.
    private static readonly TimeSpan Hang = TimeSpan.FromSeconds(2);
    private static readonly TimeSpan Deadline = TimeSpan.FromSeconds(5);

    private readonly FakeSource _cat = new("catalogue");
    private readonly FakeSource _avail = new("availability");
    private readonly FakeSource _rating = new("rating");
    private readonly FakeTimeProvider _time = new();

    private CourseInfoService Sut() => new(_cat, _avail, _rating, _time);

    private Task AllStarted() =>
        Task.WhenAll(_cat.Started, _avail.Started, _rating.Started).WaitAsync(Hang);

    // Case 1
    [Fact]
    public async Task All_three_start_before_any_result_and_all_are_returned()
    {
        var call = Sut().GetAsync(1, Deadline, CancellationToken.None);

        await AllStarted();
        Assert.False(call.IsCompleted);

        _cat.Succeed("C# 101");
        _avail.Succeed("12 seats");
        _rating.Succeed("4.7");
        var info = await call.WaitAsync(Hang);

        Assert.Equal(new SourceResult("catalogue", "C# 101"), info.Catalogue);
        Assert.Equal(new SourceResult("availability", "12 seats"), info.Availability);
        Assert.Equal(new SourceResult("rating", "4.7"), info.Rating);
    }

    // Case 2
    [Fact]
    public async Task One_source_fails_whole_call_fails_and_siblings_are_cancelled()
    {
        var call = Sut().GetAsync(1, Deadline, CancellationToken.None);
        await AllStarted();

        _avail.Fail(new InvalidOperationException("availability is down"));

        var ex = await Assert.ThrowsAsync<InvalidOperationException>(() => call.WaitAsync(Hang));
        Assert.Equal("availability is down", ex.Message);
        Assert.True(_cat.WasCancelled, "catalogue was left running");
        Assert.True(_rating.WasCancelled, "rating was left running");
    }

    // Case 3
    [Fact]
    public async Task Caller_cancels_and_it_is_reported_as_cancellation()
    {
        using var cts = new CancellationTokenSource();
        var call = Sut().GetAsync(1, Deadline, cts.Token);
        await AllStarted();

        _cat.Succeed("C# 101");
        cts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => call.WaitAsync(Hang));
        Assert.True(_avail.WasCancelled);
        Assert.True(_rating.WasCancelled);
    }

    // Case 4
    [Fact]
    public async Task Deadline_passes_while_one_source_waits_and_it_is_a_timeout()
    {
        var call = Sut().GetAsync(1, Deadline, CancellationToken.None);
        await AllStarted();

        _cat.Succeed("C# 101");
        _avail.Succeed("12 seats");
        _time.Advance(Deadline); // move the fake clock; rating is still waiting

        await Assert.ThrowsAsync<TimeoutException>(() => call.WaitAsync(Hang));
        Assert.True(_rating.WasCancelled, "rating was left running after the deadline");
    }

    // Case 5
    [Fact]
    public async Task Different_completion_order_keeps_each_result_with_its_source()
    {
        var call = Sut().GetAsync(1, Deadline, CancellationToken.None);
        await AllStarted();

        _rating.Succeed("4.7");
        _avail.Succeed("12 seats");
        _cat.Succeed("C# 101");
        var info = await call.WaitAsync(Hang);

        Assert.Equal("catalogue", info.Catalogue.Source);
        Assert.Equal("availability", info.Availability.Source);
        Assert.Equal("rating", info.Rating.Source);
    }
}
