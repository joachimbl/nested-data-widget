## Mål

Fjern al Radix fra projektet. Det er nemt fordi:
- `multi-widget.tsx` (selve komponenten) bruger ikke Radix overhovedet.
- Kun `demo-data.tsx` importerer én ting fra `@/components/ui/*`: `Button`.
- Alle andre filer i `src/components/ui/` (dialog, tooltip, sheet, label, separator, toggle) er ubrugte rester fra shadcn-scaffoldet.

Resultatet: ærligt "no Radix"-løfte i README, færre deps, mindre install, mindre attack surface — og widgetens "one file, three deps"-claim holder uden asterisk.

## Ændringer

1. **Erstat `<Button>` i `src/components/demo-data.tsx`** (linje ~522) med et almindeligt `<button>` med tilsvarende Tailwind-klasser (samme udseende som `variant="outline" size="sm"` eller hvad der nu bruges der).

2. **Slet ubrugte shadcn-filer:**
   - `src/components/ui/button.tsx`
   - `src/components/ui/dialog.tsx`
   - `src/components/ui/label.tsx`
   - `src/components/ui/separator.tsx`
   - `src/components/ui/sheet.tsx`
   - `src/components/ui/toggle.tsx`
   - `src/components/ui/tooltip.tsx`
   
   Behold: `input.tsx`, `skeleton.tsx`, `sonner.tsx` (tjekkes — fjernes hvis ubrugt; sonner bruger ikke Radix men er nok også dead code).

3. **Fjern Radix-pakker** fra `package.json` `dependencies`:
   - `@radix-ui/react-dialog`
   - `@radix-ui/react-label`
   - `@radix-ui/react-separator`
   - `@radix-ui/react-slot`
   - `@radix-ui/react-toggle`
   - `@radix-ui/react-tooltip`
   
   Også overvej at fjerne `class-variance-authority` hvis intet andet bruger den efter sletningen.

4. **Verificér** med build / typecheck at intet andet importerer fra de slettede filer.

## Out of scope

- Røre ved `multi-widget.tsx` (den er allerede Radix-fri).
- Ændre design eller adfærd af den ene Button — kun bytte til `<button>` med matchende klasser.
