"use client";

import { sanitizeFileName } from "@/lib/utils";
import { brands, languageLabels } from "@/lib/contracts";
import type { BrandId, LanguageId } from "@/lib/contracts";
import type { ContractFormData } from "@/lib/validation";

const modeLabels = { quick: "Ajuste rápido", full: "Ajuste maior" };
const currencyLabels = { BRL: "Real (R$)", USD: "Dólar (US$)", EUR: "Euro (€)" };

function isReady(d: Partial<ContractFormData>): boolean {
  return !!(
    d.brand && d.language && d.mode &&
    d.dateLocation && d.recipientName && d.objective && d.projectYear && d.focusResult &&
    d.applicationScope && d.phases?.length && d.phases.every(p => p.name && p.description) &&
    d.execution && d.executionPhase1 && d.steps && d.phase1Duration &&
    d.investment && d.consultingInvestment && d.softwareInvestment && d.paymentSchedule &&
    d.responsibleName
  );
}

interface Props {
  data: Partial<ContractFormData>;
  onGenerate: () => void;
  isLoading: boolean;
  status: "idle" | "loading" | "success" | "error";
  errorMessage: string;
  onGenerateExecutiveSummary: () => void;
  isLoadingExec: boolean;
  execStatus: "idle" | "loading" | "success" | "error";
}

const rowIcons: Record<string, React.ReactNode> = {
  Marca: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Idioma: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="M2.5 12h19M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
    </svg>
  ),
  Modo: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14" />
    </svg>
  ),
  Moeda: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  ),
  Destinatário: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Ano: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Fases: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="M3 13l9 5 9-5" /><path d="M3 18l9 5 9-5" />
    </svg>
  ),
  Investimento: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Responsável: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
};

