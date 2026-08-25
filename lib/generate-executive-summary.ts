import path from "path";
import fs from "fs";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import type { ContractFormData } from "./validation";
import type { LanguageId } from "./contracts";
import { formatCurrency, type CurrencyCode } from "./utils";

// ── Language labels ───────────────────────────────────────────────────────────

const LABELS: Record<LanguageId, Record<string, string>> = {
  "pt-BR": {
    scope:        "Abrangência",
    resultsIntro: "Como será aferido o valor efetivo do projeto:",
  },
  "es-ES": {
    scope:        "Alcance",
    resultsIntro: "Cómo se medirá el valor efectivo del proyecto:",
  },
  "en-US": {
    scope:        "Scope",
    resultsIntro: "How the effective value of the project will be measured:",
  },
};

// The template is built for Qualitin / pt-BR layout.
// Other brands and languages fall back to this same template for now.
const TEMPLATE_PATH = path.join(
  process.cwd(),
  "templates/editable/qualitin/resumo-executivo.docx"
);

export async function generateExecutiveSummary(data: ContractFormData): Promise<Buffer> {
  const lang = (data.language ?? "pt-BR") as LanguageId;
  const L    = LABELS[lang] ?? LABELS["pt-BR"];
  const cur  = (data.currency ?? "BRL") as CurrencyCode;
  const fmt  = (v: string) => formatCurrency(v || "0", cur);

  // Split focusResult: first line = tagline, rest = description
  const focusLines = (data.focusResult ?? "").split("\n").filter(l => l.trim());
  const tagline    = focusLines[0] ?? "";
  const desc       = focusLines.slice(1).join("\n");

  // Split execution and steps into arrays for the paragraph loops
  const execItems = (data.execution ?? "").split("\n").filter(l => l.trim());
  const stepItems = (data.steps ?? "").split("\n").filter(l => l.trim());

  const templateData: Record<string, unknown> = {
    dateLocation:             data.dateLocation,
    recipientName:            data.recipientName,
    recipientTitle:           data.recipientTitle ?? "",

    objective:                data.objective,
    executiveSummaryTagline:  tagline,
    executiveSummaryDesc:     desc,

    applicationScopeLabel:    L.scope,
    applicationScope:         data.applicationScope,

    resultsIntro:             L.resultsIntro,
    results:                  focusLines,

    consultingInvestment:     fmt(data.consultingInvestment ?? ""),
    softwareInvestment:       fmt(data.softwareInvestment ?? ""),
    investment:               fmt(data.investment ?? ""),
    paymentSchedule:          data.paymentSchedule,

    phase1Duration:           data.phase1Duration,
    startDate:                data.startDate ?? "",
    endDate:                  data.endDate ?? "",

    execItems,
    stepItems,
  };

  // Load template from disk
  const content = fs.readFileSync(TEMPLATE_PATH, "binary");
  const zip = new PizZip(content);

  // Pre-process: when desc is empty, remove the {{executiveSummaryDesc}} paragraph
  // to prevent an unwanted blank line between the tagline and the next section
  if (!desc) {
    let docXml = zip.file("word/document.xml")!.asText();
    const marker = "{{executiveSummaryDesc}}";
    const markerIdx = docXml.indexOf(marker);
    if (markerIdx !== -1) {
      // Use "<w:p " or "<w:p>" to avoid matching <w:pPr>, <w:pStyle>, etc.
      const pStart = Math.max(
        docXml.lastIndexOf("<w:p ", markerIdx),
        docXml.lastIndexOf("<w:p>", markerIdx)
      );
      const pEnd = docXml.indexOf("</w:p>", markerIdx) + "</w:p>".length;
      if (pStart !== -1 && pEnd > "</w:p>".length - 1) {
        docXml = docXml.slice(0, pStart) + docXml.slice(pEnd);
      }
    }
    zip.file("word/document.xml", docXml);
  }

  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    delimiters: { start: "{{", end: "}}" },
    nullGetter() { return ""; },
  });
  doc.render(templateData);
  const raw = doc.getZip().generate({ type: "nodebuffer", compression: "DEFLATE" }) as Buffer;

  // docxtemplater duplicates w14:paraId / w14:textId when looping paragraphs,
  // which causes Word to reject the file. Strip them — Word regenerates on open.
  const outZip = new PizZip(raw);
  const docXml = outZip.file("word/document.xml")!.asText();
  const cleaned = docXml
    .replace(/\s*w14:paraId="[^"]*"/g, "")
    .replace(/\s*w14:textId="[^"]*"/g, "");
  outZip.file("word/document.xml", cleaned);
  const buffer = outZip.generate({ type: "nodebuffer", compression: "DEFLATE" });

  return buffer as Buffer;
}
