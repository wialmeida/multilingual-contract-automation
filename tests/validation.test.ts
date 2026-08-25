import { describe, expect, it } from "vitest";
import { contractSchema } from "@/lib/validation";

function baseQuickPayload() {
  return {
    brand: "qualitin",
    language: "en-US",
    mode: "quick",
    dateLocation: "Porto Alegre, August 2026",
    recipientName: "Alex Morgan",
    objective: "Improve continuous improvement culture",
    projectYear: "2026",
    focusResult: "Higher operational efficiency",
    applicationScope: "All production units",
    phases: [{ name: "Phase 1 — Diagnosis", description: "Initial assessment" }],
    execution: "Kickoff workshop",
    executionPhase1: "Diagnosis stage",
    steps: "Interviews, data collection, report",
    phase1Duration: "4 weeks",
    investment: "30000",
    consultingInvestment: "20000",
    softwareInvestment: "10000",
    paymentSchedule: "50% upfront, 50% on delivery",
    responsibleName: "Jordan Lee",
  };
}

describe("contractSchema", () => {
  it("accepts a complete quick-mode payload", () => {
    const result = contractSchema.safeParse(baseQuickPayload());
    expect(result.success).toBe(true);
  });

  it("defaults currency and optional full-mode fields when omitted", () => {
    const result = contractSchema.safeParse(baseQuickPayload());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.currency).toBe("BRL");
      expect(result.data.purpose).toBe("");
      expect(result.data.assumptions).toBe("");
    }
  });

  it("rejects a payload missing a required field", () => {
    const payload = baseQuickPayload();
    // @ts-expect-error deliberately omitting a required field
    delete payload.recipientName;
    const result = contractSchema.safeParse(payload);
    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join("."));
      expect(paths).toContain("recipientName");
    }
  });

  it("rejects an unsupported brand", () => {
    const result = contractSchema.safeParse({ ...baseQuickPayload(), brand: "acme-corp" });
    expect(result.success).toBe(false);
  });

  it("rejects an unsupported language", () => {
    const result = contractSchema.safeParse({ ...baseQuickPayload(), language: "fr-FR" });
    expect(result.success).toBe(false);
  });

  it("rejects an empty phases array", () => {
    const result = contractSchema.safeParse({ ...baseQuickPayload(), phases: [] });
    expect(result.success).toBe(false);
  });
});
