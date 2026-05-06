using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Finance;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/receivables")]
public sealed class ReceivablesController(FinanceApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<ReceivableDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var receivables = await service.ListReceivablesAsync(cancellationToken);
        return Ok(receivables);
    }

    [HttpPost("{id:guid}/register-payment")]
    public async Task<ActionResult<ReceivableDto>> RegisterPaymentAsync(Guid id, [FromBody] RegisterReceivablePaymentRequest request, CancellationToken cancellationToken)
    {
        var receivable = await service.RegisterReceivablePaymentAsync(id, request, cancellationToken);
        return Ok(receivable);
    }
}
