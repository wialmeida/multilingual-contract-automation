"use client";

import { brands, languageLabels } from "@/lib/contracts";
import { sanitizeFileName } from "@/lib/utils";
import type { BrandId, LanguageId } from "@/lib/contracts";
import type { ContractFormData } from "@/lib/validation";

interface PreviewCardProps {
  data: Partial<ContractFormData>;
}

const modeLabels = {
  quick: "Ajuste rápido",
  full: "Ajuste maior",
};

export function PreviewCard({ data }: PreviewCardProps) {
  const brand = data.brand ? brands[data.brand as BrandId] : null;
  const langLabel = data.language ? languageLabels[data.language as LanguageId] : null;
  const modeLabel = data.mode ? modeLabels[data.mode] : null;

  const today = new Date().toISOString().split("T")[0];
  const rawName =
    brand && data.recipientName && data.language
      ? `Contrato-${brand.label}-${data.recipientName}-${data.language}-${today}.docx`
      : null;
  const fileName = rawName ? sanitizeFileName(rawName) : null;

  const phaseCount = data.phases?.length ?? 0;
  const phasesLabel = phaseCount > 0 ? `${phaseCount} fase${phaseCount > 1 ? "s" : ""}` : null;

  const rows: Array<[string, string | undefined | null]> = [
    ["Marca", brand?.label],
    ["Idioma", langLabel],
    ["Modo", modeLabel],
    ["Destinatário", data.recipientName],
    ["Ano", data.projectYear],
    ["Fases", phasesLabel],
    ["Investimento", data.investment],
    ["Responsável", data.responsibleName],
  ];

  const filled = rows.filter(([, v]) => v).length;
  const total = rows.length;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Resumo</h3>
        <span className="text-xs bg-blue-100 text-blue-700 font-medium px-2 py-0.5 rounded-full">
          {filled}/{total}
        </span>
      </div>

      <div className="space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between items-start gap-2 text-sm">
            <span className="text-gray-500 shrink-0">{label}</span>
            <span className={`text-right font-medium truncate max-w-[140px] ${value ? "text-gray-800" : "text-gray-300"}`}>
              {value ?? "—"}
            </span>
          </div>
        ))}
      </div>

      {fileName && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-1">Arquivo</p>
          <p className="text-xs text-blue-600 font-medium break-all">{fileName}</p>
        </div>
      )}

      {filled === total && (
        <div className="mt-3">
          <p className="text-xs text-green-600 font-medium text-center">
            ✓ Pronto para gerar
          </p>
        </div>
      )}
    </div>
  );
}
