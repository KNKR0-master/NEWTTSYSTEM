using TTHome.Application.Abstractions;
using TTHome.Application.Tasks;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Services;

public sealed class TaskApplicationService(IWorkTaskRepository repository)
{
    public async Task<IReadOnlyCollection<TaskItemDto>> ListAsync(CancellationToken cancellationToken)
    {
        var tasks = await repository.ListAsync(cancellationToken);
        return tasks.Select(TaskItemDto.FromEntity).ToArray();
    }

    public async Task<TaskItemDto> CreateAsync(CreateTaskRequest request, CancellationToken cancellationToken)
    {
        if (!Enum.TryParse<WorkTaskPriority>(request.Priority, ignoreCase: true, out var priority))
        {
            throw new InvalidOperationException("Unknown task priority.");
        }

        if (!Enum.TryParse<WorkTaskUrgency>(request.Urgency, ignoreCase: true, out var urgency))
        {
            throw new InvalidOperationException("Unknown task urgency.");
        }

        var task = new WorkTask(
            request.Title,
            request.LinkedEntityType,
            request.LinkedEntityId,
            request.LinkedEntityLabel,
            request.ResponsibleName,
            priority,
            urgency,
            request.DueDate);

        await repository.AddAsync(task, cancellationToken);
        return TaskItemDto.FromEntity(task);
    }

    public async Task<TaskItemDto> AdvanceStatusAsync(Guid id, AdvanceTaskStatusRequest request, CancellationToken cancellationToken)
    {
        var task = await repository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Task not found.");

        if (!Enum.TryParse<WorkTaskStatus>(request.TargetStatus, ignoreCase: true, out var targetStatus))
        {
            throw new InvalidOperationException("Unknown task status.");
        }

        switch (targetStatus)
        {
            case WorkTaskStatus.Todo:
                task.Reopen();
                break;
            case WorkTaskStatus.InProgress:
                task.Start();
                break;
            case WorkTaskStatus.Completed:
                task.Complete();
                break;
            default:
                throw new InvalidOperationException("This task transition is not supported.");
        }

        return TaskItemDto.FromEntity(task);
    }
}
