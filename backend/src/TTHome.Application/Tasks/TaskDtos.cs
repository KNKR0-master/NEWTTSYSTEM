using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Tasks;

public sealed record CreateTaskRequest(
    string Title,
    string LinkedEntityType,
    Guid? LinkedEntityId,
    string? LinkedEntityLabel,
    string ResponsibleName,
    string Priority,
    string Urgency,
    DateOnly DueDate);

public sealed record AdvanceTaskStatusRequest(string TargetStatus);

public sealed record TaskItemDto(
    Guid Id,
    string Title,
    string LinkedEntityType,
    Guid? LinkedEntityId,
    string? LinkedEntityLabel,
    string ResponsibleName,
    string Priority,
    string Urgency,
    DateOnly DueDate,
    string Status)
{
    public static TaskItemDto FromEntity(WorkTask task) =>
        new(
            task.Id,
            task.Title,
            task.LinkedEntityType,
            task.LinkedEntityId,
            task.LinkedEntityLabel,
            task.ResponsibleName,
            task.Priority.ToString(),
            task.Urgency.ToString(),
            task.DueDate,
            task.Status.ToString());
}
