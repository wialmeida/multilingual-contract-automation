"use client";

import { useFieldArray, type UseFormRegister, type FieldErrors, type Control } from "react-hook-form";
import type { ContractFormData } from "@/lib/validation";

interface PhasesEditorProps {
  control: Control<ContractFormData>;
  register: UseFormRegister<ContractFormData>;
  errors: FieldErrors<ContractFormData>;
}

export function PhasesEditor({ control, register, errors }: PhasesEditorProps) {
  const { fields, append, remove } = useFieldArray({ control, name: "phases" });

  const phaseErrors = errors.phases;
  const rootError =
    phaseErrors && !Array.isArray(phaseErrors)
      ? (phaseErrors as { message?: string }).message
      : undefined;

  return (
    <div className="space-y-3">
      {fields.map((field, index) => {
        const nameErr = Array.isArray(phaseErrors) ? phaseErrors[index]?.name?.message : undefined;
        const descErr = Array.isArray(phaseErrors) ? phaseErrors[index]?.description?.message : undefined;
        const hasErr = !!nameErr || !!descErr;

        return (
          <div
            key={field.id}
            className={`
              rounded-2xl border-2 p-4 bg-white transition-all duration-200
              ${hasErr ? "border-red-200 bg-red-50/30" : "border-gray-100 hover:border-gray-200"}
            `}
          >
            {/* Phase header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-blue-700">{index + 1}</span>
                </div>
                <span className="text-sm font-semibold text-gray-700">Fase {index + 1}</span>
              </div>
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors py-1 px-2 rounded-lg hover:bg-red-50"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Remover
                </button>
              )}
            </div>

            {/* Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Nome da fase <span className="text-red-400">*</span>
                </label>
                <input
                  {...register(`phases.${index}.name`)}
                  className={inp(!!nameErr)}
                  placeholder="Ex: Diagnóstico"
                />
                {nameErr && <p className="mt-1 text-xs text-red-500">{nameErr}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Descrição <span className="text-red-400">*</span>
                </label>
                <input
                  {...register(`phases.${index}.description`)}
                  className={inp(!!descErr)}
                  placeholder="Descreva o que acontece nesta fase..."
                />
                {descErr && <p className="mt-1 text-xs text-red-500">{descErr}</p>}
              </div>
            </div>
          </div>
        );
      })}

      {/* Add button */}
      <button
        type="button"
        onClick={() => append({ name: `Fase ${fields.length + 1}`, description: "" })}
        className="w-full py-3 px-4 border-2 border-dashed border-blue-200 rounded-2xl text-sm font-semibold text-blue-500 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Adicionar fase
      </button>

      {rootError && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {rootError}
        </p>
      )}
    </div>
  );
}

function inp(err: boolean) {
  return [
    "w-full h-10 rounded-xl border px-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all bg-white",
    err
      ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
      : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10",
  ].join(" ");
}
