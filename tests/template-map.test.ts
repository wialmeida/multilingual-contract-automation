import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { getTemplatePath } from "@/lib/template-map";
import { brandIds, languageIds } from "@/lib/contracts";

describe("getTemplatePath", () => {
  it("resolves an absolute path built from the brand/language registry", () => {
    const resolved = getTemplatePath("qualitin", "pt-BR");
    expect(path.isAbsolute(resolved)).toBe(true);
    expect(resolved.replace(/\\/g, "/")).toMatch(/templates\/editable\/qualitin\/pt-BR\.docx$/);
  });

  it("resolves an existing synthetic template file for every brand/language combination", () => {
    for (const brand of brandIds) {
      for (const language of languageIds) {
        const resolved = getTemplatePath(brand, language);
        expect(fs.existsSync(resolved), `expected template to exist: ${resolved}`).toBe(true);
      }
    }
  });

  it("resolves the shared executive-summary template", () => {
    const resolved = path.join(process.cwd(), "templates/editable/qualitin/resumo-executivo.docx");
    expect(fs.existsSync(resolved)).toBe(true);
  });
});
