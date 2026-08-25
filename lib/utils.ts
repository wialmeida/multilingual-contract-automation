export function sanitizeFileName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9.\-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export type CurrencyCode = "BRL" | "USD" | "EUR";

export const currencySymbols: Record<CurrencyCode, string> = {
  BRL: "R$",
  USD: "US$",
  EUR: "€",
};

export const currencyLabels: Record<CurrencyCode, string> = {
  BRL: "Real brasileiro (R$)",
  USD: "Dólar americano (US$)",
  EUR: "Euro (€)",
};

/**
 * Parseia um valor monetário formatado em padrão brasileiro ou numérico puro.
 * "30.000,00" → 30000
 * "30000"     → 30000
 * "30000.50"  → 30000.5
 */
export function parseBrazilianNumber(value: string): number {
  const cleaned = value.trim().replace(/\./g, "").replace(",", ".");
  return parseFloat(cleaned);
}

/**
 * Formata um número no padrão brasileiro de moeda (sem símbolo).
 * 30000 → "30.000,00"
 */
export function formatBrazilianNumber(value: string): string {
  const num = parseBrazilianNumber(value);
  if (isNaN(num)) return value;
  return num.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Formata um valor com o símbolo da moeda selecionada.
 * "30000", "BRL" → "R$ 30.000,00"
 */
export function formatCurrency(value: string, currency: CurrencyCode): string {
  const num = parseBrazilianNumber(value);
  if (isNaN(num)) return value;
  const formatted = num.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencySymbols[currency]} ${formatted}`;
}
