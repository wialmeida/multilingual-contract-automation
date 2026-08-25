"use client";

import { useState, type ReactNode } from "react";

interface AccordionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
  hasError?: boolean;
}

export function Accordion({ title, subtitle, defaultOpen = false, children, hasError }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`
      border rounded-2xl overflow-hidden transition-all duration-200
      ${hasError ? "border-red-200 shadow-sm shadow-red-100" : "border-gray-100 hover:border-gray-200"}
    `}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`
          w-full flex items-center justify-between px-5 py-4 text-left transition-colors
          ${open ? "bg-gray-50/80" : "bg-white hover:bg-gray-50/50"}
        `}
      >
        <div className="flex items-center gap-3 min-w-0">
          {hasError && (
            <div className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
          )}
          <div className="min-w-0">
            <p className={`font-semibold text-sm ${hasError ? "text-red-600" : "text-gray-800"}`}>
              {title}
            </p>
            {subtitle && !open && (
              <p className="text-xs text-gray-400 mt-0.5 truncate">{subtitle}</p>
            )}
            {hasError && (
              <p className="text-xs text-red-400 mt-0.5">Campo obrigatório não preenchido</p>
            )}
          </div>
        </div>

        <div className={`flex items-center gap-2 shrink-0 ml-2`}>
          {!hasError && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              open ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-400"
            }`}>
              {open ? "Fechar" : "Editar"}
            </span>
          )}
          <svg
            className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="px-5 py-5 bg-white border-t border-gray-100 space-y-5">
          {children}
        </div>
      )}
    </div>
  );
}
