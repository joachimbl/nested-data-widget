## 1) Back-navigation animation (left→right glide on drill-out)

**File:** `src/components/multi-widget.tsx`

Today, drilling **in** animates because we call `emblaApi.scrollTo(lastIndex)` after `reInit()`. Drilling **out** just calls `reInit()` and snaps — no glide.

**Fix (single effect that reacts to `slides.length` changes):**

- Track `prevLenRef`.
- When `slidesLen > prevLen` (drill in): keep current behavior — `reInit()` → `scrollTo(slidesLen - 1)` (animated right-to-left feel, slide enters from the right).
- When `slidesLen < prevLen` (drill out):
  1. Set `programmaticRef = true`.
  2. Call `emblaApi.scrollTo(slidesLen - 1)` FIRST against the still-larger slide set — this animates the track to the right, producing the left→right glide.
  3. On Embla `settle` (one-shot listener), call `reInit()` then `scrollTo(slidesLen - 1, true)` (instant) to lock the snap geometry after the removed slide actually leaves the DOM.
  4. Clear `programmaticRef` in the same settle handler.
- Guard so re-entrant `select` events from programmatic scrolls don't trigger the caller's `onPrev`.

This makes all demos (recipes, levels, playground, sidenav, map, hero, inline, fullpage, responsive) animate symmetrically since they all funnel through the same `slides` prop.

## 2) Open-source repo readiness

**`package.json`:**
- `"private": false`
- Add `"name": "multi-widget"`, `"version": "0.1.0"`, `"description"`, `"author": "Joachim Blicher"`, `"license": "MIT"`, `"homepage"`, `"repository": { type, url }`, `"bugs": { url }`, `"keywords": ["react", "carousel", "drill-down", "widget", "embla", "tailwind"]`.
- Add `"peerDependencies": { react, react-dom, embla-carousel-react, lucide-react }` (kept in `dependencies` too so the docs site still installs them).
- Keep single-file component shape — no monorepo split.

**`README.md`:** replace the `<you>` placeholder in the `curl` install line with the actual GitHub path once the repo URL is known (placeholder `joachimblicher/multi-widget` until confirmed).

**`LICENSE` + `CONTRIBUTING.md`:** already present, no change.

## 3) GitHub publishing guide (first-time)

Step-by-step in the chat after the code changes land:

1. In Lovable editor → **+ menu → GitHub → Connect project** → authorize the Lovable GitHub App.
2. Pick your GitHub account, name the repo `multi-widget`, click **Create Repository**. Lovable pushes the code and keeps it in two-way sync.
3. On GitHub: set **About** (one-liner from README), add **Topics** (`react`, `carousel`, `drill-down`, `widget`, `tailwind`, `embla`, `open-source`), confirm the MIT license badge appears.
4. Make sure the repo is **Public** (Settings → General → Danger Zone → Change visibility, if not already).
5. Optional but nice: **Releases → Draft a new release** → tag `v0.1.0`, title "Initial release", paste a short changelog.
6. Update the `curl` line in `README.md` to point at `https://raw.githubusercontent.com/<your-username>/multi-widget/main/src/components/multi-widget.tsx`.
7. No npm publish needed — the README's copy-paste install works straight from the GitHub raw URL.

## Out of scope

- Splitting into `packages/widget` + `apps/docs` monorepo (Option B from earlier).
- Publishing to npm.
- Any business-logic or backend changes.
