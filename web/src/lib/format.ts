export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function formatRelativeDays(value: string) {
  const milliseconds = Date.now() - new Date(value).getTime();
  const days = Math.max(0, Math.floor(milliseconds / (1000 * 60 * 60 * 24)));
  return days === 0 ? "Today" : `${days}d ago`;
}
