import { z } from "zod";

const opt = () => z.string().default("");

export const phaseSchema = z.object({
  name: z.string().min(1, "Nome da fase é obrigatório"),
  description: z.string().min(1, "Descrição da fase é obrigatória"),
});

export type Phase = z.infer<typeof phaseSchema>;

export const contractSchema = z.object({
  // ── Config ────────────────────────────────────────────────────────────
  brand: z.enum(["qualitin", "quattrus", "qplus"], {
    message: "Selecione uma marca válida",
  }),
  language: z.enum(["pt-BR", "en-US", "es-ES"], {
    message: "Selecione um idioma válido",
  }),
  mode: z.enum(["quick", "full"], {
    message: "Selecione o modo de edição",
  }),
  currency: z.enum(["BRL", "USD", "EUR"]).default("BRL"),

  // ── Campos obrigatórios (ambos os modos) ──────────────────────────────
  dateLocation: z.string().min(1, "Data / local é obrigatório"),
  recipientName: z.string().min(1, "Nome do destinatário é obrigatório"),
  objective: z.string().min(1, "Objetivo é obrigatório"),
  projectYear: z.string().min(1, "Ano é obrigatório"),
  focusResult: z.string().min(1, "Resultado foco é obrigatório"),
  applicationScope: z.string().min(1, "Ámbito de aplicación é obrigatório"),

  // ── Fases dinâmicas ───────────────────────────────────────────────────
  phases: z
    .array(phaseSchema)
    .min(1, "Adicione pelo menos uma fase"),

  // ── Execução ──────────────────────────────────────────────────────────
  execution: z.string().min(1, "Ejecución é obrigatório"),
  executionPhase1: z.string().min(1, "Fase 1 da execução é obrigatória"),
  steps: z.string().min(1, "Etapas é obrigatório"),
  phase1Duration: z.string().min(1, "Duración da fase 1 é obrigatória"),

  // ── Investimento ──────────────────────────────────────────────────────
  investment: z.string().min(1, "Inversión é obrigatória"),
  consultingInvestment: z.string().min(1, "Consultoría é obrigatória"),
  softwareInvestment: z.string().min(1, "Software é obrigatório"),
  paymentSchedule: z.string().min(1, "Cronograma de pagos é obrigatório"),

  // ── Responsable ───────────────────────────────────────────────────────
  responsibleName: z.string().min(1, "Responsable é obrigatório"),

  // ── Resumo executivo ──────────────────────────────────────────────────
  recipientTitle: opt(),
  startDate: opt(),
  endDate: opt(),

  // ── Campos com padrão pré-preenchido (ambos os modos) ─────────────────
  assumptions: opt(),
  guidelines: opt(),

  // ── Campos exclusivos do modo Ajuste maior (opcionais) ────────────────
  purpose: opt(),
  keyPoint: opt(),
  fundamentals: opt(),
  coverage: opt(),
  serviceDeliveryForm: opt(),
  macroSteps: opt(),
  serviceGovernance: opt(),
  steeringCommittee: opt(),
  implementationCommittee: opt(),
  internalConsultantsCommittee: opt(),
  trainingCommittee: opt(),
  suppliersCommittee: opt(),
  communicationCommittee: opt(),
  softwareCommittee: opt(),
  servicePlanning: opt(),
  support: opt(),
  planning: opt(),
  diagnosis: opt(),
  development: opt(),
  implementationStrategy: opt(),
  training: opt(),
  internalConsultantsTraining: opt(),
  initialTrainingScope: opt(),
  implementation: opt(),
  resultsAnalysisActions: opt(),
  resultsMeetings: opt(),
  maturation: opt(),
  continuousTraining: opt(),
  fieldFollowUp: opt(),
  communication: opt(),
  evaluation: opt(),
  maintenance: opt(),
  annualStrategicObjectivesDeployment: opt(),
  newManagersInitialTraining: opt(),
  newFacilitatorsInitialTraining: opt(),
  paymentMethod: opt(),
  expenses: opt(),
  proposalValidity: opt(),
  responsibleEmail: opt(),
  responsiblePhone: opt(),
});

export type ContractFormData = z.infer<typeof contractSchema>;
