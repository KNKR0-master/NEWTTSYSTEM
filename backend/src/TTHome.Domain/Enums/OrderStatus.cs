namespace TTHome.Domain.Enums;

public enum OrderStatus
{
    AwaitingFinancialConfirmation,
    ReadyForExecution,
    AwaitingMaterial,
    InProduction,
    ReadyForInstallation,
    InstallationScheduled,
    Installed,
    Completed,
    Canceled
}
