import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const PAGES = [
  { to: "/", label: "Forside" },
  { to: "/budget", label: "Budget" },
  { to: "/budget-explorer", label: "Budget Explorer" },
  { to: "/budget-flat", label: "Budget Flat" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/multi-widget-hero", label: "Multi Widget Hero" },
  { to: "/overblik", label: "Overblik" },
  { to: "/onboarding", label: "Onboarding" },
  { to: "/styleguide", label: "Design guide" },
  { to: "/wrapped", label: "Wrapped" },
];

export function FloatingNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  // Pages with the dedicated AppSidebar / AppBottomNav skip the floating nav.
  const HIDE_ON = ["/dashboard", "/budget", "/budget-explorer", "/budget-flat"];
  if (HIDE_ON.includes(currentPath)) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Luk navigation" : "Åbn navigation"}
        aria-expanded={open}
        className="fixed bottom-20 md:bottom-6 right-6 z-[100] h-14 w-14 rounded-full bg-mint-950 text-cream-50 shadow-[0_8px_30px_-8px_rgba(2,44,34,0.45)] flex items-center justify-center transition-all hover:scale-[1.06] active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[90] bg-mint-950/20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav className="fixed bottom-[9.5rem] md:bottom-24 right-6 z-[95] w-56 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(2,44,34,0.25)] border border-mint-950/5 overflow-hidden">
            <div className="px-4 py-3 border-b border-mint-950/5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint-950/50">
                Undersider
              </span>
            </div>
            <ul className="py-2">
              {PAGES.map((p) => (
              <li key={p.to}>
                  <Link
                    to={p.to}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2.5 text-sm font-bold transition-colors ${
                      currentPath === p.to
                        ? "text-mint-700 bg-mint-50"
                        : "text-mint-950/80 hover:bg-mint-50 hover:text-mint-950"
                    }`}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </>
  );
}
