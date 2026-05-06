using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface ILeadRepository
{
    Task<IReadOnlyCollection<Lead>> ListAsync(CancellationToken cancellationToken);
    Task<Lead?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(Lead lead, CancellationToken cancellationToken);
}
