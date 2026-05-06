using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class Receivable : Entity
{
    public Guid? QuoteId { get; private set; }
    public string Description { get; private set; }
    public decimal Amount { get; private set; }
    public decimal PaidAmount { get; private set; }
    public DateOnly DueDate { get; private set; }
    public ReceivableStatus Status { get; private set; }

    public Receivable(string description, decimal amount, DateOnly dueDate)
    {
        Description = description;
        Amount = amount;
        DueDate = dueDate;
        Status = ReceivableStatus.Open;
    }

    public Receivable AttachToQuote(Guid quoteId)
    {
        QuoteId = quoteId;
        return this;
    }

    public void RegisterPayment(decimal paidAmount)
    {
        if (paidAmount <= 0)
        {
            throw new InvalidOperationException("Payment must be greater than zero.");
        }

        PaidAmount += paidAmount;
        Status = PaidAmount >= Amount ? ReceivableStatus.Paid : ReceivableStatus.PartiallyPaid;
        Touch();
    }
}
