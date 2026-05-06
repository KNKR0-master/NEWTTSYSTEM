using TTHome.Domain.Entities;

namespace TTHome.Application.Leads;

public sealed record CreateLeadRequest(string Name, string Phone, string Source, string InterestCategory, string? Notes);

public sealed record ChangeLeadStatusRequest(string ToStatus, string? Reason);

public sealed record LeadDto(
    Guid Id,
    string Name,
    string Phone,
    string Source,
    string InterestCategory,
    string Status,
    string? Notes,
    string? LostReason,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt)
{
    public static LeadDto FromEntity(Lead lead) =>
        new(
            lead.Id,
            lead.Name,
            lead.Phone,
            lead.Source,
            lead.InterestCategory,
            lead.Status.ToString(),
            lead.Notes,
            lead.LostReason,
            lead.CreatedAt,
            lead.UpdatedAt);
}
