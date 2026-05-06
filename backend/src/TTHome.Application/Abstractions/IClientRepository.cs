using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IClientRepository
{
    Task<IReadOnlyCollection<Client>> ListAsync(CancellationToken cancellationToken);
    Task<Client?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(Client client, CancellationToken cancellationToken);
}
