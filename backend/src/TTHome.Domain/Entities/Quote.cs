using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class Quote : Entity
{
    private readonly List<QuoteItem> _items = [];

    public string QuoteNumber { get; private set; }
    public Guid? LeadId { get; private set; }
    public Guid? ClientId { get; private set; }
    public QuoteStatus Status { get; private set; }
    public DateOnly QuoteDate { get; private set; }
    public DateOnly ValidUntil { get; private set; }
    public string Probability { get; private set; }
    public string ClosingTimeframe { get; private set; }
    public QuoteRegistrationDetails RegistrationDetails { get; private set; }
    public PaymentTerm? PaymentTerm { get; private set; }
    public IReadOnlyCollection<QuoteItem> Items => _items;
    public decimal TotalAmount => _items.Sum(item => item.TotalPrice);

    public Quote(
        string quoteNumber,
        Guid? leadId,
        Guid? clientId,
        DateOnly quoteDate,
        DateOnly validUntil,
        string probability,
        string closingTimeframe,
        QuoteRegistrationDetails registrationDetails)
    {
        QuoteNumber = quoteNumber;
        LeadId = leadId;
        ClientId = clientId;
        QuoteDate = quoteDate;
        ValidUntil = validUntil;
        Probability = probability;
        ClosingTimeframe = closingTimeframe;
        RegistrationDetails = registrationDetails;
        Status = QuoteStatus.Draft;
    }

    public Quote WithId(Guid id)
    {
        Id = id;
        return this;
    }

    public void AddItem(QuoteItem item)
    {
        _items.Add(item);
        Touch();
    }

    public void Send()
    {
        if (!_items.Any())
        {
            throw new InvalidOperationException("Quotes must contain at least one item before sending.");
        }

        Status = QuoteStatus.Sent;
        Touch();
    }

    public void SetAwaitingResponse()
    {
        Status = QuoteStatus.AwaitingResponse;
        Touch();
    }

    public void Approve()
    {
        Status = QuoteStatus.Approved;
        Touch();
    }

    public void DefinePaymentTerms(PaymentTerm paymentTerm)
    {
        if (Status != QuoteStatus.Approved)
        {
            throw new InvalidOperationException("Only approved quotes can define payment terms.");
        }

        PaymentTerm = paymentTerm;
        Touch();
    }
}
