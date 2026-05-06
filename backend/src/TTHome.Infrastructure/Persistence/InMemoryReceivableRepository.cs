using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryReceivableRepository : IReceivableRepository
{
    private static readonly List<Receivable> Receivables = [];

    public Task<IReadOnlyCollection<Receivable>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Receivable>>(Receivables.OrderBy(item => item.DueDate).ToArray());
    }

    public Task<IReadOnlyCollection<Receivable>> ListByQuoteAsync(Guid quoteId, CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Receivable>>(Receivables.Where(item => item.QuoteId == quoteId).OrderBy(item => item.DueDate).ToArray());
    }

    public Task<Receivable?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Receivables.FirstOrDefault(item => item.Id == id));
    }

    public Task AddRangeAsync(IEnumerable<Receivable> receivables, CancellationToken cancellationToken)
    {
        Receivables.AddRange(receivables);
        return Task.CompletedTask;
    }
}
