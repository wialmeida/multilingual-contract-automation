import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "Nenhum arquivo enviado." }, { status: 400 });
  }

  const name = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    // Plain text — lido direto sem dependência
    if (name.endsWith(".txt") || file.type === "text/plain") {
      return NextResponse.json({ text: buffer.toString("utf-8") });
    }

    // PDF — usa o caminho /lib para evitar carregamento de fixtures de teste
    if (name.endsWith(".pdf") || file.type === "application/pdf") {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const pdfParse = require("pdf-parse/lib/pdf-parse") as (
        buf: Buffer
      ) => Promise<{ text: string }>;
      const data = await pdfParse(buffer);
      return NextResponse.json({ text: data.text });
    }

    // Word (.docx e .doc)
    if (
      name.endsWith(".docx") ||
      name.endsWith(".doc") ||
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.type === "application/msword"
    ) {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const mammoth = require("mammoth") as {
        extractRawText: (opts: { buffer: Buffer }) => Promise<{ value: string }>;
      };
      const result = await mammoth.extractRawText({ buffer });
      return NextResponse.json({ text: result.value });
    }

    return NextResponse.json(
      { error: "Formato não suportado. Use .txt, .pdf, .doc ou .docx." },
      { status: 415 }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json({ error: `Erro ao ler arquivo: ${msg}` }, { status: 500 });
  }
}
