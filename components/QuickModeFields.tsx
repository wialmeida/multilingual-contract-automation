"use client";

import type { UseFormRegister, FieldErrors, Control } from "react-hook-form";
import type { ContractFormData } from "@/lib/validation";
import type { LanguageId } from "@/lib/contracts";
import type { CurrencyCode } from "@/lib/utils";
import { getLabels, getTitles } from "@/lib/translations";
import { PhasesEditor } from "./PhasesEditor";
import { CurrencyInput } from "./CurrencyInput";

interface Props {
  register: UseFormRegister<ContractFormData>;
  errors: FieldErrors<ContractFormData>;
  language: LanguageId;
  control: Control<ContractFormData>;
  currency: CurrencyCode;
}

export function QuickModeFields({ register, errors, language, control, currency }: Props) {
  const L = getLabels(language);
  const T = getTitles(language);

  return (
    <div className="space-y-6">
      {/* Supuestos */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-800 text-base mb-1">{T.assumptions}</h2>
        <p className="text-xs text-gray-400 mb-3">Pré-preenchido com conteúdo padrão — edite se necessário.</p>
        <Field label={L.assumptions} error={errors.assumptions?.message}>
          <textarea {...register("assumptions")} rows={6} className={ta(!!errors.assumptions)} />
        </Field>
      </div>

      {/* Directrices */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-800 text-base mb-1">{T.guidelines}</h2>
        <p className="text-xs text-gray-400 mb-3">Pré-preenchido com conteúdo padrão — edite se necessário.</p>
        <Field label={L.guidelines} error={errors.guidelines?.message}>
          <textarea {...register("guidelines")} rows={5} className={ta(!!errors.guidelines)} />
        </Field>
      </div>

      {/* Ámbito + Fases dinâmicas */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-semibold text-gray-800 text-base">{T.applicationScope}</h2>

        <Field label={L.applicationScope} required error={errors.applicationScope?.message}>
          <textarea {...register("applicationScope")} rows={3} className={ta(!!errors.applicationScope)} placeholder="Descreva o ámbito de aplicação..." />
        </Field>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">
            Fases do projeto <span className="text-red-500">*</span>
          </p>
          <PhasesEditor control={control} register={register} errors={errors} />
        </div>
      </div>

      {/* Ejecución */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800 text-base">{T.execution}</h2>

        <Field label={L.execution} required error={errors.execution?.message}>
          <textarea {...register("execution")} rows={3} className={ta(!!errors.execution)} placeholder="Descreva a execução..." />
        </Field>
        <Field label={L.executionPhase1} required error={errors.executionPhase1?.message}>
          <textarea {...register("executionPhase1")} rows={3} className={ta(!!errors.executionPhase1)} placeholder="Descreva a Fase 1 da execução..." />
        </Field>
        <Field label={L.steps} required error={errors.steps?.message}>
          <textarea {...register("steps")} rows={4} className={ta(!!errors.steps)} placeholder="Liste as etapas..." />
        </Field>
        <Field label={L.phase1Duration} required error={errors.phase1Duration?.message}>
          <input {...register("phase1Duration")} className={inp(!!errors.phase1Duration)} placeholder="Ex: 6 meses" />
        </Field>
      </div>

      {/* Inversión */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800 text-base">{T.investment}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CurrencyInput name="investment" control={control} label={L.investment} required error={errors.investment?.message} currency={currency} placeholder="30.000,00" />
          <CurrencyInput name="consultingInvestment" control={control} label={L.consultingInvestment} required error={errors.consultingInvestment?.message} currency={currency} placeholder="25.000,00" />
          <CurrencyInput name="softwareInvestment" control={control} label={L.softwareInvestment} required error={errors.softwareInvestment?.message} currency={currency} placeholder="5.000,00" />
        </div>

        <Field label={L.paymentSchedule} required error={errors.paymentSchedule?.message}>
          <textarea {...register("paymentSchedule")} rows={3} className={ta(!!errors.paymentSchedule)} placeholder="Descreva o cronograma de pagamentos..." />
        </Field>
      </div>

      {/* Responsable */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-800 text-base mb-4">{T.responsible}</h2>
        <Field label={L.responsibleName} required error={errors.responsibleName?.message}>
          <input {...register("responsibleName")} className={inp(!!errors.responsibleName)} placeholder="Nome do responsável" />
        </Field>
      </div>
    </div>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function inp(err: boolean) {
  return [
    "w-full rounded-lg border px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none transition-colors",
    err ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
        : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
  ].join(" ");
}

function ta(err: boolean) { return inp(err) + " resize-y"; }
