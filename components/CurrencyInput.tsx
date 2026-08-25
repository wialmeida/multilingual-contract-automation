"use client";

import { useState, useEffect, type ChangeEvent } from "react";
import { useController, type Control } from "react-hook-form";
import type { ContractFormData } from "@/lib/validation";
import { formatBrazilianNumber, currencyLabels, currencySymbols, type CurrencyCode } from "@/lib/utils";

// ── Currency selector ─────────────────────────────────────────────────────────

const currencies: CurrencyCode[] = ["BRL", "USD", "EUR"];

const currencyIcons: Record<CurrencyCode, string> = { BRL: "R$", USD: "$", EUR: "€" };
const currencyColors: Record<CurrencyCode, string> = {
  BRL: "border-green-500 bg-green-50 text-green-700 ring-green-500/10",
  USD: "border-blue-500 bg-blue-50 text-blue-700 ring-blue-500/10",
  EUR: "border-violet-500 bg-violet-50 text-violet-700 ring-violet-500/10",
};
const currencyNeutral = "border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:shadow-sm";

export function CurrencySelector({ value, onChange }: { value: CurrencyCode; onChange: (c: CurrencyCode) => void }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">
        Moeda <span className="text-red-400">*</span>
      </label>
      <div className="flex gap-2.5">
        {currencies.map((c) => {
          const selected = value === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              className={`
                flex-1 flex flex-col items-center py-3 px-2 rounded-2xl border-2 transition-all duration-200 text-center
                ${selected ? `${currencyColors[c]} ring-4` : currencyNeutral}
              `}
            >
              <span className="text-lg font-bold">{currencyIcons[c]}</span>
              <span className="text-xs font-semibold mt-0.5">{c}</span>
              <span className="text-xs text-current opacity-60 mt-0.5 leading-tight hidden sm:block">
                {c === "BRL" ? "Real" : c === "USD" ? "Dólar" : "Euro"}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-gray-400">{currencyLabels[value]}</p>
    </div>
  );
}

// ── Currency input ────────────────────────────────────────────────────────────

type InvestmentFieldName = "investment" | "consultingInvestment" | "softwareInvestment";

interface CurrencyInputProps {
  name: InvestmentFieldName;
  control: Control<ContractFormData>;
  label: string;
  required?: boolean;
  description?: string;
  error?: string;
  currency: CurrencyCode;
  placeholder?: string;
}

export function CurrencyInput({ name, control, label, required, description, error, currency, placeholder = "0,00" }: CurrencyInputProps) {
  const { field } = useController({ name, control });
  const [focused, setFocused] = useState(false);

  const displayValue = focused
    ? field.value
    : field.value
    ? formatBrazilianNumber(field.value)
    : "";

  useEffect(() => {
    if (!focused && field.value) {
      const formatted = formatBrazilianNumber(field.value);
      if (formatted !== field.value) field.onChange(formatted);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    field.onChange(e.target.value.replace(/[^\d.,]/g, ""));
  }

  function handleBlur() {
    setFocused(false);
    if (field.value) {
      const formatted = formatBrazilianNumber(field.value);
      if (!isNaN(parseFloat(formatted.replace(/\./g, "").replace(",", ".")))) {
        field.onChange(formatted);
      }
    }
    field.onBlur();
  }

  const borderCls = error
    ? "border-red-300 focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-500/10"
    : "border-gray-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10";

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {description && <p className="text-xs text-gray-400">{description}</p>}
      <div className={`flex items-center rounded-xl border-2 overflow-hidden transition-all duration-200 bg-white ${borderCls}`}>
        <div className="px-3 py-2.5 bg-slate-50 border-r border-gray-100 text-sm font-bold text-gray-500 shrink-0 min-w-[3.5rem] text-center">
          {currencySymbols[currency]}
        </div>
        <input
          ref={field.ref}
          value={displayValue}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          inputMode="decimal"
          placeholder={placeholder}
          className="flex-1 h-11 px-3 text-sm text-gray-900 placeholder-gray-400 outline-none bg-transparent"
        />
      </div>
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
