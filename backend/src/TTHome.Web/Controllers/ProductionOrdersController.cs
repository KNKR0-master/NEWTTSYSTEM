using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Production;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/production-orders")]
public sealed class ProductionOrdersController(ProductionApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<ProductionOrderDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var items = await service.ListAsync(cancellationToken);
        return Ok(items);
    }

    [HttpPost]
    public async Task<ActionResult<ProductionOrderDto>> CreateAsync([FromBody] CreateProductionOrderRequest request, CancellationToken cancellationToken)
    {
        var item = await service.CreateAsync(request, cancellationToken);
        return Ok(item);
    }

    [HttpPost("{id:guid}/advance-status")]
    public async Task<ActionResult<ProductionOrderDto>> AdvanceStatusAsync(Guid id, [FromBody] AdvanceProductionOrderStatusRequest request, CancellationToken cancellationToken)
    {
        var item = await service.AdvanceStatusAsync(id, request, cancellationToken);
        return Ok(item);
    }

    [HttpPost("{id:guid}/assign-owner")]
    public async Task<ActionResult<ProductionOrderDto>> AssignOwnerAsync(Guid id, [FromBody] AssignProductionOwnerRequest request, CancellationToken cancellationToken)
    {
        var item = await service.AssignOwnerAsync(id, request, cancellationToken);
        return Ok(item);
    }

    [HttpPost("{id:guid}/technical-notes")]
    public async Task<ActionResult<ProductionOrderDto>> AddTechnicalNoteAsync(Guid id, [FromBody] AddProductionTechnicalNoteRequest request, CancellationToken cancellationToken)
    {
        var item = await service.AddTechnicalNoteAsync(id, request, cancellationToken);
        return Ok(item);
    }
}
