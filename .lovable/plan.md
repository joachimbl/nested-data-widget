# Ny widget: "Udforsk en kategori" som carousel

Lægger en **kopi** af den eksisterende widget under den nuværende på `/budget`. Originalen røres ikke. Den nye version bruger Embla (allerede installeret som `embla-carousel-react` via `src/components/ui/carousel.tsx`) i stedet for vores håndlavede column-shells — samme drill-down state, men præsenteret som en owlCarousel-agtig carousel med center-mode og variable slide-bredder.

## Adfærd

- Førte slide droppes (den mørkegrønne "Overblik"). Carouslen starter på **Kategorier**.
- Antallet af slides afhænger af klik-state (samme `path`-logik som i dag):
  - `[Kategorier]`
  - `[Kategorier, Poster]` når kategori valgt (eller `[Kategorier, Merged-liste]` for merged-kategorier)
  - `[Kategorier, Poster, Kvitteringer/Items]` når post valgt
  - `[Kategorier, …, Kvittering]` når kvittering valgt
- Container-bredde styrer hvor mange slides der vises:
  - `< 640px` → 1 slide ad gangen, fuld bredde
  - `≥ 640px` → 2 slides synlige hvis pladsen tillader det, ellers 1
  - Bredere containere viser flere
- Slide-bredder er **variable** (ikke `basis-full`):
  - Kategorier / Poster / Items-liste / Merged-liste: bred (~360px)
  - Kvittering: smal (~280px)
  - Faktiske px sættes pr. slide via inline `flex: 0 0 <px>`
- Embla settes med `align: "center"`, `containScroll: "trimSnaps"`, `loop: false`. Når man klikker dybere, scrolles automatisk til det nye sidste slide via `api.scrollTo(lastIndex)`.
- Pile/prikker genbruges fra `CarouselPrevious`/`CarouselNext`-mønsteret men placeres inde i widget-headeren (samme look som i dag).

## Slide-typer (i denne nye widget)

| # | Slide | Hvornår | Bredde | Indhold |
|---|-------|---------|--------|---------|
| 1 | **Kategorier** | altid | bred (~360px) | liste af `ExploreRow` for hver kategori |
| 2a | **Poster** | kategori valgt, ikke-merged | bred (~360px) | liste af `ExploreRow` for kategoriens poster + tom-state |
| 2b | **Merged-liste** | merged kategori (fx Faste, Mad) | bred (~380px) | filter-chips (Alle + poster) + `ReceiptList` |
| 3a | **Items + kvitteringer** | post med `items` | bred (~360px) | filter-chips (Alle + items) + `ReceiptList` |
| 3b | **Kvitteringer** | post uden items | bred (~340px) | `ReceiptList` |
| 4 | **Kvittering (detalje)** | kvittering valgt | **smal (~280px)** | vendor, dato, linjer, total |

(Den gamle mørkegrønne "Overblik"-slide er fjernet i den nye version.)

## Tekniske noter

- Ny fil: `src/components/explore-carousel.tsx` der eksporterer `ExploreCarousel`. Holder ikke ny forretningslogik — modtager `cats`, `path`, `setPath`, `onNavigate` som props.
- Bygger på primitiverne i `src/components/ui/carousel.tsx` (Embla). Slide-bredder sættes med inline style (`style={{ flex: '0 0 280px' }}`) i stedet for `basis-full`-klassen.
- En `useEffect` på `path` kalder `api.scrollTo(api.scrollSnapList().length - 1)` så det sidst tilføjede slide centreres når man drill'er ind.
- Responsive bredder hentes fra `useIsMobile()` + container-`ResizeObserver` så widget'en virker både i fullwidth og i smalt grid.
- I `OverviewView` i `src/routes/budget.tsx` tilføjes `<ExploreCarousel … />` **under** den eksisterende widget (rundt om linje ~1320). Den gamle widget forbliver urørt.
- Fast højde 400px bevares (samme som original) med intern scroll i hvert slide.

## Hvad vi IKKE gør

- Ingen ændringer i original-widget'en, dens animationer, eller dens state.
- Ingen ny data, ingen ændring i `setPath`-shape.
- Ingen auto-play.
