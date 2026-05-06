using Microsoft.Extensions.DependencyInjection;
using TTHome.Application.Abstractions;
using TTHome.Infrastructure.Persistence;

namespace TTHome.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        services.AddSingleton<ILeadRepository, InMemoryLeadRepository>();
        services.AddSingleton<IClientRepository, InMemoryClientRepository>();
        services.AddSingleton<IQuoteRepository, InMemoryQuoteRepository>();
        services.AddSingleton<IOrderRepository, InMemoryOrderRepository>();
        services.AddSingleton<IReceivableRepository, InMemoryReceivableRepository>();
        services.AddSingleton<IPayableRepository, InMemoryPayableRepository>();
        services.AddSingleton<IAgendaEventRepository, InMemoryAgendaEventRepository>();
        services.AddSingleton<IProductionOrderRepository, InMemoryProductionOrderRepository>();
        services.AddSingleton<IWorkTaskRepository, InMemoryWorkTaskRepository>();
        return services;
    }
}
