"use client";

import { useState, useEffect } from "react";
import { getExampleContent } from "@/lib/example-content";
import { formatBrazilianNumber, parseBrazilianNumber, currencySymbols, type CurrencyCode } from "@/lib/utils";
import type { LanguageId } from "@/lib/contracts";

export type ExecPreviewData = {
  recipientName: string;
  recipientTitle: string;
  dateLocation: string;
  objective: string;
  focusResult: string;
  applicationScope: string;
  consultingInvestment: string;
  softwareInvestment: string;
  investment: string;
  paymentSchedule: string;
  phase1Duration: string;
  startDate: string;
  endDate: string;
  execution: string;
  steps: string;
};

const EMPTY: ExecPreviewData = {
  recipientName: "", recipientTitle: "", dateLocation: "",
  objective: "", focusResult: "", applicationScope: "",
  consultingInvestment: "", softwareInvestment: "", investment: "",
  paymentSchedule: "", phase1Duration: "", startDate: "", endDate: "",
  execution: "", steps: "",
};

function fromExample(lang: LanguageId): ExecPreviewData {
  const ex = getExampleContent(lang);
  return {
    recipientName:        ex.recipientName        ?? "",
    recipientTitle:       ex.recipientTitle       ?? "",
    dateLocation:         ex.dateLocation         ?? "",
    objective:            ex.objective            ?? "",
    focusResult:          ex.focusResult          ?? "",
    applicationScope:     ex.applicationScope     ?? "",
    consultingInvestment: "",
    softwareInvestment:   "",
    investment:           "",
    paymentSchedule:      ex.paymentSchedule      ?? "",
    phase1Duration:       ex.phase1Duration       ?? "",
    startDate:            ex.startDate            ?? "",
    endDate:              ex.endDate              ?? "",
    execution:            ex.execution            ?? "",
    steps:                ex.steps               ?? "",
  };
}

interface Props {
  open: boolean;
  onClose: () => void;
  language: LanguageId;
  currency: CurrencyCode;
  onGenerate: (data: ExecPreviewData) => Promise<void>;
  isGenerating: boolean;
  generateError: boolean;
}

// ── Currency field ────────────────────────────────────────────────────────────

function CurrencyField({
  value,
  onChange,
  symbol,
}: {
  value: string;
  onChange: (v: string) => void;
  symbol: string;
}) {
  const [focused, setFocused] = useState(false);

  const displayValue = focused
    ? value
    : value
    ? formatBrazilianNumber(value)
    : "";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value.replace(/[^\d.,]/g, ""));
  }

  function handleBlur() {
    setFocused(false);
    if (value) {
      const formatted = formatBrazilianNumber(value);
      if (!isNaN(parseFloat(formatted.replace(/\./g, "").replace(",", ".")))) {
        onChange(formatted);
      }
    }
  }

  return (
    <div
      style={{
        display: "flex",
        borderRadius: "var(--radius-xs)",
        border: "1.5px solid var(--gray-200)",
        overflow: "hidden",
        background: "#fff",
        transition: "border-color 140ms",
      }}
    >
      <div
        style={{
          padding: "8px 10px",
          background: "var(--gray-50)",
          borderRight: "1px solid var(--gray-100)",
          fontFamily: "var(--font-body)",
          fontSize: 12,
          fontWeight: 700,
          color: "var(--gray-500)",
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {symbol}
      </div>
      <input
        value={displayValue}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
        inputMode="decimal"
        placeholder="0,00"
        style={{
          flex: 1,
          padding: "8px 11px",
          border: "none",
          outline: "none",
          fontFamily: "var(--font-body)",
          fontSize: 13,
          color: "var(--navy-700)",
          background: "transparent",
          minWidth: 0,
        }}
      />
    </div>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 11px",
  borderRadius: "var(--radius-xs)",
  border: "1.5px solid var(--gray-200)",
  fontFamily: "var(--font-body)",
  fontSize: 13,
  color: "var(--navy-700)",
  background: "#fff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 140ms",
};

const taStyle = (rows: number): React.CSSProperties => ({
  ...inputStyle,
  resize: "vertical",
  minHeight: rows * 22,
  lineHeight: "1.6",
});

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.07em",
  textTransform: "uppercase",
  color: "var(--gray-400)",
  marginBottom: 5,
  display: "block",
};

const hintStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: 11,
  color: "var(--gray-400)",
  margin: "4px 0 6px",
  lineHeight: 1.5,
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--accent-strong)",
  marginBottom: 14,
  paddingBottom: 7,
  borderBottom: "1px solid var(--gray-100)",
};

