using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Leads;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/leads")]
public sealed class LeadsController(LeadApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<LeadDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var leads = await service.ListAsync(cancellationToken);
        return Ok(leads);
    }

    [HttpPost]
    public async Task<ActionResult<LeadDto>> CreateAsync([FromBody] CreateLeadRequest request, CancellationToken cancellationToken)
    {
        var lead = await service.CreateAsync(request, cancellationToken);
        return Ok(lead);
    }

    [HttpPost("{id:guid}/change-status")]
    public async Task<ActionResult<LeadDto>> ChangeStatusAsync(Guid id, [FromBody] ChangeLeadStatusRequest request, CancellationToken cancellationToken)
    {
        var lead = await service.ChangeStatusAsync(id, request, cancellationToken);
        return Ok(lead);
    }
}
