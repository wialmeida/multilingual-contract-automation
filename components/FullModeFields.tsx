"use client";

import type { UseFormRegister, FieldErrors, Control } from "react-hook-form";
import type { ContractFormData } from "@/lib/validation";
import type { LanguageId } from "@/lib/contracts";
import type { CurrencyCode } from "@/lib/utils";
import { getLabels, getTitles } from "@/lib/translations";
import { Accordion } from "./Accordion";
import { PhasesEditor } from "./PhasesEditor";
import { CurrencyInput } from "./CurrencyInput";

interface Props {
  register: UseFormRegister<ContractFormData>;
  errors: FieldErrors<ContractFormData>;
  language: LanguageId;
  control: Control<ContractFormData>;
  currency: CurrencyCode;
}

export function FullModeFields({ register, errors, language, control, currency }: Props) {
  const L = getLabels(language);
  const T = getTitles(language);

  const phasesHasError = !!errors.phases && (
    Array.isArray(errors.phases)
      ? errors.phases.some((p) => p?.name || p?.description)
      : !!(errors.phases as { message?: string }).message
  );

  return (
    <div className="space-y-3">

      {/* Propósito e contexto */}
      <Accordion title={T.purposeContext} subtitle="Propósito, ponto-chave e premissas">
        <Field label={L.purpose} error={errors.purpose?.message}>
          <textarea {...register("purpose")} rows={3} className={ta(!!errors.purpose)} />
        </Field>
        <Field label={L.keyPoint} error={errors.keyPoint?.message}>
          <textarea {...register("keyPoint")} rows={2} className={ta(!!errors.keyPoint)} />
        </Field>
        <Field label={L.assumptions} error={errors.assumptions?.message}>
          <textarea {...register("assumptions")} rows={6} className={ta(!!errors.assumptions)} />
        </Field>
        <Field label={L.fundamentals} error={errors.fundamentals?.message}>
          <textarea {...register("fundamentals")} rows={3} className={ta(!!errors.fundamentals)} />
        </Field>
      </Accordion>

      {/* Fundamentos e diretrizes */}
      <Accordion title={T.guidelinesAndCoverage} subtitle="Diretrizes, cobertura e forma de entrega">
        <Field label={L.guidelines} error={errors.guidelines?.message}>
          <textarea {...register("guidelines")} rows={5} className={ta(!!errors.guidelines)} />
        </Field>
        <Field label={L.coverage} error={errors.coverage?.message}>
          <textarea {...register("coverage")} rows={3} className={ta(!!errors.coverage)} />
        </Field>
        <Field label={L.serviceDeliveryForm} error={errors.serviceDeliveryForm?.message}>
          <textarea {...register("serviceDeliveryForm")} rows={3} className={ta(!!errors.serviceDeliveryForm)} />
        </Field>
      </Accordion>

      {/* Governança */}
      <Accordion title={T.governance} subtitle="Estrutura de comitês e planejamento">
        <Field label={L.macroSteps} error={errors.macroSteps?.message}>
          <textarea {...register("macroSteps")} rows={4} className={ta(!!errors.macroSteps)} />
        </Field>
        <Field label={L.serviceGovernance} error={errors.serviceGovernance?.message}>
          <textarea {...register("serviceGovernance")} rows={3} className={ta(!!errors.serviceGovernance)} />
        </Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.steeringCommittee} error={errors.steeringCommittee?.message}>
            <textarea {...register("steeringCommittee")} rows={2} className={ta(!!errors.steeringCommittee)} />
          </Field>
          <Field label={L.implementationCommittee} error={errors.implementationCommittee?.message}>
            <textarea {...register("implementationCommittee")} rows={2} className={ta(!!errors.implementationCommittee)} />
          </Field>
          <Field label={L.internalConsultantsCommittee} error={errors.internalConsultantsCommittee?.message}>
            <textarea {...register("internalConsultantsCommittee")} rows={2} className={ta(!!errors.internalConsultantsCommittee)} />
          </Field>
          <Field label={L.trainingCommittee} error={errors.trainingCommittee?.message}>
            <textarea {...register("trainingCommittee")} rows={2} className={ta(!!errors.trainingCommittee)} />
          </Field>
          <Field label={L.suppliersCommittee} error={errors.suppliersCommittee?.message}>
            <textarea {...register("suppliersCommittee")} rows={2} className={ta(!!errors.suppliersCommittee)} />
          </Field>
          <Field label={L.communicationCommittee} error={errors.communicationCommittee?.message}>
            <textarea {...register("communicationCommittee")} rows={2} className={ta(!!errors.communicationCommittee)} />
          </Field>
          <Field label={L.softwareCommittee} error={errors.softwareCommittee?.message}>
            <textarea {...register("softwareCommittee")} rows={2} className={ta(!!errors.softwareCommittee)} />
          </Field>
        </div>
        <Field label={L.servicePlanning} error={errors.servicePlanning?.message}>
          <textarea {...register("servicePlanning")} rows={3} className={ta(!!errors.servicePlanning)} />
        </Field>
        <Field label={L.support} error={errors.support?.message}>
          <textarea {...register("support")} rows={2} className={ta(!!errors.support)} />
        </Field>
      </Accordion>

      {/* Âmbito e fases */}
      <Accordion
        title={T.applicationScope}
        subtitle="Escopo e fases do projeto"
        hasError={!!errors.applicationScope || phasesHasError}
      >
        <Field label={L.applicationScope} required error={errors.applicationScope?.message}>
          <textarea {...register("applicationScope")} rows={3} className={ta(!!errors.applicationScope)} />
        </Field>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Fases do projeto <span className="text-red-400">*</span>
          </label>
          <PhasesEditor control={control} register={register} errors={errors} />
        </div>
      </Accordion>

      {/* Metodologia */}
      <Accordion title={T.methodology} subtitle="Etapas e estratégia de implementação" hasError={!!errors.steps}>
        <Field label={L.steps} required error={errors.steps?.message}>
          <textarea {...register("steps")} rows={5} className={ta(!!errors.steps)} />
        </Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.planning} error={errors.planning?.message}>
            <textarea {...register("planning")} rows={3} className={ta(!!errors.planning)} />
          </Field>
          <Field label={L.diagnosis} error={errors.diagnosis?.message}>
            <textarea {...register("diagnosis")} rows={3} className={ta(!!errors.diagnosis)} />
          </Field>
          <Field label={L.development} error={errors.development?.message}>
            <textarea {...register("development")} rows={3} className={ta(!!errors.development)} />
          </Field>
          <Field label={L.implementationStrategy} error={errors.implementationStrategy?.message}>
            <textarea {...register("implementationStrategy")} rows={3} className={ta(!!errors.implementationStrategy)} />
          </Field>
        </div>
      </Accordion>

      {/* Formação */}
      <Accordion title={T.training} subtitle="Programas de formação">
        <Field label={L.training} error={errors.training?.message}>
          <textarea {...register("training")} rows={3} className={ta(!!errors.training)} />
        </Field>
        <Field label={L.internalConsultantsTraining} error={errors.internalConsultantsTraining?.message}>
          <textarea {...register("internalConsultantsTraining")} rows={3} className={ta(!!errors.internalConsultantsTraining)} />
        </Field>
        <Field label={L.initialTrainingScope} error={errors.initialTrainingScope?.message}>
          <textarea {...register("initialTrainingScope")} rows={3} className={ta(!!errors.initialTrainingScope)} />
        </Field>
      </Accordion>

      {/* Implementação e seguimento */}
      <Accordion title={T.implementationFollowUp} subtitle="Reuniões, maturação e acompanhamento">
        <Field label={L.implementation} error={errors.implementation?.message}>
          <textarea {...register("implementation")} rows={3} className={ta(!!errors.implementation)} />
        </Field>
        <Field label={L.resultsAnalysisActions} error={errors.resultsAnalysisActions?.message}>
          <textarea {...register("resultsAnalysisActions")} rows={3} className={ta(!!errors.resultsAnalysisActions)} />
        </Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.resultsMeetings} error={errors.resultsMeetings?.message}>
            <textarea {...register("resultsMeetings")} rows={2} className={ta(!!errors.resultsMeetings)} />
          </Field>
          <Field label={L.maturation} error={errors.maturation?.message}>
            <textarea {...register("maturation")} rows={2} className={ta(!!errors.maturation)} />
          </Field>
          <Field label={L.continuousTraining} error={errors.continuousTraining?.message}>
            <textarea {...register("continuousTraining")} rows={2} className={ta(!!errors.continuousTraining)} />
          </Field>
          <Field label={L.fieldFollowUp} error={errors.fieldFollowUp?.message}>
            <textarea {...register("fieldFollowUp")} rows={2} className={ta(!!errors.fieldFollowUp)} />
          </Field>
        </div>
      </Accordion>

      {/* Comunicação e avaliação */}
      <Accordion title={T.communicationEvaluation} subtitle="Canais e métricas">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.communication} error={errors.communication?.message}>
            <textarea {...register("communication")} rows={3} className={ta(!!errors.communication)} />
          </Field>
          <Field label={L.evaluation} error={errors.evaluation?.message}>
            <textarea {...register("evaluation")} rows={3} className={ta(!!errors.evaluation)} />
          </Field>
        </div>
      </Accordion>

      {/* Manutenção */}
      <Accordion title={T.maintenance} subtitle="Manutenção e formação contínua">
        <Field label={L.maintenance} error={errors.maintenance?.message}>
          <textarea {...register("maintenance")} rows={3} className={ta(!!errors.maintenance)} />
        </Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.annualStrategicObjectivesDeployment} error={errors.annualStrategicObjectivesDeployment?.message}>
            <textarea {...register("annualStrategicObjectivesDeployment")} rows={2} className={ta(!!errors.annualStrategicObjectivesDeployment)} />
          </Field>
          <Field label={L.newManagersInitialTraining} error={errors.newManagersInitialTraining?.message}>
            <textarea {...register("newManagersInitialTraining")} rows={2} className={ta(!!errors.newManagersInitialTraining)} />
          </Field>
          <Field label={L.newFacilitatorsInitialTraining} error={errors.newFacilitatorsInitialTraining?.message}>
            <textarea {...register("newFacilitatorsInitialTraining")} rows={2} className={ta(!!errors.newFacilitatorsInitialTraining)} />
          </Field>
        </div>
      </Accordion>

      {/* Execução */}
      <Accordion
        title={T.execution}
        subtitle="Execução e duração"
        hasError={!!errors.execution || !!errors.executionPhase1 || !!errors.phase1Duration}
      >
        <Field label={L.execution} required error={errors.execution?.message}>
          <textarea {...register("execution")} rows={3} className={ta(!!errors.execution)} />
        </Field>
        <Field label={L.executionPhase1} required error={errors.executionPhase1?.message}>
          <textarea {...register("executionPhase1")} rows={3} className={ta(!!errors.executionPhase1)} />
        </Field>
        <Field label={L.phase1Duration} required error={errors.phase1Duration?.message}>
          <input {...register("phase1Duration")} className={inp(!!errors.phase1Duration)} placeholder="Ex: 6 meses" />
        </Field>
      </Accordion>

      {/* Investimento */}
      <Accordion
        title={T.investment}
        subtitle="Valores e condições de pagamento"
        hasError={!!errors.investment || !!errors.consultingInvestment || !!errors.softwareInvestment || !!errors.paymentSchedule}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CurrencyInput name="investment" control={control} label={L.investment} required error={errors.investment?.message} currency={currency} placeholder="30.000,00" />
          <CurrencyInput name="consultingInvestment" control={control} label={L.consultingInvestment} required error={errors.consultingInvestment?.message} currency={currency} placeholder="25.000,00" />
          <CurrencyInput name="softwareInvestment" control={control} label={L.softwareInvestment} required error={errors.softwareInvestment?.message} currency={currency} placeholder="5.000,00" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.paymentMethod} error={errors.paymentMethod?.message}>
            <textarea {...register("paymentMethod")} rows={2} className={ta(!!errors.paymentMethod)} />
          </Field>
          <Field label={L.expenses} error={errors.expenses?.message}>
            <textarea {...register("expenses")} rows={2} className={ta(!!errors.expenses)} />
          </Field>
        </div>
        <Field label={L.paymentSchedule} required error={errors.paymentSchedule?.message}>
          <textarea {...register("paymentSchedule")} rows={3} className={ta(!!errors.paymentSchedule)} />
        </Field>
        <Field label={L.proposalValidity} error={errors.proposalValidity?.message}>
          <input {...register("proposalValidity")} className={inp(!!errors.proposalValidity)} placeholder="Ex: 30 días" />
        </Field>
      </Accordion>

      {/* Responsável */}
      <Accordion title={T.responsible} subtitle="Consultor responsável" hasError={!!errors.responsibleName}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={L.responsibleName} required error={errors.responsibleName?.message}>
            <input {...register("responsibleName")} className={inp(!!errors.responsibleName)} placeholder="Nome do responsável" />
          </Field>
          <Field label={L.responsiblePhone} error={errors.responsiblePhone?.message}>
            <input {...register("responsiblePhone")} className={inp(!!errors.responsiblePhone)} placeholder="+55 51 99999-0000" />
          </Field>
        </div>
        <Field label={L.responsibleEmail} error={errors.responsibleEmail?.message}>
          <input {...register("responsibleEmail")} type="email" className={inp(!!errors.responsibleEmail)} placeholder="responsavel@empresa.com" />
        </Field>
      </Accordion>
    </div>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-0.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function inp(err: boolean) {
  return [
    "w-full h-11 rounded-xl border px-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all",
    err
      ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
      : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10",
  ].join(" ");
}

function ta(err: boolean) {
  return [
    "w-full rounded-xl border px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all resize-none",
    err
      ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
      : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10",
  ].join(" ");
}
