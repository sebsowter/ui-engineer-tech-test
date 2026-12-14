// Use these helpers for any trade amounts or dates shown in the UI.

// Intl.NumberFormat is expensive to construct, and the blotter formats every
// row on every render. One formatter per currency is built once and reused.
const notionalFormatters = new Map<string, Intl.NumberFormat>();

function notionalFormatter(currency: string): Intl.NumberFormat {
  let formatter = notionalFormatters.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    });
    notionalFormatters.set(currency, formatter);
  }
  return formatter;
}

export function formatNotional(amount: number, currency: string): string {
  try {
    return notionalFormatter(currency).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-US")}`;
  }
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
