import path from "path";
import PizZip from "pizzip";
import { describe, expect, it } from "vitest";
import { generateDocxFromTemplate } from "@/lib/generate-docx";
import { getTemplatePath } from "@/lib/template-map";
import { getDefaultContent } from "@/lib/default-proposal-content";
import { brandIds, languageIds } from "@/lib/contracts";

function documentXml(buffer: Buffer): string {
  const zip = new PizZip(buffer);
  return zip.file("word/document.xml")!.asText();
}

describe("generateDocxFromTemplate", () => {
  it("substitutes a placeholder with the supplied value", () => {
    const templatePath = getTemplatePath("qualitin", "pt-BR");
    const buffer = generateDocxFromTemplate({
      templatePath,
      data: { ...getDefaultContent("pt-BR"), recipientName: "Acme Corporation" },
    });
    const xml = documentXml(buffer);
    expect(xml).toContain("Acme Corporation");
    expect(xml).not.toContain("{{recipientName}}");
  });

  it("renders missing fields as an empty string instead of throwing", () => {
    const templatePath = getTemplatePath("qualitin", "pt-BR");
    expect(() =>
      generateDocxFromTemplate({ templatePath, data: { recipientName: "FlowOps" } })
    ).not.toThrow();
  });

  it("throws when the template path does not exist", () => {
    const templatePath = path.join(process.cwd(), "templates/editable/qualitin/does-not-exist.docx");
    expect(() => generateDocxFromTemplate({ templatePath, data: {} })).toThrow();
  });

  it("generates a valid non-empty docx buffer for every brand/language template", () => {
    for (const brand of brandIds) {
      for (const language of languageIds) {
        const templatePath = getTemplatePath(brand, language);
        const buffer = generateDocxFromTemplate({
          templatePath,
          data: { ...getDefaultContent(language), recipientName: "FlowOps", brandName: brand },
        });
        expect(buffer.length).toBeGreaterThan(0);
        // A .docx file is a zip archive — verify the PK signature.
        expect(buffer.subarray(0, 2).toString("ascii")).toBe("PK");
      }
    }
  });
});
