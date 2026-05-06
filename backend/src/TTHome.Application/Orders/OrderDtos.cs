using TTHome.Domain.Entities;

namespace TTHome.Application.Orders;

public sealed record CreateOrderFromQuoteRequest(Guid QuoteId, DateOnly ExpectedDeliveryDate);

public sealed record AdvanceOrderStatusRequest(string TargetStatus);

public sealed record OrderDto(Guid Id, string OrderNumber, Guid QuoteId, Guid ClientId, string Status, decimal TotalAmount)
{
    public static OrderDto FromEntity(Order order) =>
        new(order.Id, order.OrderNumber, order.QuoteId, order.ClientId, order.Status.ToString(), order.TotalAmount);
}
