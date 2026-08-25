"use client";

import { languageIds, languageLabels } from "@/lib/contracts";
import type { LanguageId } from "@/lib/contracts";

const subtitles: Record<LanguageId, string> = {
  "pt-BR": "Português do Brasil",
  "en-US": "American English",
  "es-ES": "Español de España",
};

// ── SVG flag components ───────────────────────────────────────────────────────

function FlagBrazil() {
  return (
    <svg
      viewBox="0 0 30 21"
      width="40"
      height="28"
      style={{ borderRadius: 3, boxShadow: "0 1px 4px rgba(0,0,0,0.18)", display: "block", flexShrink: 0 }}
      aria-label="Bandeira do Brasil"
    >
      {/* Green background */}
      <rect width="30" height="21" fill="#009C3B" />
      {/* Yellow diamond */}
      <polygon points="15,2 28.5,10.5 15,19 1.5,10.5" fill="#FFDF00" />
      {/* Blue circle */}
      <circle cx="15" cy="10.5" r="5.8" fill="#002776" />
      {/* White equatorial band */}
      <path
        d="M9.4,10.5 a5.8,5.8 0 0 1 11.2,0"
        fill="none"
        stroke="white"
        strokeWidth="1.1"
      />
      {/* Stars row (simplified as small dots) */}
      {[13.2, 14.6, 16, 17.4].map((x, i) => (
        <circle key={i} cx={x} cy="10.5" r="0.35" fill="white" />
      ))}
    </svg>
  );
}

function FlagUSA() {
  const stripeH = 21 / 13;
  return (
    <svg
      viewBox="0 0 30 21"
      width="40"
      height="28"
      style={{ borderRadius: 3, boxShadow: "0 1px 4px rgba(0,0,0,0.18)", display: "block", flexShrink: 0 }}
      aria-label="Bandeira dos Estados Unidos"
    >
      {/* 13 stripes */}
      {Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          x="0"
          y={i * stripeH}
          width="30"
          height={stripeH}
          fill={i % 2 === 0 ? "#B22234" : "#FFFFFF"}
        />
      ))}
      {/* Blue canton */}
      <rect x="0" y="0" width="12" height={stripeH * 7} fill="#3C3B6E" />
      {/* Star grid (simplified 5×9 dots) */}
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 2 + 1}
            cy={row * stripeH * 1.4 + 0.8}
            r="0.3"
            fill="white"
          />
        ))
      )}
    </svg>
  );
}

function FlagSpain() {
  return (
    <svg
      viewBox="0 0 30 21"
      width="40"
      height="28"
      style={{ borderRadius: 3, boxShadow: "0 1px 4px rgba(0,0,0,0.18)", display: "block", flexShrink: 0 }}
      aria-label="Bandeira da Espanha"
    >
      {/* Top red band */}
      <rect width="30" height="5.25" fill="#C60B1E" />
      {/* Yellow middle band */}
      <rect y="5.25" width="30" height="10.5" fill="#FFC400" />
      {/* Bottom red band */}
      <rect y="15.75" width="30" height="5.25" fill="#C60B1E" />
      {/* Simple coat of arms hint — vertical bar */}
      <rect x="8.5" y="6.5" width="1" height="8" fill="#C60B1E" rx="0.3" />
      <rect x="8" y="6.5" width="2" height="1" fill="#C60B1E" rx="0.3" />
      <rect x="8" y="13.5" width="2" height="1" fill="#C60B1E" rx="0.3" />
    </svg>
  );
}

const flagComponents: Record<LanguageId, React.ReactNode> = {
  "pt-BR": <FlagBrazil />,
  "en-US": <FlagUSA />,
  "es-ES": <FlagSpain />,
};

// ── Component ─────────────────────────────────────────────────────────────────

interface LanguageSelectorProps {
  value: LanguageId | "";
  onChange: (lang: LanguageId) => void;
  error?: string;
}

export function LanguageSelector({ value, onChange, error }: LanguageSelectorProps) {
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
        Idioma do contrato <span style={{ color: "var(--red-500)" }}>*</span>
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {languageIds.map((id) => {
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                padding: "16px 12px 14px",
                borderRadius: "var(--radius-md)",
                border: selected
                  ? "2px solid var(--accent-strong)"
                  : "1.5px solid var(--gray-100)",
                background: selected ? "var(--accent-soft)" : "#fff",
                cursor: "pointer",
                transition: "border-color 180ms, box-shadow 180ms, background 180ms",
                boxShadow: selected
                  ? "0 0 0 4px var(--focus-ring)"
                  : "var(--shadow-xs)",
                outline: "none",
              }}
            >
              {/* Flag */}
              <div style={{ opacity: selected ? 1 : 0.75, transition: "opacity 180ms" }}>
                {flagComponents[id]}
              </div>

              <div style={{ textAlign: "center" }}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: selected ? "var(--navy-700)" : "var(--navy-500)",
                  }}
                >
                  {languageLabels[id]}
                </span>
                <span
                  className="hidden sm:block"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: 11,
                    color: "var(--gray-400)",
                    marginTop: 2,
                  }}
                >
                  {subtitles[id]}
                </span>
              </div>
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
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
