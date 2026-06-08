import { Link } from "@tanstack/react-router";
import myntrLogo from "@/assets/myntr-wordmark.svg";
import myntrWordmarkWhite from "@/assets/myntr-wordmark-white.svg";

export function SiteHeader() {
  const links: { label: string; href: string }[] = [
    { label: "Funktioner", href: "#funktioner" },
    { label: "Om os", href: "#om-os" },
    { label: "FAQ", href: "#faq" },
    { label: "Spar", href: "#spar" },
    { label: "Artikler", href: "#artikler" },
    { label: "Venteliste", href: "#venteliste" },
  ];
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl px-2">
      <div className="bg-white/85 backdrop-blur-xl border border-mint-950/5 p-1.5 rounded-full flex items-center gap-1 shadow-[0_8px_30px_-8px_rgba(2,44,34,0.25)]">
        <Link to="/" className="flex items-center px-2 shrink-0" aria-label="Myntr forside">
          <img src={myntrLogo} alt="Myntr" className="h-9 w-auto object-contain" />
        </Link>
        <div className="w-px h-4 bg-mint-950/10 mx-0.5 shrink-0" />
        <div className="hidden md:flex items-center gap-0.5 px-1 overflow-x-auto no-scrollbar">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-2.5 lg:px-3 py-2 text-mint-950/70 hover:text-mint-950 text-sm font-bold transition-colors rounded-full whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="w-px h-4 bg-mint-950/10 mx-1 shrink-0" />
        <Link
          to="/dashboard"
          className="bg-mint-500 hover:bg-mint-400 text-mint-950 px-4 lg:px-5 py-2 rounded-full text-sm font-bold transition-all hover:scale-[1.03] active:scale-95 shrink-0 whitespace-nowrap"
        >
          Log ind
        </Link>
      </div>
    </nav>
  );
}

export function SiteLogo() {
  return (
    <div className="absolute top-3 left-3 sm:top-5 sm:left-6 z-40">
      <Link to="/" className="inline-flex items-center text-mint-950" aria-label="Myntr forside">
        <img src={myntrLogo} alt="Myntr" className="h-10 sm:h-12 w-auto object-contain" />
      </Link>
    </div>
  );
}


export function SiteFooter() {
  return (
    <footer className="bg-mint-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-4">
        <div>
          <img src={myntrWordmarkWhite} alt="Myntr" className="h-9 w-auto opacity-95" />
          <p className="mt-4 text-sm text-cream-100/60 max-w-xs leading-relaxed">
            Bygget af danskere. For danskere. Flere myntr til dine drømme.
          </p>
        </div>
        {[
          { h: "Produkt", l: ["Råderum", "Drømme", "Indsigter", "Demo"] },
          { h: "Selskab", l: ["Om os", "Artikler", "Presse", "Kontakt"] },
          { h: "Juridisk", l: ["Privatliv", "Vilkår", "Sikkerhed", "Cookies"] },
        ].map((c) => (
          <div key={c.h}>
            <div className="font-bold text-xs uppercase tracking-[0.2em] text-mint-300 mb-4">{c.h}</div>
            <ul className="space-y-3 text-sm font-bold">
              {c.l.map((i) => (
                <li key={i}>
                  <a href="#" className="text-cream-100/80 hover:text-mint-300 transition-colors">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-mint-300/15 py-6 text-center text-xs text-cream-100/70 tracking-widest uppercase font-bold">
        © {new Date().getFullYear()} Myntr · Registreret under PSD2 · MitID-godkendt · Bygget i Danmark
      </div>
    </footer>
  );
}
