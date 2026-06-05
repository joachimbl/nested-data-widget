import { useState } from "react";
import { ArrowRight, Sparkles, Check, Flame, Target } from "@/components/icon";
import { MultiWidget, type MultiWidgetSlide } from "@/components/multi-widget";

type Album = {
  key: string;
  artist: string;
  title: string;
  year: number;
  vibe: string;
  tracks: { name: string; duration: string }[];
};

const ALBUMS: Album[] = [
  {
    key: "blonde",
    artist: "Frank Ocean",
    title: "Blonde",
    year: 2016,
    vibe: "drøm",
    tracks: [
      { name: "Nikes", duration: "5:14" },
      { name: "Ivy", duration: "4:09" },
      { name: "Pink + White", duration: "3:04" },
      { name: "Self Control", duration: "4:09" },
    ],
  },
  {
    key: "currents",
    artist: "Tame Impala",
    title: "Currents",
    year: 2015,
    vibe: "psyk",
    tracks: [
      { name: "Let It Happen", duration: "7:47" },
      { name: "The Less I Know", duration: "3:36" },
      { name: "Eventually", duration: "5:19" },
    ],
  },
  {
    key: "igor",
    artist: "Tyler, The Creator",
    title: "IGOR",
    year: 2019,
    vibe: "soul",
    tracks: [
      { name: "EARFQUAKE", duration: "2:50" },
      { name: "I THINK", duration: "3:08" },
      { name: "RUNNING OUT OF TIME", duration: "3:25" },
    ],
  },
  {
    key: "circles",
    artist: "Mac Miller",
    title: "Circles",
    year: 2020,
    vibe: "stille",
    tracks: [
      { name: "Circles", duration: "2:52" },
      { name: "Good News", duration: "5:42" },
      { name: "Blue World", duration: "3:25" },
    ],
  },
];

type Sel =
  | { kind: "none" }
  | { kind: "album"; key: string }
  | { kind: "track"; albumKey: string; index: number };

