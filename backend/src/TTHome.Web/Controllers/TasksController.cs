using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Services;
using TTHome.Application.Tasks;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/tasks")]
public sealed class TasksController(TaskApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<TaskItemDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var tasks = await service.ListAsync(cancellationToken);
        return Ok(tasks);
    }

    [HttpPost]
    public async Task<ActionResult<TaskItemDto>> CreateAsync([FromBody] CreateTaskRequest request, CancellationToken cancellationToken)
    {
        var task = await service.CreateAsync(request, cancellationToken);
        return Ok(task);
    }

    [HttpPost("{id:guid}/advance-status")]
    public async Task<ActionResult<TaskItemDto>> AdvanceStatusAsync(Guid id, [FromBody] AdvanceTaskStatusRequest request, CancellationToken cancellationToken)
    {
        var task = await service.AdvanceStatusAsync(id, request, cancellationToken);
        return Ok(task);
    }
}
