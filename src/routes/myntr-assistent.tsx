import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import {
  categories,
  RebalancePanel,
  ServiceDeductionSuggestion,
  type View,
} from "./budget";
import { Sparkles } from "@/components/icon";

export const Route = createFileRoute("/myntr-assistent")({
  head: () => ({
    meta: [
      { title: "Myntr assistent — Myntr" },
      { name: "description", content: "Alle Myntr-forslag samlet ét sted." },
    ],
  }),
  component: MyntrAssistentPage,
});

function MyntrAssistentPage() {
  const navigate = useNavigate();
  const [catBudget, setCatBudget] = useState<Record<string, number>>({});

  const effCategories = categories.map((c) => ({
    ...c,
    budget: catBudget[c.key] ?? c.budget,
  }));

  const goToBudget = (_v: View) => {
    navigate({ to: "/budget" });
  };

  return (
    <div className="min-h-screen bg-cream-50 text-mint-950 flex">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        <main className="mx-auto max-w-4xl px-6 py-10 pb-24 md:pb-10 space-y-6">
          <div className="px-1">
            <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" /> Myntr assistent
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">
              Forslag til dig
            </h1>
            <p className="text-sm text-mint-950/60 font-bold mt-2 max-w-xl">
              Myntr kigger på dit forbrug og din økonomi og foreslår konkrete handlinger.
            </p>
          </div>

          <ServiceDeductionSuggestion categories={effCategories} onNavigate={goToBudget} />
          <RebalancePanel
            categories={effCategories}
            onApply={(next) => setCatBudget(next)}
          />
        </main>
      </div>
      <AppBottomNav />
    </div>
  );
}
