using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryLeadRepository : ILeadRepository
{
    private static readonly List<Lead> Leads =
    [
        CreateLead("Mariana Rocha", "11955554444", "Instagram", "Curtains", lead => lead.ChangeStatus(Domain.Enums.LeadStatus.InContact)),
        CreateLead("Eduardo Alves", "11966665555", "Referral", "Wallpaper"),
        CreateLead("Casa Fontana", "11977776666", "WhatsApp", "Sofa", lead => lead.ChangeStatus(Domain.Enums.LeadStatus.VisitScheduled))
    ];

    private static Lead CreateLead(string name, string phone, string source, string interestCategory, Action<Lead>? configure = null)
    {
        var lead = new Lead(name, phone, source, interestCategory);
        configure?.Invoke(lead);
        return lead;
    }

    public Task<IReadOnlyCollection<Lead>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Lead>>(Leads.OrderByDescending(item => item.CreatedAt).ToArray());
    }

    public Task<Lead?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Leads.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(Lead lead, CancellationToken cancellationToken)
    {
        Leads.Add(lead);
        return Task.CompletedTask;
    }
}
