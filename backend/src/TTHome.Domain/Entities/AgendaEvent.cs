using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class AgendaEvent : Entity
{
    public Guid OrderId { get; private set; }
    public Guid ClientId { get; private set; }
    public AgendaEventType Type { get; private set; }
    public string Title { get; private set; }
    public DateTimeOffset ScheduledFor { get; private set; }
    public AgendaEventStatus Status { get; private set; }
    public string? Notes { get; private set; }

    public AgendaEvent(Guid orderId, Guid clientId, AgendaEventType type, string title, DateTimeOffset scheduledFor, string? notes)
    {
        OrderId = orderId;
        ClientId = clientId;
        Type = type;
        Title = title;
        ScheduledFor = scheduledFor;
        Notes = notes;
        Status = AgendaEventStatus.Scheduled;
    }

    public void Reschedule(DateTimeOffset scheduledFor, string? notes)
    {
        if (Status is AgendaEventStatus.Done or AgendaEventStatus.Canceled)
        {
            throw new InvalidOperationException("Completed or canceled events cannot be rescheduled.");
        }

        ScheduledFor = scheduledFor;
        Notes = string.IsNullOrWhiteSpace(notes) ? Notes : notes;
        Status = AgendaEventStatus.Rescheduled;
        Touch();
    }

    public void Complete()
    {
        if (Status is AgendaEventStatus.Done or AgendaEventStatus.Canceled)
        {
            throw new InvalidOperationException("Only active events can be completed.");
        }

        Status = AgendaEventStatus.Done;
        Touch();
    }
}
