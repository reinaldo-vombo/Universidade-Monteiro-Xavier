export function formatDate(date: Date) {
  const month = date.toLocaleString('pt-PT', { month: 'long' });
  const day = date.getDate();
  const year = date.getFullYear();
  const time = date.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return `${month.charAt(0).toUpperCase() + month.slice(1)} ${day}, ${year} |  ${time}`;
}

export function formatDateTime(date: Date | string, withTime = false) {
  return new Date(date).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    ...(withTime && { hour: '2-digit', minute: '2-digit' }),
  });
}
export function formatDateShort(date: Date | string) {
  return new Date(date).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'short',
  });
}
export function formatCurrency(amount: number, currency = 'AOA') {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}
