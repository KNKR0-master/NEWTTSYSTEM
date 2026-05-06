using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IOrderRepository
{
    Task<IReadOnlyCollection<Order>> ListAsync(CancellationToken cancellationToken);
    Task<Order?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task<Order?> GetByQuoteAsync(Guid quoteId, CancellationToken cancellationToken);
    Task AddAsync(Order order, CancellationToken cancellationToken);
}
