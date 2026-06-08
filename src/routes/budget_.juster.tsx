import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { BudgetSubNav } from "@/components/budget-sub-nav";
import { BudgetByPostPanel, categories } from "@/routes/budget";

export const Route = createFileRoute("/budget_/juster")({
  head: () => ({
    meta: [
      { title: "Juster budget — Myntr" },
      { name: "description", content: "Juster dine budgetterede poster, mål og indtægter." },
    ],
  }),
  component: JusterBudgetPage,
});

function JusterBudgetPage() {
  return (
    <div className="min-h-screen bg-cream-50 text-mint-950 flex">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        <main className="mx-auto max-w-6xl px-6 py-10 pb-24 md:pb-10 space-y-6">
          <div>
            <BudgetSubNav />
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">
              Marts 2026
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">
              Juster budget
            </h1>
            <p className="text-sm text-mint-950/60 font-bold mt-2 max-w-xl">
              Rediger dine budgetterede poster, drømme & mål og indtægter — og se hvor meget du har til rådighed pr. måned.
            </p>
          </div>
          <BudgetByPostPanel categories={categories} onPick={() => {}} />
        </main>
      </div>
      <AppBottomNav />
    </div>
  );
}
