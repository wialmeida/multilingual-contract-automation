"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contractSchema, type ContractFormData } from "@/lib/validation";
import { BrandSelector } from "./BrandSelector";
import { LanguageSelector } from "./LanguageSelector";
import { ModeSelector } from "./ModeSelector";
import { CurrencySelector } from "./CurrencyInput";
import { CurrencyInput } from "./CurrencyInput";
import { PhasesEditor } from "./PhasesEditor";
import { FullModeFields } from "./FullModeFields";
import { StepIndicator, type StepDef } from "./StepIndicator";
import { SectionCard } from "./SectionCard";
import { StickyProposalSummary } from "./StickyProposalSummary";
import { ExecutiveSummaryModal } from "./ExecutiveSummaryModal";
import type { ExecPreviewData } from "./ExecutiveSummaryModal";
import { InvestmentTableEditor, type InvestmentItem, DEFAULT_INVESTMENT_ITEMS } from "./InvestmentTableEditor";
import { getDefaultContent } from "@/lib/default-proposal-content";
import { getExampleContent } from "@/lib/example-content";
import type { LanguageId, BrandId } from "@/lib/contracts";
import type { CurrencyCode } from "@/lib/utils";

// ── Step definitions ──────────────────────────────────────────────────────────

const QUATTRUS_STEPS: StepDef[] = [
  { id: 1, title: "Configuração" },
  { id: 2, title: "Cliente" },
  { id: 3, title: "Cenário" },
  { id: 4, title: "Investimento" },
  { id: 5, title: "Assinaturas" },
];

const QUICK_STEPS: StepDef[] = [
  { id: 1, title: "Configuração" },
  { id: 2, title: "Dados básicos" },
  { id: 3, title: "Escopo e fases" },
  { id: 4, title: "Execução" },
  { id: 5, title: "Investimento" },
  { id: 6, title: "Responsável" },
];

const FULL_STEPS: StepDef[] = [
  ...QUICK_STEPS,
  { id: 7, title: "Avançado" },
];

const STEP_FIELDS: Record<number, Array<keyof ContractFormData>> = {
  1: ["brand", "language", "mode"],
  2: ["dateLocation", "recipientName", "projectYear", "objective", "focusResult"],
  3: ["applicationScope", "phases"],
  4: ["execution", "executionPhase1", "steps", "phase1Duration"],
  5: ["investment", "consultingInvestment", "softwareInvestment", "paymentSchedule"],
  6: ["responsibleName"],
  7: [],
};

// ── Boilerplate fields ────────────────────────────────────────────────────────

const BOILERPLATE_FIELDS = [
  "assumptions", "guidelines",
  "purpose", "keyPoint", "fundamentals", "coverage", "serviceDeliveryForm",
  "macroSteps", "serviceGovernance", "steeringCommittee", "implementationCommittee",
  "internalConsultantsCommittee", "trainingCommittee", "suppliersCommittee",
  "communicationCommittee", "softwareCommittee", "servicePlanning", "support",
  "planning", "diagnosis", "development", "implementationStrategy",
  "training", "internalConsultantsTraining", "initialTrainingScope",
  "implementation", "resultsAnalysisActions", "resultsMeetings", "maturation",
  "continuousTraining", "fieldFollowUp", "communication", "evaluation",
  "maintenance", "annualStrategicObjectivesDeployment", "newManagersInitialTraining",
  "newFacilitatorsInitialTraining", "paymentMethod", "expenses", "proposalValidity",
  "responsibleEmail", "responsiblePhone",
] as const;

type BoilerplateKey = (typeof BOILERPLATE_FIELDS)[number];

// ── Main component ────────────────────────────────────────────────────────────

type Status = "idle" | "loading" | "success" | "error";

