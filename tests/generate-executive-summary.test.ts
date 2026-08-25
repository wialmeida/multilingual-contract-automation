import PizZip from "pizzip";
import { describe, expect, it } from "vitest";
import { generateExecutiveSummary } from "@/lib/generate-executive-summary";
import type { ContractFormData } from "@/lib/validation";

function baseData(overrides: Partial<ContractFormData> = {}): ContractFormData {
  return {
    brand: "qualitin",
    language: "en-US",
    mode: "quick",
    currency: "USD",
    dateLocation: "Porto Alegre, August 2026",
    recipientName: "Alex Morgan",
    objective: "Improve continuous improvement culture",
    projectYear: "2026",
    focusResult: "Higher operational efficiency",
    applicationScope: "All production units",
    phases: [{ name: "Phase 1 — Diagnosis", description: "Initial assessment" }],
    execution: "Kickoff workshop\nStakeholder alignment",
    executionPhase1: "Diagnosis stage",
    steps: "Interviews\nData collection\nReport",
    phase1Duration: "4 weeks",
    investment: "30000",
    consultingInvestment: "20000",
    softwareInvestment: "10000",
    paymentSchedule: "50% upfront, 50% on delivery",
    responsibleName: "Jordan Lee",
    recipientTitle: "",
    startDate: "",
    endDate: "",
    assumptions: "",
    guidelines: "",
    purpose: "",
    keyPoint: "",
    fundamentals: "",
    coverage: "",
    serviceDeliveryForm: "",
    macroSteps: "",
    serviceGovernance: "",
    steeringCommittee: "",
    implementationCommittee: "",
    internalConsultantsCommittee: "",
    trainingCommittee: "",
    suppliersCommittee: "",
    communicationCommittee: "",
    softwareCommittee: "",
    servicePlanning: "",
    support: "",
    planning: "",
    diagnosis: "",
    development: "",
    implementationStrategy: "",
    training: "",
    internalConsultantsTraining: "",
    initialTrainingScope: "",
    implementation: "",
    resultsAnalysisActions: "",
    resultsMeetings: "",
    maturation: "",
    continuousTraining: "",
    fieldFollowUp: "",
    communication: "",
    evaluation: "",
    maintenance: "",
    annualStrategicObjectivesDeployment: "",
    newManagersInitialTraining: "",
    newFacilitatorsInitialTraining: "",
    paymentMethod: "",
    expenses: "",
    proposalValidity: "",
    responsibleEmail: "",
    responsiblePhone: "",
    ...overrides,
  };
}

function documentXml(buffer: Buffer): string {
  const zip = new PizZip(buffer);
  return zip.file("word/document.xml")!.asText();
}

describe("generateExecutiveSummary", () => {
  it("produces a valid non-empty docx buffer", async () => {
    const buffer = await generateExecutiveSummary(baseData());
    expect(buffer.length).toBeGreaterThan(0);
    expect(buffer.subarray(0, 2).toString("ascii")).toBe("PK");
  });

  it("strips w14:paraId and w14:textId to avoid Word repair prompts on looped paragraphs", async () => {
    const buffer = await generateExecutiveSummary(baseData());
    const xml = documentXml(buffer);
    expect(xml).not.toMatch(/w14:paraId="/);
    expect(xml).not.toMatch(/w14:textId="/);
  });

  it("removes the description paragraph placeholder when focusResult has no second line", async () => {
    const buffer = await generateExecutiveSummary(baseData({ focusResult: "Single line result" }));
    const xml = documentXml(buffer);
    expect(xml).not.toContain("{{executiveSummaryDesc}}");
  });
});
