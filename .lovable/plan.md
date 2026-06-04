
## Mål

På `/budget` (drill-down udgaven, ikke `/budget-flat`) tilføjes tre ting:

1. Bedre overblik øverst på oversigtssiden med grafer.
2. "Juster post"-handling på en post (fx når en fast betaling er steget).
3. Rebalance-forslag baseret på sidste 12 mdr.: flyt budget fra poster med underforbrug til poster med overforbrug.

Alt er rent frontend / mock-data — ingen backend, ingen ny route. Tilstand holdes lokalt i komponenten med `useState`.

---

## 1) Oversigtsside — nye visualiseringer

I `OverviewView` (i `src/routes/budget.tsx`) tilføjes en ny sektion `<OverviewInsights />` mellem `HeaderCard` og `BudgetVsSpentChart`:

- **Donut: fordeling af forbrug pr. kategori** (Recharts `PieChart`) — viser hvor pengene faktisk gik hen i indeværende måned. Klik → drill ind i kategori.
- **Stacked area: 12 mdr. budget vs. forbrug** (Recharts `AreaChart`) — to lag: lyst loft + farvet faktisk forbrug; markerer måneder med overforbrug i rosa.
- **3 KPI-kort** ovenfor graferne:
  - "Tilbage i måneden" (budget − forbrugt)
  - "Snit pr. dag tilbage" (tilbage / resterende dage i md.)
  - "Måneder over budget i år" (tal + lille sparkline)

Layout: `grid lg:grid-cols-3` — donut tager 1 col, area tager 2 col, KPI-rækken er fuld bredde over.

`BudgetVsSpentChart` beholdes som den er (vandret bar) — den fungerer som "klik dig videre"-listen.

---

## 2) Rebalance-forslag (årets data → forslag)

Ny sektion `<RebalancePanel />` på oversigtssiden under `BudgetVsSpentChart`.

Logik (mock, kører på `categories` + `trend`-arrays vi allerede har):

```text
for hver kategori:
  avg12   = gennemsnit af trend[]
  budget  = c.budget
  delta   = avg12 - budget         // positiv = typisk overforbrug
  posters med delta > 0  → "Foreslå +X kr"
  posters med delta < 0  → "Foreslå −X kr"
total justering balanceres så sum = 0 (skalér ned hvis nødvendigt)
```

UI:

- Korthoved: "Justér budgettet — baseret på sidste 12 måneder"
- Liste af rækker (over→under sorteret efter |delta|):
  - Kategori-ikon · navn
  - Nuværende budget → foreslået budget (med pil)
  - Tone: rosa for posters der får mere, mint for posters der afgiver
- Knapper: **"Anvend forslag"** (primær) · **"Tilpas selv"** (åbner inline-stepper på rækken) · **"Afvis"**
- Toast via `sonner` ved Anvend: "Budget opdateret efter 12 måneders forbrug."

Når brugeren trykker Anvend → lokal state opdaterer `budget`-tal på kategorierne (kopi i `useState` overskriver imports til visning). Vi vedligeholder ikke persistens.

---

## 3) Juster post — fast betaling steget

På `PostView` / `ItemView` (drill-down) tilføjes en ny handling i header-området:

- Knap **"Justér beløb"** ved siden af status-pillen (vises kun på items/poster der har `faste[]`).
- Klik åbner en `Dialog` (shadcn) `AdjustFixedPaymentDialog`:
  - Felter: vælg fast betaling (hvis flere), nyt beløb, "gælder fra".
  - Auto-beregnet: gammel md.-effekt → ny md.-effekt → differens.
  - Knap: **"Justér post"**.

### Efter brugeren har bekræftet — overførselskvittering

Dialog skifter til et bekræftelses-step (ikke en ny dialog, samme `Dialog` med ny content) der viser en sammenkædet info-boks:

> **Husk din månedlige overførsel**
> Din overførsel til budgetkontoen bør gå fra **{gammel} kr** til **{ny} kr** for at dække den nye faste betaling. Husk at opdatere det i din bank.

Under boksen to knapper:

- **"Justér automatisk i banken"** (primær, mint) — åbner et ekstra confirm-step med advarsel:
  > Det vil reducere dit rådighedsbeløb med **{differens} kr/md**. Vil du fortsætte?
  > **Ja, justér** · **Annullér**
- **"Jeg gør det selv"** (sekundær) — lukker, viser toast "Husk at justere overførslen i din bank".

Hele bank-integrationen er ren UI/mock — der trigges kun et `toast.success(...)` ved confirm.

---

## Tekniske noter

- Filer der røres: kun `src/routes/budget.tsx` (alt holdes i én fil, samme stil som resten af siden).
- Nye lokale komponenter i samme fil: `OverviewInsights`, `RebalancePanel`, `AdjustFixedPaymentDialog`.
- Genbrug `Dialog` fra `@/components/ui/dialog`, `Button` fra `@/components/ui/button`, `toast` fra `sonner`.
- Grafer: Recharts (allerede brugt på siden).
- Lokal state for budget-overrides:
  ```ts
  const [budgetOverrides, setBudgetOverrides] = useState<Record<string, number>>({})
  ```
  Helper `effBudget(c)` bruges alle steder vi viser et budget på oversigten/rebalance.
- Ingen ændringer i `/budget-flat`, dashboard, eller delte typer.

---

## Hvad vi IKKE bygger nu

- Ingen ægte bank-integration / Open Banking.
- Ingen persistens (refresh nulstiller justeringer).
- Ingen ændringer i drill-down (`ItemView`s lange detaljevisning) ud over den ene "Justér beløb"-knap.
- Ingen "rådighedsbeløb"-tal på dashboardet — kun advarslens differens vises.
