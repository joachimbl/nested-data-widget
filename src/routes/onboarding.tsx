import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coffee,
  Pizza,
  Milk,
  Croissant,
  ShoppingBag,
  Home,
  Car,
  CreditCard,
  Utensils,
  PiggyBank,
  Target,
  Sparkles,
  Plus,
} from "@/components/icon";
import myntrLogo from "@/assets/myntr-wordmark.svg";
import { AppSidebar } from "@/components/app-sidebar";
import { AppBottomNav } from "@/components/app-bottom-nav";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Kom i gang — Myntr" },
      {
        name: "description",
        content:
          "Sæt din økonomi op på under 60 sekunder. Vælg dine kategorier, dine drømme og dit opsparingsmål.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Onboarding,
});

// ---------- Choice data ----------

type Choice = { id: string; label: string; icon?: any; emoji?: string; hint?: string };

const CATEGORIES: Choice[] = [
  { id: "groceries", label: "Dagligvarer", icon: ShoppingBag, emoji: "🛒" },
  { id: "rent", label: "Bolig & husleje", icon: Home, emoji: "🏠" },
  { id: "transport", label: "Transport", icon: Car, emoji: "🚲" },
  { id: "takeaway", label: "Take-away", icon: Utensils, emoji: "🥡" },
  { id: "coffee", label: "Kaffe ude", icon: Coffee, emoji: "☕" },
  { id: "subs", label: "Abonnementer", icon: CreditCard, emoji: "📺" },
  { id: "bakery", label: "Bager", icon: Croissant, emoji: "🥐" },
  { id: "pizza", label: "Pizza & fastfood", icon: Pizza, emoji: "🍕" },
  { id: "health", label: "Sundhed & træning", icon: Milk, emoji: "🥛" },
];

const HABITS: Choice[] = [
  { id: "coffee", label: "Kaffe ude", emoji: "☕", hint: "fx 612 kr/md" },
  { id: "pizza", label: "Pizza & take-away", emoji: "🍕", hint: "fx 1.320 kr/md" },
  { id: "bakery", label: "Bagerturen", emoji: "🥐", hint: "fx 410 kr/md" },
  { id: "skyr", label: "Skyr & sundhed", emoji: "🥛", hint: "fx 28 bægre/md" },
  { id: "subs", label: "Streaming", emoji: "📺", hint: "fx 5 abonnementer" },
  { id: "snacks", label: "Slik & snacks", emoji: "🍫" },
  { id: "bars", label: "Cocktailer & bar", emoji: "🍸" },
  { id: "clothes", label: "Tøj & sko", emoji: "👟" },
];

const DREAMS: Choice[] = [
  { id: "berlin", label: "Weekendtur til Berlin", emoji: "🇩🇪", hint: "~4.500 kr" },
  { id: "thailand", label: "3 uger i Thailand", emoji: "🏝️", hint: "~22.000 kr" },
  { id: "buffer", label: "Buffer på 3 måneders løn", emoji: "🛟", hint: "Tryghed" },
  { id: "house", label: "Udbetaling til lejlighed", emoji: "🏡", hint: "~250.000 kr" },
  { id: "wedding", label: "Bryllup", emoji: "💍", hint: "~80.000 kr" },
  { id: "car", label: "Ny brugt bil", emoji: "🚗", hint: "~120.000 kr" },
  { id: "festival", label: "Festivalsommer", emoji: "🎶", hint: "~6.000 kr" },
  { id: "course", label: "Kursus eller efteruddannelse", emoji: "🎓", hint: "~15.000 kr" },
  { id: "ski", label: "Skiferie", emoji: "⛷️", hint: "~12.000 kr" },
  { id: "invest", label: "Komme i gang med at investere", emoji: "📈" },
  { id: "wedding-gift", label: "Gave til en der betyder noget", emoji: "🎁" },
  { id: "free", label: "Bare mere ro i maven", emoji: "🧘" },
];

const SAVE_AMOUNTS = [
  { id: "low", label: "500 kr", v: 500 },
  { id: "mid", label: "1.500 kr", v: 1500 },
  { id: "high", label: "3.000 kr", v: 3000 },
  { id: "max", label: "5.000+ kr", v: 5000 },
];

