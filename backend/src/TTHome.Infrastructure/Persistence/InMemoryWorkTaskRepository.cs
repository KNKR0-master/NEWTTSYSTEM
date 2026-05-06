using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryWorkTaskRepository : IWorkTaskRepository
{
    private static readonly List<WorkTask> Tasks =
    [
        new(
            "Confirm client response for ORC-2026-041",
            "Quote",
            SeedData.QuoteLiaId,
            "ORC-2026-041",
            "Commercial",
            WorkTaskPriority.High,
            WorkTaskUrgency.Urgent,
            DateOnly.FromDateTime(DateTime.Today)),
        new(
            "Review overdue supplier expense schedule",
            "Payable",
            null,
            "Fixed operating expenses",
            "Finance",
            WorkTaskPriority.Medium,
            WorkTaskUrgency.Normal,
            DateOnly.FromDateTime(DateTime.Today.AddDays(1))),
        new(
            "Prepare installation confirmation routine",
            "Agenda",
            null,
            "Upcoming installation agenda",
            "Operations",
            WorkTaskPriority.High,
            WorkTaskUrgency.Urgent,
            DateOnly.FromDateTime(DateTime.Today.AddDays(2)))
    ];

    public Task<IReadOnlyCollection<WorkTask>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<WorkTask>>(Tasks.OrderBy(item => item.DueDate).ThenByDescending(item => item.CreatedAt).ToArray());
    }

    public Task<WorkTask?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Tasks.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(WorkTask workTask, CancellationToken cancellationToken)
    {
        Tasks.Add(workTask);
        return Task.CompletedTask;
    }
}
