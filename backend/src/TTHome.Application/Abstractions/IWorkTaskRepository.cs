using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IWorkTaskRepository
{
    Task<IReadOnlyCollection<WorkTask>> ListAsync(CancellationToken cancellationToken);
    Task<WorkTask?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(WorkTask workTask, CancellationToken cancellationToken);
}
