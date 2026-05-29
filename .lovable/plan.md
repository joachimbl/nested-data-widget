## Problem

Det store tal "4.280" rendrer ikke som Hyperlegible Sans (mangler det karakteristiske slashed zero), mens timestampet "09:14" gør. Årsagen er at `src/styles.css` kun loader Hyperlegible i vægtene **400, 500, 700** — der er ingen `@font-face` for 900. `font-black` (= weight 900) får derfor browseren til at falde tilbage til system-sans for det store tal.

## Anbefalet løsning

Hold typografi-systemet rent: brug kun vægte der faktisk findes i filen. Erstat `font-black` med `font-bold` (700) på alle numeriske værdier, og lås reglen ind i SKILL.md.

## Ændringer

**`src/routes/styleguide.tsx`**
- Kort & copy-eksempler (linje ~744, 766, 788): `font-numeric ... font-black ...` → `font-numeric ... font-bold ...`
- Stat-grid (linje ~823): samme.
- Spacing/tabellers tal-celler (linje ~718 m.fl.): efterse og sæt `font-bold` hvor `font-black` eller `font-extrabold` er brugt på Hyperlegible.
- Numbers-sektionen som demonstrerer tal-vægte: vis kun 400 / 500 / 700, fjern Black-eksemplet (eller marker det som "ikke tilgængelig").
- SKILL.md (linje ~422): opdater til `font-numeric font-bold tabular tracking-tight` og tilføj en linje: "Hyperlegible Sans findes kun i vægtene 400, 500, 700. Brug aldrig `font-black` / weight 900 på tal — det giver fallback til system-sans og mister slashed zero."

**Andre sider (`/dashboard`, `/landingpage`, `/aaret-i-tal`, `/onboarding`)**
- Gennemgå for `font-numeric` + `font-black`/`font-extrabold` og skift til `font-bold` så styleguiden overholdes overalt.

## Ikke-mål

Tilføjer ikke en fake-900 `@font-face` mapping mod Bold-filen — det giver "faux black" og er ikke en ægte vægt. Hvis ægte Black ønskes senere, skal en `HyperlegibleSans-Black.woff2` tilføjes til `public/fonts/` og deklareres separat.

## Verifikation

Efter ændring: åbn /styleguide i preview, zoom ind på "4.280" og bekræft at `0` har streg igennem (samme som "09:14").
