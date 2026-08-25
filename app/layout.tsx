import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gerador de Propostas — Qualitin Grupo",
  description: "Crie propostas comerciais padronizadas a partir de modelos DOCX.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased" style={{ backgroundColor: "var(--gray-50)" }}>
        {children}
      </body>
    </html>
  );
}
