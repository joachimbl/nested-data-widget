import { Link, useRouter } from "@tanstack/react-router";
import { LayoutDashboard, Wallet, Compass } from "lucide-react";

const ITEMS = [
  { to: "/dashboard" as const, label: "Dashboard", Icon: LayoutDashboard },
  { to: "/budget" as const, label: "Budget", Icon: Wallet },
  { to: "/budget-explorer" as const, label: "Udforsker", Icon: Compass },
];

/** Desktop pill nav (md+). Hidden on mobile — use <BudgetBottomNav /> instead. */
export function BudgetNav() {
  const path = useRouter().state.location.pathname;
  return (
    <nav className="hidden md:flex items-center gap-1 text-sm font-bold">
      {ITEMS.map((i) => {
        const active = path === i.to;
        return (
          <Link
            key={i.to}
            to={i.to}
            className={`px-3 py-1.5 rounded-full ${
              active
                ? "bg-mint-950 text-cream-50"
                : "hover:bg-cream-100 text-mint-950/70"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Fixed bottom nav, mobile only. Place once per page. */
export function BudgetBottomNav() {
  const path = useRouter().state.location.pathname;
  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-[80] bg-white/95 backdrop-blur border-t border-cream-300 pb-[env(safe-area-inset-bottom)]"
      aria-label="Sektion"
    >
      <ul className="grid grid-cols-3">
        {ITEMS.map(({ to, label, Icon }) => {
          const active = path === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold transition-colors ${
                  active ? "text-mint-950" : "text-mint-950/55"
                }`}
              >
                <Icon
                  className="h-5 w-5"
                  strokeWidth={active ? 2.4 : 1.8}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
