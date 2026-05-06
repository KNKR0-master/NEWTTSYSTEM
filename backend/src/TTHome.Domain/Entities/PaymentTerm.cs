using TTHome.Domain.Common;

namespace TTHome.Domain.Entities;

public sealed class PaymentTerm : Entity
{
    public decimal EntryAmount { get; private set; }
    public int InstallmentCount { get; private set; }
    public DateOnly FirstDueDate { get; private set; }
    public bool IsConfirmed { get; private set; }

    public PaymentTerm(decimal entryAmount, int installmentCount, DateOnly firstDueDate)
    {
        EntryAmount = entryAmount;
        InstallmentCount = installmentCount;
        FirstDueDate = firstDueDate;
    }

    public void Confirm()
    {
        IsConfirmed = true;
        Touch();
    }
}
