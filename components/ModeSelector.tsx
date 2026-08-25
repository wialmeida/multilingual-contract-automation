"use client";

type Mode = "quick" | "full";

interface ModeSelectorProps {
  value: Mode | undefined;
  onChange: (mode: Mode) => void;
  error?: string;
}

const modes = [
  {
    id: "quick" as Mode,
    label: "Ajuste rápido",
    description: "Preencha só os campos principais. Os textos complementares vêm do padrão automaticamente.",
    badge: "Uso no dia a dia",
    badgeTone: "green" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["~5 min de preenchimento", "Conteúdo padrão automático", "Ideal para propostas recorrentes"],
  },
  {
    id: "full" as Mode,
    label: "Ajuste maior",
    description: "Edite todas as seções da proposta. Todos os blocos são carregados com conteúdo padrão editável.",
    badge: "Customização total",
    badgeTone: "cyan" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    features: ["Controle total do conteúdo", "Todos os blocos editáveis", "Propostas altamente customizadas"],
  },
] as const;

const badgeStyle = {
  green: { background: "rgba(47,181,126,0.08)", color: "var(--green-500)", border: "1px solid rgba(47,181,126,0.20)" },
  cyan:  { background: "var(--accent-soft)", color: "var(--accent-strong)", border: "1px solid var(--focus-ring)" },
};

export function ModeSelector({ value, onChange, error }: ModeSelectorProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        style={{
          display: "block",
          fontFamily: "var(--font-body)",
          fontSize: 13,
          fontWeight: 600,
          color: "var(--navy-700)",
        }}
      >
        Modo de edição <span style={{ color: "var(--red-500)" }}>*</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {modes.map((mode) => {
          const selected = value === mode.id;
          const bs = badgeStyle[mode.badgeTone];
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChange(mode.id)}
              style={{
                textAlign: "left",
                padding: 16,
                borderRadius: "var(--radius-md)",
                border: selected ? "2px solid var(--accent-strong)" : "1.5px solid var(--gray-100)",
                background: selected ? "var(--accent-soft)" : "#fff",
                cursor: "pointer",
                transition: "border-color 180ms, box-shadow 180ms, background 180ms",
                boxShadow: selected ? "0 0 0 4px rgba(87,205,213,0.12)" : "var(--shadow-xs)",
                outline: "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 12 }}>
                <div
                  style={{
                    padding: 8,
                    borderRadius: "var(--radius-sm)",
                    background: selected ? "var(--gradient-cta)" : "var(--gray-100)",
                    color: selected ? "var(--navy-900)" : "var(--gray-500)",
                    transition: "background 180ms, color 180ms",
                  }}
                >
                  {mode.icon}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    ...bs,
                  }}
                >
                  {mode.badge}
                </span>
              </div>

              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  color: selected ? "var(--navy-700)" : "var(--navy-500)",
                  marginBottom: 4,
                }}
              >
                {mode.label}
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  color: "var(--gray-400)",
                  lineHeight: 1.5,
                  marginBottom: 12,
                }}
              >
                {mode.description}
              </p>

              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 5 }}>
                {mode.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: "var(--font-body)",
                      fontSize: 12,
                      color: "var(--gray-500)",
                    }}
                  >
                    <svg
                      width="12" height="12" viewBox="0 0 24 24" fill="none"
                      stroke={selected ? "var(--accent-strong)" : "var(--gray-300)"}
                      strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
      {error && (
        <p
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            margin: 0,
            fontFamily: "var(--font-body)",
            fontSize: 12,
            color: "var(--red-500)",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
