import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";
import { Sparkles, Plus, Trash2, ArrowLeft, Target } from "@/components/icon";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { kr } from "@/routes/dashboard";

export const Route = createFileRoute("/dreams")({
  head: () => ({
    meta: [
      { title: "Drømme & mål — Myntr" },
      { name: "description", content: "Administrer dine drømme og opsparingsmål." },
    ],
  }),
  component: DreamsPage,
});

type Dream = {
  id: string;
  name: string;
  emoji: string;
  current: number;
  goal: number;
  monthly: number;
  deadline: string;
  color: string;
};

const INITIAL: Dream[] = [
  { id: "kroatien", name: "Ferie til Kroatien", emoji: "🏖️", current: 8200, goal: 18000, monthly: 1500, deadline: "Jul 2026", color: "bg-mint-500" },
  { id: "buffer", name: "Buffer-konto", emoji: "🛟", current: 24000, goal: 40000, monthly: 2000, deadline: "Løbende", color: "bg-iris-500" },
  { id: "cykel", name: "Ny cykel", emoji: "🚲", current: 2800, goal: 7500, monthly: 600, deadline: "Sep 2026", color: "bg-sun-400" },
];

function DreamsPage() {
  const [dreams, setDreams] = useState<Dream[]>(INITIAL);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", emoji: "🎯", goal: "", monthly: "", deadline: "" });

  const totalMonthly = dreams.reduce((a, d) => a + d.monthly, 0);
  const totalGoal = dreams.reduce((a, d) => a + d.goal, 0);
  const totalCurrent = dreams.reduce((a, d) => a + d.current, 0);

  function addDream() {
    const g = Number(draft.goal);
    const m = Number(draft.monthly);
    if (!draft.name.trim() || !Number.isFinite(g) || g <= 0) return;
    setDreams((xs) => [
      ...xs,
      {
        id: `d-${Date.now()}`,
        name: draft.name.trim(),
        emoji: draft.emoji || "🎯",
        current: 0,
        goal: g,
        monthly: Number.isFinite(m) && m > 0 ? m : 0,
        deadline: draft.deadline.trim() || "Løbende",
        color: "bg-mint-500",
      },
    ]);
    setDraft({ name: "", emoji: "🎯", goal: "", monthly: "", deadline: "" });
    setOpen(false);
  }

  function remove(id: string) {
    setDreams((xs) => xs.filter((d) => d.id !== id));
  }

  function update(id: string, patch: Partial<Dream>) {
    setDreams((xs) => xs.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  }

  return (
    <div className="min-h-screen bg-cream-50 text-mint-950 flex">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        <main className="mx-auto max-w-5xl px-6 py-10 pb-24 md:pb-10 space-y-8">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-mint-950/60 hover:text-mint-950 mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Tilbage til dashboard
            </Link>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-mint-950/50 font-bold">
                  Drømme & mål
                </div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 tracking-tight">
                  Administrer dine drømme
                </h1>
                <p className="text-sm text-mint-950/60 font-bold mt-2 max-w-xl">
                  Hold styr på opsparingsmål, justér månedlig opsparing og se hvornår du er i mål.
                </p>
              </div>
              <Button
                onClick={() => setOpen(true)}
                className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2"
              >
                <Plus className="h-4 w-4" /> Ny drøm
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Stat label="I gang" value={`${dreams.length}`} />
            <Stat label="Opsparet i alt" value={kr(totalCurrent)} />
            <Stat label="Pr. måned" value={`${kr(totalMonthly)}/md`} />
          </div>

          <div className="grid gap-4">
            {dreams.map((d) => {
              const pct = Math.min(100, Math.round((d.current / d.goal) * 100));
              const remaining = Math.max(0, d.goal - d.current);
              const monthsLeft = d.monthly > 0 ? Math.ceil(remaining / d.monthly) : null;
              return (
                <div
                  key={d.id}
                  className="rounded-3xl bg-white border border-cream-200 p-5 sm:p-6 shadow-[0_8px_30px_-12px_rgba(2,44,34,0.10)]"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-cream-100 grid place-items-center text-2xl shrink-0">
                        {d.emoji}
                      </div>
                      <div>
                        <div className="font-display font-bold text-xl">{d.name}</div>
                        <div className="text-xs text-mint-950/60 font-bold mt-0.5">
                          {pct}% sparet op · {d.deadline}
                          {monthsLeft != null && ` · ${monthsLeft} md tilbage`}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => remove(d.id)}
                      className="h-9 w-9 rounded-full grid place-items-center text-mint-950/40 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      aria-label="Slet"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 h-2 rounded-full bg-cream-100 overflow-hidden">
                    <div className={`h-full ${d.color}`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold font-numeric tabular text-mint-950/60 mt-1.5">
                    <span>{kr(d.current)} sparet</span>
                    <span>Mål: {kr(d.goal)}</span>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 mt-5">
                    <Field
                      label="Mål"
                      value={d.goal}
                      onChange={(v) => update(d.id, { goal: v })}
                      suffix="kr"
                    />
                    <Field
                      label="Opsparet"
                      value={d.current}
                      onChange={(v) => update(d.id, { current: v })}
                      suffix="kr"
                    />
                    <Field
                      label="Pr. måned"
                      value={d.monthly}
                      onChange={(v) => update(d.id, { monthly: v })}
                      suffix="kr/md"
                    />
                  </div>
                </div>
              );
            })}

            {dreams.length === 0 && (
              <div className="rounded-3xl border-2 border-dashed border-cream-300 p-12 text-center">
                <Target className="h-10 w-10 text-mint-950/30 mx-auto mb-3" />
                <div className="font-display font-bold text-xl">Ingen drømme endnu</div>
                <p className="text-sm text-mint-950/60 mt-1 mb-4">Tilføj din første drøm og sæt et mål.</p>
                <Button
                  onClick={() => setOpen(true)}
                  className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2"
                >
                  <Plus className="h-4 w-4" /> Ny drøm
                </Button>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-mint-950 text-cream-50 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-sun-300" />
              <div className="text-xs font-bold uppercase tracking-wider text-cream-50/60">
                I alt
              </div>
            </div>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <div className="text-sm font-bold text-cream-50/70">
                  {dreams.length} drømme · {kr(totalCurrent)} af {kr(totalGoal)} sparet op
                </div>
              </div>
              <div className="font-display text-3xl font-bold font-numeric tabular">
                {kr(totalMonthly)}<span className="text-cream-50/50 text-base">/md</span>
              </div>
            </div>
          </div>
        </main>
      </div>
      <AppBottomNav />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Ny drøm</DialogTitle>
            <DialogDescription>Hvad sparer du op til?</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="flex gap-3">
              <div className="w-20">
                <Label>Emoji</Label>
                <input
                  value={draft.emoji}
                  onChange={(e) => setDraft({ ...draft, emoji: e.target.value })}
                  className="w-full text-center text-2xl rounded-xl border border-cream-300 bg-white px-3 py-2"
                  maxLength={2}
                />
              </div>
              <div className="flex-1">
                <Label>Navn</Label>
                <input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="Fx Ferie til Japan"
                  className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Mål (kr)</Label>
                <input
                  value={draft.goal}
                  onChange={(e) => setDraft({ ...draft, goal: e.target.value })}
                  type="number"
                  className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm font-bold font-numeric tabular"
                />
              </div>
              <div>
                <Label>Pr. måned</Label>
                <input
                  value={draft.monthly}
                  onChange={(e) => setDraft({ ...draft, monthly: e.target.value })}
                  type="number"
                  className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm font-bold font-numeric tabular"
                />
              </div>
            </div>
            <div>
              <Label>Deadline</Label>
              <input
                value={draft.deadline}
                onChange={(e) => setDraft({ ...draft, deadline: e.target.value })}
                placeholder="Fx Jul 2027 eller Løbende"
                className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm font-bold"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)} className="rounded-full font-bold">
              Annuller
            </Button>
            <Button
              onClick={addDream}
              className="bg-mint-950 hover:bg-mint-800 text-cream-50 rounded-full font-bold gap-2"
            >
              <Plus className="h-4 w-4" /> Tilføj drøm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white border border-cream-200 p-4">
      <div className="text-[10px] uppercase tracking-widest text-mint-950/60 font-bold">{label}</div>
      <div className="font-display font-bold text-2xl font-numeric tabular mt-1">{value}</div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-[10px] font-bold text-mint-950/60 uppercase tracking-wider block mb-1">
      {children}
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
}) {
  return (
    <div className="rounded-2xl bg-cream-50 border border-cream-200 px-3 py-2">
      <div className="text-[10px] uppercase tracking-widest text-mint-950/60 font-bold">{label}</div>
      <div className="flex items-baseline gap-1.5 mt-0.5">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full bg-transparent font-display font-bold text-lg font-numeric tabular outline-none focus:ring-2 focus:ring-mint-400 rounded"
        />
        {suffix && <span className="text-xs text-mint-950/50 font-bold shrink-0">{suffix}</span>}
      </div>
    </div>
  );
}
