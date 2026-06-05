import { useState } from "react";
import { ArrowRight, Sparkles, Target } from "@/components/icon";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";
import { kr } from "@/lib/budget-types";
import dreamsBgAsset from "@/assets/dreams-bg.jpg.asset.json";

const dreamsBg = dreamsBgAsset.url;

export type DreamItem = {
  key: string;
  name: string;
  target: number;
  saved: number;
  deadline: string;
  monthly: number;
};

type DreamDeposit = {
  date: string;
  amount: number;
  account: string;
  label: string;
};

type Selection =
  | { kind: "none" }
  | { kind: "dream"; dreamKey: string }
  | { kind: "deposit"; dreamKey: string; index: number };

function buildDeposits(dream: DreamItem): DreamDeposit[] {
  const n = Math.max(1, Math.round(dream.saved / Math.max(1, dream.monthly)));
  const months = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
  const ref = new Date(2026, 2, 1);
  const out: DreamDeposit[] = [];
  let remaining = dream.saved;
  for (let i = 0; i < n; i++) {
    const d = new Date(ref.getFullYear(), ref.getMonth() - i, 1);
    const amt = i === n - 1 ? remaining : dream.monthly;
    remaining -= amt;
    out.push({
      date: `1. ${months[d.getMonth()]} ${d.getFullYear()}`,
      amount: amt,
      account: "Lønkonto",
      label: `Månedlig opsparing · ${dream.name}`,
    });
  }
  return out;
}

