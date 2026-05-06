using TTHome.Domain.Entities;

namespace TTHome.Application.Quotes;

public sealed record QuoteWorkspaceItemDto(string Category, string Description, decimal Quantity, decimal UnitPrice, decimal TotalPrice);

public sealed record QuoteWorkspaceReceivableDto(string Description, decimal Amount, string Status, DateOnly DueDate);

public sealed record QuoteWorkspaceDto(
    Guid Id,
    Guid? ClientId,
    string ClientName,
    string QuoteNumber,
    string Status,
    string QueueStage,
    DateOnly QuoteDate,
    DateOnly ValidUntil,
    string Probability,
    string ClosingTimeframe,
    DateTimeOffset CreatedAt,
    decimal TotalAmount,
    bool PaymentTermsConfirmed,
    bool ReceivablesGenerated,
    decimal? EntryAmount,
    int? InstallmentCount,
    DateOnly? FirstDueDate,
    Guid? OrderId,
    string? OrderNumber,
    IReadOnlyCollection<QuoteWorkspaceItemDto> Items,
    IReadOnlyCollection<QuoteWorkspaceReceivableDto> Receivables);

public static class QuoteWorkspaceMapper
{
    public static QuoteWorkspaceDto Create(Quote quote, string clientName, IReadOnlyCollection<Receivable> receivables, Order? order)
    {
        var receivablesGenerated = receivables.Count > 0;
        return new QuoteWorkspaceDto(
            quote.Id,
            quote.ClientId,
            clientName,
            quote.QuoteNumber,
            quote.Status.ToString(),
            QuoteWorkflowQueues.Resolve(quote, receivablesGenerated, order is not null),
            quote.QuoteDate,
            quote.ValidUntil,
            quote.Probability,
            quote.ClosingTimeframe,
            quote.CreatedAt,
            quote.TotalAmount,
            quote.PaymentTerm?.IsConfirmed ?? false,
            receivablesGenerated,
            quote.PaymentTerm?.EntryAmount,
            quote.PaymentTerm?.InstallmentCount,
            quote.PaymentTerm?.FirstDueDate,
            order?.Id,
            order?.OrderNumber,
            quote.Items.Select(item => new QuoteWorkspaceItemDto(item.Category, item.Description, item.Quantity, item.UnitPrice, item.TotalPrice)).ToArray(),
            receivables.Select(item => new QuoteWorkspaceReceivableDto(item.Description, item.Amount, item.Status.ToString(), item.DueDate)).ToArray());
    }
}
