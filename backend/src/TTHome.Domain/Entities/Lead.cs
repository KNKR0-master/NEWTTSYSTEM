using TTHome.Domain.Common;
using TTHome.Domain.Enums;

namespace TTHome.Domain.Entities;

public sealed class Lead : Entity
{
    public string Name { get; private set; }
    public string Phone { get; private set; }
    public string Source { get; private set; }
    public string InterestCategory { get; private set; }
    public LeadStatus Status { get; private set; }
    public string? Notes { get; private set; }
    public string? LostReason { get; private set; }

    public Lead(string name, string phone, string source, string interestCategory, string? notes = null)
    {
        Name = name;
        Phone = phone;
        Source = source;
        InterestCategory = interestCategory;
        Notes = notes;
        Status = LeadStatus.New;
    }

    public void ChangeStatus(LeadStatus nextStatus, string? reason = null)
    {
        if (Status == LeadStatus.Lost || Status == LeadStatus.Won)
        {
            throw new InvalidOperationException("Closed leads cannot transition.");
        }

        if (nextStatus == LeadStatus.Lost && string.IsNullOrWhiteSpace(reason))
        {
            throw new InvalidOperationException("Lost leads require a reason.");
        }

        Status = nextStatus;
        LostReason = nextStatus == LeadStatus.Lost ? reason : LostReason;
        Touch();
    }
}
