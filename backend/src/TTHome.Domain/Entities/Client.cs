using TTHome.Domain.Common;

namespace TTHome.Domain.Entities;

public sealed class Client : Entity
{
    public string Name { get; private set; }
    public string Phone { get; private set; }
    public string? Email { get; private set; }
    public string ProfileType { get; private set; }
    public string? StylePreferences { get; private set; }
    public ClientDetails Details { get; private set; }

    public Client(string name, string phone, string? email, string profileType, string? stylePreferences = null, ClientDetails? details = null)
    {
        Name = name;
        Phone = phone;
        Email = email;
        ProfileType = profileType;
        StylePreferences = stylePreferences;
        Details = details ?? new ClientDetails(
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
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "");
    }

    public Client WithId(Guid id)
    {
        Id = id;
        return this;
    }

    public void Update(string name, string phone, string? email, string profileType, string? stylePreferences, ClientDetails details)
    {
        Name = name;
        Phone = phone;
        Email = email;
        ProfileType = profileType;
        StylePreferences = stylePreferences;
        Details = details;
        Touch();
    }
}
