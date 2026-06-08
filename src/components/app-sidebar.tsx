import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Wallet,
  Compass,
  LayoutGrid,
  Sparkles,
  PiggyBank,
  Receipt,
  Rocket,
  Palette,
  PartyPopper,
  Component,
  Calendar,
  Sliders,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import myntrLogo from "@/assets/myntr-wordmark-white.svg";

export type AppNavItem = {
  to: string;
  label: string;
  Icon: LucideIcon;
};

export type AppNavGroup = {
  group: string;
  Icon: LucideIcon;
  items: AppNavItem[];
};

export type AppNavEntry = AppNavItem | AppNavGroup;

const isGroup = (e: AppNavEntry): e is AppNavGroup => "group" in e;

export const APP_NAV: AppNavEntry[] = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/savings-tips", label: "Sparetips", Icon: PiggyBank },
  { to: "/myntr-assistent", label: "Myntr assistent", Icon: Sparkles },
  { to: "/budget-explorer", label: "Forbrug", Icon: Receipt },
  { to: "/budget", label: "Budget", Icon: Wallet },
  { to: "/budget/juster", label: "Juster budget", Icon: Sliders },
  { to: "/budget-kalender", label: "Kalender", Icon: Calendar },
  { to: "/budget-flat", label: "Budget accordion demo", Icon: LayoutGrid },
  { to: "/budget-separate-pages", label: "Budget separate pages demo", Icon: LayoutGrid },
  { to: "/onboarding", label: "Onboarding", Icon: Rocket },
  { to: "/styleguide", label: "Design", Icon: Palette },
  { to: "/wrapped", label: "Året i tal", Icon: PartyPopper },
  {
    group: "Komponenter",
    Icon: Component,
    items: [
      { to: "/components/multi-widget", label: "MultiWidget", Icon: Sparkles },
      { to: "/components/explorer", label: "Fullpage explorer", Icon: Compass },
    ],
  },
];

/** Flat list of every navigable destination — convenient for bottom nav. */
export const APP_NAV_ITEMS: AppNavItem[] = APP_NAV.flatMap((e) =>
  isGroup(e) ? e.items : [e],
);

/** Desktop sidebar — hidden on mobile (use AppBottomNav). */
export function AppSidebar() {
  const path = useRouter().state.location.pathname;
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 bg-sidebar text-sidebar-foreground p-5 sticky top-0 h-screen overflow-y-auto">
      <Link to="/" className="flex items-center">
        <img src={myntrLogo} alt="Myntr" className="h-7 w-auto" />
      </Link>
      <nav className="mt-8 space-y-1 text-sm">
        {APP_NAV.map((entry) =>
          isGroup(entry) ? (
            <NavGroup key={entry.group} entry={entry} path={path} />
          ) : (
            <NavLink key={entry.to} item={entry} active={path === entry.to} />
          ),
        )}
      </nav>
    </aside>
  );
}

function NavLink({ item, active }: { item: AppNavItem; active: boolean }) {
  const { to, label, Icon } = item;
  return (
    <Link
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
}

function NavGroup({ entry, path }: { entry: AppNavGroup; path: string }) {
  const containsActive = entry.items.some((i) => i.to === path);
  const [open, setOpen] = useState(containsActive);
  const Icon = entry.Icon;
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent/60 transition-colors"
      >
        <Icon className="h-4 w-4" strokeWidth={1.8} />
        <span className="flex-1 text-left">{entry.group}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-1 ml-3 pl-3 border-l border-sidebar-foreground/15 space-y-1">
          {entry.items.map((item) => {
            const active = path === item.to;
            const ItemIcon = item.Icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "hover:bg-sidebar-accent/60 text-sidebar-foreground/70"
                }`}
              >
                <ItemIcon className="h-3.5 w-3.5" strokeWidth={active ? 2.4 : 1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