export function DreamsMultiWidget({
  dreams,
  fullHeight = false,
  showOverview = true,
  eyebrow = "Mål & drømme · Carousel",
  title = "Forfølg en drøm",
  hero = false,
}: {
  dreams: DreamItem[];
  fullHeight?: boolean;
  showOverview?: boolean;
  eyebrow?: string;
  title?: string;
  hero?: boolean;
}) {
  const [sel, setSel] = useState<Selection>({ kind: "none" });

  const totalSaved = dreams.reduce((a, d) => a + d.saved, 0);
  const totalTarget = dreams.reduce((a, d) => a + d.target, 0);
  const totalMonthly = dreams.reduce((a, d) => a + d.monthly, 0);
  const overallPct =
    totalTarget > 0 ? Math.min(100, Math.round((totalSaved / totalTarget) * 100)) : 0;
  const nextDeadline =
    dreams.length > 0
      ? dreams.reduce((closest, d) => (d.deadline < closest ? d.deadline : closest), dreams[0].deadline)
      : "—";

  const hasSelection = sel.kind !== "none";

  const selectedDream =
    sel.kind === "dream" || sel.kind === "deposit"
      ? dreams.find((d) => d.key === sel.dreamKey) ?? null
      : null;
  const deposits = selectedDream ? buildDeposits(selectedDream) : [];
  const selectedDeposit =
    sel.kind === "deposit" && selectedDream ? deposits[sel.index] ?? null : null;

  function onPrev() {
    if (sel.kind === "deposit") setSel({ kind: "dream", dreamKey: sel.dreamKey });
    else if (sel.kind === "dream") setSel({ kind: "none" });
  }

  const slides: MultiWidgetSlide[] = [];

  if (showOverview) {
    slides.push({
      key: "dreams-hero",
      hideOnNarrow: true,
      wide: true,
      variant: "dark",
      content: (
        <div className="relative h-full overflow-hidden text-cream-50">
          <img
            src={dreamsBg}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-plum-950/85 via-plum-950/55 to-plum-950/30"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-plum-400/15 blur-3xl"
          />

          <div className="relative flex flex-col h-full px-6 sm:px-8 py-7 gap-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-plum-300/90">
                <Sparkles className="h-3.5 w-3.5" />
                Dine drømme
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-cream-50/45">
                {dreams.length} mål
              </div>
            </div>

            <div className="mt-1">
              <div className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2rem,4.2cqw,3.25rem)]">
                Små skridt
                <br />
                mod store ting.
              </div>
              <div className="mt-3 text-sm font-bold text-cream-50/75 max-w-md">
                Du har lagt {kr(totalSaved)} til side mod {kr(totalTarget)} — næste milepæl
                er tættere på end du tror.
              </div>
            </div>

            <div className="mt-auto">
              <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-plum-300/80">
                Samlet opsparet
              </div>
              <div className="font-display font-bold tracking-tight font-numeric tabular text-cream-50 mt-1.5 text-3xl leading-none">
                {kr(totalSaved)}
              </div>
              <div className="mt-3 relative h-2 rounded-full bg-plum-900/60 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-plum-400 to-plum-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold">
                <span className="text-cream-50/45">{overallPct}% af målene</span>
                <span className="text-plum-300/80 font-numeric tabular">{kr(totalMonthly)}/md</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <div className="rounded-2xl border border-plum-800/70 bg-plum-900/40 p-3.5 flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-plum-800/80 flex items-center justify-center text-plum-200 shrink-0">
                    <Target className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">
                      Næste milepæl
                    </div>
                    <div className="font-display font-bold tabular font-numeric text-lg leading-tight text-cream-50 truncate">
                      {nextDeadline}
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-plum-800/70 bg-plum-900/40 p-3.5 flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-plum-800/80 flex items-center justify-center text-plum-200 shrink-0">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-cream-50/55">
                      Mangler
                    </div>
                    <div className="font-display font-bold tabular font-numeric text-lg leading-tight text-cream-50">
                      {kr(Math.max(0, totalTarget - totalSaved))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    });
  }

  slides.push({
    key: "dreams-list",
    tabTitle: "Drømme",
    content: (
      <>
        {dreams.map((d) => {
          const pct = d.target > 0 ? Math.min(100, Math.round((d.saved / d.target) * 100)) : 0;
          const remaining = Math.max(d.target - d.saved, 0);
          const isActive = selectedDream?.key === d.key;
          const dim = hasSelection && !isActive;
          const stateClass = !hasSelection
            ? "bg-transparent hover:bg-cream-50"
            : isActive
              ? "bg-plum-100/70 hover:bg-plum-100"
              : "bg-transparent opacity-40 hover:opacity-100 hover:bg-cream-50";
          const radiusClass = isActive ? "rounded-sm" : "rounded-2xl";
          return (
            <button
              key={d.key}
              onClick={() =>
                setSel((cur) =>
                  cur.kind !== "none" && cur.dreamKey === d.key
                    ? { kind: "none" }
                    : { kind: "dream", dreamKey: d.key },
                )
              }
              aria-current={isActive ? "true" : undefined}
              className={`relative w-[calc(100%-1rem)] mx-2 my-1 text-left px-4 sm:px-5 py-3 ${radiusClass} hover:rounded-sm transition-all duration-200 group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-plum-500 focus-visible:ring-inset ${stateClass}`}
            >
              <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-plum-950">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-bold text-plum-950 truncate text-[15px]">{d.name}</span>
                  <span className="ml-auto shrink-0 font-numeric font-bold tabular text-[15px] text-plum-950">
                    {kr(d.saved)}
                  </span>
                </div>
                <div className="mt-1.5 relative h-2 rounded-full bg-cream-200 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-plum-500 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-1 text-[11px] font-bold font-numeric tabular truncate">
                  <span className="text-plum-950/50">{pct}% · </span>
                  <span className="text-plum-700">{kr(remaining)} tilbage</span>
                  <span className="text-plum-950/50">{` · ${d.deadline}`}</span>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 transition-colors shrink-0 ${
                  isActive ? "text-plum-950" : "text-plum-950/30 group-hover:text-plum-950"
                }`}
              />
              {void dim}
            </button>
          );
        })}
      </>
    ),
  });

  if (selectedDream) {
    const pct =
      selectedDream.target > 0
        ? Math.min(100, Math.round((selectedDream.saved / selectedDream.target) * 100))
        : 0;
    slides.push({
      key: `dream-${selectedDream.key}`,
      wide: true,
      tabTitle: selectedDream.name,
      onBack: () => setSel({ kind: "none" }),
      content: (
        <>
          <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-cream-100">
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-display text-xl font-bold tracking-tight text-plum-950">
                {selectedDream.name}
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-plum-950/50">
                {selectedDream.deadline}
              </div>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-numeric tabular font-bold text-2xl text-plum-950">
                {kr(selectedDream.saved)}
              </span>
              <span className="text-[12px] font-bold text-plum-950/55 font-numeric tabular">
                af {kr(selectedDream.target)}
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-cream-200 overflow-hidden">
              <div
                className="h-full bg-plum-500 rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] font-bold font-numeric tabular text-plum-700">
              {kr(selectedDream.monthly)}/md · {pct}% sparet op
            </div>
          </div>
          <ul className="divide-y divide-cream-100">
            {deposits.map((dep, i) => {
              const active = sel.kind === "deposit" && sel.index === i;
              return (
                <li key={i}>
                  <button
                    onClick={() =>
                      setSel((cur) =>
                        cur.kind === "deposit" && cur.index === i
                          ? { kind: "dream", dreamKey: selectedDream.key }
                          : { kind: "deposit", dreamKey: selectedDream.key, index: i },
                      )
                    }
                    className={`w-full text-left px-5 sm:px-6 py-3.5 flex items-center gap-3 transition-colors ${
                      active ? "bg-plum-100/70" : "hover:bg-cream-50"
                    }`}
                  >
                    <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-plum-700">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-plum-950 truncate">{dep.label}</div>
                      <div className="text-[11px] font-bold text-plum-950/50 font-numeric tabular">
                        {dep.date} · {dep.account}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-numeric tabular font-bold text-plum-950 text-sm">
                        {kr(dep.amount)}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ),
    });
  }

  if (selectedDeposit && selectedDream) {
    slides.push({
      key: `dream-deposit-${sel.kind === "deposit" ? sel.index : 0}`,
      tabTitle: "Indbetaling",
      onBack: () => setSel({ kind: "dream", dreamKey: selectedDream.key }),
      content: (
        <div className="px-5 sm:px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="font-display text-2xl font-bold tracking-tight">
              {selectedDream.name}
            </div>
            <div className="text-xs font-bold text-plum-950/50 font-numeric tabular">
              {selectedDeposit.date}
            </div>
          </div>
          <div className="text-xs text-plum-950/55 font-bold mt-1">
            Overført fra {selectedDeposit.account}
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs py-1">
              <span className="text-plum-950/80 font-bold truncate">{selectedDeposit.label}</span>
              <span className="font-numeric tabular font-bold text-plum-950 shrink-0">
                {kr(selectedDeposit.amount)}
              </span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-cream-200 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-plum-950/50 font-bold">
              I alt
            </span>
            <span className="font-numeric tabular font-bold text-2xl text-plum-950">
              {kr(selectedDeposit.amount)}
            </span>
          </div>
        </div>
      ),
    });
  }

  const mobileHeader = showOverview ? (
    <div className="relative overflow-hidden text-cream-50 bg-plum-950">
      <img
        src={dreamsBg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-plum-950/90 via-plum-950/70 to-plum-900/60"
      />
      <div className="relative px-5 py-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-plum-300/90">
            <Sparkles className="h-3.5 w-3.5" />
            Dine drømme
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-cream-50/45">
            {dreams.length} mål
          </div>
        </div>
        <div className="font-display font-bold tracking-tight leading-[0.95] text-2xl">
          Små skridt mod store ting.
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display font-bold tracking-tight font-numeric tabular text-cream-50 text-2xl leading-none">
              {kr(totalSaved)}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-plum-300/80 font-numeric tabular">
              {kr(totalMonthly)}/md
            </span>
          </div>
          <div className="mt-2 relative h-1.5 rounded-full bg-plum-900/60 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-plum-400 to-plum-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold">
            <span className="text-cream-50/45">{overallPct}% af {kr(totalTarget)}</span>
            <span className="text-plum-300/80 font-numeric tabular">
              Næste: {nextDeadline}
            </span>
          </div>
        </div>
      </div>
    </div>
  ) : undefined;

  return (
    <MultiWidget
      eyebrow={eyebrow}
      title={title}
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
      fullHeight={fullHeight}
      showOverview={showOverview}
      hero={hero}
      heroBg="bg-plum-900"
      mobileHeader={mobileHeader}
    />
  );
}
