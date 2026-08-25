import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  badge?: string;
  badgeColor?: "blue" | "green" | "amber";
}

const badgeStyles = {
  blue:  { background: "var(--accent-soft)", color: "var(--cyan-700)", border: "1px solid rgba(87,205,213,0.25)" },
  green: { background: "rgba(47,181,126,0.08)", color: "var(--green-500)", border: "1px solid rgba(47,181,126,0.20)" },
  amber: { background: "rgba(232,163,61,0.08)", color: "var(--amber-500)", border: "1px solid rgba(232,163,61,0.20)" },
};

export function SectionCard({ title, description, children, badge, badgeColor = "blue" }: SectionCardProps) {
  const bs = badgeStyles[badgeColor];

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--gray-100)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "18px 24px 16px",
          borderBottom: "1px solid var(--gray-50)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15,
              color: "var(--navy-700)",
            }}
          >
            {title}
          </h2>
          {description && (
            <p
              style={{
                margin: "3px 0 0",
                fontFamily: "var(--font-body)",
                fontSize: 12,
                color: "var(--gray-400)",
              }}
            >
              {description}
            </p>
          )}
        </div>
        {badge && (
          <span
            style={{
              flexShrink: 0,
              fontFamily: "var(--font-body)",
              fontSize: 11,
              fontWeight: 600,
              padding: "4px 10px",
              borderRadius: "var(--radius-pill)",
              ...bs,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}>
        {children}
      </div>
    </div>
  );
}