const sectionStyle: React.CSSProperties = { marginBottom: 28 };
const grid2: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 };
const grid3: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 };

// ── Component ─────────────────────────────────────────────────────────────────

export function ExecutiveSummaryModal({
  open,
  onClose,
  language,
  currency,
  onGenerate,
  isGenerating,
  generateError,
}: Props) {
  const [data, setData] = useState<ExecPreviewData>(EMPTY);

  useEffect(() => {
    if (open) setData(EMPTY);
  }, [open]);

  if (!open) return null;

  const set =
    (key: keyof ExecPreviewData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setData((prev) => ({ ...prev, [key]: e.target.value }));

  const consulting = parseBrazilianNumber(data.consultingInvestment);
  const software   = parseBrazilianNumber(data.softwareInvestment);
  const totalNum   = (isNaN(consulting) ? 0 : consulting) + (isNaN(software) ? 0 : software);
  const totalFmt   = totalNum > 0 ? formatBrazilianNumber(String(totalNum)) : "";

  function handleUseExample() {
    setData(fromExample(language));
  }

  function handleGenerate() {
    onGenerate({ ...data, investment: totalFmt });
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => { if (!isGenerating) onClose(); }}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(14,40,38,0.55)",
          zIndex: 50,
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Revisar Resumo Executivo"
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 51,
          width: "min(880px, 96vw)",
          maxHeight: "92vh",
          background: "#fff",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            padding: "18px 28px 16px",
            borderBottom: "1px solid var(--gray-100)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            background: "var(--gradient-panel)",
          }}
        >
          <div>
            <p style={{
              margin: 0,
              fontFamily: "var(--font-body)",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 4,
            }}>
              Resumo Executivo
            </p>
            <h2 style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 700,
              color: "#fff",
            }}>
              Preencher e confirmar conteúdo
            </h2>
          </div>
          <button
            onClick={() => { if (!isGenerating) onClose(); }}
            aria-label="Fechar"
            style={{
              background: "rgba(255,255,255,0.10)",
              border: "none",
              cursor: isGenerating ? "not-allowed" : "pointer",
              padding: "6px 7px",
              color: "rgba(255,255,255,0.70)",
              borderRadius: "var(--radius-xs)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: "24px 28px 16px", overflowY: "auto", flex: 1 }}>

          {/* Banner "Usar exemplo" */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "10px 14px",
            borderRadius: "var(--radius-md)",
            background: "var(--accent-soft)",
            border: "1px solid rgba(87,205,213,0.22)",
            marginBottom: 28,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-strong)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--navy-500)", lineHeight: 1.4 }}>
                Não sabe o que escrever? Carregue um exemplo para ver como preencher.
              </span>
            </div>
            <button
              type="button"
              onClick={handleUseExample}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "5px 12px",
                borderRadius: "var(--radius-pill)",
                border: "1px solid rgba(87,205,213,0.45)",
                background: "#fff",
                fontFamily: "var(--font-body)",
                fontSize: 11,
                fontWeight: 600,
                color: "var(--accent-strong)",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
                transition: "background 140ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(87,205,213,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M12 5v14M5 12h14" />
              </svg>
              Usar exemplo
            </button>
          </div>

          {/* ── Identificação ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Identificação</p>
            <div style={{ ...grid2, marginBottom: 12 }}>
              <div>
                <label style={labelStyle}>Destinatário</label>
                <input style={inputStyle} value={data.recipientName} onChange={set("recipientName")} />
              </div>
              <div>
                <label style={labelStyle}>Cargo</label>
                <input style={inputStyle} value={data.recipientTitle} onChange={set("recipientTitle")} placeholder="Opcional" />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Data / Local</label>
              <input style={inputStyle} value={data.dateLocation} onChange={set("dateLocation")} />
            </div>
          </div>

          {/* ── Objetivo ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Objetivo</p>
            <textarea style={taStyle(4)} value={data.objective} onChange={set("objective")} />
          </div>

          {/* ── Resultado Foco ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Resultado Foco</p>
            <p style={hintStyle}>
              A <strong>primeira linha</strong> vira o título em destaque. As demais linhas são os bullets de resultado.
            </p>
            <textarea style={taStyle(5)} value={data.focusResult} onChange={set("focusResult")} />
          </div>

          {/* ── Abrangência ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Abrangência</p>
            <textarea style={taStyle(3)} value={data.applicationScope} onChange={set("applicationScope")} />
          </div>

          {/* ── Investimento ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Investimento</p>
            <div style={{ ...grid3, marginBottom: 12 }}>
              <div>
                <label style={labelStyle}>Consultoria</label>
                <CurrencyField
                  symbol={currencySymbols[currency]}
                  value={data.consultingInvestment}
                  onChange={(v) => setData((p) => ({ ...p, consultingInvestment: v }))}
                />
              </div>
              <div>
                <label style={labelStyle}>Software</label>
                <CurrencyField
                  symbol={currencySymbols[currency]}
                  value={data.softwareInvestment}
                  onChange={(v) => setData((p) => ({ ...p, softwareInvestment: v }))}
                />
              </div>
              <div>
                <label style={labelStyle}>Total</label>
                <div style={{
                  display: "flex",
                  borderRadius: "var(--radius-xs)",
                  border: "1.5px solid var(--gray-100)",
                  overflow: "hidden",
                  background: "var(--gray-50)",
                }}>
                  <div style={{
                    padding: "8px 10px",
                    borderRight: "1px solid var(--gray-100)",
                    fontFamily: "var(--font-body)",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--gray-400)",
                    display: "flex",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}>
                    {currencySymbols[currency]}
                  </div>
                  <div style={{
                    flex: 1,
                    padding: "8px 11px",
                    fontFamily: "var(--font-body)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: totalFmt ? "var(--navy-700)" : "var(--gray-300)",
                  }}>
                    {totalFmt || "0,00"}
                  </div>
                </div>
              </div>
            </div>
            <label style={labelStyle}>Cronograma de pagamentos</label>
            <textarea style={taStyle(3)} value={data.paymentSchedule} onChange={set("paymentSchedule")} />
          </div>

          {/* ── Cronograma ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Cronograma</p>
            <div style={grid3}>
              <div>
                <label style={labelStyle}>Duração Fase 1</label>
                <input style={inputStyle} value={data.phase1Duration} onChange={set("phase1Duration")} />
              </div>
              <div>
                <label style={labelStyle}>Início</label>
                <input style={inputStyle} value={data.startDate} onChange={set("startDate")} placeholder="dd/mm/aaaa" />
              </div>
              <div>
                <label style={labelStyle}>Término</label>
                <input style={inputStyle} value={data.endDate} onChange={set("endDate")} placeholder="dd/mm/aaaa" />
              </div>
            </div>
          </div>

          {/* ── Forma de Execução ── */}
          <div style={sectionStyle}>
            <p style={sectionTitleStyle}>Forma de Execução</p>
            <p style={hintStyle}>Cada linha vira um parágrafo na coluna esquerda da seção "Forma".</p>
            <textarea style={taStyle(5)} value={data.execution} onChange={set("execution")} />
          </div>

          {/* ── Etapas ── */}
          <div style={{ ...sectionStyle, marginBottom: 8 }}>
            <p style={sectionTitleStyle}>Etapas</p>
            <p style={hintStyle}>Cada linha vira um parágrafo na coluna direita da seção "Forma".</p>
            <textarea style={taStyle(7)} value={data.steps} onChange={set("steps")} />
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={{
          padding: "14px 28px 18px",
          borderTop: "1px solid var(--gray-100)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          gap: 10,
        }}>
          <div style={{ flex: 1, minHeight: 20 }}>
            {generateError && (
              <p style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 12, color: "var(--red-500)" }}>
                Erro ao gerar o arquivo. Tente novamente.
              </p>
            )}
          </div>

          <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
            <button
              onClick={() => { if (!isGenerating) onClose(); }}
              disabled={isGenerating}
              style={{
                padding: "10px 18px",
                borderRadius: "var(--radius-md)",
                fontSize: 13,
                fontWeight: 600,
                border: "1.5px solid var(--gray-200)",
                background: "#fff",
                cursor: isGenerating ? "not-allowed" : "pointer",
                color: "var(--gray-500)",
                fontFamily: "var(--font-body)",
                opacity: isGenerating ? 0.5 : 1,
              }}
            >
              Cancelar
            </button>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{
                padding: "10px 22px",
                borderRadius: "var(--radius-md)",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                background: "var(--navy-700)",
                cursor: isGenerating ? "not-allowed" : "pointer",
                color: "#fff",
                fontFamily: "var(--font-body)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                opacity: isGenerating ? 0.7 : 1,
                transition: "opacity 140ms",
              }}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Gerando...
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Gerar DOCX
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
