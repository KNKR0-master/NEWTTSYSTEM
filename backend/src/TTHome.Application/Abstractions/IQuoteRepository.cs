using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IQuoteRepository
{
    Task<IReadOnlyCollection<Quote>> ListAsync(CancellationToken cancellationToken);
    Task<Quote?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(Quote quote, CancellationToken cancellationToken);
}
