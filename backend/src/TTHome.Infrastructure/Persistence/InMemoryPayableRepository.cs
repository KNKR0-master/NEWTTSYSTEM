using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryPayableRepository : IPayableRepository
{
    private static readonly List<Payable> Payables =
    [
        new("Monthly rent", "Rent", 4500m, DateOnly.FromDateTime(DateTime.Today.AddDays(5)), true),
        new("Supplier fabric batch", "Supplier Material", 6800m, DateOnly.FromDateTime(DateTime.Today.AddDays(4)), false)
    ];

    public Task<IReadOnlyCollection<Payable>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Payable>>(Payables.OrderBy(item => item.DueDate).ToArray());
    }

    public Task<Payable?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Payables.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(Payable payable, CancellationToken cancellationToken)
    {
        Payables.Add(payable);
        return Task.CompletedTask;
    }
}
