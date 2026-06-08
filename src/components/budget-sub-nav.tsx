import { Link, useRouter } from "@tanstack/react-router";

const TABS = [
  { to: "/budget", label: "Overblik" },
  { to: "/budget/juster", label: "Juster budget" },
] as const;

export function BudgetSubNav() {
  const path = useRouter().state.location.pathname;
  return (
    <div className="flex items-center gap-1 rounded-full bg-cream-100 border border-cream-200 p-1 w-fit">
      {TABS.map((t) => {
        const active = path === t.to;
        return (
          <Link
            key={t.to}
            to={t.to}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
              active
                ? "bg-mint-950 text-cream-50"
                : "text-mint-950/70 hover:text-mint-950"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
