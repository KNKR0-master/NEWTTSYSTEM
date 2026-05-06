using TTHome.Application.Abstractions;
using TTHome.Application.Finance;
using TTHome.Domain.Entities;

namespace TTHome.Application.Services;

public sealed class FinanceApplicationService(IReceivableRepository receivableRepository, IPayableRepository payableRepository)
{
    public async Task<IReadOnlyCollection<ReceivableDto>> ListReceivablesAsync(CancellationToken cancellationToken)
    {
        var receivables = await receivableRepository.ListAsync(cancellationToken);
        return receivables.Select(ReceivableDto.FromEntity).ToArray();
    }

    public async Task<IReadOnlyCollection<PayableDto>> ListPayablesAsync(CancellationToken cancellationToken)
    {
        var payables = await payableRepository.ListAsync(cancellationToken);
        return payables.Select(PayableDto.FromEntity).ToArray();
    }

    public async Task<ReceivableDto> RegisterReceivablePaymentAsync(Guid receivableId, RegisterReceivablePaymentRequest request, CancellationToken cancellationToken)
    {
        var receivable = await receivableRepository.GetAsync(receivableId, cancellationToken) ?? throw new InvalidOperationException("Receivable not found.");
        receivable.RegisterPayment(request.PaidAmount);
        return ReceivableDto.FromEntity(receivable);
    }

    public async Task<PayableDto> CreatePayableAsync(CreatePayableRequest request, CancellationToken cancellationToken)
    {
        var payable = new Payable(request.Description, request.Category, request.Amount, request.DueDate, request.IsFixedExpense);
        await payableRepository.AddAsync(payable, cancellationToken);
        return PayableDto.FromEntity(payable);
    }
}