export function StickyProposalSummary({ data, onGenerate, isLoading, status, errorMessage, onGenerateExecutiveSummary, isLoadingExec, execStatus }: Props) {
  const brand = data.brand ? brands[data.brand as BrandId] : null;
  const langLabel = data.language ? languageLabels[data.language as LanguageId] : null;
  const modeLabel = data.mode ? modeLabels[data.mode] : null;
  const currLabel = data.currency ? currencyLabels[data.currency] : null;
  const phaseCount = data.phases?.length ?? 0;
  const ready = isReady(data);

  const today = new Date().toISOString().split("T")[0];
  const fileName =
    brand && data.recipientName && data.language
      ? sanitizeFileName(`Contrato-${brand.label}-${data.recipientName}-${data.language}-${today}.docx`)
      : null;

  const rows: Array<{ label: string; value?: string | null }> = [
    { label: "Marca",       value: brand?.label },
    { label: "Idioma",      value: langLabel },
    { label: "Modo",        value: modeLabel },
    { label: "Moeda",       value: currLabel },
    { label: "Destinatário", value: data.recipientName },
    { label: "Ano",         value: data.projectYear },
    { label: "Fases",       value: phaseCount > 0 ? `${phaseCount} fase${phaseCount > 1 ? "s" : ""}` : null },
    { label: "Investimento", value: data.investment },
    { label: "Responsável", value: data.responsibleName },
  ];

  const filled = rows.filter(r => r.value).length;

  return (
    <div
      className="overflow-hidden"
      style={{
        background: "#fff",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-md)",
        border: "1px solid var(--gray-100)",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px 14px",
          borderBottom: "1px solid var(--gray-100)",
          background: "linear-gradient(135deg, #f8fffe 0%, #fff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 14,
              color: "var(--navy-700)",
            }}
          >
            Resumo da proposta
          </h3>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 12,
              color: "var(--gray-400)",
            }}
          >
            {filled}/{rows.length} campos
          </span>
        </div>
        {/* Progress bar */}
        <div
          style={{
            marginTop: 10,
            height: 4,
            borderRadius: "var(--radius-pill)",
            background: "var(--gray-100)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: "var(--radius-pill)",
              background: "var(--gradient-cta)",
              width: `${(filled / rows.length) * 100}%`,
              transition: "width 500ms var(--ease-out)",
            }}
          />
        </div>
      </div>

      {/* Summary rows */}
      <div style={{ padding: "14px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map(({ label, value }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "var(--font-body)",
                fontSize: 12,
                color: "var(--gray-400)",
                flexShrink: 0,
              }}
            >
              <span style={{ color: "var(--accent-strong)", display: "flex" }}>{rowIcons[label]}</span>
              {label}
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 12,
                fontWeight: 500,
                color: value ? "var(--navy-700)" : "var(--gray-200)",
                textAlign: "right",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                maxWidth: 140,
              }}
            >
              {value ?? "—"}
            </span>
          </div>
        ))}
      </div>

      {/* File preview */}
      {fileName && (
        <div style={{ padding: "0 20px 14px" }}>
          <div
            style={{
              padding: "10px 12px",
              borderRadius: "var(--radius-sm)",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-100)",
            }}
          >
            <p style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 11, color: "var(--gray-400)", marginBottom: 4 }}>
              Arquivo que será gerado
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 11,
                color: "var(--accent-strong)",
                fontWeight: 500,
                wordBreak: "break-all",
                lineHeight: 1.4,
              }}
            >
              {fileName}
            </p>
          </div>
        </div>
      )}

      {/* Status + Generate */}
      <div
        style={{
          padding: "14px 20px 20px",
          borderTop: "1px solid var(--gray-100)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Status badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            borderRadius: "var(--radius-sm)",
            background: ready ? "rgba(47,181,126,0.08)" : "var(--gray-50)",
            border: `1px solid ${ready ? "rgba(47,181,126,0.22)" : "var(--gray-100)"}`,
            fontFamily: "var(--font-body)",
            fontSize: 12,
            fontWeight: 500,
            color: ready ? "var(--green-500)" : "var(--gray-400)",
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: ready ? "var(--green-500)" : "var(--gray-300)",
              flexShrink: 0,
              boxShadow: ready ? "0 0 6px var(--green-500)" : "none",
            }}
          />
          {ready ? "Pronto para gerar" : "Preencha os campos obrigatórios"}
        </div>

        {/* Generate button */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="btn-cta"
          style={{
            width: "100%",
            padding: "14px 16px",
            borderRadius: "var(--radius-md)",
            fontSize: 14,
            fontWeight: 600,
            border: "none",
            cursor: isLoading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Gerando proposta...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Gerar proposta DOCX
            </>
          )}
        </button>

        {/* Executive summary button — only when all fields are ready */}
        {ready && (
          <button
            type="button"
            onClick={onGenerateExecutiveSummary}
            disabled={isLoadingExec}
            style={{
              width: "100%",
              padding: "11px 16px",
              borderRadius: "var(--radius-md)",
              fontSize: 13,
              fontWeight: 600,
              border: "1.5px solid rgba(29,52,97,0.30)",
              background: "#fff",
              cursor: isLoadingExec ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              color: "var(--navy-700)",
              transition: "border-color 140ms, background 140ms",
              opacity: isLoadingExec ? 0.6 : 1,
            }}
            onMouseEnter={(e) => { if (!isLoadingExec) { e.currentTarget.style.borderColor = "var(--navy-700)"; e.currentTarget.style.background = "rgba(29,52,97,0.04)"; } }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(29,52,97,0.30)"; e.currentTarget.style.background = "#fff"; }}
          >
            {isLoadingExec ? (
              <>
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Gerando resumo...
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Gerar Resumo Executivo
              </>
            )}
          </button>
        )}

        {/* Feedback messages */}
        {status === "success" && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              padding: "10px 12px",
              background: "rgba(47,181,126,0.08)",
              border: "1px solid rgba(47,181,126,0.22)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--green-500)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, color: "var(--green-500)" }}>Proposta gerada com sucesso!</p>
              <p style={{ margin: "3px 0 0", fontFamily: "var(--font-body)", fontSize: 12, color: "var(--gray-500)" }}>O download foi iniciado automaticamente.</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              padding: "10px 12px",
              background: "rgba(224,87,63,0.06)",
              border: "1px solid rgba(224,87,63,0.20)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red-500)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, color: "var(--red-500)" }}>Erro ao gerar</p>
              <p style={{ margin: "3px 0 0", fontFamily: "var(--font-body)", fontSize: 12, color: "var(--gray-500)", whiteSpace: "pre-wrap" }}>{errorMessage}</p>
            </div>
          </div>
        )}

        {execStatus === "success" && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              padding: "10px 12px",
              background: "rgba(47,181,126,0.08)",
              border: "1px solid rgba(47,181,126,0.22)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--green-500)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, color: "var(--green-500)" }}>Resumo executivo gerado!</p>
              <p style={{ margin: "3px 0 0", fontFamily: "var(--font-body)", fontSize: 12, color: "var(--gray-500)" }}>O download foi iniciado automaticamente.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
