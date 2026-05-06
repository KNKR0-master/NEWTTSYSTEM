using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class ProductionOrder : Entity
{
    private readonly List<string> _technicalNotes = [];

    public string ProductionCode { get; private set; }
    public Guid OrderId { get; private set; }
    public string ProductType { get; private set; }
    public string ResponsibleName { get; private set; }
    public DateOnly DueDate { get; private set; }
    public ProductionOrderStatus Status { get; private set; }
    public IReadOnlyCollection<string> TechnicalNotes => _technicalNotes.AsReadOnly();

    public ProductionOrder(string productionCode, Guid orderId, string productType, string responsibleName, DateOnly dueDate)
    {
        ProductionCode = productionCode;
        OrderId = orderId;
        ProductType = productType;
        ResponsibleName = responsibleName;
        DueDate = dueDate;
        Status = ProductionOrderStatus.Planned;
    }

    public void AdvanceTo(ProductionOrderStatus targetStatus)
    {
        switch (targetStatus)
        {
            case ProductionOrderStatus.InProgress when Status is ProductionOrderStatus.Planned or ProductionOrderStatus.WaitingMaterial or ProductionOrderStatus.Blocked:
                Status = ProductionOrderStatus.InProgress;
                break;
            case ProductionOrderStatus.WaitingMaterial when Status is ProductionOrderStatus.Planned or ProductionOrderStatus.InProgress:
                Status = ProductionOrderStatus.WaitingMaterial;
                break;
            case ProductionOrderStatus.Review when Status == ProductionOrderStatus.InProgress:
                Status = ProductionOrderStatus.Review;
                break;
            case ProductionOrderStatus.Done when Status == ProductionOrderStatus.Review:
                Status = ProductionOrderStatus.Done;
                break;
            case ProductionOrderStatus.Blocked when Status is not ProductionOrderStatus.Done:
                Status = ProductionOrderStatus.Blocked;
                break;
            default:
                throw new InvalidOperationException("Invalid production status transition.");
        }

        Touch();
    }

    public void AssignResponsible(string responsibleName)
    {
        if (string.IsNullOrWhiteSpace(responsibleName))
        {
            throw new InvalidOperationException("Responsible name is required.");
        }

        ResponsibleName = responsibleName.Trim();
        Touch();
    }

    public void AddTechnicalNote(string note)
    {
        if (string.IsNullOrWhiteSpace(note))
        {
            throw new InvalidOperationException("Technical note is required.");
        }

        _technicalNotes.Add(note.Trim());
        Touch();
    }
}