export function ContractForm() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [execStatus, setExecStatus] = useState<Status>("idle");
  const [isLoadingExec, setIsLoadingExec] = useState(false);
  const [execModalOpen, setExecModalOpen] = useState(false);
  const [execGenerateError, setExecGenerateError] = useState(false);

  // ── Quattrus-specific state ────────────────────────────────────────────────
  const [quattrusMeetingNotes, setQuattrusMeetingNotes] = useState("");
  const [quattrusCenario, setQuattrusCenario] = useState("");
  const [quattrusItems, setQuattrusItems] = useState<InvestmentItem[]>(DEFAULT_INVESTMENT_ITEMS);
  const [quattrusSetupCondition, setQuattrusSetupCondition] = useState("");
  const [quattrusSupportWhatsapp, setQuattrusSupportWhatsapp] = useState("");
  const [quattrusSalesPersonName, setQuattrusSalesPersonName] = useState("");
  const [quattrusSalesPersonTitle, setQuattrusSalesPersonTitle] = useState("Head Comercial");
  const [quattrusDirectorName, setQuattrusDirectorName] = useState("");
  const [quattrusDirectorTitle, setQuattrusDirectorTitle] = useState("Diretor Comercial");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isExtractingFile, setIsExtractingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register, handleSubmit, watch, setValue, getValues, control, trigger,
    formState: { errors },
  } = useForm<ContractFormData>({
    resolver: zodResolver(contractSchema),
    defaultValues: {
      currency: "BRL",
      phases: [
        { name: "Fase 1", description: "" },
        { name: "Fase 2", description: "" },
        { name: "Fase 3", description: "" },
        { name: "Fase 4", description: "" },
      ],
      assumptions: "", guidelines: "", purpose: "", keyPoint: "", fundamentals: "",
      coverage: "", serviceDeliveryForm: "", macroSteps: "", serviceGovernance: "",
      steeringCommittee: "", implementationCommittee: "", internalConsultantsCommittee: "",
      trainingCommittee: "", suppliersCommittee: "", communicationCommittee: "",
      softwareCommittee: "", servicePlanning: "", support: "", planning: "",
      diagnosis: "", development: "", implementationStrategy: "", training: "",
      internalConsultantsTraining: "", initialTrainingScope: "", implementation: "",
      resultsAnalysisActions: "", resultsMeetings: "", maturation: "", continuousTraining: "",
      fieldFollowUp: "", communication: "", evaluation: "", maintenance: "",
      annualStrategicObjectivesDeployment: "", newManagersInitialTraining: "",
      newFacilitatorsInitialTraining: "", paymentMethod: "", expenses: "",
      proposalValidity: "", responsibleEmail: "", responsiblePhone: "",
    },
  });

  const watchedValues = watch();
  const selectedLanguage = (watchedValues.language ?? "es-ES") as LanguageId;
  const selectedBrand   = watchedValues.brand as BrandId | undefined;
  const selectedMode    = watchedValues.mode;
  const selectedCurrency = (watchedValues.currency ?? "BRL") as CurrencyCode;
  const isQuattrus = selectedBrand === "quattrus";

  // Sync brand theme + reset step when brand changes
  useEffect(() => {
    if (selectedBrand) {
      document.documentElement.setAttribute("data-brand", selectedBrand);
      if (selectedBrand === "quattrus" && !watchedValues.mode) {
        setValue("mode", "quick");
      }
    } else {
      document.documentElement.removeAttribute("data-brand");
    }
    // Reset to step 1 whenever brand changes to avoid invalid step state
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBrand]);

  const steps = isQuattrus ? QUATTRUS_STEPS : (selectedMode === "full" ? FULL_STEPS : QUICK_STEPS);
  const totalSteps = steps.length;
  const isLastStep = step === totalSteps;

  // Reset to last valid step when mode changes
  useEffect(() => {
    if (step > (selectedMode === "full" ? 7 : 6)) setStep(6);
  }, [selectedMode, step]);

  // Populate boilerplate defaults when mode/language changes
  useEffect(() => {
    if (!selectedLanguage) return;
    const defaults = getDefaultContent(selectedLanguage);
    const populate = (fields: readonly BoilerplateKey[]) => {
      fields.forEach((field) => {
        if (!getValues(field)) {
          const val = (defaults as Record<string, string>)[field];
          if (val) setValue(field, val);
        }
      });
    };
    if (selectedMode === "quick") populate(["assumptions", "guidelines"]);
    else if (selectedMode === "full") populate(BOILERPLATE_FIELDS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMode, selectedLanguage]);

  // Navigate to a step (used by stepper completed steps click)
  function goToStep(s: number) {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function goNext() {
    if (isQuattrus) {
      // Quattrus-specific per-step validation
      let ok = true;
      if (step === 1) ok = await trigger(["brand", "language"]);
      else if (step === 2) ok = await trigger(["dateLocation", "recipientName"]);
      else if (step === 3) {
        if (!quattrusCenario.trim()) {
          setAiError("Gere ou escreva o cenário antes de avançar.");
          ok = false;
        } else { setAiError(""); }
      }
      if (ok) {
        setStep((s) => Math.min(s + 1, totalSteps));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const fields = STEP_FIELDS[step] as Array<keyof ContractFormData>;
    const ok = fields.length === 0 || await trigger(fields as Parameters<typeof trigger>[0]);
    if (ok) {
      setStep((s) => Math.min(s + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    setUploadedFileName(file.name);
    setIsExtractingFile(true);
    setAiError("");

    try {
      if (file.name.toLowerCase().endsWith(".txt") || file.type === "text/plain") {
        setQuattrusMeetingNotes(await file.text());
      } else {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/extract-text", { method: "POST", body: fd });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Erro ao extrair texto");
        setQuattrusMeetingNotes(json.text);
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Erro ao ler arquivo");
      setUploadedFileName(null);
    } finally {
      setIsExtractingFile(false);
    }
  }

  async function generateCenarioWithAI() {
    setIsGeneratingAI(true);
    setAiError("");
    try {
      const res = await fetch("/api/generate-quattrus-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: watchedValues.recipientName,
          meetingNotes: quattrusMeetingNotes,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erro desconhecido");
      setQuattrusCenario(json.cenario ?? "");
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Erro ao gerar com IA.");
    } finally {
      setIsGeneratingAI(false);
    }
  }

  async function onSubmitQuattrus() {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/generate-quattrus-contract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: watchedValues.recipientName,
          dateLocation: watchedValues.dateLocation,
          language: watchedValues.language,
          cenario: quattrusCenario,
          investmentItems: quattrusItems,
          setupCondition: quattrusSetupCondition,
          supportWhatsapp: quattrusSupportWhatsapp,
          salesPersonName: quattrusSalesPersonName,
          salesPersonTitle: quattrusSalesPersonTitle,
          directorName: quattrusDirectorName,
          directorTitle: quattrusDirectorTitle,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({ error: "Erro desconhecido." }));
        throw new Error(json.error ?? "Erro ao gerar proposta.");
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="([^"]+)"/);
      const fileName = match?.[1] ?? "proposta-quattrus.docx";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Erro desconhecido.");
    }
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fillStepExample(s: number) {
    const ex = getExampleContent(selectedLanguage);
    const fillText = (key: keyof ContractFormData) => {
      const val = ex[key];
      if (val !== undefined) setValue(key, val as never);
    };
    switch (s) {
      case 2:
        fillText("dateLocation"); fillText("recipientName"); fillText("projectYear");
        fillText("objective"); fillText("focusResult");
        break;
      case 3:
        fillText("applicationScope");
        if (ex.phases) setValue("phases", ex.phases);
        break;
      case 4:
        fillText("execution"); fillText("executionPhase1");
        fillText("steps"); fillText("phase1Duration");
        break;
      case 5:
        fillText("paymentSchedule");
        break;
      case 6:
        fillText("responsibleName"); fillText("responsiblePhone"); fillText("responsibleEmail");
        break;
    }
  }

  async function onSubmit(data: ContractFormData) {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/generate-contract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({ error: "Erro desconhecido." }));
        throw new Error(json.error ?? "Erro ao gerar contrato.");
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="([^"]+)"/);
      const fileName = match?.[1] ?? "proposta.docx";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Erro desconhecido.");
    }
  }

  function onSubmitExecutiveSummary() {
    setExecGenerateError(false);
    setExecModalOpen(true);
  }

  async function handleExecGenerateFromModal(edited: ExecPreviewData) {
    const formData = getValues();
    // Only override form fields where the user actually typed something in the modal
    const overrides = Object.fromEntries(
      Object.entries(edited).filter(([, v]) => v !== "")
    ) as Partial<ContractFormData>;
    const merged: ContractFormData = { ...formData, ...overrides };
    setIsLoadingExec(true);
    setExecGenerateError(false);
    try {
      const res = await fetch("/api/generate-executive-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({ error: "Erro desconhecido." }));
        throw new Error(json.error ?? "Erro ao gerar resumo executivo.");
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="([^"]+)"/);
      const fileName = match?.[1] ?? "resumo-executivo.docx";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      setExecStatus("success");
      setExecModalOpen(false);
    } catch {
      setExecGenerateError(true);
    } finally {
      setIsLoadingExec(false);
    }
  }

  // Labels
  const stepTitlesQuattrus: Record<number, { title: string; description: string }> = {
    1: { title: "Configuração", description: "Selecione a marca, idioma e moeda." },
    2: { title: "Cliente", description: "Nome do cliente e data da proposta." },
    3: { title: "Cenário", description: "Cole as anotações da reunião e gere o cenário com IA." },
    4: { title: "Investimento", description: "Monte a tabela de licenças e serviços." },
    5: { title: "Assinaturas", description: "Responsáveis e informações de contato." },
  };
  const stepTitles: Record<number, { title: string; description: string }> = {
    1: { title: "Configuração", description: "Selecione a marca, idioma, modo de edição e moeda." },
    2: { title: "Dados básicos", description: "Preencha as informações principais da proposta." },
    3: { title: "Escopo e fases", description: "Defina o âmbito de aplicação e as fases do projeto." },
    4: { title: "Execução", description: "Descreva a metodologia e as etapas de execução." },
    5: { title: "Investimento", description: "Informe os valores e condições de pagamento." },
    6: { title: "Responsável", description: "Consultor responsável pela proposta." },
    7: { title: "Conteúdo avançado", description: "Personalize todos os blocos de conteúdo." },
  };

  const currentStepInfo = isQuattrus ? stepTitlesQuattrus[step] : stepTitles[step];

  return (
    <div>
      {/* Page hero */}
      <div className="mb-8 rounded-2xl overflow-hidden" style={{ background: "var(--gradient-panel)" }}>
        <div className="px-8 py-7 flex items-center justify-between gap-6 flex-wrap">
          <div>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-body)",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 8,
              }}
            >
              Qualitin Grupo
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 26,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Gerador de Propostas
            </h2>
            <p
              style={{
                margin: "8px 0 0",
                fontFamily: "var(--font-body)",
                fontSize: 14,
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.60)",
              }}
            >
              Crie propostas padronizadas a partir de modelos DOCX — rápido, profissional e sem esforço.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: "var(--radius-pill)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              flexShrink: 0,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <span style={{ fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.65)" }}>
              DOCX Template
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8 items-start">

        {/* ── Left: form ───────────────────────────────────────────── */}
        <div className="min-w-0">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>

            {/* Stepper */}
            <StepIndicator steps={steps} current={step} onGoTo={goToStep} />

            {/* Step card */}
            <div className="space-y-5">
              {/* ══════════════ QUATTRUS STEPS ══════════════ */}

              {/* ── Quattrus Step 1: Configuração ── */}
              {isQuattrus && step === 1 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <BrandSelector
                    value={(watchedValues.brand ?? "") as BrandId | ""}
                    onChange={(b) => setValue("brand", b, { shouldValidate: true })}
                    error={errors.brand?.message}
                  />
                  <hr className="border-gray-100" />
                  <LanguageSelector
                    value={(watchedValues.language ?? "") as LanguageId | ""}
                    onChange={(l) => setValue("language", l, { shouldValidate: true })}
                    error={errors.language?.message}
                  />
                  <hr className="border-gray-100" />
                  <CurrencySelector
                    value={selectedCurrency}
                    onChange={(c) => setValue("currency", c, { shouldValidate: true })}
                  />
                </SectionCard>
              )}

              {/* ── Quattrus Step 2: Cliente ── */}
              {isQuattrus && step === 2 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Nome do cliente" required error={errors.recipientName?.message} description="Nome da empresa ou organização">
                      <input {...register("recipientName")} className={inp(!!errors.recipientName)} placeholder="Ex: Acme Corporation" />
                    </Field>
                    <Field label="Data / local" required error={errors.dateLocation?.message} description="Ex: Porto Alegre, 05 de agosto de 2026">
                      <input {...register("dateLocation")} className={inp(!!errors.dateLocation)} placeholder="Ex: Porto Alegre, 05 de agosto de 2026" />
                    </Field>
                  </div>
                </SectionCard>
              )}

              {/* ── Quattrus Step 3: Cenário (IA) ── */}
              {isQuattrus && step === 3 && (
                <div className="space-y-5">
                  <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                    <Field
                      label="Anotações da reunião"
                      description="Cole aqui o resumo da reunião com o cliente — desafios, contexto, o que conversaram. A IA vai escrever a seção de Cenário."
                    >
                      {/* File upload */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".txt,.pdf,.doc,.docx"
                        className="hidden"
                        onChange={handleFileUpload}
                      />
                      <div className="flex items-center gap-3 mb-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isExtractingFile}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors"
                          style={{
                            borderColor: "var(--accent)",
                            color: "var(--accent-strong)",
                            background: "var(--accent-soft)",
                            cursor: isExtractingFile ? "not-allowed" : "pointer",
                            opacity: isExtractingFile ? 0.6 : 1,
                          }}
                        >
                          {isExtractingFile ? (
                            <>
                              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                              </svg>
                              Lendo arquivo...
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                              </svg>
                              Carregar arquivo
                            </>
                          )}
                        </button>
                        {uploadedFileName && !isExtractingFile && (
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <svg className="w-3.5 h-3.5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {uploadedFileName}
                          </span>
                        )}
                        <span className="text-xs text-gray-400">.txt · .pdf · .doc · .docx</span>
                      </div>

                      <textarea
                        value={quattrusMeetingNotes}
                        onChange={(e) => setQuattrusMeetingNotes(e.target.value)}
                        rows={6}
                        className={ta(false)}
                        placeholder="Ex: Conversei com o gerente João. Eles têm dificuldade de acompanhar indicadores das equipes em tempo real. Hoje usam planilhas..."
                      />
                    </Field>

                    <button
                      type="button"
                      onClick={generateCenarioWithAI}
                      disabled={isGeneratingAI || !quattrusMeetingNotes.trim()}
                      className="btn-cta w-full sm:w-auto"
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        padding: "10px 22px", borderRadius: "var(--radius-md)",
                        fontSize: 14, fontWeight: 600, border: "none",
                        cursor: (isGeneratingAI || !quattrusMeetingNotes.trim()) ? "not-allowed" : "pointer",
                      }}
                    >
                      {isGeneratingAI ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Gerando com IA...
                        </>
                      ) : (
                        <>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          Gerar Cenário com IA
                        </>
                      )}
                    </button>

                    {aiError && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {aiError}
                      </p>
                    )}
                  </SectionCard>

                  {/* Editable cenário result */}
                  <SectionCard
                    title="Cenário e Oportunidade"
                    description="Texto gerado pela IA — revise e edite conforme necessário antes de avançar."
                  >
                    <textarea
                      value={quattrusCenario}
                      onChange={(e) => { setQuattrusCenario(e.target.value); setAiError(""); }}
                      rows={12}
                      className={ta(!quattrusCenario.trim() && !!aiError)}
                      placeholder="O texto do cenário aparecerá aqui após clicar em 'Gerar com IA'. Você também pode escrever diretamente."
                    />
                    {!quattrusCenario.trim() && aiError && (
                      <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Preencha o cenário antes de avançar.
                      </p>
                    )}
                  </SectionCard>
                </div>
              )}

              {/* ── Quattrus Step 4: Investimento ── */}
              {isQuattrus && step === 4 && (
                <div className="space-y-5">
                  <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                    <div className="mb-1">
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Tabela de investimento
                      </label>
                      <p className="text-xs text-gray-400">
                        Adicione, remova ou edite as linhas. Campos com &quot;-&quot; ficam como traço no documento.
                      </p>
                    </div>
                    <InvestmentTableEditor items={quattrusItems} onChange={setQuattrusItems} />
                  </SectionCard>

                  <SectionCard title="Condição de pagamento" description="Texto da condição de pagamento do Setup (ex: parcelamento).">
                    <Field label="Condição de pagamento do Setup" description='Ex: "O valor de R$ 1.000,00 poderá ser parcelado em até 3 parcelas de R$ 500,00, sem acréscimo."'>
                      <textarea
                        value={quattrusSetupCondition}
                        onChange={(e) => setQuattrusSetupCondition(e.target.value)}
                        rows={3}
                        className={ta(false)}
                        placeholder="O investimento referente ao Setup, no valor de R$ X.000,00, poderá ser parcelado em até N parcelas mensais de R$ X.000,00, sem acréscimo."
                      />
                    </Field>
                    <Field label="WhatsApp de suporte técnico" description="Número do WhatsApp exibido na seção Estrutura de Apoio">
                      <input
                        value={quattrusSupportWhatsapp}
                        onChange={(e) => setQuattrusSupportWhatsapp(e.target.value)}
                        className={inp(false)}
                        placeholder="5199999-0000"
                      />
                    </Field>
                  </SectionCard>
                </div>
              )}

              {/* ── Quattrus Step 5: Assinaturas ── */}
              {isQuattrus && step === 5 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Responsável comercial" description="Nome na assinatura (esquerda)">
                      <input value={quattrusSalesPersonName} onChange={(e) => setQuattrusSalesPersonName(e.target.value)} className={inp(false)} placeholder="Ex: Jane Doe" />
                    </Field>
                    <Field label="Cargo — responsável comercial">
                      <input value={quattrusSalesPersonTitle} onChange={(e) => setQuattrusSalesPersonTitle(e.target.value)} className={inp(false)} placeholder="Head Comercial" />
                    </Field>
                    <Field label="Diretor" description="Nome na assinatura (direita)">
                      <input value={quattrusDirectorName} onChange={(e) => setQuattrusDirectorName(e.target.value)} className={inp(false)} placeholder="Ex: John Smith" />
                    </Field>
                    <Field label="Cargo — diretor">
                      <input value={quattrusDirectorTitle} onChange={(e) => setQuattrusDirectorTitle(e.target.value)} className={inp(false)} placeholder="Diretor Comercial" />
                    </Field>
                  </div>

                  {/* Ready hint */}
                  <div
                    className="mt-2 flex items-start gap-3 p-4 rounded-2xl"
                    style={{ background: "var(--accent-soft)", border: "1px solid rgba(46,163,168,0.25)" }}
                  >
                    <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-strong)" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--navy-700)" }}>Pronto para gerar</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--navy-500)" }}>
                        Clique em <strong>&quot;Gerar proposta&quot;</strong> para baixar o DOCX da Quattrus.
                      </p>
                    </div>
                  </div>
                </SectionCard>
              )}

              {/* ══════════════ QUALITIN / Q+ STEPS ══════════════ */}

              {/* ── Step 1: Configuração ── */}
              {!isQuattrus && step === 1 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <BrandSelector
                    value={(watchedValues.brand ?? "") as BrandId | ""}
                    onChange={(b) => setValue("brand", b, { shouldValidate: true })}
                    error={errors.brand?.message}
                  />
                  <hr className="border-gray-100" />
                  <LanguageSelector
                    value={(watchedValues.language ?? "") as LanguageId | ""}
                    onChange={(l) => setValue("language", l, { shouldValidate: true })}
                    error={errors.language?.message}
                  />
                  <hr className="border-gray-100" />
                  <ModeSelector
                    value={watchedValues.mode}
                    onChange={(m) => setValue("mode", m, { shouldValidate: true })}
                    error={errors.mode?.message}
                  />
                  <hr className="border-gray-100" />
                  <CurrencySelector
                    value={selectedCurrency}
                    onChange={(c) => setValue("currency", c, { shouldValidate: true })}
                  />
                </SectionCard>
              )}

              {/* ── Step 2: Dados básicos ── */}
              {!isQuattrus && step === 2 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <FillExampleBanner onFill={() => fillStepExample(2)} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Data / local" required error={errors.dateLocation?.message} description="Ex: Buenos Aires, 15 de junio de 2026">
                      <input {...register("dateLocation")} className={inp(!!errors.dateLocation)} placeholder="Ex: Porto Alegre, 15 de junho de 2026" />
                    </Field>
                    <Field label="Destinatário / A/C" required error={errors.recipientName?.message} description="Nome da empresa ou responsável">
                      <input {...register("recipientName")} className={inp(!!errors.recipientName)} placeholder="Ex: Acme Ltda." />
                    </Field>
                    <Field label="Ano do projeto" required error={errors.projectYear?.message} description="Ano de referência da proposta">
                      <input {...register("projectYear")} className={inp(!!errors.projectYear)} placeholder={String(new Date().getFullYear())} />
                    </Field>
                  </div>
                  <Field label="Objetivo" required error={errors.objective?.message} description="Objetivo principal do projeto">
                    <textarea {...register("objective")} rows={4} className={ta(!!errors.objective)} placeholder="Descreva o objetivo principal do projeto..." />
                  </Field>
                  <Field label="Resultado foco" required error={errors.focusResult?.message} description="Resultado esperado ao final do projeto">
                    <textarea {...register("focusResult")} rows={3} className={ta(!!errors.focusResult)} placeholder="Qual resultado principal o cliente obterá?" />
                  </Field>
                </SectionCard>
              )}

              {/* ── Step 3: Escopo e fases ── */}
              {!isQuattrus && step === 3 && (
                <div className="space-y-5">
                  <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                    <FillExampleBanner onFill={() => fillStepExample(3)} />
                    <Field label="Âmbito de aplicação" required error={errors.applicationScope?.message} description="Defina o escopo de aplicação da proposta">
                      <textarea {...register("applicationScope")} rows={4} className={ta(!!errors.applicationScope)} placeholder="Descreva o âmbito de aplicação do projeto..." />
                    </Field>

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700">
                            Fases do projeto <span className="text-red-400">*</span>
                          </label>
                          <p className="text-xs text-gray-400 mt-0.5">Adicione quantas fases o projeto terá</p>
                        </div>
                      </div>
                      <PhasesEditor control={control} register={register} errors={errors} />
                    </div>
                  </SectionCard>

                  {/* Assumptions / Guidelines callout (quick mode only) */}
                  {selectedMode === "quick" && (
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-amber-800">Conteúdo pré-preenchido</p>
                          <p className="text-xs text-amber-600 mt-0.5">Estes campos foram carregados com o conteúdo padrão do idioma selecionado. Edite se necessário.</p>
                        </div>
                        <span className="shrink-0 text-xs bg-amber-100 text-amber-700 border border-amber-200 font-semibold px-2.5 py-1 rounded-full">
                          Pré-preenchido
                        </span>
                      </div>
                      <Field label="Premissas / Supuestos / Assumptions" error={errors.assumptions?.message}>
                        <textarea {...register("assumptions")} rows={6} className={ta(!!errors.assumptions)} />
                      </Field>
                      <Field label="Diretrizes / Directrices / Guidelines" error={errors.guidelines?.message}>
                        <textarea {...register("guidelines")} rows={5} className={ta(!!errors.guidelines)} />
                      </Field>
                    </div>
                  )}
                </div>
              )}

              {/* ── Step 4: Execução ── */}
              {!isQuattrus && step === 4 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <FillExampleBanner onFill={() => fillStepExample(4)} />
                  <Field label="Execução" required error={errors.execution?.message} description="Descrição geral da execução do projeto">
                    <textarea {...register("execution")} rows={4} className={ta(!!errors.execution)} placeholder="Descreva como será executado o projeto..." />
                  </Field>
                  <Field label="Fase 1 da execução" required error={errors.executionPhase1?.message} description="Descrição detalhada da Fase 1">
                    <textarea {...register("executionPhase1")} rows={4} className={ta(!!errors.executionPhase1)} placeholder="Descreva o que acontece na Fase 1..." />
                  </Field>
                  <Field label="Etapas" required error={errors.steps?.message} description="Liste as principais etapas do projeto">
                    <textarea {...register("steps")} rows={5} className={ta(!!errors.steps)} placeholder="Liste as etapas sequencialmente..." />
                  </Field>
                  <Field label="Duração da Fase 1" required error={errors.phase1Duration?.message} description="Tempo estimado para a Fase 1">
                    <input {...register("phase1Duration")} className={inp(!!errors.phase1Duration)} placeholder="Ex: 6 meses" />
                  </Field>
                </SectionCard>
              )}

              {/* ── Step 5: Investimento ── */}
              {!isQuattrus && step === 5 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <FillExampleBanner onFill={() => fillStepExample(5)} />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <CurrencyInput
                      name="investment"
                      control={control}
                      label="Investimento total"
                      required
                      error={errors.investment?.message}
                      currency={selectedCurrency}
                      placeholder="30.000,00"
                      description="Valor total da proposta"
                    />
                    <CurrencyInput
                      name="consultingInvestment"
                      control={control}
                      label="Consultoria"
                      required
                      error={errors.consultingInvestment?.message}
                      currency={selectedCurrency}
                      placeholder="25.000,00"
                      description="Parcela de consultoria"
                    />
                    <CurrencyInput
                      name="softwareInvestment"
                      control={control}
                      label="Software"
                      required
                      error={errors.softwareInvestment?.message}
                      currency={selectedCurrency}
                      placeholder="5.000,00"
                      description="Parcela de software"
                    />
                  </div>
                  <Field label="Cronograma de pagamentos" required error={errors.paymentSchedule?.message} description="Condições e datas de pagamento">
                    <textarea {...register("paymentSchedule")} rows={4} className={ta(!!errors.paymentSchedule)} placeholder="Descreva o cronograma de pagamentos..." />
                  </Field>
                </SectionCard>
              )}

              {/* ── Step 6: Responsável ── */}
              {!isQuattrus && step === 6 && (
                <SectionCard title={currentStepInfo.title} description={currentStepInfo.description}>
                  <FillExampleBanner onFill={() => fillStepExample(6)} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Nome do responsável" required error={errors.responsibleName?.message} description="Consultor responsável pela proposta">
                      <input {...register("responsibleName")} className={inp(!!errors.responsibleName)} placeholder="Nome completo" />
                    </Field>
                    <Field label="Telefone" error={errors.responsiblePhone?.message}>
                      <input {...register("responsiblePhone")} className={inp(!!errors.responsiblePhone)} placeholder="+55 51 99999-0000" />
                    </Field>
                  </div>
                  <Field label="E-mail" error={errors.responsibleEmail?.message}>
                    <input {...register("responsibleEmail")} type="email" className={inp(!!errors.responsibleEmail)} placeholder="responsavel@empresa.com" />
                  </Field>

                  {/* Final review hint */}
                  <div
                    className="mt-2 flex items-start gap-3 p-4 rounded-2xl"
                    style={{
                      background: "var(--accent-soft)",
                      border: "1px solid rgba(87,205,213,0.25)",
                    }}
                  >
                    <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-strong)" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--navy-700)" }}>Pronto para gerar</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--navy-500)" }}>
                        Revise o resumo à direita e clique em <strong>"Gerar proposta DOCX"</strong> quando estiver pronto.
                      </p>
                    </div>
                  </div>
                </SectionCard>
              )}

              {/* ── Step 7: Conteúdo avançado (full mode) ── */}
              {!isQuattrus && step === 7 && selectedMode === "full" && (
                <div className="space-y-3">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Conteúdo avançado</p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Todos os campos foram carregados com conteúdo padrão. Expanda as seções e edite o que precisar.
                        </p>
                      </div>
                    </div>
                  </div>
                  <FullModeFields
                    register={register}
                    errors={errors}
                    language={selectedLanguage}
                    control={control}
                    currency={selectedCurrency}
                  />
                </div>
              )}
            </div>

            {/* ── Navigation ─────────────────────────────────────── */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 1}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 20px", borderRadius: "var(--radius-md)",
                  border: "1.5px solid var(--gray-200)",
                  background: "#fff",
                  fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600,
                  color: "var(--navy-500)",
                  cursor: step === 1 ? "not-allowed" : "pointer",
                  opacity: step === 1 ? 0.4 : 1,
                  transition: "border-color var(--dur-fast), background var(--dur-fast)",
                }}
                onMouseEnter={(e) => { if (step !== 1) { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--navy-700)"; } }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--gray-200)"; e.currentTarget.style.color = "var(--navy-500)"; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Voltar
              </button>

              <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--gray-400)", fontWeight: 500 }}>
                Etapa {step} de {totalSteps}
              </span>

              {!isLastStep ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="btn-cta"
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "10px 22px", borderRadius: "var(--radius-md)",
                    fontSize: 14, fontWeight: 600, border: "none", cursor: "pointer",
                  }}
                >
                  Avançar
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  type={isQuattrus ? "button" : "submit"}
                  onClick={isQuattrus ? onSubmitQuattrus : undefined}
                  disabled={status === "loading"}
                  className="btn-cta"
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "10px 22px", borderRadius: "var(--radius-md)",
                    fontSize: 14, fontWeight: 600, border: "none",
                    cursor: status === "loading" ? "not-allowed" : "pointer",
                  }}
                >
                  {status === "loading" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Gerando...
                    </>
                  ) : (
                    <>
                      Gerar proposta
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* ── Right: sticky summary ────────────────────────────────── */}
        <div className="xl:sticky xl:top-24">
          <StickyProposalSummary
            data={watchedValues}
            onGenerate={handleSubmit(onSubmit)}
            isLoading={status === "loading"}
            status={status}
            errorMessage={errorMessage}
            onGenerateExecutiveSummary={onSubmitExecutiveSummary}
            isLoadingExec={isLoadingExec}
            execStatus={execStatus}
          />
        </div>
      </div>

      {/* ── Executive Summary preview modal ──────────────────────── */}
      <ExecutiveSummaryModal
        open={execModalOpen}
        onClose={() => setExecModalOpen(false)}
        language={(selectedLanguage ?? "pt-BR") as LanguageId}
        currency={selectedCurrency}
        onGenerate={handleExecGenerateFromModal}
        isGenerating={isLoadingExec}
        generateError={execGenerateError}
      />
    </div>
  );
}

