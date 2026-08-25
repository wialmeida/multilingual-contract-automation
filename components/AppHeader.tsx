import { RotatingLogo } from "./RotatingLogo";

export function AppHeader() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(8,20,19,0.88)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Left: wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <RotatingLogo size={32} />
          <div>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "-0.01em",
                color: "#fff",
                lineHeight: 1.1,
              }}
            >
              Gerador de Propostas
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-body)",
                fontSize: 11,
                color: "rgba(255,255,255,0.48)",
                lineHeight: 1.2,
                marginTop: 2,
              }}
            >
              Qualitin Grupo
            </p>
          </div>
        </div>

        {/* Right: status pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: "var(--radius-pill)",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--cyan-400)",
              display: "inline-block",
              boxShadow: "0 0 6px var(--cyan-400)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 12,
              fontWeight: 500,
              color: "rgba(255,255,255,0.70)",
              letterSpacing: "0.01em",
            }}
          >
            Sistema interno
          </span>
        </div>
      </div>
    </header>
  );
}
