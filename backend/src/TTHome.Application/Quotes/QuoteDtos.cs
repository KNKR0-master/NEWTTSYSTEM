using TTHome.Domain.Entities;

namespace TTHome.Application.Quotes;

public sealed record QuoteItemRequest(string Category, string Description, decimal Quantity, decimal UnitPrice);

public sealed record QuoteRegistrationDetailsRequest(
    string CustomerName,
    string DocumentNumber,
    string StreetAddress,
    string AddressNumber,
    string AddressComplement,
    string Neighborhood,
    string City,
    string StateCode,
    string ZipCode,
    string IbgeCode,
    string Email,
    string Phones,
    string DeliveryAddress,
    string AttentionTo,
    string ArchitectName,
    string ArchitectHub,
    string Reference,
    bool HideTotal,
    string Introduction,
    string Observations,
    string PaymentConditions,
    string DeliveryLeadTime,
    string FooterText);

public sealed record CreateQuoteRequest(
    string QuoteNumber,
    Guid? LeadId,
    Guid? ClientId,
    DateOnly QuoteDate,
    DateOnly ValidUntil,
    string Probability,
    string ClosingTimeframe,
    QuoteRegistrationDetailsRequest RegistrationDetails,
    IReadOnlyCollection<QuoteItemRequest> Items);

public sealed record DefinePaymentTermsRequest(decimal EntryAmount, int InstallmentCount, DateOnly FirstDueDate);

public static class QuoteWorkflowQueues
{
    public const string OpenQuotes = "OpenQuotes";
    public const string AwaitingFinanceApproval = "AwaitingFinanceApproval";
    public const string ReadyForOrder = "ReadyForOrder";
    public const string ConvertedToOrder = "ConvertedToOrder";
    public const string ClosedQuotes = "ClosedQuotes";

    public static string Resolve(Quote quote, bool receivablesGenerated, bool orderCreated) =>
        quote.Status.ToString() switch
        {
            "Rejected" or "Expired" => ClosedQuotes,
            "Approved" when orderCreated => ConvertedToOrder,
            "Approved" when quote.PaymentTerm?.IsConfirmed == true && receivablesGenerated => ReadyForOrder,
            "Approved" => AwaitingFinanceApproval,
            _ => OpenQuotes
        };
}

public sealed record QuoteDto(
    Guid Id,
    Guid? LeadId,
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
    Guid? OrderId,
    string? OrderNumber)
{
    public static QuoteDto FromEntity(Quote quote, string clientName, bool receivablesGenerated, Order? order)
    {
        var orderCreated = order is not null;
        return new QuoteDto(
            quote.Id,
            quote.LeadId,
            quote.ClientId,
            clientName,
            quote.QuoteNumber,
            quote.Status.ToString(),
            QuoteWorkflowQueues.Resolve(quote, receivablesGenerated, orderCreated),
            quote.QuoteDate,
            quote.ValidUntil,
            quote.Probability,
            quote.ClosingTimeframe,
            quote.CreatedAt,
            quote.TotalAmount,
            quote.PaymentTerm?.IsConfirmed ?? false,
            receivablesGenerated,
            order?.Id,
            order?.OrderNumber);
    }
}
