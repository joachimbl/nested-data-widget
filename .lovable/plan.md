## Goal

A new demo route `/demo/map` that pairs `MultiWidget` with an interactive map. As the user drills through levels, the map filters its pins and finally zooms to a single place — showing how the widget can act as a filter UI for spatial data.

## UX

3-level drill-down:

1. **Categories** — Restaurants 🍴, Pharmacies 💊, Parking 🅿, Cafés ☕, Shops 🛍. All pins visible on the map, colored by category.
2. **Places in category** — list with name + address. Map filters to only pins of that category and `fitBounds` to them. Hovering a row highlights its pin.
3. **Place detail** — wide (`size: "2/3"`) slide with address, rating + review count, note, opening hours. Map zooms in (`flyTo`) and the selected pin pops with a highlight ring.

Layout: split view on desktop — map on the left (~60%), widget on the right (~40%). On mobile the map sits as a fixed-height block above the widget (uses the auto mobile-header pattern with a custom block).

## Tech

- **Map library:** `react-leaflet` + `leaflet` (MIT, no API key needed, tiles from OpenStreetMap). Keeps the library demo dependency-free for anyone forking the repo. Marker SVG icons are inlined (no broken default-icon issue).
- **Data:** ~15 hard-coded POIs around Copenhagen (Nyhavn area) in `src/components/map-data.ts`. Each: `{ id, name, category, address, lat, lng, rating, reviewCount, note }`.
- **Widget integration:** reuses `MultiWidget` 1:1, with state `{ categoryId, placeId }` and the same `onPrev` pattern as the other demos.
- **Map↔widget sync:**
  - Visible pins = filter by `categoryId` (all if null).
  - `useEffect` on `categoryId` → `map.fitBounds` of filtered pins.
  - `useEffect` on `placeId` → `map.flyTo(place, zoom=17)`.
  - Clicking a pin selects it in the widget (sets both `categoryId` and `placeId`).

## Files

- **new** `src/routes/demo.map.tsx` — route, layout, state, widget config.
- **new** `src/components/map-view.tsx` — Leaflet wrapper (renders `<MapContainer>`, pins, handles fitBounds / flyTo via `useMap`).
- **new** `src/components/map-data.ts` — POI list + category metadata (emoji, color).
- **edit** `src/components/docs-layout.tsx` — add "Map filter" link to the demo nav.
- **install** `leaflet`, `react-leaflet`, `@types/leaflet` via `bun add`.
- **edit** `src/routes/__root.tsx` — add `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">` to `head()` so Leaflet styles load.

## Verify

- Open `/demo/map` on desktop: all 15 pins visible, 5 categories listed.
- Pick "Restaurants": only restaurant pins remain, map re-bounds to them.
- Pick a specific restaurant: detail slide shows metadata, map flies to the pin with highlight ring.
- Back arrows on each slide walk one step back, and the map state reverts accordingly.
- Mobile (390px): map block sits above the widget, drill-down still works, pins clickable.

## Out of scope

- No Google Maps / API keys / connector setup — Leaflet + OSM tiles only.
- No real reviews data — mocked.
- No search / geocoding — fixed POI list.
