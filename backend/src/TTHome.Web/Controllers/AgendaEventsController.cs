using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Agenda;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/agenda-events")]
public sealed class AgendaEventsController(AgendaApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<AgendaEventDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var events = await service.ListAsync(cancellationToken);
        return Ok(events);
    }

    [HttpPost]
    public async Task<ActionResult<AgendaEventDto>> CreateInstallationAsync([FromBody] CreateAgendaEventRequest request, CancellationToken cancellationToken)
    {
        var agendaEvent = await service.CreateInstallationEventAsync(request, cancellationToken);
        return Ok(agendaEvent);
    }

    [HttpPost("{id:guid}/complete")]
    public async Task<ActionResult<AgendaEventDto>> CompleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var agendaEvent = await service.CompleteAsync(id, cancellationToken);
        return Ok(agendaEvent);
    }

    [HttpPost("{id:guid}/reschedule")]
    public async Task<ActionResult<AgendaEventDto>> RescheduleAsync(Guid id, [FromBody] RescheduleAgendaEventRequest request, CancellationToken cancellationToken)
    {
        var agendaEvent = await service.RescheduleAsync(id, request, cancellationToken);
        return Ok(agendaEvent);
    }
}
