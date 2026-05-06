using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class Payable : Entity
{
    public string Description { get; private set; }
    public string Category { get; private set; }
    public decimal Amount { get; private set; }
    public DateOnly DueDate { get; private set; }
    public bool IsFixedExpense { get; private set; }
    public PayableStatus Status { get; private set; }

    public Payable(string description, string category, decimal amount, DateOnly dueDate, bool isFixedExpense)
    {
        Description = description;
        Category = category;
        Amount = amount;
        DueDate = dueDate;
        IsFixedExpense = isFixedExpense;
        Status = PayableStatus.Open;
    }

    public void RegisterPayment()
    {
        Status = PayableStatus.Paid;
        Touch();
    }
}
