using TTHome.Application.Abstractions;
using TTHome.Domain.Entities;

namespace TTHome.Infrastructure.Persistence;

public sealed class InMemoryClientRepository : IClientRepository
{
    private static readonly List<Client> Clients =
    [
        new Client(
            "Lia Pires",
            "11988887777",
            "lia@demo.com",
            "Client Final",
            "Warm neutrals and premium finish",
            new ClientDetails(
                "39400-215",
                "Rua Exemplo",
                "100",
                "",
                "Centro",
                "Montes Claros",
                "MG",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "Rua Exemplo, 100",
                "Rua Exemplo, 100",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "Joao",
                "O Proprio",
                "Nao Informado"))
            .WithId(SeedData.LiaPiresClientId),
        new Client(
            "Casa Fontana",
            "11977776666",
            "contact@fontana.com",
            "Partner",
            "Large-scale custom execution",
            new ClientDetails(
                "39401-500",
                "Avenida Parceiros",
                "250",
                "",
                "Ibituruna",
                "Montes Claros",
                "MG",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "Avenida Parceiros, 250",
                "Avenida Parceiros, 250",
                "",
                "",
                "",
                "Casa Fontana",
                "Avenida Parceiros, 250",
                "",
                "",
                "",
                "",
                "",
                "",
                "Bianca",
                "Equipe Fontana",
                "Indicacao"))
            .WithId(SeedData.CasaFontanaClientId)
    ];

    public Task<IReadOnlyCollection<Client>> ListAsync(CancellationToken cancellationToken)
    {
        return Task.FromResult<IReadOnlyCollection<Client>>(Clients.OrderBy(item => item.Name).ToArray());
    }

    public Task<Client?> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        return Task.FromResult(Clients.FirstOrDefault(item => item.Id == id));
    }

    public Task AddAsync(Client client, CancellationToken cancellationToken)
    {
        Clients.Add(client);
        return Task.CompletedTask;
    }
}
