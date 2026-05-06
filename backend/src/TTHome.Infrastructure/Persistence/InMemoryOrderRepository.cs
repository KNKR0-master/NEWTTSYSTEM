using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryOrderRepository : IOrderRepository
{
    private static readonly List<Order> Orders = [];

    public Task<IReadOnlyCollection<Order>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Order>>(Orders.OrderByDescending(item => item.CreatedAt).ToArray());
    }

    public Task<Order?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Orders.FirstOrDefault(item => item.Id == id));
    }

    public Task<Order?> GetByQuoteAsync(Guid quoteId, CancellationToken cancellationToken)
    {
        return Task.FromResult(Orders.FirstOrDefault(item => item.QuoteId == quoteId));
    }

    public Task AddAsync(Order order, CancellationToken cancellationToken)
    {
        Orders.Add(order);
        return Task.CompletedTask;
    }
}
