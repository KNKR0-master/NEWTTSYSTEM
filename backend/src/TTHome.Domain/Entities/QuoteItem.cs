using TTHome.Domain.Common;

namespace TTHome.Domain.Entities;

public sealed class QuoteItem : Entity
{
    public string Category { get; private set; }
    public string Description { get; private set; }
    public decimal Quantity { get; private set; }
    public decimal UnitPrice { get; private set; }
    public decimal TotalPrice => Quantity * UnitPrice;

    public QuoteItem(string category, string description, decimal quantity, decimal unitPrice)
    {
        Category = category;
        Description = description;
        Quantity = quantity;
        UnitPrice = unitPrice;
    }
}
