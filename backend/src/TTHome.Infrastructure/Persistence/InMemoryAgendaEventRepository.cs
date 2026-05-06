using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryAgendaEventRepository : IAgendaEventRepository
{
    private static readonly List<AgendaEvent> AgendaEvents = [];

    public Task<IReadOnlyCollection<AgendaEvent>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<AgendaEvent>>(AgendaEvents.OrderBy(item => item.ScheduledFor).ToArray());
    }

    public Task<IReadOnlyCollection<AgendaEvent>> ListByOrderAsync(Guid orderId, CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<AgendaEvent>>(AgendaEvents.Where(item => item.OrderId == orderId).OrderBy(item => item.ScheduledFor).ToArray());
    }

    public Task<AgendaEvent?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(AgendaEvents.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(AgendaEvent agendaEvent, CancellationToken cancellationToken)
    {
        AgendaEvents.Add(agendaEvent);
        return Task.CompletedTask;
    }
}
