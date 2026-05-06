using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class WorkTask : Entity
{
    public string Title { get; private set; }
    public string LinkedEntityType { get; private set; }
    public Guid? LinkedEntityId { get; private set; }
    public string? LinkedEntityLabel { get; private set; }
    public string ResponsibleName { get; private set; }
    public WorkTaskPriority Priority { get; private set; }
    public WorkTaskUrgency Urgency { get; private set; }
    public DateOnly DueDate { get; private set; }
    public WorkTaskStatus Status { get; private set; }

    public WorkTask(
        string title,
        string linkedEntityType,
        Guid? linkedEntityId,
        string? linkedEntityLabel,
        string responsibleName,
        WorkTaskPriority priority,
        WorkTaskUrgency urgency,
        DateOnly dueDate)
    {
        Title = title;
        LinkedEntityType = linkedEntityType;
        LinkedEntityId = linkedEntityId;
        LinkedEntityLabel = linkedEntityLabel;
        ResponsibleName = responsibleName;
        Priority = priority;
        Urgency = urgency;
        DueDate = dueDate;
        Status = WorkTaskStatus.Todo;
    }

    public void Start()
    {
        Status = WorkTaskStatus.InProgress;
        Touch();
    }

    public void Complete()
    {
        Status = WorkTaskStatus.Completed;
        Touch();
    }

    public void Reopen()
    {
        Status = WorkTaskStatus.Todo;
        Touch();
    }
}
