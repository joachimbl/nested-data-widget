# Alternativ budgetside — `/budget-flat`

En anden tilgang til samme data: i stedet for 5 drill-down niveauer foldes alt ud inline på én side. Brugeren scanner overblikket og folder ud kun dér, hvor noget kræver opmærksomhed.

## Mål

- Færre views, mindre navigation, mere kontekst.
- Overforbrug skal være synligt uden klik.
- Detaljer (kvitteringer, faste betalinger) skal kunne nås uden at forlade siden.

## Struktur (én side, tre niveauer foldet ind i hinanden)

```
[ Header: Marts 2026 — Dit budget + total progress + sparkline ]
[ Tabs: Alle · Kun overforbrug · Faste · Variable ]    (filter, ikke navigation)

▼ Bolig                    12.735 / 12.800 kr   [Tæt på]   ◀ accordion lvl 1
   ▼ Forsyning             1.955 / 1.940 kr     [Over]    ◀ accordion lvl 2
      ▸ El                 945 / 800 kr         [Over]    ◀ accordion lvl 3
         · Hvorfor over?-callout
         · Nøgletal-stribe (Loft / Typisk / Fast / Buffer)
         · Trend-graf
         · Faste betalinger (liste)
         · Seneste kvitteringer → åbner kvittering i Sheet/Drawer
      ▸ Vand               198 / 240 kr         [OK]
      ▸ Varme              812 / 900 kr         [OK]
   ▸ Faste ejerudgifter    ...
   ▸ Vedligeholdelse       ...
   ▸ Husleje               ... (ingen børn → ren række, ikke accordion)
▸ Mad                      ...
▸ Transport                ...
▸ Fritid                   ...
```

## UX-principper

1. **Progressive disclosure** — alt er kollapset by default undtagen poster med `status: "over"`, som er åbne fra start (auto-expand på det vigtigste).
2. **Affordance via chevron + hel række er klikbar** — standard accordion-pattern.
3. **Status synligt i kollapseret tilstand** — progress-bar, beløb og status-pill vises altid, så man ikke behøver folde ud for at se sundhed.
4. **Sticky kontekst-header** — når man scroller dybt, fryser den aktuelle kategori- og post-titel øverst (som iOS section headers).
5. **Filter-chips i toppen** — "Kun overforbrug" springer direkte til problemerne uden at miste konteksten.
6. **Kvittering i Sheet/Drawer** — eneste modale interaktion; kvitteringen er detalje-niveau, der ikke bør tage hele siden.
7. **Deep-link friendly** — accordion-state i URL hash (`#bolig/forsyning/el`) så man kan dele og refreshe uden at miste sted.
8. **Tastatur** — pil ned/op skifter mellem rækker, højre/venstre folder ud/ind, Enter åbner kvittering.

## Genbrug

- `HeaderCard`, `ProgressBar`, `StatusPill`, `Sparkline`, `TrendChart`, `Stat`, `ReceiptView` genbruges fra `/budget`.
- Samme mock-data fra `src/routes/budget.tsx` flyttes til `src/lib/budget-data.ts` så begge sider deler kilden.
- Accordion bygger på shadcn `Accordion` (allerede i projektet) — nested ved at lægge `Accordion` inde i `AccordionContent`.
- Kvittering vises i shadcn `Sheet` (side-panel desktop, bottom-sheet mobil).

## Teknisk plan

1. Flyt `categories`, `Category/Post/Item/Receipt`-typer og mock-data fra `src/routes/budget.tsx` til ny `src/lib/budget-data.ts`. Opdater `/budget` til at importere derfra.
2. Flyt `HeaderCard`, `ProgressBar`, `StatusPill`, `Sparkline`, `TrendChart`, `Stat`, `ReceiptView`, `statusColor`, formatters (`kr`, `krShort`) til `src/components/budget/` som genbrugelige komponenter.
3. Ny route `src/routes/budget-flat.tsx`:
   - Filter-state (`all | over | faste | variable`).
   - Nested shadcn `Accordion type="multiple"` så flere kan være åbne samtidig.
   - Auto-åbn alle grene der indeholder `status: "over"` på mount.
   - Sticky sub-header der reflekterer øverste synlige kategori.
   - `Sheet` til kvittering, åbnet fra item-niveauets seneste-betalinger-liste.
   - URL-hash sync til åbne accordions.
4. Tilføj link i `site-chrome.tsx` nav: "Budget (flat)" ved siden af "Budget", samt i styleguidens "Eksempler"-grid.

## Hvad sider IKKE deler

- `/budget` beholder drill-down + breadcrumb + sidebar-chart.
- `/budget-flat` har ingen breadcrumb, ingen sidebar-chart (chart-konteksten ligger i hver folded-out række via mini TrendChart).

## Filer der røres

- ny: `src/lib/budget-data.ts`
- ny: `src/components/budget/` (HeaderCard, ProgressBar, StatusPill, Sparkline, TrendChart, Stat, ReceiptView, helpers)
- ny: `src/routes/budget-flat.tsx`
- edit: `src/routes/budget.tsx` (importerer fra de nye filer)
- edit: `src/components/site-chrome.tsx` (nav-link)
- edit: `src/routes/styleguide.tsx` (eksempel-grid)