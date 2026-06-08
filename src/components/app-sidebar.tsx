import { Link, useRouter } from "@tanstack/react-router";
import {
  Home,
  LayoutDashboard,
  Wallet,
  Compass,
  LayoutGrid,
  Sparkles,
  Layers,
  Rocket,
  Palette,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";
import myntrLogo from "@/assets/myntr-wordmark-white.svg";

export type AppNavItem = {
  to: string;
  label: string;
  Icon: LucideIcon;
};

export const APP_NAV: AppNavItem[] = [
  { to: "/", label: "Forside", Icon: Home },
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/budget", label: "Budget", Icon: Wallet },
  { to: "/budget-explorer", label: "Udforsker", Icon: Compass },
  { to: "/budget-flat", label: "Budget flat", Icon: LayoutGrid },
  { to: "/multi-widget-hero", label: "Multi widget", Icon: Sparkles },
  { to: "/overblik", label: "Overblik", Icon: Layers },
  { to: "/onboarding", label: "Onboarding", Icon: Rocket },
  { to: "/styleguide", label: "Design", Icon: Palette },
  { to: "/wrapped", label: "Året i tal", Icon: PartyPopper },
];

/** Desktop sidebar — hidden on mobile (use AppBottomNav). */
export function AppSidebar() {
  const path = useRouter().state.location.pathname;
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 bg-sidebar text-sidebar-foreground p-5 sticky top-0 h-screen overflow-y-auto">
      <Link to="/" className="flex items-center">
        <img src={myntrLogo} alt="Myntr" className="h-7 w-auto" />
      </Link>
      <nav className="mt-8 space-y-1 text-sm">
        {APP_NAV.map(({ to, label, Icon }) => {
          const active = path === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium transition-colors ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "hover:bg-sidebar-accent/60 text-sidebar-foreground/80"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={active ? 2.4 : 1.8} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
