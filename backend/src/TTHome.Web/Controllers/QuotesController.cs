using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Finance;
using TTHome.Application.Quotes;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/quotes")]
public sealed class QuotesController(QuoteApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<QuoteDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var quotes = await service.ListAsync(cancellationToken);
        return Ok(quotes);
    }

    [HttpPost]
    public async Task<ActionResult<QuoteDto>> CreateAsync([FromBody] CreateQuoteRequest request, CancellationToken cancellationToken)
    {
        var quote = await service.CreateAsync(request, cancellationToken);
        return Ok(quote);
    }

    [HttpPost("{id:guid}/approve")]
    public async Task<ActionResult<QuoteDto>> ApproveAsync(Guid id, CancellationToken cancellationToken)
    {
        var quote = await service.ApproveAsync(id, cancellationToken);
        return Ok(quote);
    }

    [HttpPut("{id:guid}/payment-terms")]
    public async Task<ActionResult<QuoteDto>> DefinePaymentTermsAsync(Guid id, [FromBody] DefinePaymentTermsRequest request, CancellationToken cancellationToken)
    {
        var quote = await service.DefinePaymentTermsAsync(id, request, cancellationToken);
        return Ok(quote);
    }

    [HttpPost("{id:guid}/receivables/generate")]
    public async Task<ActionResult<IReadOnlyCollection<ReceivableDto>>> GenerateReceivablesAsync(Guid id, CancellationToken cancellationToken)
    {
        var receivables = await service.GenerateReceivablesAsync(id, cancellationToken);
        return Ok(receivables);
    }

    [HttpGet("{id:guid}/workspace")]
    public async Task<ActionResult<QuoteWorkspaceDto>> GetWorkspaceAsync(Guid id, CancellationToken cancellationToken)
    {
        var workspace = await service.GetWorkspaceAsync(id, cancellationToken);
        return Ok(workspace);
    }
}
