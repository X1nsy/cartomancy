# Cartomancy

A Balatro codex built as a two-page book: a real 3D page turn, original card art, a wall of plates you can read at a glance, and a glossary that speaks the game's language.

The catalogue is complete for the current game: **351 entries** across jokers, tarots, planets, spectrals, vouchers, decks, booster packs, tags, boss blinds, poker hands, stakes, and card modifiers, plus **37 glossary terms** and **12 build archetypes**. Card art is the original 142×190 art from the Balatro Wiki, stored locally.

## Run it

From this folder:

```powershell
python -m http.server 8123
```

Then open <http://127.0.0.1:8123/>.

You can also double-click `index.html`. The site uses classic scripts, relative paths, and hash routing, so it works from `file://` without a build step. The only network dependency is Google Fonts; the fallbacks are monospace and Georgia.

## What is in the book

| Part | Contents |
| --- | --- |
| Cover | Card-letter wordmark, contents, a fan of plates |
| II · The Jokers | 150 cards, 20 per page, rarity, cost, effect, synergy |
| ✦ · The Builds | 12 archetypes: core, enablers, payoff, pivot, boss counters |
| III · The Tarots | 22 cards |
| IV · The Planets | 12 cards |
| V · The Spectrals | 18 cards |
| VI · The Run | Vouchers (32), Decks (15), Booster Packs (15), Tags (24), Boss Blinds (23), Poker Hands (12), Stakes (8), Modifiers (20) |
| VII · The Glossary | 37 terms, A–Z, four columns, a page for every term |

The big sets use the **spread wall**: five columns by four rows on each page, twenty plates per page, forty per spread. Smaller sets size the wall to fit. The reference sets use a shelf list or a compact row table. Both pages of a wall share the same header height so their grids start and end on the same lines.

Every plate opens a tooltip with its name, rarity, cost, effect, tags, and synergy links. Click to pin it; click again, or press **Open the full page**, for the full entry: synergy groups, the builds it belongs to, and boss counter sheets. The wall can be filtered from the toolbar above the book by rarity, tag, and whether a card appears in the synergy graph; filters live in the URL.

Inside Builds, the three cards on each index tile and every core plate, enabler chip, and boss chip carry the same hover/focus tooltip. Clicking one opens its entry in place, so you can inspect a card without leaving the build.

## Controls

- **Hover or focus** a plate for its tooltip.
- **Click** a plate to pin the tooltip. **Click again** or **Open the full page** for the entry.
- **Esc** unpins, closes an entry, or returns a build to the build index.
- **Binder tabs** across the top of the book jump between Jokers, Builds, Tarots, Planets, Spectrals, Reference, and the Glossary. Each chapter has its own colour; the active tab lifts above the binding.
- **Back / Next** buttons flank the book; **ArrowLeft / ArrowRight** do the same, and a folded corner at either bottom corner also turns. Page keys are ignored while typing in search or choosing a filter.
- **Fullscreen** (the icon in the screen's bottom-right corner) expands the book to the browser viewport; Esc or the same button returns. Tooltips, entries, and search still work while fullscreen.
- **`/`** opens search; **Enter** opens the first result; **Esc** closes. Search covers plates, terms, and builds.
- Every view has a hash URL: `#/jokers/baron`, `#/jokers/p3`, `#/builds`, `#/builds/baron-mime`, `#/reference`, `#/glossary/ante`, and filtered walls like `#/jokers?rarity=rare&synergy=1`. Refresh and back/forward work like turning back.

## Structure

```
index.html
css/tokens.css        colours, type, base
css/book.css          desk, book, pages, leaf, tabs, cover, glossary, search
css/cards.css         wall, tooltips, entry modal, rarity pills, reference rows
data/cards.js         window.CODEX — 351 entries, 37 terms, reference parts
data/synergies.js     window.SYNERGY — 12 builds, 144 typed edges, 23 boss counters
data/art-manifest.json  the wiki file list used to fetch art
js/sigils.js          deterministic fallback art
js/synergy.js         synergy lookup helpers
js/render.js          every spread and overlay as HTML
js/overlay.js         hover tooltip, pin, entry modal, synergy links
js/book.js            paint, 3D flip, next/prev, keyboard
js/fullscreen.js      fullscreen reader and theater fallback
js/router.js          hash parse/build/navigate
js/search.js          search index and modal
js/app.js             tabs, delegated clicks, boot
assets/cards/*.png    original 142×190 card art
scripts/build-data.mjs  rebuilds data/cards.js from the source data
scripts/fetch-art.mjs   downloads the art manifest into assets/cards
scripts/validate-synergy.mjs  checks builds, edge endpoints, counters, coverage
```

## Art and data

Card images are the original PNGs from [balatrowiki.org](https://balatrowiki.org), downloaded locally (no hotlinking). Balatro is by LocalThunk; the wiki content is CC BY-NC-SA 3.0. If an image is missing, `js/sigils.js` draws a deterministic placeholder so the page still holds.

The catalogue reflects the wiki at the time of the build (1.0.1o). A patch can change costs, effects, or add cards; rerun `scripts/build-data.mjs` and `scripts/fetch-art.mjs` when the source data is updated.

## Next

- Add context tier lists by deck and stake.
- Add the patch diff and a seed library.
- Add `scripts/validate.mjs` for asset and data integrity.
- Polish the remaining reference shelves and mobile entry modal.
