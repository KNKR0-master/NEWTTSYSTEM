using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Orders;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/orders")]
public sealed class OrdersController(OrderApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<OrderDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var orders = await service.ListAsync(cancellationToken);
        return Ok(orders);
    }

    [HttpPost]
    public async Task<ActionResult<OrderDto>> CreateAsync([FromBody] CreateOrderFromQuoteRequest request, CancellationToken cancellationToken)
    {
        var order = await service.CreateFromQuoteAsync(request, cancellationToken);
        return Ok(order);
    }

    [HttpPost("{id:guid}/advance-status")]
    public async Task<ActionResult<OrderDto>> AdvanceStatusAsync(Guid id, [FromBody] AdvanceOrderStatusRequest request, CancellationToken cancellationToken)
    {
        var order = await service.AdvanceStatusAsync(id, request, cancellationToken);
        return Ok(order);
    }

    [HttpGet("{id:guid}/workspace")]
    public async Task<ActionResult<OrderWorkspaceDto>> GetWorkspaceAsync(Guid id, CancellationToken cancellationToken)
    {
        var workspace = await service.GetWorkspaceAsync(id, cancellationToken);
        return Ok(workspace);
    }
}
