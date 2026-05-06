using TTHome.Domain.Entities;

namespace TTHome.Application.Abstractions;

public interface IAgendaEventRepository
{
    Task<IReadOnlyCollection<AgendaEvent>> ListAsync(CancellationToken cancellationToken);
    Task<IReadOnlyCollection<AgendaEvent>> ListByOrderAsync(Guid orderId, CancellationToken cancellationToken);
    Task<AgendaEvent?> GetAsync(Guid id, CancellationToken cancellationToken);
    Task AddAsync(AgendaEvent agendaEvent, CancellationToken cancellationToken);
}
