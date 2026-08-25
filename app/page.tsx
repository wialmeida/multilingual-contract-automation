import { AppHeader } from "@/components/AppHeader";
import { ContractForm } from "@/components/ContractForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <ContractForm />
      </main>
    </div>
  );
}
