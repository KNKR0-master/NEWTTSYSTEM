using TTHome.Domain.Entities;

namespace TTHome.Application.Production;

public sealed record CreateProductionOrderRequest(Guid OrderId, string ProductType, string ResponsibleName, DateOnly DueDate);
public sealed record AdvanceProductionOrderStatusRequest(string TargetStatus);
public sealed record AssignProductionOwnerRequest(string ResponsibleName);
public sealed record AddProductionTechnicalNoteRequest(string Note);

public sealed record ProductionOrderDto(
    Guid Id,
    string ProductionCode,
    Guid OrderId,
    string OrderNumber,
    string ClientName,
    string ProductType,
    string ResponsibleName,
    DateOnly DueDate,
    string Status,
    IReadOnlyCollection<string> TechnicalNotes)
{
    public static ProductionOrderDto FromEntity(ProductionOrder productionOrder, string orderNumber, string clientName) =>
        new(
            productionOrder.Id,
            productionOrder.ProductionCode,
            productionOrder.OrderId,
            orderNumber,
            clientName,
            productionOrder.ProductType,
            productionOrder.ResponsibleName,
            productionOrder.DueDate,
            productionOrder.Status.ToString(),
            productionOrder.TechnicalNotes.ToArray());
}
