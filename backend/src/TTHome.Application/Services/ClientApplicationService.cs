using TTHome.Application.Abstractions;
using TTHome.Application.Clients;
using TTHome.Domain.Entities;

namespace TTHome.Application.Services;

public sealed class ClientApplicationService(IClientRepository repository)
{
    public async Task<IReadOnlyCollection<ClientDto>> ListAsync(CancellationToken cancellationToken)
    {
        var clients = await repository.ListAsync(cancellationToken);
        return clients.Select(ClientDto.FromEntity).ToArray();
    }

    public async Task<ClientDto> GetAsync(Guid clientId, CancellationToken cancellationToken)
    {
        var client = await repository.GetAsync(clientId, cancellationToken) ?? throw new InvalidOperationException("Client not found.");
        return ClientDto.FromEntity(client);
    }

    public async Task<ClientDto> CreateAsync(CreateClientRequest request, CancellationToken cancellationToken)
    {
        var client = new Client(
            request.Name,
            request.Phone,
            request.Email,
            request.ProfileType,
            request.StylePreferences,
            BuildDetails(
                request.ZipCode,
                request.StreetAddress,
                request.AddressNumber,
                request.AddressComplement,
                request.Neighborhood,
                request.City,
                request.StateCode,
                request.Naturalness,
                request.IbgeCode,
                request.DocumentNumber,
                request.SecondaryDocument,
                request.MunicipalRegistration,
                request.BirthDay,
                request.BirthMonth,
                request.BirthYear,
                request.DeliveryAddress,
                request.BillingAddress,
                request.FatherName,
                request.MotherName,
                request.SpouseName,
                request.CompanyName,
                request.CompanyAddress,
                request.Profession,
                request.CompanyPhone,
                request.AdmissionInfo,
                request.Income,
                request.BankReference,
                request.History,
                request.ConsultantName,
                request.ArchitectName,
                request.Origin));
        await repository.AddAsync(client, cancellationToken);
        return ClientDto.FromEntity(client);
    }

    public async Task<ClientDto> UpdateAsync(Guid clientId, UpdateClientRequest request, CancellationToken cancellationToken)
    {
        var client = await repository.GetAsync(clientId, cancellationToken) ?? throw new InvalidOperationException("Client not found.");
        client.Update(
            request.Name,
            request.Phone,
            request.Email,
            request.ProfileType,
            request.StylePreferences,
            BuildDetails(
                request.ZipCode,
                request.StreetAddress,
                request.AddressNumber,
                request.AddressComplement,
                request.Neighborhood,
                request.City,
                request.StateCode,
                request.Naturalness,
                request.IbgeCode,
                request.DocumentNumber,
                request.SecondaryDocument,
                request.MunicipalRegistration,
                request.BirthDay,
                request.BirthMonth,
                request.BirthYear,
                request.DeliveryAddress,
                request.BillingAddress,
                request.FatherName,
                request.MotherName,
                request.SpouseName,
                request.CompanyName,
                request.CompanyAddress,
                request.Profession,
                request.CompanyPhone,
                request.AdmissionInfo,
                request.Income,
                request.BankReference,
                request.History,
                request.ConsultantName,
                request.ArchitectName,
                request.Origin));
        return ClientDto.FromEntity(client);
    }

    private static ClientDetails BuildDetails(
        string? zipCode,
        string? streetAddress,
        string? addressNumber,
        string? addressComplement,
        string? neighborhood,
        string? city,
        string? stateCode,
        string? naturalness,
        string? ibgeCode,
        string? documentNumber,
        string? secondaryDocument,
        string? municipalRegistration,
        string? birthDay,
        string? birthMonth,
        string? birthYear,
        string? deliveryAddress,
        string? billingAddress,
        string? fatherName,
        string? motherName,
        string? spouseName,
        string? companyName,
        string? companyAddress,
        string? profession,
        string? companyPhone,
        string? admissionInfo,
        string? income,
        string? bankReference,
        string? history,
        string? consultantName,
        string? architectName,
        string? origin) =>
        new(
            zipCode ?? "",
            streetAddress ?? "",
            addressNumber ?? "",
            addressComplement ?? "",
            neighborhood ?? "",
            city ?? "",
            stateCode ?? "",
            naturalness ?? "",
            ibgeCode ?? "",
            documentNumber ?? "",
            secondaryDocument ?? "",
            municipalRegistration ?? "",
            birthDay ?? "",
            birthMonth ?? "",
            birthYear ?? "",
            deliveryAddress ?? "",
            billingAddress ?? "",
            fatherName ?? "",
            motherName ?? "",
            spouseName ?? "",
            companyName ?? "",
            companyAddress ?? "",
            profession ?? "",
            companyPhone ?? "",
            admissionInfo ?? "",
            income ?? "",
            bankReference ?? "",
            history ?? "",
            consultantName ?? "",
            architectName ?? "",
            origin ?? "");
}
