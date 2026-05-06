using TTHome.Application.Abstractions;
using TTHome.Application.Leads;
using TTHome.Domain.Entities;
using TTHome.Domain.Enums;

namespace TTHome.Application.Services;

public sealed class LeadApplicationService(ILeadRepository repository)
{
    public async Task<IReadOnlyCollection<LeadDto>> ListAsync(CancellationToken cancellationToken)
    {
        var leads = await repository.ListAsync(cancellationToken);
        return leads.Select(LeadDto.FromEntity).ToArray();
    }

    public async Task<LeadDto> CreateAsync(CreateLeadRequest request, CancellationToken cancellationToken)
    {
        var lead = new Lead(request.Name, request.Phone, request.Source, request.InterestCategory, request.Notes);
        await repository.AddAsync(lead, cancellationToken);
        return LeadDto.FromEntity(lead);
    }

    public async Task<LeadDto> ChangeStatusAsync(Guid leadId, ChangeLeadStatusRequest request, CancellationToken cancellationToken)
    {
        var lead = await repository.GetAsync(leadId, cancellationToken) ?? throw new InvalidOperationException("Lead not found.");
        lead.ChangeStatus(Enum.Parse<LeadStatus>(request.ToStatus), request.Reason);
        return LeadDto.FromEntity(lead);
    }
}
