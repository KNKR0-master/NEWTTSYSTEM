using Microsoft.AspNetCore.Mvc;
using TTHome.Application.Clients;
using TTHome.Application.Services;

namespace TTHome.Web.Controllers;

[ApiController]
[Route("api/clients")]
public sealed class ClientsController(ClientApplicationService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<ClientDto>>> ListAsync(CancellationToken cancellationToken)
    {
        var clients = await service.ListAsync(cancellationToken);
        return Ok(clients);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ClientDto>> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        var client = await service.GetAsync(id, cancellationToken);
        return Ok(client);
    }

    [HttpPost]
    public async Task<ActionResult<ClientDto>> CreateAsync([FromBody] CreateClientRequest request, CancellationToken cancellationToken)
    {
        var client = await service.CreateAsync(request, cancellationToken);
        return Ok(client);
    }

    [HttpPatch("{id:guid}")]
    public async Task<ActionResult<ClientDto>> UpdateAsync(Guid id, [FromBody] UpdateClientRequest request, CancellationToken cancellationToken)
    {
        var client = await service.UpdateAsync(id, request, cancellationToken);
        return Ok(client);
    }
}
