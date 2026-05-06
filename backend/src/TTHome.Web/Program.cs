using TTHome.Application.Services;
using TTHome.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddCors(options =>
{
    options.AddPolicy("web", policy =>
        policy
            .WithOrigins("http://127.0.0.1:5173", "http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

builder.Services.AddInfrastructure();
builder.Services.AddScoped<LeadApplicationService>();
builder.Services.AddScoped<ClientApplicationService>();
builder.Services.AddScoped<FinanceApplicationService>();
builder.Services.AddScoped<QuoteApplicationService>();
builder.Services.AddScoped<OrderApplicationService>();
builder.Services.AddScoped<AgendaApplicationService>();
builder.Services.AddScoped<ProductionApplicationService>();
builder.Services.AddScoped<TaskApplicationService>();

var app = builder.Build();

app.UseCors("web");
app.MapControllers();

app.Run();
