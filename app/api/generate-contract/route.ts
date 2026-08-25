import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import { contractSchema } from "@/lib/validation";
import { brands } from "@/lib/contracts";
import { generateDocxFromTemplate } from "@/lib/generate-docx";
import { getTemplatePath } from "@/lib/template-map";
import { getDefaultContent } from "@/lib/default-proposal-content";
import { sanitizeFileName, formatCurrency, type CurrencyCode } from "@/lib/utils";
import type { BrandId, LanguageId } from "@/lib/contracts";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const result = contractSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Dados inválidos.", details: result.error.flatten() },
      { status: 400 }
    );
  }

  const data = result.data;
  const brand = brands[data.brand as BrandId];
  const templatePath = getTemplatePath(data.brand as BrandId, data.language as LanguageId);

  if (!fs.existsSync(templatePath)) {
    return NextResponse.json(
      {
        error: `Template não encontrado: templates/editable/${data.brand}/${data.language}.docx\n\nExecute:\n  npm run create-editable-template\n\nDepois insira os placeholders no DOCX editável.`,
      },
      { status: 404 }
    );
  }

  // Mescla: dados do usuário têm prioridade; campos vazios recebem o conteúdo padrão do idioma
  const defaults = getDefaultContent(data.language as LanguageId);
  const userData = data as Record<string, unknown>;
  const merged: Record<string, unknown> = {};

  for (const [key, defaultValue] of Object.entries(defaults)) {
    const userValue = ((userData[key] as string) ?? "").trim();
    merged[key] = userValue || defaultValue;
  }

  // Fases dinâmicas — passadas como array e também mapeadas para placeholders estáticos do template
  merged.phases = data.phases;
  const phaseText = (idx: number) => {
    const p = data.phases?.[idx];
    if (!p) return "";
    // Template already has "Fase N:" label — strip redundant "Fase N — " prefix from name
    const cleanName = p.name.replace(/^(?:Fase|Phase)\s+\d+\s*[—–\-]\s*/i, "").trim();
    if (cleanName && p.description) return `${cleanName}\n${p.description}`;
    return p.description || p.name;
  };
  merged.phase1 = phaseText(0);
  merged.phase2 = phaseText(1);
  merged.phase3 = phaseText(2);
  merged.phase4 = phaseText(3);

  // clientName usado no cabeçalho de todas as páginas — mapeia do recipientName
  merged.clientName = String(data.recipientName ?? "");

  // Formatação de valores monetários com símbolo da moeda
  const currency = (data.currency ?? "BRL") as CurrencyCode;
  const investmentFields = ["investment", "consultingInvestment", "softwareInvestment"] as const;
  for (const field of investmentFields) {
    const raw = String(data[field] ?? "");
    merged[field] = raw ? formatCurrency(raw, currency) : "";
  }

  // Campos obrigatórios sem formatação especial
  const plainRequired: Array<keyof typeof data> = [
    "dateLocation", "recipientName", "objective", "projectYear", "focusResult",
    "applicationScope", "execution", "executionPhase1", "steps", "phase1Duration",
    "paymentSchedule", "responsibleName",
  ];
  for (const field of plainRequired) {
    merged[field] = String(data[field] ?? "");
  }

  // Template has "A/C: {{recipientName}}." — strip user-supplied trailing period to avoid double period
  merged.recipientName = String(merged.recipientName).replace(/\.+$/, "");

  // Metadados da marca e modo
  merged.mode = data.mode;
  merged.currency = data.currency;
  merged.brandName = brand.label;
  merged.brandWebsite = brand.website;
  merged.brandAddress = brand.address;
  merged.brandPhone = brand.phone;

  let buffer: Buffer;
  try {
    buffer = generateDocxFromTemplate({ templatePath, data: merged });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json(
      { error: `Erro ao processar o template DOCX: ${msg}` },
      { status: 500 }
    );
  }

  const today = new Date().toISOString().split("T")[0];
  const rawName = `Contrato-${brand.label}-${data.recipientName}-${data.language}-${today}.docx`;
  const fileName = sanitizeFileName(rawName);

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}
