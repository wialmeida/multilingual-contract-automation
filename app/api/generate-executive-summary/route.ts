import { NextRequest, NextResponse } from "next/server";
import { contractSchema } from "@/lib/validation";
import { brands } from "@/lib/contracts";
import { generateExecutiveSummary } from "@/lib/generate-executive-summary";
import { sanitizeFileName } from "@/lib/utils";
import type { BrandId, LanguageId } from "@/lib/contracts";

const fileLabels: Record<LanguageId, string> = {
  "pt-BR": "ResumoExecutivo",
  "es-ES": "ResumenEjecutivo",
  "en-US": "ExecutiveSummary",
};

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
  const label = fileLabels[data.language as LanguageId] ?? "ResumoExecutivo";

  let buffer: Buffer;
  try {
    buffer = await generateExecutiveSummary(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json(
      { error: `Erro ao gerar resumo executivo: ${msg}` },
      { status: 500 }
    );
  }

  const today = new Date().toISOString().split("T")[0];
  const rawName = `${label}-${brand.label}-${data.recipientName}-${today}.docx`;
  const fileName = sanitizeFileName(rawName);

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}
