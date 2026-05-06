using TTHome.Application.Abstractions;
using TTHome.Application.Finance;
using TTHome.Application.Quotes;
using TTHome.Domain.Entities;

namespace TTHome.Application.Services;

public sealed class QuoteApplicationService(
    IQuoteRepository repository,
    IClientRepository clientRepository,
    IReceivableRepository receivableRepository,
    IOrderRepository orderRepository)
{
    private static readonly HashSet<string> AllowedProbabilities =
    [
        "Muito alta",
        "Alta",
        "Média",
        "Baixa"
    ];

    private static readonly HashSet<string> AllowedClosingTimeframes =
    [
        "Dentro do mês",
        "Mês seguinte",
        "+ de 60 dias",
        "Acima de 90 dias"
    ];

    public async Task<IReadOnlyCollection<QuoteDto>> ListAsync(CancellationToken cancellationToken)
    {
        var quotes = await repository.ListAsync(cancellationToken);
        var result = new List<QuoteDto>(quotes.Count);

        foreach (var quote in quotes)
        {
            var clientName = string.IsNullOrWhiteSpace(quote.RegistrationDetails.CustomerName)
                ? "Unlinked client"
                : quote.RegistrationDetails.CustomerName;
            if (quote.ClientId is Guid clientId)
            {
                clientName = (await clientRepository.GetAsync(clientId, cancellationToken))?.Name ?? "Unknown client";
            }

            var receivables = await receivableRepository.ListByQuoteAsync(quote.Id, cancellationToken);
            var order = await orderRepository.GetByQuoteAsync(quote.Id, cancellationToken);
            result.Add(QuoteDto.FromEntity(quote, clientName, receivables.Count > 0, order));
        }

        return result;
    }

    public async Task<QuoteDto> CreateAsync(CreateQuoteRequest request, CancellationToken cancellationToken)
    {
        if (!AllowedProbabilities.Contains(request.Probability))
        {
            throw new InvalidOperationException("Probability must be one of the supported quote options.");
        }

        if (!AllowedClosingTimeframes.Contains(request.ClosingTimeframe))
        {
            throw new InvalidOperationException("Closing timeframe must be one of the supported quote options.");
        }

        if (string.IsNullOrWhiteSpace(request.RegistrationDetails.CustomerName) && request.ClientId is null)
        {
            throw new InvalidOperationException("Quotes require a client name or an existing client link.");
        }

        var registrationDetails = new QuoteRegistrationDetails(
            request.RegistrationDetails.CustomerName,
            request.RegistrationDetails.DocumentNumber,
            request.RegistrationDetails.StreetAddress,
            request.RegistrationDetails.AddressNumber,
            request.RegistrationDetails.AddressComplement,
            request.RegistrationDetails.Neighborhood,
            request.RegistrationDetails.City,
            request.RegistrationDetails.StateCode,
            request.RegistrationDetails.ZipCode,
            request.RegistrationDetails.IbgeCode,
            request.RegistrationDetails.Email,
            request.RegistrationDetails.Phones,
            request.RegistrationDetails.DeliveryAddress,
            request.RegistrationDetails.AttentionTo,
            request.RegistrationDetails.ArchitectName,
            request.RegistrationDetails.ArchitectHub,
            request.RegistrationDetails.Reference,
            request.RegistrationDetails.HideTotal,
            request.RegistrationDetails.Introduction,
            request.RegistrationDetails.Observations,
            request.RegistrationDetails.PaymentConditions,
            request.RegistrationDetails.DeliveryLeadTime,
            request.RegistrationDetails.FooterText);

        var quote = new Quote(
            request.QuoteNumber,
            request.LeadId,
            request.ClientId,
            request.QuoteDate,
            request.ValidUntil,
            request.Probability,
            request.ClosingTimeframe,
            registrationDetails);

        foreach (var item in request.Items)
        {
            quote.AddItem(new QuoteItem(item.Category, item.Description, item.Quantity, item.UnitPrice));
        }

        await repository.AddAsync(quote, cancellationToken);
        return await MapQuoteAsync(quote, cancellationToken);
    }

    public async Task<QuoteDto> ApproveAsync(Guid quoteId, CancellationToken cancellationToken)
    {
        var quote = await repository.GetAsync(quoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");
        quote.Approve();
        return await MapQuoteAsync(quote, cancellationToken);
    }

    public async Task<QuoteDto> DefinePaymentTermsAsync(Guid quoteId, DefinePaymentTermsRequest request, CancellationToken cancellationToken)
    {
        var quote = await repository.GetAsync(quoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");
        var paymentTerm = new PaymentTerm(request.EntryAmount, request.InstallmentCount, request.FirstDueDate);
        paymentTerm.Confirm();
        quote.DefinePaymentTerms(paymentTerm);
        return await MapQuoteAsync(quote, cancellationToken);
    }

    public async Task<IReadOnlyCollection<ReceivableDto>> GenerateReceivablesAsync(Guid quoteId, CancellationToken cancellationToken)
    {
        var quote = await repository.GetAsync(quoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");

        if (quote.ClientId is null)
        {
            throw new InvalidOperationException("Receivables require a client-linked quote.");
        }

        if (quote.PaymentTerm is null || !quote.PaymentTerm.IsConfirmed)
        {
            throw new InvalidOperationException("Receivables require confirmed payment terms.");
        }

        var existingReceivables = await receivableRepository.ListByQuoteAsync(quoteId, cancellationToken);
        if (existingReceivables.Any())
        {
            return existingReceivables.Select(ReceivableDto.FromEntity).ToArray();
        }

        var generated = new List<Receivable>();
        var entryAmount = quote.PaymentTerm.EntryAmount;
        var remainingAmount = quote.TotalAmount - entryAmount;
        var firstDueDate = quote.PaymentTerm.FirstDueDate;

        if (entryAmount > 0)
        {
            generated.Add(new Receivable($"Signal - {quote.QuoteNumber}", entryAmount, firstDueDate).AttachToQuote(quoteId));
        }

        if (quote.PaymentTerm.InstallmentCount > 0 && remainingAmount > 0)
        {
            var installmentAmount = Math.Round(remainingAmount / quote.PaymentTerm.InstallmentCount, 2, MidpointRounding.AwayFromZero);

            for (var index = 0; index < quote.PaymentTerm.InstallmentCount; index++)
            {
                generated.Add(new Receivable(
                    $"Installment {index + 1} - {quote.QuoteNumber}",
                    installmentAmount,
                    firstDueDate.AddMonths(index + 1)).AttachToQuote(quoteId));
            }
        }

        await receivableRepository.AddRangeAsync(generated, cancellationToken);
        return generated.Select(ReceivableDto.FromEntity).ToArray();
    }

    public async Task<QuoteWorkspaceDto> GetWorkspaceAsync(Guid quoteId, CancellationToken cancellationToken)
    {
        var quote = await repository.GetAsync(quoteId, cancellationToken) ?? throw new InvalidOperationException("Quote not found.");
        var clientName = string.IsNullOrWhiteSpace(quote.RegistrationDetails.CustomerName)
            ? "Unlinked client"
            : quote.RegistrationDetails.CustomerName;

        if (quote.ClientId is Guid clientId)
        {
            clientName = (await clientRepository.GetAsync(clientId, cancellationToken))?.Name ?? "Unknown client";
        }

        var receivables = await receivableRepository.ListByQuoteAsync(quoteId, cancellationToken);
        var order = await orderRepository.GetByQuoteAsync(quoteId, cancellationToken);
        return QuoteWorkspaceMapper.Create(quote, clientName, receivables, order);
    }

    private async Task<QuoteDto> MapQuoteAsync(Quote quote, CancellationToken cancellationToken)
    {
        var clientName = string.IsNullOrWhiteSpace(quote.RegistrationDetails.CustomerName)
            ? "Unlinked client"
            : quote.RegistrationDetails.CustomerName;
        if (quote.ClientId is Guid clientId)
        {
            clientName = (await clientRepository.GetAsync(clientId, cancellationToken))?.Name ?? "Unknown client";
        }

        var receivables = await receivableRepository.ListByQuoteAsync(quote.Id, cancellationToken);
        var order = await orderRepository.GetByQuoteAsync(quote.Id, cancellationToken);
        return QuoteDto.FromEntity(quote, clientName, receivables.Count > 0, order);
    }
}
