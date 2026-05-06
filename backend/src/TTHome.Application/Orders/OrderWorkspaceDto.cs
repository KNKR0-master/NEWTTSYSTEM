using TTHome.Domain.Entities;

namespace TTHome.Application.Orders;

public sealed record OrderWorkspaceFinanceItemDto(string Description, decimal Amount, string Status, DateOnly DueDate);
public sealed record OrderWorkspaceAgendaItemDto(Guid Id, string Title, string Status, DateTimeOffset ScheduledFor);
public sealed record OrderWorkspaceProductionItemDto(Guid Id, string ProductionCode, string ProductType, string ResponsibleName, string Status, DateOnly DueDate);

public sealed record OrderWorkspaceDto(
    Guid Id,
    string OrderNumber,
    string QuoteNumber,
    string ClientName,
    string Status,
    decimal TotalAmount,
    DateOnly ExpectedDeliveryDate,
    IReadOnlyCollection<string> WorkspaceFlags,
    IReadOnlyCollection<OrderWorkspaceFinanceItemDto> Receivables,
    IReadOnlyCollection<OrderWorkspaceAgendaItemDto> AgendaEvents,
    IReadOnlyCollection<OrderWorkspaceProductionItemDto> ProductionOrders)
{
    public static OrderWorkspaceDto Create(
        Order order,
        string quoteNumber,
        string clientName,
        IReadOnlyCollection<Receivable> receivables,
        IReadOnlyCollection<AgendaEvent> agendaEvents,
        IReadOnlyCollection<ProductionOrder> productionOrders)
    {
        var flags = new List<string>();

        if (order.Status == Domain.Enums.OrderStatus.AwaitingFinancialConfirmation)
        {
            flags.Add("Finance blocking execution");
        }

        if (order.ExpectedDeliveryDate <= DateOnly.FromDateTime(DateTime.Today.AddDays(7)))
        {
            flags.Add("Near delivery deadline");
        }

        return new(
            order.Id,
            order.OrderNumber,
            quoteNumber,
            clientName,
            order.Status.ToString(),
            order.TotalAmount,
            order.ExpectedDeliveryDate,
            flags,
            receivables.Select(item => new OrderWorkspaceFinanceItemDto(item.Description, item.Amount, item.Status.ToString(), item.DueDate)).ToArray(),
            agendaEvents
                .OrderBy(item => item.ScheduledFor)
                .Select(item => new OrderWorkspaceAgendaItemDto(item.Id, item.Title, item.Status.ToString(), item.ScheduledFor))
                .ToArray(),
            productionOrders
                .OrderBy(item => item.DueDate)
                .Select(item => new OrderWorkspaceProductionItemDto(item.Id, item.ProductionCode, item.ProductType, item.ResponsibleName, item.Status.ToString(), item.DueDate))
                .ToArray());
    }
}
