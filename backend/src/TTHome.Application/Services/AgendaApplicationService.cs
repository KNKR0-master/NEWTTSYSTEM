using TTHome.Application.Abstractions;
using TTHome.Application.Agenda;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Services;

public sealed class AgendaApplicationService(
    IAgendaEventRepository agendaEventRepository,
    IOrderRepository orderRepository,
    IClientRepository clientRepository)
{
    public async Task<IReadOnlyCollection<AgendaEventDto>> ListAsync(CancellationToken cancellationToken)
    {
        var events = await agendaEventRepository.ListAsync(cancellationToken);
        var results = new List<AgendaEventDto>(events.Count);

        foreach (var agendaEvent in events)
        {
            results.Add(await MapAsync(agendaEvent, cancellationToken));
        }

        return results;
    }

    public async Task<AgendaEventDto> CreateInstallationEventAsync(CreateAgendaEventRequest request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(request.OrderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");
        if (order.Status != OrderStatus.ReadyForInstallation)
        {
            throw new InvalidOperationException("Only orders ready for installation can be scheduled.");
        }

        var client = await clientRepository.GetAsync(order.ClientId, cancellationToken);
        var agendaEvent = new AgendaEvent(
            order.Id,
            order.ClientId,
            AgendaEventType.Installation,
            $"Installation - {client?.Name ?? order.OrderNumber}",
            request.ScheduledFor,
            request.Notes);

        await agendaEventRepository.AddAsync(agendaEvent, cancellationToken);
        order.MarkInstallationScheduled();

        return await MapAsync(agendaEvent, cancellationToken);
    }

    public async Task<AgendaEventDto> CompleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var agendaEvent = await agendaEventRepository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Agenda event not found.");
        agendaEvent.Complete();

        var order = await orderRepository.GetAsync(agendaEvent.OrderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");
        if (agendaEvent.Type == AgendaEventType.Installation)
        {
            order.MarkInstalled();
        }

        return await MapAsync(agendaEvent, cancellationToken);
    }

    public async Task<AgendaEventDto> RescheduleAsync(Guid id, RescheduleAgendaEventRequest request, CancellationToken cancellationToken)
    {
        var agendaEvent = await agendaEventRepository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Agenda event not found.");
        agendaEvent.Reschedule(request.ScheduledFor, request.Notes);
        return await MapAsync(agendaEvent, cancellationToken);
    }

    private async Task<AgendaEventDto> MapAsync(AgendaEvent agendaEvent, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(agendaEvent.OrderId, cancellationToken);
        var client = await clientRepository.GetAsync(agendaEvent.ClientId, cancellationToken);
        return AgendaEventDto.FromEntity(agendaEvent, order?.OrderNumber ?? "Unknown order", client?.Name ?? "Unknown client");
    }
}
