import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import myntrMark from "@/assets/myntr-mark.svg";
import myntrFull from "@/assets/myntr-full.png";
import myntrWordmarkWhite from "@/assets/myntr-wordmark-white.svg";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] max-w-fit px-2">
      <div className="bg-white/85 backdrop-blur-xl border border-mint-950/5 p-1.5 rounded-full flex items-center gap-1 shadow-[0_8px_30px_-8px_rgba(2,44,34,0.25)]">
        <Link
          to="/"
          className="flex items-center pl-3 pr-2 py-1.5 shrink-0"
          aria-label="Myntr forside"
        >
          <img
            src={scrolled ? myntrMark : myntrFull}
            alt="Myntr"
            className={`h-7 shrink-0 object-contain transition-all ${scrolled ? "w-7" : "w-auto"}`}
          />
        </Link>
        <div className="hidden md:flex items-center gap-0.5 px-1">
          <a href="#raaderum" className="px-3 py-2 text-mint-950/70 hover:text-mint-950 text-sm font-bold transition-colors rounded-full">Råderum</a>
          <a href="#droemme" className="px-3 py-2 text-mint-950/70 hover:text-mint-950 text-sm font-bold transition-colors rounded-full">Drømme</a>
          <a href="#indsigter" className="px-3 py-2 text-mint-950/70 hover:text-mint-950 text-sm font-bold transition-colors rounded-full">Indsigter</a>
          <a href="#sikkerhed" className="px-3 py-2 text-mint-950/70 hover:text-mint-950 text-sm font-bold transition-colors rounded-full">Sikkerhed</a>
        </div>
        <div className="w-px h-4 bg-mint-950/10 mx-1" />
        <Link
          to="/dashboard"
          className="hidden sm:inline-flex px-4 py-2 text-mint-700 hover:text-mint-950 text-sm font-bold transition-colors"
        >
          Demo
        </Link>
        <a
          href="#venteliste"
          className="bg-mint-500 hover:bg-mint-400 text-mint-950 px-5 py-2 rounded-full text-sm font-bold transition-all hover:scale-[1.03] active:scale-95"
        >
          <span className="whitespace-nowrap">Bliv klar</span>
        </a>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-mint-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-4">
        <div>
          <img src={myntrWordmarkWhite} alt="Myntr" className="h-7 w-auto opacity-90" />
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