export function AlbumsMultiWidget() {
  const [sel, setSel] = useState<Sel>({ kind: "none" });
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const hasSelection = sel.kind !== "none";
  function onPrev() {
    if (sel.kind === "track") setSel({ kind: "album", key: sel.albumKey });
    else if (sel.kind === "album") setSel({ kind: "none" });
  }

  const album =
    sel.kind === "album" || sel.kind === "track"
      ? ALBUMS.find((a) => a.key === (sel.kind === "album" ? sel.key : sel.albumKey)) ?? null
      : null;
  const track = sel.kind === "track" && album ? album.tracks[sel.index] : null;

  const slides: MultiWidgetSlide[] = [];

  slides.push({
    key: "albums-hero",
    hideOnNarrow: true,
    wide: true,
    variant: "dark",
    content: (
      <div className="relative h-full overflow-hidden text-cream-50 bg-gradient-to-br from-[#2a1a3a] via-[#3a1d4a] to-[#1d1230]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl"
        />
        <div className="relative flex flex-col h-full px-6 sm:px-8 py-7 gap-6">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-fuchsia-200/80">
            <Sparkles className="h-3.5 w-3.5" />
            Lyttebibliotek
          </div>
          <div>
            <div className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2rem,4.2cqw,3.25rem)]">
              Albums der
              <br /> tåler genhør.
            </div>
            <div className="mt-3 text-sm font-bold text-cream-50/75 max-w-md">
              Plukke et album, dyk ned i tracklisten — og marker dine
              favoritter.
            </div>
          </div>
          <div className="mt-auto text-[11px] uppercase tracking-[0.2em] font-bold text-cream-50/55 font-numeric tabular">
            {ALBUMS.length} albums · {ALBUMS.reduce((n, a) => n + a.tracks.length, 0)} tracks
          </div>
        </div>
      </div>
    ),
  });

  slides.push({
    key: "albums-list",
    tabTitle: "Albums",
    content: (
      <>
        {ALBUMS.map((a) => {
          const isActive = album?.key === a.key;
          const stateClass = !hasSelection
            ? "bg-transparent hover:bg-cream-50"
            : isActive
              ? "bg-fuchsia-100/70 hover:bg-fuchsia-100"
              : "bg-transparent opacity-40 hover:opacity-100 hover:bg-cream-50";
          const radius = isActive ? "rounded-sm" : "rounded-2xl";
          return (
            <button
              key={a.key}
              onClick={() =>
                setSel((cur) =>
                  cur.kind !== "none" &&
                  (cur.kind === "album" ? cur.key : cur.albumKey) === a.key
                    ? { kind: "none" }
                    : { kind: "album", key: a.key },
                )
              }
              className={`relative w-[calc(100%-1rem)] mx-2 my-1 text-left px-4 sm:px-5 py-3 ${radius} hover:rounded-sm transition-all duration-200 group flex items-center gap-3 outline-none ${stateClass}`}
            >
              <div className="shrink-0 h-10 w-10 rounded-md bg-gradient-to-br from-fuchsia-400 to-indigo-600 flex items-center justify-center text-cream-50 font-display font-bold">
                {a.title.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-mint-950 truncate text-[15px]">{a.title}</div>
                <div className="text-[11px] font-bold text-mint-950/55 truncate">
                  {a.artist} · {a.year} · {a.vibe}
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 transition-colors shrink-0 ${
                  isActive ? "text-mint-950" : "text-mint-950/30 group-hover:text-mint-950"
                }`}
              />
            </button>
          );
        })}
      </>
    ),
  });

  if (album) {
    slides.push({
      key: `tracks-${album.key}`,
      wide: true,
      tabTitle: album.title,
      onBack: () => setSel({ kind: "none" }),
      content: (
        <>
          <div className="px-5 pt-5 pb-4 border-b border-cream-100">
            <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
              {album.artist} · {album.year}
            </div>
            <div className="font-display text-xl font-bold tracking-tight text-mint-950 mt-0.5">
              {album.title}
            </div>
          </div>
          <ul className="divide-y divide-cream-100">
            {album.tracks.map((t, i) => {
              const active = sel.kind === "track" && sel.index === i;
              const id = `${album.key}:${i}`;
              const isLiked = !!liked[id];
              return (
                <li key={i}>
                  <button
                    onClick={() =>
                      setSel((cur) =>
                        cur.kind === "track" && cur.index === i
                          ? { kind: "album", key: album.key }
                          : { kind: "track", albumKey: album.key, index: i },
                      )
                    }
                    className={`w-full text-left px-5 py-3 flex items-center gap-3 transition-colors ${
                      active ? "bg-fuchsia-100/70" : "hover:bg-cream-50"
                    }`}
                  >
                    <span className="font-numeric tabular text-xs font-bold text-mint-950/50 w-5 text-right shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-mint-950 truncate">{t.name}</div>
                    </div>
                    {isLiked && (
                      <Sparkles className="h-3.5 w-3.5 text-fuchsia-500 shrink-0" />
                    )}
                    <span className="font-numeric tabular text-xs font-bold text-mint-950/55 shrink-0">
                      {t.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ),
    });
  }

  if (track && album) {
    const id = `${album.key}:${sel.kind === "track" ? sel.index : 0}`;
    const isLiked = !!liked[id];
    slides.push({
      key: `track-${id}`,
      tabTitle: "Track",
      onBack: () => setSel({ kind: "album", key: album.key }),
      content: (
        <div className="px-5 py-5 flex flex-col h-full">
          <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
            {album.title}
          </div>
          <div className="font-display text-2xl font-bold tracking-tight text-mint-950 mt-1">
            {track.name}
          </div>
          <div className="text-sm font-bold text-mint-950/60 mt-0.5">{album.artist}</div>
          <div className="mt-5 h-1.5 rounded-full bg-cream-200 overflow-hidden">
            <div className="h-full w-1/3 bg-fuchsia-500 rounded-full" />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold font-numeric tabular text-mint-950/55">
            <span>1:08</span>
            <span>{track.duration}</span>
          </div>
          <div className="mt-auto pt-5 flex items-center gap-2">
            <button
              onClick={() => setLiked((l) => ({ ...l, [id]: !l[id] }))}
              className={`flex-1 text-center text-sm font-bold py-2.5 rounded-full border transition-colors ${
                isLiked
                  ? "bg-fuchsia-500 text-cream-50 border-fuchsia-500"
                  : "bg-transparent text-mint-950 border-cream-300 hover:border-mint-950/40"
              }`}
            >
              {isLiked ? "Liked" : "Like"}
            </button>
          </div>
        </div>
      ),
    });
  }

  const mobileHeader = (
    <div className="relative overflow-hidden text-cream-50 bg-gradient-to-br from-[#2a1a3a] via-[#3a1d4a] to-[#1d1230]">
      <div className="relative px-5 py-5 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-fuchsia-200/80">
          <Sparkles className="h-3.5 w-3.5" />
          Lyttebibliotek
        </div>
        <div className="font-display font-bold tracking-tight leading-[0.95] text-2xl">
          Albums der tåler genhør.
        </div>
        <div className="text-[12px] font-bold text-cream-50/70 font-numeric tabular">
          {ALBUMS.length} albums · {ALBUMS.reduce((n, a) => n + a.tracks.length, 0)} tracks
        </div>
      </div>
    </div>
  );

  return (
    <MultiWidget
      eyebrow="Musik · Carousel"
      title="Lyt nu"
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
      mobileHeader={mobileHeader}
    />
  );
}

// ---------------------------------------------------------------------------
// Workouts widget — program → øvelser → timer / sæt
// ---------------------------------------------------------------------------

type Workout = {
  key: string;
  name: string;
  focus: string;
  duration: string;
  level: string;
  exercises: { name: string; sets: string; rest: string }[];
};

const WORKOUTS: Workout[] = [
  {
    key: "push",
    name: "Push day",
    focus: "Bryst · skulder · triceps",
    duration: "55 min",
    level: "Mellem",
    exercises: [
      { name: "Bænkpres", sets: "4 × 6", rest: "2 min" },
      { name: "Skulderpres", sets: "3 × 8", rest: "90 sek" },
      { name: "Dips", sets: "3 × AMRAP", rest: "60 sek" },
      { name: "Lateral raises", sets: "3 × 12", rest: "45 sek" },
    ],
  },
  {
    key: "pull",
    name: "Pull day",
    focus: "Ryg · biceps",
    duration: "50 min",
    level: "Mellem",
    exercises: [
      { name: "Dødløft", sets: "4 × 5", rest: "3 min" },
      { name: "Pullups", sets: "4 × 8", rest: "2 min" },
      { name: "Row", sets: "3 × 10", rest: "90 sek" },
    ],
  },
  {
    key: "legs",
    name: "Legs",
    focus: "Quads · baglår · core",
    duration: "60 min",
    level: "Hård",
    exercises: [
      { name: "Squat", sets: "5 × 5", rest: "3 min" },
      { name: "Rumænsk dødløft", sets: "3 × 8", rest: "2 min" },
      { name: "Walking lunges", sets: "3 × 20", rest: "90 sek" },
    ],
  },
  {
    key: "yoga",
    name: "Mobility flow",
    focus: "Hofter · skulder · ryg",
    duration: "30 min",
    level: "Let",
    exercises: [
      { name: "Cat-cow", sets: "10 reps", rest: "—" },
      { name: "World's greatest stretch", sets: "5/side", rest: "—" },
      { name: "Pigeon", sets: "60 sek/side", rest: "—" },
    ],
  },
];

type WSel =
  | { kind: "none" }
  | { kind: "workout"; key: string }
  | { kind: "exercise"; workoutKey: string; index: number };

export function WorkoutsMultiWidget() {
  const [sel, setSel] = useState<WSel>({ kind: "none" });
  const [done, setDone] = useState<Record<string, boolean>>({});

  const hasSelection = sel.kind !== "none";
  function onPrev() {
    if (sel.kind === "exercise") setSel({ kind: "workout", key: sel.workoutKey });
    else if (sel.kind === "workout") setSel({ kind: "none" });
  }

  const workout =
    sel.kind === "workout" || sel.kind === "exercise"
      ? WORKOUTS.find(
          (w) => w.key === (sel.kind === "workout" ? sel.key : sel.workoutKey),
        ) ?? null
      : null;
  const exercise =
    sel.kind === "exercise" && workout ? workout.exercises[sel.index] : null;

  const slides: MultiWidgetSlide[] = [];

  slides.push({
    key: "workouts-hero",
    hideOnNarrow: true,
    wide: true,
    variant: "dark",
    content: (
      <div className="relative h-full overflow-hidden text-cream-50 bg-gradient-to-br from-orange-900 via-orange-800 to-amber-700">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl"
        />
        <div className="relative flex flex-col h-full px-6 sm:px-8 py-7 gap-6">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-amber-200">
            <Flame className="h-3.5 w-3.5" />
            Træning · uge 24
          </div>
          <div>
            <div className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(2rem,4.2cqw,3.25rem)]">
              Programmer
              <br /> der bygger op.
            </div>
            <div className="mt-3 text-sm font-bold text-cream-50/80 max-w-md">
              Vælg en dag, gennemgå øvelserne — kryds af efterhånden som du
              kommer igennem dem.
            </div>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-amber-200/20 bg-orange-950/40 p-3.5 flex items-center gap-2.5">
              <Target className="h-4 w-4 text-amber-200" />
              <div className="font-display font-bold text-lg leading-tight">
                {WORKOUTS.length} dage
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200/20 bg-orange-950/40 p-3.5 flex items-center gap-2.5">
              <Flame className="h-4 w-4 text-amber-200" />
              <div className="font-display font-bold text-lg leading-tight">
                {WORKOUTS.reduce((n, w) => n + w.exercises.length, 0)} øvelser
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  });

  slides.push({
    key: "workouts-list",
    tabTitle: "Programmer",
    content: (
      <>
        {WORKOUTS.map((w) => {
          const isActive = workout?.key === w.key;
          const stateClass = !hasSelection
            ? "bg-transparent hover:bg-cream-50"
            : isActive
              ? "bg-orange-100/70 hover:bg-orange-100"
              : "bg-transparent opacity-40 hover:opacity-100 hover:bg-cream-50";
          const radius = isActive ? "rounded-sm" : "rounded-2xl";
          return (
            <button
              key={w.key}
              onClick={() =>
                setSel((cur) =>
                  cur.kind !== "none" &&
                  (cur.kind === "workout" ? cur.key : cur.workoutKey) === w.key
                    ? { kind: "none" }
                    : { kind: "workout", key: w.key },
                )
              }
              className={`relative w-[calc(100%-1rem)] mx-2 my-1 text-left px-4 sm:px-5 py-3 ${radius} hover:rounded-sm transition-all duration-200 group flex items-center gap-3 outline-none ${stateClass}`}
            >
              <div className="shrink-0 h-9 w-9 rounded-full bg-cream-100 flex items-center justify-center text-orange-800">
                <Flame className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-mint-950 truncate text-[15px]">{w.name}</div>
                <div className="text-[11px] font-bold text-mint-950/55 truncate">
                  {w.focus} · {w.duration} · {w.level}
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 transition-colors shrink-0 ${
                  isActive ? "text-mint-950" : "text-mint-950/30 group-hover:text-mint-950"
                }`}
              />
            </button>
          );
        })}
      </>
    ),
  });

  if (workout) {
    const total = workout.exercises.length;
    const completed = workout.exercises.filter((_, i) => done[`${workout.key}:${i}`]).length;
    slides.push({
      key: `ex-${workout.key}`,
      wide: true,
      tabTitle: workout.name,
      onBack: () => setSel({ kind: "none" }),
      content: (
        <>
          <div className="px-5 pt-5 pb-4 border-b border-cream-100">
            <div className="font-display text-xl font-bold tracking-tight text-mint-950">
              {workout.name}
            </div>
            <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-mint-950/50 mt-1">
              {workout.duration} · {workout.level}
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-cream-200 overflow-hidden">
              <div
                className="h-full bg-orange-600 rounded-full transition-all"
                style={{ width: `${(completed / total) * 100}%` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] font-bold font-numeric tabular text-orange-800">
              {completed}/{total} gennemført
            </div>
          </div>
          <ul className="divide-y divide-cream-100">
            {workout.exercises.map((e, i) => {
              const active = sel.kind === "exercise" && sel.index === i;
              const id = `${workout.key}:${i}`;
              const isDone = !!done[id];
              return (
                <li key={i}>
                  <button
                    onClick={() =>
                      setSel((cur) =>
                        cur.kind === "exercise" && cur.index === i
                          ? { kind: "workout", key: workout.key }
                          : { kind: "exercise", workoutKey: workout.key, index: i },
                      )
                    }
                    className={`w-full text-left px-5 py-3 flex items-center gap-3 transition-colors ${
                      active ? "bg-orange-100/70" : "hover:bg-cream-50"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isDone
                          ? "bg-orange-600 border-orange-600 text-cream-50"
                          : "border-cream-300"
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-bold truncate ${
                          isDone ? "line-through text-mint-950/40" : "text-mint-950"
                        }`}
                      >
                        {e.name}
                      </div>
                      <div className="text-[11px] font-bold text-mint-950/50 font-numeric tabular">
                        {e.sets} · hvile {e.rest}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-mint-950/30 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ),
    });
  }

  if (exercise && workout) {
    const id = `${workout.key}:${sel.kind === "exercise" ? sel.index : 0}`;
    const isDone = !!done[id];
    slides.push({
      key: `do-${id}`,
      tabTitle: "Udfør",
      onBack: () => setSel({ kind: "workout", key: workout.key }),
      content: (
        <div className="px-5 py-5 flex flex-col h-full">
          <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
            {workout.name}
          </div>
          <div className="font-display text-2xl font-bold tracking-tight text-mint-950 mt-1">
            {exercise.name}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-cream-200 p-3">
              <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Sæt
              </div>
              <div className="font-display font-bold tracking-tight text-xl font-numeric tabular text-mint-950 mt-0.5">
                {exercise.sets}
              </div>
            </div>
            <div className="rounded-2xl border border-cream-200 p-3">
              <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-mint-950/50">
                Hvile
              </div>
              <div className="font-display font-bold tracking-tight text-xl font-numeric tabular text-mint-950 mt-0.5">
                {exercise.rest}
              </div>
            </div>
          </div>
          <button
            onClick={() => setDone((d) => ({ ...d, [id]: !d[id] }))}
            className={`mt-auto w-full text-center text-sm font-bold py-2.5 rounded-full border transition-colors ${
              isDone
                ? "bg-orange-600 text-cream-50 border-orange-600"
                : "bg-mint-950 text-cream-50 border-mint-950 hover:bg-mint-900"
            }`}
          >
            {isDone ? "Færdig — fortryd" : "Marker som færdig"}
          </button>
        </div>
      ),
    });
  }

  const mobileHeader = (
    <div className="relative overflow-hidden text-cream-50 bg-gradient-to-br from-orange-900 via-orange-800 to-amber-700">
      <div className="relative px-5 py-5 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-amber-200">
          <Flame className="h-3.5 w-3.5" />
          Træning · uge 24
        </div>
        <div className="font-display font-bold tracking-tight leading-[0.95] text-2xl">
          Programmer der bygger op.
        </div>
        <div className="text-[12px] font-bold text-cream-50/80 font-numeric tabular">
          {WORKOUTS.length} dage · {WORKOUTS.reduce((n, w) => n + w.exercises.length, 0)} øvelser
        </div>
      </div>
    </div>
  );

  return (
    <MultiWidget
      eyebrow="Træning · Carousel"
      title="Denne uges program"
      slides={slides}
      hasSelection={hasSelection}
      onPrev={onPrev}
      mobileHeader={mobileHeader}
    />
  );
}
