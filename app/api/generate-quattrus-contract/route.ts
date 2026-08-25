import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import { generateDocxFromTemplate } from "@/lib/generate-docx";
import { getTemplatePath } from "@/lib/template-map";
import { sanitizeFileName } from "@/lib/utils";
import type { LanguageId } from "@/lib/contracts";

export interface QuattrusInvestmentItem {
  item: string;
  quantidade: string;
  valorUnitario: string;
  valorTotal: string;
}

export interface QuattrusContractData {
  clientName: string;
  dateLocation: string;
  language?: LanguageId;
  cenario: string;
  investmentItems: QuattrusInvestmentItem[];
  setupCondition: string;
  supportWhatsapp: string;
  salesPersonName: string;
  salesPersonTitle: string;
  directorName: string;
  directorTitle: string;
}

export async function POST(request: NextRequest) {
  let body: QuattrusContractData;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const {
    clientName, dateLocation, language = "pt-BR",
    cenario, investmentItems = [],
    setupCondition, supportWhatsapp,
    salesPersonName = "",
    salesPersonTitle = "Head Comercial",
    directorName = "",
    directorTitle = "Diretor Comercial",
  } = body;

  if (!clientName?.trim()) {
    return NextResponse.json({ error: "Nome do cliente é obrigatório." }, { status: 400 });
  }
  if (!cenario?.trim()) {
    return NextResponse.json({ error: "Cenário é obrigatório." }, { status: 400 });
  }

  const templatePath = getTemplatePath("quattrus", language);
  if (!fs.existsSync(templatePath)) {
    return NextResponse.json(
      { error: `Template Quattrus não encontrado: ${templatePath}` },
      { status: 404 }
    );
  }

  const data = {
    clientName: clientName.trim(),
    dateLocation: dateLocation?.trim() ?? "",
    cenario: cenario.trim(),
    investmentItems: investmentItems.map((row) => ({
      item: row.item ?? "",
      quantidade: row.quantidade || "-",
      valorUnitario: row.valorUnitario || "-",
      valorTotal: row.valorTotal ?? "",
    })),
    setupCondition: setupCondition?.trim() ?? "",
    supportWhatsapp: supportWhatsapp?.trim() ?? "",
    salesPersonName,
    salesPersonTitle,
    directorName,
    directorTitle,
    brandName: "Quattrus",
    brandWebsite: "www.quattrus.com",
  };

  let buffer: Buffer;
  try {
    buffer = generateDocxFromTemplate({ templatePath, data });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json(
      { error: `Erro ao processar template: ${msg}` },
      { status: 500 }
    );
  }

  const today = new Date().toISOString().split("T")[0];
  const rawName = `Proposta-Quattrus-${clientName}-${language}-${today}.docx`;
  const fileName = sanitizeFileName(rawName);

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}
