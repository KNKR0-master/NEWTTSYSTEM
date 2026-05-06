using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Finance;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/payables")]
public sealed class PayablesController(FinanceApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<PayableDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var payables = await service.ListPayablesAsync(cancellationToken);
        return Ok(payables);
    }

    [HttpPost]
    public async Task<ActionResult<PayableDto>> CreateAsync([FromBody] CreatePayableRequest request, CancellationToken cancellationToken)
    {
        var payable = await service.CreatePayableAsync(request, cancellationToken);
        return Ok(payable);
    }
}
