using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryQuoteRepository : IQuoteRepository
{
    private static readonly List<Quote> Quotes =
    [
        CreateSeedQuote()
    ];

    private static Quote CreateSeedQuote()
    {
        var quote = new Quote(
                "ORC-2026-041",
                leadId: null,
                clientId: SeedData.LiaPiresClientId,
                quoteDate: DateOnly.FromDateTime(DateTime.Today.AddDays(-2)),
                validUntil: DateOnly.FromDateTime(DateTime.Today.AddDays(10)),
                probability: "Alta",
                closingTimeframe: "Dentro do m\u00eas",
                registrationDetails: new QuoteRegistrationDetails(
                    "Lia Pires",
                    "",
                    "Rua Exemplo",
                    "100",
                    "",
                    "Centro",
                    "Montes Claros",
                    "MG",
                    "39400-215",
                    "",
                    "lia@demo.com",
                    "(38) 99993-4175",
                    "Rua Exemplo, 100",
                    "",
                    "",
                    "",
                    "",
                    false,
                    "Atendendo \u00e0 sua solicita\u00e7\u00e3o segue abaixo nossa proposta:",
                    "",
                    "",
                    "15 a 60 dias a partir da confer\u00eancia de medidas e especifica\u00e7\u00f5es no local.",
                    "TT Home"))
            .WithId(SeedData.QuoteLiaId);

        quote.AddItem(new QuoteItem("Curtains", "Curtain - Living Room", 1m, 9400m));
        quote.AddItem(new QuoteItem("Wallpaper", "Wallpaper - Hall", 1m, 8000m));
        quote.AddItem(new QuoteItem("Installation", "Installation service", 1m, 1200m));
        quote.Send();
        quote.SetAwaitingResponse();

        return quote;
    }

    public Task<IReadOnlyCollection<Quote>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Quote>>(Quotes.OrderByDescending(item => item.CreatedAt).ToArray());
    }

    public Task<Quote?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Quotes.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(Quote quote, CancellationToken cancellationToken)
    {
        Quotes.Add(quote);
        return Task.CompletedTask;
    }
}
