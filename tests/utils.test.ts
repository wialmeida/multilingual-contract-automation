import { describe, expect, it } from "vitest";
import { formatCurrency, parseBrazilianNumber, sanitizeFileName } from "@/lib/utils";

describe("formatCurrency", () => {
  it("formats a value with the correct symbol for each supported currency", () => {
    expect(formatCurrency("30000", "BRL")).toBe("R$ 30.000,00");
    expect(formatCurrency("30000", "USD")).toBe("US$ 30.000,00");
    expect(formatCurrency("30000", "EUR")).toBe("€ 30.000,00");
  });
});

describe("parseBrazilianNumber", () => {
  it("parses Brazilian-formatted and plain numeric strings", () => {
    expect(parseBrazilianNumber("30.000,00")).toBe(30000);
    expect(parseBrazilianNumber("30000")).toBe(30000);
    expect(parseBrazilianNumber("1.250.000,50")).toBe(1250000.5);
  });
});

describe("sanitizeFileName", () => {
  it("strips accents, disallowed characters, and collapses/trims dashes", () => {
    expect(sanitizeFileName("Contrato-Qualitin-Ação Ltda.-2026")).toBe("Contrato-Qualitin-Acao-Ltda.-2026");
    expect(sanitizeFileName("  Proposta / Cliente & Cia  ")).toBe("Proposta-Cliente-Cia");
  });
});
