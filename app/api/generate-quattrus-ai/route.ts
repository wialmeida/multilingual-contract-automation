import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  let body: { clientName?: string; meetingNotes?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const { clientName, meetingNotes } = body;
  if (!meetingNotes?.trim()) {
    return NextResponse.json(
      { error: "Anotações da reunião são obrigatórias." },
      { status: 400 }
    );
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `Você é um especialista em escrita de propostas comerciais para a Quattrus, empresa de tecnologia que oferece plataforma de gestão de indicadores e resultados (Gestiona + IA Quattricia).

Sua tarefa é escrever SOMENTE a seção "Cenário e Oportunidade" de uma proposta comercial, baseando-se nas anotações da reunião fornecidas.

Escreva 4 a 6 parágrafos abordando:
1. O momento atual da empresa cliente — crescimento, transformação ou desafio estratégico
2. As oportunidades identificadas na conversa — onde há espaço para melhorar
3. Como as informações/indicadores são gerenciados hoje — situação atual, limitações
4. A necessidade de uma solução estruturada orientada por dados

Regras importantes:
- NÃO mencione produtos específicos (Gestiona, Quattricia, licenças) — isso vai na próxima seção
- Use linguagem profissional, consultiva e empática
- Escreva na terceira pessoa referindo-se ao cliente pelo nome
- Separe parágrafos com \\n\\n
- NÃO inclua título, cabeçalho ou número de seção — apenas o texto`,
        },
        {
          role: "user",
          content: `Cliente: ${clientName?.trim() || "o cliente"}

Anotações da reunião:
${meetingNotes.trim()}

Escreva a seção "Cenário e Oportunidade" baseada nessas informações.`,
        },
      ],
      temperature: 0.65,
      max_tokens: 1200,
    });

    const cenario = completion.choices[0]?.message?.content?.trim() ?? "";
    return NextResponse.json({ cenario });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json(
      { error: `Erro ao chamar OpenAI: ${msg}` },
      { status: 500 }
    );
  }
}
