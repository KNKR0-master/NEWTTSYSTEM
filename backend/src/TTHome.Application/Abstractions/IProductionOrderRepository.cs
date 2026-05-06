using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IProductionOrderRepository
{
    Task<IReadOnlyCollection<ProductionOrder>> ListAsync(CancellationToken cancellationToken);
    Task<IReadOnlyCollection<ProductionOrder>> ListByOrderAsync(Guid orderId, CancellationToken cancellationToken);
    Task<ProductionOrder?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(ProductionOrder productionOrder, CancellationToken cancellationToken);
}
