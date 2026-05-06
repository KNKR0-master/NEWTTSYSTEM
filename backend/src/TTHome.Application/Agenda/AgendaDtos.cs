using TTHome.Domain.Entities;

namespace TTHome.Application.Agenda;

public sealed record CreateAgendaEventRequest(Guid OrderId, DateTimeOffset ScheduledFor, string? Notes);

public sealed record RescheduleAgendaEventRequest(DateTimeOffset ScheduledFor, string? Notes);

public sealed record AgendaEventDto(
    Guid Id,
    Guid OrderId,
    string OrderNumber,
    Guid ClientId,
    string ClientName,
    string Title,
    string Type,
    string Status,
    DateTimeOffset ScheduledFor,
    string? Notes)
{
    public static AgendaEventDto FromEntity(AgendaEvent agendaEvent, string orderNumber, string clientName) =>
        new(
            agendaEvent.Id,
            agendaEvent.OrderId,
            orderNumber,
            agendaEvent.ClientId,
            clientName,
            agendaEvent.Title,
            agendaEvent.Type.ToString(),
            agendaEvent.Status.ToString(),
            agendaEvent.ScheduledFor,
            agendaEvent.Notes);
}
