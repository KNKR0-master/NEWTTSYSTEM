using TTHome.Domain.Entities;

namespace TTHome.Application.Finance;

public sealed record ReceivableDto(Guid Id, string Description, decimal Amount, decimal PaidAmount, string Status, DateOnly DueDate)
{
    public static ReceivableDto FromEntity(Receivable receivable) =>
        new(receivable.Id, receivable.Description, receivable.Amount, receivable.PaidAmount, receivable.Status.ToString(), receivable.DueDate);
}

public sealed record PayableDto(Guid Id, string Description, string Category, decimal Amount, string Status, DateOnly DueDate, bool IsFixedExpense)
{
    public static PayableDto FromEntity(Payable payable) =>
        new(payable.Id, payable.Description, payable.Category, payable.Amount, payable.Status.ToString(), payable.DueDate, payable.IsFixedExpense);
}

public sealed record RegisterReceivablePaymentRequest(decimal PaidAmount);

public sealed record CreatePayableRequest(string Description, string Category, decimal Amount, DateOnly DueDate, bool IsFixedExpense);
