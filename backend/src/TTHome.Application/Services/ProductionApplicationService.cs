using TTHome.Application.Abstractions;
using TTHome.Application.Production;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Services;

public sealed class ProductionApplicationService(
    IProductionOrderRepository productionOrderRepository,
    IOrderRepository orderRepository,
    IClientRepository clientRepository)
{
    public async Task<IReadOnlyCollection<ProductionOrderDto>> ListAsync(CancellationToken cancellationToken)
    {
        var items = await productionOrderRepository.ListAsync(cancellationToken);
        var results = new List<ProductionOrderDto>(items.Count);

        foreach (var item in items)
        {
            results.Add(await MapAsync(item, cancellationToken));
        }

        return results;
    }

    public async Task<ProductionOrderDto> CreateAsync(CreateProductionOrderRequest request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(request.OrderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");
        if (order.Status == OrderStatus.Completed || order.Status == OrderStatus.Canceled)
        {
            throw new InvalidOperationException("Production orders cannot be created for closed orders.");
        }

        var productionOrder = new ProductionOrder(
            $"PROD-{DateTime.UtcNow:yyyyMMddHHmmss}",
            request.OrderId,
            request.ProductType,
            request.ResponsibleName,
            request.DueDate);

        await productionOrderRepository.AddAsync(productionOrder, cancellationToken);
        return await MapAsync(productionOrder, cancellationToken);
    }

    public async Task<ProductionOrderDto> AdvanceStatusAsync(Guid id, AdvanceProductionOrderStatusRequest request, CancellationToken cancellationToken)
    {
        var productionOrder = await productionOrderRepository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Production order not found.");

        if (!Enum.TryParse<ProductionOrderStatus>(request.TargetStatus, ignoreCase: true, out var targetStatus))
        {
            throw new InvalidOperationException("Unknown production status.");
        }

        productionOrder.AdvanceTo(targetStatus);
        return await MapAsync(productionOrder, cancellationToken);
    }

    public async Task<ProductionOrderDto> AssignOwnerAsync(Guid id, AssignProductionOwnerRequest request, CancellationToken cancellationToken)
    {
        var productionOrder = await productionOrderRepository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Production order not found.");
        productionOrder.AssignResponsible(request.ResponsibleName);
        return await MapAsync(productionOrder, cancellationToken);
    }

    public async Task<ProductionOrderDto> AddTechnicalNoteAsync(Guid id, AddProductionTechnicalNoteRequest request, CancellationToken cancellationToken)
    {
        var productionOrder = await productionOrderRepository.GetAsync(id, cancellationToken) ?? throw new InvalidOperationException("Production order not found.");
        productionOrder.AddTechnicalNote(request.Note);
        return await MapAsync(productionOrder, cancellationToken);
    }

    private async Task<ProductionOrderDto> MapAsync(ProductionOrder productionOrder, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(productionOrder.OrderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");
        var client = await clientRepository.GetAsync(order.ClientId, cancellationToken);
        return ProductionOrderDto.FromEntity(productionOrder, order.OrderNumber, client?.Name ?? "Unknown client");
    }
}
