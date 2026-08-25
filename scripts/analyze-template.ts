import PizZip from "pizzip";
import fs from "fs";
import path from "path";

const REFERENCE_PATH = path.join(
  process.cwd(),
  "templates/reference/qualitin/acme-consultoria-P4-20240815.docx"
);

function extractTextFromXml(xml: string): string[] {
  const matches = xml.match(/<w:t[^>]*>([^<]+)<\/w:t>/g) ?? [];
  return matches
    .map((m) => m.replace(/<[^>]+>/g, "").trim())
    .filter((t) => t.length > 2);
}

async function main() {
  if (!fs.existsSync(REFERENCE_PATH)) {
    console.error(`Arquivo não encontrado: ${REFERENCE_PATH}`);
    process.exit(1);
  }

  console.log(`Analisando: ${REFERENCE_PATH}\n`);

  const content = fs.readFileSync(REFERENCE_PATH, "binary");
  const zip = new PizZip(content);

  // Main document XML
  const docXml = zip.files["word/document.xml"]?.asText() ?? "";
  const texts = extractTextFromXml(docXml);

  console.log("=== Textos encontrados no documento ===\n");
  texts.forEach((t, i) => {
    console.log(`${String(i + 1).padStart(3, " ")}. ${t}`);
  });

  console.log(`\nTotal: ${texts.length} fragmentos de texto\n`);

  // List all files in the DOCX zip
  console.log("=== Arquivos internos do DOCX ===\n");
  Object.keys(zip.files).forEach((name) => {
    console.log(`  ${name}`);
  });

  console.log("\n=== Campos variáveis sugeridos para placeholder ===\n");
  const suggestions = [
    "clientName     → nome da empresa cliente",
    "recipientName  → nome do responsável / A/C",
    "city           → cidade",
    "proposalDate   → data da proposta",
    "projectYear    → ano do projeto",
    "objective      → objetivo principal",
    "scope          → escopo do projeto",
    "peopleQuantity → quantidade de pessoas",
    "phase1Description → descrição da fase 1",
    "phase2Description → descrição da fase 2",
    "phase3Description → descrição da fase 3",
    "phase4Description → descrição da fase 4",
    "investmentAmount → valor de investimento",
    "paymentTerms   → condições de pagamento",
    "validityDate   → validade da proposta",
    "consultantName → nome do consultor",
    "consultantEmail → e-mail do consultor",
    "consultantPhone → telefone do consultor",
    "brandName      → nome da marca",
    "brandWebsite   → site da marca",
    "brandAddress   → endereço da marca",
    "brandPhone     → telefone da marca",
  ];
  suggestions.forEach((s) => console.log(`  {{${s}}}`));
}

main().catch(console.error);
