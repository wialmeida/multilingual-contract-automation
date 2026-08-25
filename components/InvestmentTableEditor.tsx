"use client";

export interface InvestmentItem {
  item: string;
  quantidade: string;
  valorUnitario: string;
  valorTotal: string;
}

interface Props {
  items: InvestmentItem[];
  onChange: (items: InvestmentItem[]) => void;
}

const DEFAULT_ITEMS: InvestmentItem[] = [
  { item: "Licença Master (Gestiona + IA Quattricia)", quantidade: "", valorUnitario: "", valorTotal: "" },
  { item: "Licenças Simplificadas", quantidade: "", valorUnitario: "", valorTotal: "" },
  { item: "Consultor Online de Implantação", quantidade: "-", valorUnitario: "-", valorTotal: "" },
  { item: "Setup e Integrações", quantidade: "-", valorUnitario: "-", valorTotal: "" },
];

export const DEFAULT_INVESTMENT_ITEMS: InvestmentItem[] = DEFAULT_ITEMS;

function parseNumber(str: string): number | null {
  if (!str) return null;
  const clean = str
    .replace(/[R$€£\s]/g, "")
    .replace(/\/.*$/, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const n = parseFloat(clean);
  return isNaN(n) ? null : n;
}

function formatBR(n: number): string {
  return n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatCurrency(str: string): string {
  const n = parseNumber(str);
  if (n === null) return str;
  return "R$ " + formatBR(n);
}

export function InvestmentTableEditor({ items, onChange }: Props) {
  function update(index: number, field: keyof InvestmentItem, value: string) {
    const current = items[index];
    const updated = { ...current, [field]: value };

    if (field === "quantidade" || field === "valorUnitario") {
      const qty = parseNumber(field === "quantidade" ? value : current.quantidade);
      const unit = parseNumber(field === "valorUnitario" ? value : current.valorUnitario);
      if (qty !== null && unit !== null) {
        updated.valorTotal = "R$ " + formatBR(qty * unit);
      }
    }

    onChange(items.map((row, i) => (i === index ? updated : row)));
  }

  function addRow() {
    onChange([...items, { item: "", quantidade: "", valorUnitario: "", valorTotal: "" }]);
  }

  function removeRow(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-3">
      {/* Header */}
      <div
        className="hidden sm:grid gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
        style={{
          gridTemplateColumns: "1fr 90px 130px 130px 36px",
          background: "var(--accent-soft)",
          color: "var(--accent-strong)",
        }}
      >
        <span>Item</span>
        <span>Qtd.</span>
        <span>Valor Unitário</span>
        <span>Valor Total <span style={{ fontWeight: 400, opacity: 0.6 }}>(auto)</span></span>
        <span />
      </div>

      {items.map((row, idx) => (
        <div
          key={idx}
          className="rounded-2xl border-2 border-gray-100 p-4 bg-white space-y-3 sm:space-y-0"
        >
          {/* Mobile label */}
          <div className="flex items-center justify-between sm:hidden mb-2">
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-lg"
              style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
            >
              Item {idx + 1}
            </span>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeRow(idx)}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                Remover
              </button>
            )}
          </div>

          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: "1fr" }}
          >
            {/* Item name */}
            <div className="sm:hidden">
              <label className="block text-xs text-gray-500 mb-1">Item</label>
              <input
                value={row.item}
                onChange={(e) => update(idx, "item", e.target.value)}
                placeholder="Ex: Licença Master (Gestiona + IA Quattricia)"
                className={inp}
              />
            </div>
          </div>

          {/* Desktop grid row */}
          <div
            className="hidden sm:grid gap-2 items-center"
            style={{ gridTemplateColumns: "1fr 90px 130px 130px 36px" }}
          >
            <input
              value={row.item}
              onChange={(e) => update(idx, "item", e.target.value)}
              placeholder="Nome do item"
              className={inp}
            />
            <input
              value={row.quantidade}
              onChange={(e) => update(idx, "quantidade", e.target.value)}
              placeholder="-"
              className={`${inp} text-center`}
            />
            <input
              value={row.valorUnitario}
              onChange={(e) => update(idx, "valorUnitario", e.target.value)}
              onBlur={(e) => update(idx, "valorUnitario", formatCurrency(e.target.value))}
              placeholder="R$ 0,00"
              className={`${inp} text-center`}
            />
            <input
              value={row.valorTotal}
              onChange={(e) => update(idx, "valorTotal", e.target.value)}
              onBlur={(e) => update(idx, "valorTotal", formatCurrency(e.target.value))}
              placeholder="auto"
              className={`${inp} text-center`}
              style={row.valorTotal ? { background: "var(--accent-soft)" } : undefined}
            />
            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => removeRow(idx)}
                className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Remover linha"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : (
              <div className="w-8" />
            )}
          </div>

          {/* Mobile: qty / prices */}
          <div className="sm:hidden grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Qtd.</label>
              <input
                value={row.quantidade}
                onChange={(e) => update(idx, "quantidade", e.target.value)}
                placeholder="-"
                className={`${inp} text-center`}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Valor Unit.</label>
              <input
                value={row.valorUnitario}
                onChange={(e) => update(idx, "valorUnitario", e.target.value)}
                onBlur={(e) => update(idx, "valorUnitario", formatCurrency(e.target.value))}
                placeholder="R$ 0,00"
                className={`${inp} text-center`}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Total</label>
              <input
                value={row.valorTotal}
                onChange={(e) => update(idx, "valorTotal", e.target.value)}
                onBlur={(e) => update(idx, "valorTotal", formatCurrency(e.target.value))}
                placeholder="auto"
                className={`${inp} text-center`}
                style={row.valorTotal ? { background: "var(--accent-soft)" } : undefined}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Add row */}
      <button
        type="button"
        onClick={addRow}
        className="w-full py-3 px-4 border-2 border-dashed rounded-2xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
        style={{
          borderColor: "var(--accent)",
          color: "var(--accent-strong)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-soft)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Adicionar linha
      </button>
    </div>
  );
}

const inp =
  "w-full h-9 rounded-lg border border-gray-200 px-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none " +
  "transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 bg-white";
