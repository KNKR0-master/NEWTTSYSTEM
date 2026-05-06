using TTHome.Application.Abstractions;
using TTHome.Application.Orders;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Services;

public sealed class OrderApplicationService(
    IOrderRepository orderRepository,
    IQuoteRepository quoteRepository,
    IClientRepository clientRepository,
    IReceivableRepository receivableRepository,
    IAgendaEventRepository agendaEventRepository,
    IProductionOrderRepository productionOrderRepository)
{
    public async Task<IReadOnlyCollection<OrderDto>> ListAsync(CancellationToken cancellationToken)
    {
        var orders = await orderRepository.ListAsync(cancellationToken);
        return orders.Select(OrderDto.FromEntity).ToArray();
    }

    public async Task<OrderDto> CreateFromQuoteAsync(CreateOrderFromQuoteRequest request, CancellationToken cancellationToken)
    {
        var quote = await quoteRepository.GetAsync(request.QuoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");
        var existingOrder = await orderRepository.GetByQuoteAsync(request.QuoteId, cancellationToken);
        if (existingOrder is not null)
        {
            return OrderDto.FromEntity(existingOrder);
        }

        if (quote.ClientId is null)
        {
            throw new InvalidOperationException("Orders require a client-linked quote.");
        }

        if (quote.PaymentTerm is null || !quote.PaymentTerm.IsConfirmed)
        {
            throw new InvalidOperationException("Orders require confirmed payment terms.");
        }

        var order = new Order($"ORD-{DateTime.UtcNow:yyyyMMddHHmmss}", request.QuoteId, quote.ClientId.Value, request.ExpectedDeliveryDate, quote.TotalAmount);
        order.MarkReadyForExecution();

        await orderRepository.AddAsync(order, cancellationToken);
        return OrderDto.FromEntity(order);
    }

    public async Task<OrderWorkspaceDto> GetWorkspaceAsync(Guid orderId, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(orderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");
        var quote = await quoteRepository.GetAsync(order.QuoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");
        var client = await clientRepository.GetAsync(order.ClientId, cancellationToken);
        var receivables = await receivableRepository.ListByQuoteAsync(order.QuoteId, cancellationToken);
        var agendaEvents = await agendaEventRepository.ListByOrderAsync(order.Id, cancellationToken);
        var productionOrders = await productionOrderRepository.ListByOrderAsync(order.Id, cancellationToken);
        return OrderWorkspaceDto.Create(order, quote.QuoteNumber, client?.Name ?? "Unknown client", receivables, agendaEvents, productionOrders);
    }

    public async Task<OrderDto> AdvanceStatusAsync(Guid orderId, AdvanceOrderStatusRequest request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetAsync(orderId, cancellationToken) ?? throw new InvalidOperationException("Order not found.");

        if (!Enum.TryParse<OrderStatus>(request.TargetStatus, ignoreCase: true, out var targetStatus))
        {
            throw new InvalidOperationException("Unknown order status.");
        }

        switch (targetStatus)
        {
            case OrderStatus.AwaitingMaterial:
                order.MarkAwaitingMaterial();
                break;
            case OrderStatus.InProduction:
                order.StartProduction();
                break;
            case OrderStatus.ReadyForInstallation:
                var productionOrders = await productionOrderRepository.ListByOrderAsync(order.Id, cancellationToken);
                if (!productionOrders.Any(item => item.Status == ProductionOrderStatus.Done))
                {
                    throw new InvalidOperationException("A completed production order is required before installation readiness.");
                }
                order.MarkReadyForInstallation();
                break;
            case OrderStatus.Completed:
                order.Complete();
                break;
            default:
                throw new InvalidOperationException("This status transition is not exposed by the current workflow action.");
        }

        return OrderDto.FromEntity(order);
    }
}
