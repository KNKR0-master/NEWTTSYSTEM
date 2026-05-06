using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IReceivableRepository
{
    Task<IReadOnlyCollection<Receivable>> ListAsync(CancellationToken cancellationToken);
    Task<IReadOnlyCollection<Receivable>> ListByQuoteAsync(Guid quoteId, CancellationToken cancellationToken);
    Task<Receivable?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddRangeAsync(IEnumerable<Receivable> receivables, CancellationToken cancellationToken);
}
