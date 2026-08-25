"use client";

export interface StepDef {
  id: number;
  title: string;
}

interface StepIndicatorProps {
  steps: StepDef[];
  current: number;
  onGoTo?: (step: number) => void;
}

export function StepIndicator({ steps, current, onGoTo }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-0 mb-8 overflow-x-auto pb-1">
      {steps.map((step, i) => {
        const done = step.id < current;
        const active = step.id === current;
        const isLast = i === steps.length - 1;

        return (
          <div key={step.id} className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => done && onGoTo?.(step.id)}
              disabled={!done}
              className="flex items-center gap-2 group"
            >
              {/* Circle */}
              <div
                style={{
                  width: 32, height: 32, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, flexShrink: 0,
                  transition: "all 200ms",
                  background: done
                    ? "var(--accent-strong)"
                    : active
                    ? "var(--gradient-cta)"
                    : "#fff",
                  border: done
                    ? "none"
                    : active
                    ? "none"
                    : "2px solid var(--gray-200)",
                  color: done ? "#fff" : active ? "var(--cta-text)" : "var(--gray-400)",
                  boxShadow: active ? "var(--shadow-cta)" : done ? "none" : "none",
                  cursor: done ? "pointer" : "default",
                }}
              >
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>

              {/* Title — only on md+ */}
              <span
                className="hidden md:block text-xs font-semibold whitespace-nowrap transition-colors"
                style={{
                  color: done
                    ? "var(--accent-strong)"
                    : active
                    ? "var(--navy-700)"
                    : "var(--gray-400)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {step.title}
              </span>
            </button>

            {/* Connector */}
            {!isLast && (
              <div
                className="mx-1.5 sm:mx-2 rounded-full transition-colors duration-300"
                style={{
                  width: "clamp(24px, 40px, 40px)",
                  height: 2,
                  background: step.id < current ? "var(--accent)" : "var(--gray-200)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
