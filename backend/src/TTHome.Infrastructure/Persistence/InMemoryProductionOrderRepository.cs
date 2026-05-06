using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryProductionOrderRepository : IProductionOrderRepository
{
    private static readonly List<ProductionOrder> ProductionOrders = [];

    public Task<IReadOnlyCollection<ProductionOrder>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<ProductionOrder>>(ProductionOrders.OrderBy(item => item.DueDate).ToArray());
    }

    public Task<IReadOnlyCollection<ProductionOrder>> ListByOrderAsync(Guid orderId, CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<ProductionOrder>>(ProductionOrders.Where(item => item.OrderId == orderId).OrderBy(item => item.DueDate).ToArray());
    }

    public Task<ProductionOrder?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(ProductionOrders.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(ProductionOrder productionOrder, CancellationToken cancellationToken)
    {
        ProductionOrders.Add(productionOrder);
        return Task.CompletedTask;
    }
}
