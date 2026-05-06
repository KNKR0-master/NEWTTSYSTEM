using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IPayableRepository
{
    Task<IReadOnlyCollection<Payable>> ListAsync(CancellationToken cancellationToken);
    Task<Payable?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(Payable payable, CancellationToken cancellationToken);
}