// ── Field helper ──────────────────────────────────────────────────────────────

function Field({
  label, required, description, error, children,
}: {
  label: string;
  required?: boolean;
  description?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {description && <p className="text-xs text-gray-400">{description}</p>}
      {children}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

// ── Fill example banner ───────────────────────────────────────────────────────

function FillExampleBanner({ onFill }: { onFill: () => void }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "10px 14px",
        borderRadius: "var(--radius-md)",
        background: "var(--accent-soft)",
        border: "1px solid rgba(87,205,213,0.22)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-strong)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0 }}
        >
          <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 12,
            color: "var(--navy-500)",
            lineHeight: 1.4,
          }}
        >
          Não sabe o que escrever? Carregue um exemplo para ver como preencher.
        </span>
      </div>
      <button
        type="button"
        onClick={onFill}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 12px",
          borderRadius: "var(--radius-pill)",
          border: "1px solid rgba(87,205,213,0.45)",
          background: "#fff",
          fontFamily: "var(--font-body)",
          fontSize: 11,
          fontWeight: 600,
          color: "var(--accent-strong)",
          cursor: "pointer",
          whiteSpace: "nowrap",
          flexShrink: 0,
          transition: "background 140ms",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(87,205,213,0.08)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M12 5v14M5 12h14" />
        </svg>
        Usar exemplo
      </button>
    </div>
  );
}

function inp(err: boolean) {
  return [
    "w-full h-11 rounded-xl border-2 px-4 text-sm placeholder-gray-400 outline-none transition-all",
    err
      ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
      : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10",
  ].join(" ");
}

function ta(err: boolean) {
  return [
    "w-full rounded-xl border-2 px-4 py-3 text-sm placeholder-gray-400 outline-none transition-all resize-none",
    err
      ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
      : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10",
  ].join(" ");
}
