using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class Order : Entity
{
    public string OrderNumber { get; private set; }
    public Guid QuoteId { get; private set; }
    public Guid ClientId { get; private set; }
    public DateOnly ExpectedDeliveryDate { get; private set; }
    public OrderStatus Status { get; private set; }
    public decimal TotalAmount { get; private set; }

    public Order(string orderNumber, Guid quoteId, Guid clientId, DateOnly expectedDeliveryDate, decimal totalAmount)
    {
        OrderNumber = orderNumber;
        QuoteId = quoteId;
        ClientId = clientId;
        ExpectedDeliveryDate = expectedDeliveryDate;
        TotalAmount = totalAmount;
        Status = OrderStatus.AwaitingFinancialConfirmation;
    }

    public void MarkReadyForExecution()
    {
        if (Status != OrderStatus.AwaitingFinancialConfirmation)
        {
            throw new InvalidOperationException("Only financially confirmed orders can move to execution.");
        }

        Status = OrderStatus.ReadyForExecution;
        Touch();
    }

    public void MarkAwaitingMaterial()
    {
        if (Status != OrderStatus.ReadyForExecution)
        {
            throw new InvalidOperationException("Only ready orders can wait for material.");
        }

        Status = OrderStatus.AwaitingMaterial;
        Touch();
    }

    public void StartProduction()
    {
        if (Status is not (OrderStatus.ReadyForExecution or OrderStatus.AwaitingMaterial))
        {
            throw new InvalidOperationException("Only executable or material-waiting orders can start production.");
        }

        Status = OrderStatus.InProduction;
        Touch();
    }

    public void MarkReadyForInstallation()
    {
        if (Status != OrderStatus.InProduction)
        {
            throw new InvalidOperationException("Only orders in production can become ready for installation.");
        }

        Status = OrderStatus.ReadyForInstallation;
        Touch();
    }

    public void MarkInstallationScheduled()
    {
        if (Status != OrderStatus.ReadyForInstallation)
        {
            throw new InvalidOperationException("Only orders ready for installation can be scheduled.");
        }

        Status = OrderStatus.InstallationScheduled;
        Touch();
    }

    public void MarkInstalled()
    {
        if (Status != OrderStatus.InstallationScheduled)
        {
            throw new InvalidOperationException("Only scheduled orders can be marked installed.");
        }

        Status = OrderStatus.Installed;
        Touch();
    }

    public void Complete()
    {
        if (Status != OrderStatus.Installed)
        {
            throw new InvalidOperationException("Only installed orders can be completed.");
        }

        Status = OrderStatus.Completed;
        Touch();
    }
}
