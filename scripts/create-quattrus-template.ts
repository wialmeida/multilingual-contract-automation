import PizZip from "pizzip";
import fs from "fs";
import path from "path";

// NOTE (portfolio copy): this one-time template-authoring script originally read
// a real client commercial proposal from the project root. That source document
// contained real client/staff data and was intentionally excluded from this
// portfolio copy, so INPUT no longer resolves to an existing file here. The
// script is kept for reference to show how templates/editable/quattrus/pt-BR.docx
// was derived from a source document via find-and-replace; it is not invoked at
// runtime by the app itself.
const INPUT = path.join(process.cwd(), "Proposta Comercial Quattrus - Cliente Exemplo.docx");
const OUTPUT = path.join(process.cwd(), "templates/editable/quattrus/pt-BR.docx");

const buf = fs.readFileSync(INPUT);
const zip = new PizZip(buf);
let xml = zip.files["word/document.xml"].asText();

// ── 1. Simple text replacements ───────────────────────────────────────────────
const simple: [string, string][] = [
  ["Cliente Exemplo Ltda.", "{{clientName}}"],
  ["05/08/2026", "{{dateLocation}}"],
  ["Jane Doe", "{{salesPersonName}}"],
  ["John Smith", "{{directorName}}"],
  ["Head Comercial", "{{salesPersonTitle}}"],
  ["Diretor comercial", "{{directorTitle}}"],
  ["5199999-0000", "{{supportWhatsapp}}"],
];
for (const [from, to] of simple) {
  xml = xml.split(from).join(to);
}

// ── 2. Replace cenário body paragraphs with single {{cenario}} placeholder ────
// The cenário section starts after "Cenário e oportunidade" heading paragraph
// and ends just before the "Solução Quattrus" heading paragraph.
const cenarioHeadingText = "Cenário e oportunidade";
const cenarioHeadingIdx = xml.indexOf(cenarioHeadingText);
const cenarioHeadingParEnd = xml.indexOf("</w:p>", cenarioHeadingIdx) + 6;

const solucaoText = "Solução Quattrus";
const solucaoIdx = xml.indexOf(solucaoText);
// Find the <w:p that starts the Solução heading paragraph
const solucaoParStart = Math.max(
  xml.lastIndexOf("<w:p ", solucaoIdx),
  xml.lastIndexOf("<w:p>", solucaoIdx)
);

// Replace all paragraphs between cenário heading and solução heading with {{cenario}}
const cenarioPar =
  `<w:p w14:paraId="CC000010">` +
  `<w:pPr><w:spacing w:after="240" w:before="240" w:lineRule="auto"/>` +
  `<w:jc w:val="both"/>` +
  `<w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:pPr>` +
  `<w:r><w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/><w:rtl w:val="0"/></w:rPr>` +
  `<w:t xml:space="preserve">{{cenario}}</w:t></w:r></w:p>`;

xml =
  xml.substring(0, cenarioHeadingParEnd) +
  cenarioPar +
  xml.substring(solucaoParStart);

// ── 3. Replace investment table data rows with loop template ──────────────────
// Find the investment table (comes after "4.    Investimento" text)
const investimentoIdx = xml.indexOf("Investimento");
const tblStart = xml.indexOf("<w:tbl>", investimentoIdx);
// First </w:tr> = end of header row
const headerRowEnd = xml.indexOf("</w:tr>", tblStart) + 7;
// End of table
const tblEnd = xml.indexOf("</w:tbl>", tblStart);

// Build the template row (repeats for each investmentItem)
const CELL_RUN_PROPS =
  `<w:rFonts w:ascii="Cambria" w:cs="Cambria" w:eastAsia="Cambria" w:hAnsi="Cambria"/>` +
  `<w:sz w:val="24"/><w:szCs w:val="24"/>`;
const CELL_PAR_PROPS =
  `<w:widowControl w:val="1"/>` +
  `<w:spacing w:after="200" w:line="276" w:lineRule="auto"/>` +
  `<w:ind w:left="58.58267716535465" w:firstLine="0"/>`;

function makeCell(paraId: string, jc: string, text: string): string {
  const jcXml = jc ? `<w:jc w:val="${jc}"/>` : "";
  return (
    `<w:tc><w:tcPr/>` +
    `<w:p w14:paraId="${paraId}">` +
    `<w:pPr>${CELL_PAR_PROPS}${jcXml}` +
    `<w:rPr>${CELL_RUN_PROPS}</w:rPr></w:pPr>` +
    `<w:r><w:rPr>${CELL_RUN_PROPS}<w:rtl w:val="0"/></w:rPr>` +
    `<w:t xml:space="preserve">${text}</w:t>` +
    `</w:r></w:p></w:tc>`
  );
}

const templateRow =
  `<w:tr>` +
  `<w:trPr><w:cantSplit w:val="0"/><w:trHeight w:val="525" w:hRule="atLeast"/><w:tblHeader w:val="0"/></w:trPr>` +
  makeCell("BB000001", "", "{{#investmentItems}}{{item}}") +
  makeCell("BB000002", "center", "{{quantidade}}") +
  makeCell("BB000003", "center", "{{valorUnitario}}") +
  makeCell("BB000004", "center", "{{valorTotal}}{{/investmentItems}}") +
  `</w:tr>`;

xml =
  xml.substring(0, headerRowEnd) +
  templateRow +
  xml.substring(tblEnd);

// ── 4. Replace setup condition variable text ──────────────────────────────────
// Keep the bold "Condição de pagamento do Setup:" label, replace the sentence after it.
xml = xml.replace(
  /xml:space="preserve"> O investimento referente ao Setup, no valor de <\/w:t>/,
  'xml:space="preserve"> {{setupCondition}}</w:t>'
);
// Clear the subsequent runs that had the old hardcoded values
const setupClear = [
  '>R$ 1.000,00<',
  '>, poderá ser parcelado em até <',
  '>3 parcelas mensais de R$ 500,00<',
  '>, sem acréscimo. <',
];
for (const frag of setupClear) {
  xml = xml.replace(`${frag}/w:t>`, `><\/w:t>`);
}

// ── 5. Save template ──────────────────────────────────────────────────────────
fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
zip.file("word/document.xml", xml);
const out = zip.generate({ type: "nodebuffer", compression: "DEFLATE" });
fs.writeFileSync(OUTPUT, out);
console.log("✓ Template criado:", OUTPUT);
