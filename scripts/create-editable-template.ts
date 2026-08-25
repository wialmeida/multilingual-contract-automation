import fs from "fs";
import path from "path";

const REFERENCE_PATH = path.join(
  process.cwd(),
  "templates/reference/qualitin/acme-consultoria-P4-20240815.docx"
);

const TARGETS = [
  "templates/editable/qualitin/pt-BR.docx",
  "templates/editable/qualitin/en-US.docx",
  "templates/editable/qualitin/es-ES.docx",
  "templates/editable/quattrus/pt-BR.docx",
  "templates/editable/quattrus/en-US.docx",
  "templates/editable/quattrus/es-ES.docx",
  "templates/editable/qplus/pt-BR.docx",
  "templates/editable/qplus/en-US.docx",
  "templates/editable/qplus/es-ES.docx",
];

async function main() {
  if (!fs.existsSync(REFERENCE_PATH)) {
    console.error(`\nArquivo de referência não encontrado:\n  ${REFERENCE_PATH}`);
    process.exit(1);
  }

  console.log("Criando templates editáveis a partir do arquivo original...\n");

  for (const target of TARGETS) {
    const targetPath = path.join(process.cwd(), target);
    const dir = path.dirname(targetPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(targetPath)) {
      console.log(`  EXISTE  ${target}`);
      continue;
    }

    fs.copyFileSync(REFERENCE_PATH, targetPath);
    console.log(`  CRIADO  ${target}`);
  }

  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRÓXIMO PASSO: Inserir placeholders no template editável
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Abra o arquivo no Word ou LibreOffice:
   templates/editable/qualitin/es-ES.docx

2. Localize os textos variáveis (nome do cliente, data,
   valor, etc.) e substitua pelos placeholders abaixo:

   {{dateLocation}}     → data e local
   {{recipientName}}    → nome do destinatário / A/C
   {{projectYear}}      → ano do projeto
   {{objective}}        → objetivo principal
   {{focusResult}}      → resultado foco
   {{applicationScope}} → ámbito de aplicación

   FASES DINÂMICAS (loop — renderiza todas as fases do projeto):
   {{#phases}}
     {{name}}           → nome da fase (ex: Diagnóstico)
     {{description}}    → descrição da fase
   {{/phases}}

   {{execution}}        → ejecución
   {{executionPhase1}}  → fase 1 da execução
   {{steps}}            → etapas
   {{phase1Duration}}   → duración da fase 1
   {{investment}}       → inversión total (formatado com símbolo da moeda)
   {{consultingInvestment}} → consultoría (formatado com símbolo da moeda)
   {{softwareInvestment}}   → software (formatado com símbolo da moeda)
   {{paymentSchedule}}  → cronograma de pagos
   {{responsibleName}}  → responsable
   {{brandName}}        → nome da marca
   {{brandWebsite}}     → site da marca
   {{brandAddress}}     → endereço da marca
   {{brandPhone}}       → telefone da marca

3. Salve o arquivo (mantenha o formato .docx).

4. Rode a aplicação e teste:
   npm run dev
   Acesse http://localhost:3000
`);
}

main().catch(console.error);