const PERSONAS: Choice[] = [
  { id: "saver", label: "Jeg vil spare op", emoji: "🐷" },
  { id: "overview", label: "Jeg vil have overblik", emoji: "🔭" },
  { id: "habits", label: "Jeg vil ændre vaner", emoji: "🌱" },
  { id: "couple", label: "Vi deler økonomi", emoji: "💞" },
];

// ---------- Component ----------

type State = {
  persona: string[];
  categories: string[];
  habits: string[];
  dreams: string[];
  amount: number | null;
};

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [state, setState] = useState<State>({
    persona: [],
    categories: [],
    habits: ["coffee"],
    dreams: [],
    amount: 1500,
  });

  const steps = useMemo(
    () => [
      {
        key: "persona",
        eyebrow: "1 af 5",
        title: "Hvad bringer dig hertil?",
        sub: "Vælg det der passer bedst — du kan vælge flere.",
        body: (
          <ChoiceGrid
            choices={PERSONAS}
            selected={state.persona}
            onToggle={(id) => toggle("persona", id)}
            cols={2}
          />
        ),
        canContinue: state.persona.length > 0,
      },
      {
        key: "categories",
        eyebrow: "2 af 5",
        title: "Hvor går dine penge typisk hen?",
        sub: "Vælg de kategorier vi skal følge for dig. Du kan altid ændre det senere.",
        body: (
          <ChoiceGrid
            choices={CATEGORIES}
            selected={state.categories}
            onToggle={(id) => toggle("categories", id)}
            cols={3}
          />
        ),
        canContinue: state.categories.length >= 2,
      },
      {
        key: "habits",
        eyebrow: "3 af 5",
        title: "Er der vaner du gerne vil have øje på?",
        sub: "Vi laver en lille graf for hver — og siger til hvis forbruget stiger.",
        body: (
          <ChoiceGrid
            choices={HABITS}
            selected={state.habits}
            onToggle={(id) => toggle("habits", id)}
            cols={2}
            showHint
          />
        ),
        canContinue: true,
      },
      {
        key: "dreams",
        eyebrow: "4 af 5",
        title: "Hvad drømmer du om?",
        sub: "Vælg op til 3 — vi laver en opsparingsplan til hver.",
        body: (
          <ChoiceGrid
            choices={DREAMS}
            selected={state.dreams}
            onToggle={(id) => {
              if (state.dreams.includes(id)) toggle("dreams", id);
              else if (state.dreams.length < 3) toggle("dreams", id);
            }}
            cols={2}
            showHint
          />
        ),
        canContinue: state.dreams.length > 0,
      },
      {
        key: "amount",
        eyebrow: "5 af 5",
        title: "Hvor meget kan du afsætte om måneden?",
        sub: "Vi flytter beløbet automatisk når lønnen lander. Du kan justere når som helst.",
        body: (
          <div className="grid grid-cols-2 gap-3">
            {SAVE_AMOUNTS.map((a) => {
              const active = state.amount === a.v;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setState((s) => ({ ...s, amount: a.v }))}
                  className={`rounded-2xl border-2 px-5 py-6 text-left transition-all ${
                    active
                      ? "border-mint-500 bg-mint-50"
                      : "border-border bg-card hover:border-mint-300"
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-widest font-bold text-mint-700">
                    Pr. måned
                  </div>
                  <div className="font-sans font-bold text-3xl tabular-nums mt-1">{a.label}</div>
                  <div className="text-xs text-muted-foreground mt-1 tabular-nums">
                    {(a.v * 12).toLocaleString("da-DK")} kr på et år
                  </div>
                </button>
              );
            })}
          </div>
        ),
        canContinue: state.amount !== null,
      },
    ],
    [state],
  );

  const total = steps.length;
  const current = steps[step];
  const progress = ((step + 1) / total) * 100;

  function toggle(key: keyof State, id: string) {
    setState((s) => {
      const arr = s[key] as string[];
      const next = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
      return { ...s, [key]: next };
    });
  }

  function finish() {
    try {
      localStorage.setItem("myntr.onboarding", JSON.stringify(state));
    } catch {
      /* ignore */
    }
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-screen flex bg-cream-100 text-foreground">
      <AppSidebar />
      <div className="flex-1 min-w-0 flex flex-col pb-16 md:pb-0">
      {/* Top chrome */}
      <header className="px-4 sm:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center text-mint-950">
          <img src={myntrLogo} alt="Myntr" className="h-7 w-auto object-contain" />
        </Link>
        <Link
          to="/dashboard"
          className="text-xs sm:text-sm font-semibold text-mint-700 hover:text-mint-800"
        >
          Spring over
        </Link>
      </header>

      {/* Progress */}
      <div className="px-4 sm:px-8">
        <div className="h-1.5 w-full rounded-full bg-cream-200 overflow-hidden">
          <motion.div
            className="h-full bg-mint-500"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Step */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-8 py-8 sm:py-12 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex-1 flex flex-col"
          >
            <div className="text-xs uppercase tracking-widest font-bold text-mint-700">
              {current.eyebrow}
            </div>
            <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight mt-2 leading-[1.05]">
              {current.title}
            </h1>
            <p className="text-base text-muted-foreground mt-3">{current.sub}</p>

            <div className="mt-7">{current.body}</div>

            {current.key === "dreams" && (
              <p className="text-xs text-muted-foreground mt-3">
                Valgt {state.dreams.length}/3
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer nav */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-sm font-semibold text-mint-950/80 disabled:opacity-40 disabled:cursor-not-allowed hover:text-mint-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Tilbage
          </button>

          {step < total - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
              disabled={!current.canContinue}
              className="inline-flex items-center gap-2 rounded-full bg-mint-500 text-mint-950 px-6 py-3 text-sm font-bold hover:bg-mint-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Fortsæt <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={finish}
              disabled={!current.canContinue}
              className="inline-flex items-center gap-2 rounded-full bg-mint-950 text-mint-100 px-6 py-3 text-sm font-bold hover:bg-mint-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Sparkles className="h-4 w-4" /> Byg mit dashboard
            </button>
          )}
        </div>

        {/* Step dots */}
        <div className="mt-6 flex justify-center gap-1.5">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Gå til trin ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === step ? "w-6 bg-mint-500" : "w-1.5 bg-cream-300 hover:bg-cream-500"
              }`}
            />
          ))}
        </div>
      </main>
      </div>
      <AppBottomNav />
    </div>
  );
}

function ChoiceGrid({
  choices,
  selected,
  onToggle,
  cols = 3,
  showHint = false,
}: {
  choices: Choice[];
  selected: string[];
  onToggle: (id: string) => void;
  cols?: 2 | 3;
  showHint?: boolean;
}) {
  const grid =
    cols === 3
      ? "grid grid-cols-2 sm:grid-cols-3 gap-2.5"
      : "grid grid-cols-1 sm:grid-cols-2 gap-2.5";
  return (
    <div className={grid}>
      {choices.map((c) => {
        const active = selected.includes(c.id);
        const Icon = c.icon;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onToggle(c.id)}
            aria-pressed={active}
            className={`group relative rounded-2xl border-2 px-4 py-3.5 text-left transition-all ${
              active
                ? "border-mint-500 bg-mint-50"
                : "border-border bg-card hover:border-mint-300 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-start gap-2.5">
              <span className="text-xl leading-none mt-0.5" aria-hidden>
                {c.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm leading-tight">{c.label}</div>
                {showHint && c.hint && (
                  <div className="text-[11px] text-muted-foreground tabular-nums mt-0.5">
                    {c.hint}
                  </div>
                )}
              </div>
              <span
                className={`flex-shrink-0 h-5 w-5 rounded-full grid place-items-center border-2 transition-colors ${
                  active
                    ? "border-mint-500 bg-mint-500 text-mint-950"
                    : "border-cream-300 text-transparent group-hover:border-mint-300"
                }`}
                aria-hidden
              >
                {active ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3 text-cream-500" />}
              </span>
            </div>
            {Icon && (
              <Icon className="absolute -bottom-2 -right-2 h-10 w-10 text-mint-950/5 pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
}
