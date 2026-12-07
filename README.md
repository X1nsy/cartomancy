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
| Cover | Closed leather cover at `#/`; click it for the contents spread at `#/cover` |
| II · The Jokers | 150 cards, 20 per page, rarity, cost, effect, synergy |
| ✦ · The Builds | 12 archetypes: core, enablers, payoff, pivot, boss counters |
| III · The Tarots | 22 cards |
| IV · The Planets | 12 cards |
| V · The Spectrals | 18 cards |
| VI · The Run | Vouchers (32), Decks (15), Booster Packs (15), Tags (24), Boss Blinds (23), Poker Hands (12), Stakes (8), Modifiers (20) |
| VII · The Glossary | 37 terms, A–Z, four columns, a page for every term |

The big sets use the **spread wall**: five columns by four rows on each page, twenty plates per page, forty per spread. Smaller sets size the wall to fit. The reference sets use a shelf list or a compact row table. Both pages of a wall share the same header height so their grids start and end on the same lines.

Hovering or focusing a plate nudges it a few pixels; it does not reveal a description. Clicking a plate opens one compact panel beside it with the name, rarity, cost, effect, stats, tags, synergy groups, related builds, boss counters, verdict, and flavour. The panel scrolls internally when a card has a long entry. Clicking the same plate again, pressing **Esc**, or clicking outside closes it and returns focus.

Inside Builds, the three cards on each index tile and every core plate, enabler chip, and boss chip open that same panel in place, so you can inspect a card without leaving the build. The wall can be filtered from the toolbar above the book by rarity, tag, and whether a card appears in the synergy graph; filters live in the URL.

The **CRT** control in the top bar toggles the scanline and vignette layer and sets its strength from 0 to 100. The default is 40. The setting is stored in `localStorage`, and 0 removes the layer entirely.

## Controls

- **Hover or focus** a plate for a small diagonal lift. There is no hover description.
- **Click**, **Enter**, or **Space** on a plate to open one anchored panel with the full entry. Click the same plate again, press **Esc**, or click outside to close it; focus returns to the plate.
- **CRT** in the top bar toggles the scanline layer and sets its strength. **0** removes the layer; the value persists across reloads.
- **Binder tabs** across the top of the book jump between Jokers, Builds, Tarots, Planets, Spectrals, Reference, and the Glossary. Each chapter has its own colour; the active tab lifts above the binding.
- **Back / Next** buttons flank the book; **ArrowLeft / ArrowRight** do the same. Page keys are ignored while typing in search or choosing a filter.
- **The book opens:** on `#/` the cover is closed. Click it, or focus it and press **Enter**, to swing it open to the contents at `#/cover`. **Back** from the contents closes the book again; **Prev** is disabled on the closed cover. Deep links and tabs open straight to their chapter.
- **Topbar:** filter dock on the left, CRT and Search on the right; there is no brand link.
- **Fullscreen** (the icon in the screen's bottom-right corner) expands the book to the browser viewport; Esc or the same button returns. Card panels, CRT, and search still work while fullscreen.
- **`/`** opens search; **Enter** opens the first result; **Esc** closes. Search covers plates, terms, and builds.
- Every view has a hash URL: `#/jokers/baron`, `#/jokers/p3`, `#/builds`, `#/builds/baron-mime`, `#/reference`, `#/glossary/ante`, and filtered walls like `#/jokers?rarity=rare&synergy=1`. Refresh and back/forward work like turning back.

## Structure

```
index.html
css/tokens.css        colours, type, base
css/book.css          desk, book, pages, leaf, tabs, cover, glossary, search
css/cards.css         wall, click panel, rarity pills, reference rows
data/cards.js         window.CODEX — 351 entries, 37 terms, reference parts
data/synergies.js     window.SYNERGY — 12 builds, 144 typed edges, 23 boss counters
data/art-manifest.json  the wiki file list used to fetch art
js/sigils.js          deterministic fallback art
js/synergy.js         synergy lookup helpers
js/render.js          every spread and the card panel as HTML
js/overlay.js         click panel, positioning, close and focus
js/crt.js             CRT layer toggle, strength, persistence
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
- Polish the remaining reference shelves and the long-entry panel on small screens.
