(function () {
  "use strict";
  var C = window.CODEX || { parts: [], glossary: [] };
  var Codex = window.Codex = window.Codex || {};
  var R = {};
  var Syn = Codex.Synergy || null;

  var partMap = {};
  var entryMap = {};
  var termMap = {};
  var jokerById = {};
  var all = [];

  (C.parts || []).forEach(function (p) {
    partMap[p.id] = p;
    p.entries.forEach(function (e, i) {
      var item = { part: p, entry: e, index: i, key: p.id + "/" + e.id };
      entryMap[item.key] = item;
      all.push(item);
      if (p.id === "jokers") jokerById[e.id] = e;
    });
  });
  (C.glossary || []).forEach(function (t) { termMap[t.id] = t; });

  var RARITY = {
    common: "Common", uncommon: "Uncommon", rare: "Rare", legendary: "Legendary",
    tarot: "Tarot", planet: "Planet", spectral: "Spectral", voucher: "Voucher",
    deck: "Deck", pack: "Pack", tag: "Tag", boss: "Boss", hand: "Hand",
    "hand-secret": "Secret", stake: "Stake", enhancement: "Enhancement",
    seal: "Seal", edition: "Edition", sticker: "Sticker", modifier: "Modifier"
  };
  var KIND = {
    joker: "Joker", tarot: "Tarot", planet: "Planet", spectral: "Spectral",
    voucher: "Voucher", deck: "Deck", pack: "Booster pack", tag: "Tag",
    boss: "Boss blind", hand: "Poker hand", "hand-secret": "Secret hand",
    stake: "Stake", modifier: "Modifier"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rarityLabel(r) { return RARITY[r] || String(r || "").replace(/-/g, " "); }
  function kindLabel(e) {
    if (e.kind === "modifier") return rarityLabel(e.rarity);
    return KIND[e.kind] || "Plate";
  }
  function costLabel(e) {
    if (typeof e.cost === "number") return "$" + e.cost;
    if (typeof e.cost === "string" && /^\$/.test(e.cost)) return e.cost;
    return "";
  }
  function art(e) { return e.file ? "assets/cards/" + e.file : ""; }

  function kw(text) {
    var out = esc(text);
    return out.replace(/([×xX]\s*\d+(?:\.\d+)?\s*Mult|[×xX]\s*Mult|[+\-−]?\d+(?:\.\d+)?\s*Mult|[+\-−]?\d+(?:\.\d+)?\s*Chips|\$\d+(?:\.\d+)?)/g, function (m) {
      var cls = /Chips/.test(m) ? "k-chips" : /\$/.test(m) ? "k-money" : /^[×xX]/.test(m) ? "k-xmult" : "k-mult";
      return '<b class="' + cls + '">' + m + "</b>";
    });
  }

  function pill(e) {
    var r = e.rarity || e.kind || "modifier";
    return '<span class="pill r-' + esc(r) + '">' + esc(rarityLabel(r)) + "</span>";
  }
  function statline(e) {
    var s = e.stats || {}, out = "";
    if (s.chips) out += '<span class="stat chips"><b>' + esc(s.chips) + "</b><i>Chips</i></span>";
    if (s.mult) out += '<span class="stat mult"><b>' + esc(s.mult) + "</b><i>Mult</i></span>";
    return out ? '<div class="statline">' + out + "</div>" : "";
  }
  function tags(e) {
    if (!e.tags || !e.tags.length) return "";
    return '<div class="tagrow">' + e.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>";
  }
  function combos(e) {
    if (!e.combos || !e.combos.length) return "";
    var out = e.combos.map(function (id) {
      var found = byId(id);
      if (!found) return '<span class="combo muted">' + esc(id) + "</span>";
      return '<button class="combo" type="button" data-part="' + found.part.id + '" data-entry="' + found.entry.id + '">' + esc(found.entry.name) + "</button>";
    }).join("");
    return '<div class="entry-section"><h3 class="entry-label">Combos</h3><div class="combo-row">' + out + "</div></div>";
  }
  function metaLine(e) {
    var bits = [];
    var cost = costLabel(e);
    if (cost) bits.push('<span class="tip-cost">' + esc(cost) + "</span>");
    bits.push(esc(kindLabel(e)));
    return bits.join(" · ");
  }

  function normFilters(f) {
    f = f || {};
    return {
      rarity: Array.isArray(f.rarity) ? f.rarity : (f.rarity ? [f.rarity] : []),
      tag: f.tag || "",
      synergy: !!f.synergy
    };
  }
  function filterActive(f) { return f.rarity.length > 0 || !!f.tag || !!f.synergy; }
  function filterEntries(part, filters) {
    var f = normFilters(filters);
    var list = part.entries.slice();
    if (f.rarity.length) {
      list = list.filter(function (e) { return f.rarity.indexOf(e.rarity || e.kind) >= 0; });
    }
    if (f.tag) {
      var tag = String(f.tag).toLowerCase();
      list = list.filter(function (e) {
        return (e.tags || []).some(function (t) { return String(t).toLowerCase() === tag; });
      });
    }
    if (f.synergy && Syn) {
      list = list.filter(function (e) { return Syn.edgesFor(part.id + "/" + e.id).length > 0; });
    }
    return list;
  }
  function allTags(part) {
    var seen = {}, out = [];
    part.entries.forEach(function (e) {
      (e.tags || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = 1; out.push(t); }
      });
    });
    return out.sort(function (a, b) { return a.localeCompare(b); });
  }
  function filterBar(part, filters, total) {
    var f = normFilters(filters);
    var active = filterActive(f);
    var rarity = part.id === "jokers" ? ["common", "uncommon", "rare", "legendary"] : [];
    var rar = rarity.map(function (r) {
      var on = f.rarity.indexOf(r) >= 0;
      return '<button class="filter-chip' + (on ? " on" : "") + '" type="button" data-filter-rarity="' + r + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(rarityLabel(r)) + "</button>";
    }).join("");
    var tagOpts = '<option value="">All tags</option>' + allTags(part).map(function (t) {
      return '<option value="' + esc(t) + '"' + (String(f.tag).toLowerCase() === String(t).toLowerCase() ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("");
    return '<div class="filter-bar">'
      + rar
      + '<select class="filter-select" data-filter-tag aria-label="Filter by tag">' + tagOpts + "</select>"
      + '<button class="filter-chip' + (f.synergy ? " on" : "") + '" type="button" data-filter-synergy aria-pressed="' + (f.synergy ? "true" : "false") + '">Has synergy</button>'
      + (active ? '<button class="filter-clear" type="button" data-filter-clear>Clear</button>' : "")
      + '<span class="filter-count">' + total + " of " + part.entries.length + "</span>"
      + "</div>";
  }

  function page(inner, folio, cls) {
    return '<div class="pg-inner' + (cls ? " " + cls : "") + '">' + inner + '<span class="folio">' + folio + "</span></div>";
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function perPage(part, total) {
    var max = part.layout === "rows" ? 8 : 20;
    var n = total == null ? part.entries.length : total;
    return Math.max(1, Math.min(max, Math.ceil(n / 2)));
  }
  function perSpread(part, total) { return perPage(part, total) * 2; }
  function pageCount(part, filters) {
    var total = filters ? filterEntries(part, filters).length : part.entries.length;
    return Math.max(1, Math.ceil(total / perSpread(part, total)));
  }

  function wallCard(e, partId, pinned) {
    var tile = !e.file || e.kind === "tag" || e.kind === "boss";
    var inner;
    if (!tile) {
      inner = '<img src="' + esc(art(e)) + '" alt="' + esc(e.name) + '" onerror="Codex.sigilSwap(this)">';
    } else {
      var ico = e.file
        ? '<img class="wc-ico" src="' + esc(art(e)) + '" alt="" onerror="Codex.sigilSwap(this)">'
        : '<img class="wc-ico" src="' + Codex.sigil(e.name) + '" alt="">';
      inner = '<span class="wc-tile">' + ico + '<span class="wc-name">' + esc(e.name) + "</span></span>";
    }
    return '<button class="wall-card' + (pinned ? " is-pinned" : "") + '" type="button" data-part="' + partId + '" data-entry="' + e.id + '"'
      + (pinned ? ' data-pin="1"' : "")
      + ' aria-label="' + esc(e.name + ". " + e.effect) + '">' + inner + "</button>";
  }

  function wallHead(part, start, total, full, size) {
    var end = Math.min(start + size, total);
    if (!full) {
      var range = start < total ? (start + 1) + "–" + Math.min(start + size, total) + " / " + total : total + " total";
      return '<div class="wall-top wall-top-grid slim"><div class="wall-head slim"><span class="eyebrow">' + esc(part.title) + '</span><span class="wall-range">' + range + "</span></div></div>";
    }
    var legend = (part.legend || []).map(function (l) {
      var token = l[1] === "xmult" ? "mult" : l[1];
      return '<span class="lg"><i class="dot" style="background:var(--' + token + ')"></i>' + esc(l[0]) + "</span>";
    }).join("");
    return '<div class="wall-top wall-top-grid"><div class="wall-head"><div><div class="eyebrow">Chapter ' + esc(part.numeral) + '</div>'
      + '<h2 class="wall-title">' + esc(part.title) + '</h2>'
      + '<p class="wall-short">' + esc(part.short) + "</p></div>"
      + '<div class="wall-meta">' + (total ? start + 1 : 0) + "–" + end + " / " + total + "</div></div>"
      + '<div class="wall-legend">' + legend + "</div></div>";
  }

  function wallPage(part, entries, start, full, folio, pinId, size) {
    var slice = entries.slice(start, start + size);
    var cards = slice.map(function (e) { return wallCard(e, part.id, pinId === e.id); }).join("");
    var body = cards
      ? '<div class="wall">' + cards + "</div>"
      : (entries.length === 0 && full ? '<p class="gallery-note empty-wall">No cards match. Clear the filters.</p>' : "");
    return page(wallHead(part, start, entries.length, full, size) + body, folio);
  }

  function refRow(e, partId) {
    var cost = costLabel(e);
    var meta = (cost ? cost + " · " : "") + '<span class="pill r-' + esc(e.rarity || e.kind) + '">' + esc(rarityLabel(e.rarity || e.kind)) + "</span>";
    return '<button class="ref-row" type="button" data-part="' + partId + '" data-entry="' + e.id + '">'
      + '<span class="ref-name">' + esc(e.name) + "</span>"
      + '<span class="ref-effect">' + kw(e.effect) + "</span>"
      + '<span class="ref-meta">' + meta + "</span></button>";
  }

  function rowsPage(part, start, full, folio) {
    var per = perPage(part);
    var slice = part.entries.slice(start, start + per);
    var head = full
      ? wallHead(part, start, part.entries.length, true)
      : '<div class="wall-head slim"><span class="eyebrow">' + esc(part.title) + '</span><span class="wall-range">' + (start + 1) + "–" + Math.min(start + per, part.entries.length) + " / " + part.entries.length + "</span></div>";
    return page(head + '<div class="ref-list">' + slice.map(function (e) { return refRow(e, part.id); }).join("") + "</div>", folio);
  }

  function spreadPart(state) {
    var p = partMap[state.partId];
    if (!p) return null;
    var filters = normFilters(state.filters);
    var entries = p.layout === "wall" ? filterEntries(p, filters) : p.entries;
    var total = entries.length;
    var per = perSpread(p, total);
    var size = per / 2;
    var pages = pageCount(p, p.layout === "wall" ? filters : null);
    var page = Math.max(0, Math.min(state.page || 0, pages - 1));
    var start = page * per;
    var pinId = state.view === "entry" ? state.id : null;
    var left, right;
    if (p.layout === "rows") {
      left = rowsPage(p, start, true, pad(page * 2 + 3));
      right = rowsPage(p, start + size, false, pad(page * 2 + 4));
    } else {
      left = wallPage(p, entries, start, true, pad(page * 2 + 3), pinId, size);
      right = wallPage(p, entries, start + size, false, pad(page * 2 + 4), pinId, size);
    }
    var end = Math.min(start + per, total);
    var label = p.title + " · Page " + (page + 1) + " / " + pages + " · " + (total ? (start + 1) + "–" + end + " / " + total : "0");
    if (p.layout === "wall" && filterActive(filters)) label += " · filtered";
    var toolbar = p.layout === "wall" ? filterBar(p, filters, total) : "";
    return {
      left: left, right: right, tint: p.tint,
      label: label,
      toolbar: toolbar,
      partId: p.id, page: page, filters: filters
    };
  }

  function contentsRow(p) {
    return '<button class="contents-row" type="button" data-part="' + p.id + '">'
      + '<span class="num">' + esc(p.numeral) + "</span>"
      + '<span class="ct">' + esc(p.title) + "</span>"
      + '<span class="cd">' + esc(p.short) + "</span></button>";
  }

  function cover() {
    var picks = ["baron", "the-fool", "jupiter", "blueprint"].map(byId).filter(Boolean).map(function (x) { return x.entry; });
    var main = ["jokers", "tarots", "planets", "spectrals"].map(function (id) { return partMap[id]; }).filter(Boolean);
    var rows = main.map(contentsRow);
    rows.splice(1, 0, '<button class="contents-row" type="button" data-view="builds"><span class="num">✦</span><span class="ct">The Builds</span><span class="cd">Twelve archetypes, their engines, and the cards that carry them.</span></button>');
    var left = '<div class="cover-left">'
      + '<div class="eyebrow">A Balatro Codex</div>'
      + '<div class="title-cards">' + titleCards("CODEX") + "</div>"
      + '<h1 class="cover-title">CARTOMANCY</h1>'
      + '<p class="lede">A field guide to the endless run. Every plate, every rule, every word.</p>'
      + '<div class="contents">' + rows.join("")
      + '<button class="contents-row" type="button" data-view="reference"><span class="num">VI</span><span class="ct">Reference</span><span class="cd">Vouchers, decks, packs, tags, bosses, hands, stakes, modifiers.</span></button>'
      + '<button class="contents-row" type="button" data-glossary><span class="num">VII</span><span class="ct">Glossary</span><span class="cd">The words the game uses, A–Z.</span></button>'
      + "</div></div>";
    var fan = picks.map(function (e, i) {
      return '<img class="fan-card" src="' + esc(art(e)) + '" alt="' + esc(e.name) + '" style="--r:' + ((i - 1.5) * 5) + 'deg" onerror="Codex.sigilSwap(this)">';
    }).join("");
    var right = '<div class="cover-right">'
      + '<p class="eyebrow">The whole deck</p>'
      + '<p class="lede">351 plates. 150 Jokers. 37 terms. Hover a card to read it; click to pin it; click again to open the full page.</p>'
      + '<div class="cover-fan">' + fan + "</div>"
      + '<button class="plate-link" type="button" data-part="jokers">Open the Jokers</button>'
      + '<p class="lede small">Original card art from the Balatro Wiki. A fan project, not affiliated with LocalThunk.</p>'
      + "</div>";
    return { left: page(left, ""), right: page(right, ""), tint: "58,120,92", label: "Cover" };
  }

  function buildPageCount() {
    var n = Syn ? Syn.archetypes.length : 0;
    return Math.max(1, Math.ceil(n / 12));
  }

  function buildSignature(b) {
    var seen = {};
    return (b.core || []).concat(b.enablers || []).filter(function (key) {
      if (!key || seen[key]) return false;
      seen[key] = 1;
      return true;
    }).slice(0, 3);
  }

  function buildTile(b) {
    var fan = buildSignature(b).map(function (key) {
      var it = Syn.entry(key);
      if (!it) return "";
      var src = it.entry.file ? art(it.entry) : Codex.sigil(it.entry.name);
      return '<button class="bt-mini" type="button" data-part="' + it.part.id + '" data-entry="' + esc(it.entry.id) + '" aria-label="' + esc("Open " + it.entry.name) + '">'
        + '<img src="' + esc(src) + '" alt="" onerror="Codex.sigilSwap(this)"></button>';
    }).join("");
    var tags = (b.tags || []).slice(0, 2).map(function (t) { return '<span class="bt-tag">' + esc(t) + "</span>"; }).join("");
    return '<div class="build-tile">'
      + '<button class="bt-hit" type="button" data-build="' + esc(b.id) + '" aria-label="' + esc(b.name + ". " + b.tagline) + '"></button>'
      + '<span class="bt-kicker">' + esc(b.difficulty) + " · " + esc(b.consistency) + "</span>"
      + '<span class="bt-name">' + esc(b.name) + "</span>"
      + '<span class="bt-tagline">' + esc(b.tagline) + "</span>"
      + '<span class="bt-fan">' + fan + "</span>"
      + '<span class="bt-foot">' + (b.core || []).length + " core · " + (b.enablers || []).length + " enablers</span>"
      + '<span class="bt-tags">' + tags + "</span></div>";
  }

  function buildIndex(index) {
    if (!Syn) return cover();
    var list = Syn.archetypes;
    var per = 12;
    var pageno = Math.max(0, Math.min(index || 0, buildPageCount() - 1));
    var start = pageno * per;
    var slice = list.slice(start, start + per);
    var left = '<div class="wall-top"><div class="wall-head"><div><div class="eyebrow">Interlude</div>'
      + '<h2 class="wall-title">The Builds</h2>'
      + '<p class="wall-short">Twelve lines through the deck: the engine, the fuel, and the card that ends the argument.</p></div>'
      + '<div class="wall-meta">' + (start + 1) + "–" + Math.min(start + per, list.length) + " / " + list.length + "</div></div></div>"
      + '<p class="build-intro">Open a line to see its core, its enablers, its payoff, and the blinds that break it.</p>'
      + '<div class="build-grid">' + slice.slice(0, 6).map(buildTile).join("") + "</div>";
    var right = '<div class="wall-top slim"><div class="wall-head slim"><span class="eyebrow">The Builds · continued</span><span class="wall-range">' + list.length + " lines</span></div></div>"
      + '<div class="build-grid">' + slice.slice(6).map(buildTile).join("") + "</div>";
    return {
      left: page(left, pad(pageno * 2 + 1)), right: page(right, pad(pageno * 2 + 2)),
      tint: "145,96,55", label: "Builds · Page " + (pageno + 1) + " / " + buildPageCount() + " · " + (start + 1) + "–" + Math.min(start + per, list.length) + " / " + list.length
    };
  }

  function buildPlate(key) {
    var it = Syn.entry(key);
    if (!it) return "";
    var e = it.entry;
    var img = e.file
      ? '<img src="' + esc(art(e)) + '" alt="" onerror="Codex.sigilSwap(this)">'
      : '<span class="wc-tile"><img class="wc-ico" src="' + Codex.sigil(e.name) + '" alt=""></span>';
    return '<button class="build-plate" type="button" data-part="' + it.part.id + '" data-entry="' + esc(e.id) + '" aria-label="' + esc("Open " + e.name) + '">'
      + img + '<span>' + esc(e.name) + "</span></button>";
  }

  function buildChips(keys, cls) {
    var seen = {};
    return (keys || []).map(function (key) {
      if (seen[key]) return "";
      seen[key] = 1;
      var it = Syn.entry(key);
      if (!it) return "";
      return '<button class="combo build-chip' + (cls ? " " + cls : "") + '" type="button" data-part="' + it.part.id + '" data-entry="' + esc(it.entry.id) + '">' + esc(it.entry.name) + "</button>";
    }).join("");
  }

  function bossChip(key, note) {
    var it = Syn.entry(key);
    if (!it) return "";
    var e = it.entry;
    var src = e.file ? art(e) : Codex.sigil(e.name);
    return '<div class="build-boss"><button class="boss-chip" type="button" data-part="' + it.part.id + '" data-entry="' + esc(e.id) + '">'
      + '<img src="' + esc(src) + '" alt="" onerror="Codex.sigilSwap(this)">' + esc(e.name) + "</button>"
      + (note ? '<span class="boss-note">' + esc(note) + "</span>" : "") + "</div>";
  }

  function buildSpread(id) {
    if (!Syn) return cover();
    var b = Syn.archetype(id);
    if (!b) return buildIndex(0);
    var bossNotes = b.bossNotes || [];
    var opening = buildSignature(b);
    var left = '<div class="build-head">'
      + '<div class="build-kicker">' + esc(b.difficulty) + " difficulty · " + esc(b.consistency) + " consistency</div>"
      + '<h2 class="wall-title">' + esc(b.name) + "</h2>"
      + '<p class="wall-short">' + esc(b.tagline) + "</p></div>"
      + '<div class="entry-section"><h3 class="entry-label">The opening three</h3><div class="build-core">' + opening.map(buildPlate).join("") + "</div></div>"
      + '<div class="entry-section"><h3 class="entry-label">The engine</h3><p class="build-copy">' + esc(b.engine) + "</p></div>"
      + '<div class="build-tagrow">' + (b.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>";
    var right = '<div class="wall-head slim"><span class="eyebrow">Build · ' + esc(b.name) + '</span><span class="wall-range">' + bossNotes.length + (bossNotes.length === 1 ? " counter" : " counters") + "</span></div>"
      + '<div class="build-side">'
      + '<div class="entry-section"><h3 class="entry-label">The payoff</h3><div class="combo-row">' + buildChips(b.payoff, "build-payoff") + "</div></div>"
      + '<div class="entry-section"><h3 class="entry-label">Add to it</h3><div class="combo-row">' + buildChips(b.enablers) + "</div></div>"
      + '<div class="entry-section"><h3 class="entry-label">If it stalls</h3><p class="build-copy">' + esc(b.pivot) + "</p></div>"
      + '<div class="entry-section"><h3 class="entry-label">Boss counters</h3>' + (bossNotes.length
        ? bossNotes.map(function (x) { return bossChip(x.boss, x.note); }).join("")
        : '<p class="build-copy">No hard counter recorded.</p>') + "</div>"
      + '<div class="entry-section"><h3 class="entry-label">At the table</h3><p class="build-copy">' + esc(b.stakeNotes) + "</p></div>"
      + '<button class="back-link" type="button" data-builds>← All builds</button>'
      + "</div>";
    return {
      left: page(left, "B" + pad(1), "build-page"), right: page(right, "B" + pad(2)),
      tint: "145,96,55", label: "Build · " + b.name
    };
  }

  function referenceIndex() {
    var ids = C.reference || [];
    var parts = ids.map(function (id) { return partMap[id]; }).filter(Boolean);
    var half = Math.ceil(parts.length / 2);
    var leftRows = parts.slice(0, half).map(function (p) {
      return '<button class="ref-row" type="button" data-part="' + p.id + '">'
        + '<span class="ref-name">' + esc(p.title) + "</span>"
        + '<span class="ref-effect">' + esc(p.short) + "</span>"
        + '<span class="ref-meta">' + p.entries.length + " plates</span></button>";
    }).join("");
    var rightRows = parts.slice(half).map(function (p) {
      return '<button class="ref-row" type="button" data-part="' + p.id + '">'
        + '<span class="ref-name">' + esc(p.title) + "</span>"
        + '<span class="ref-effect">' + esc(p.short) + "</span>"
        + '<span class="ref-meta">' + p.entries.length + " plates</span></button>";
    }).join("");
    var left = '<div class="ref-intro"><div class="eyebrow">Chapter VI</div><h2 class="wall-title">The Run</h2>'
      + '<p class="lede">Everything around the cards: the shop, the shelves, the rules that ruin a plan.</p></div>'
      + '<div class="ref-list ref-index">' + leftRows + "</div>";
    var right = '<div class="wall-head slim"><span class="eyebrow">Reference · continued</span><span class="wall-range">' + parts.length + " shelves</span></div>"
      + '<div class="ref-list ref-index">' + rightRows + "</div>"
      + '<p class="gallery-note ref-note">Open a shelf to see its wall. Click any plate to read it.</p>';
    return { left: page(left, "11"), right: page(right, "12"), tint: "120,92,40", label: "Reference" };
  }

  function glossKey(t) {
    return String(t.term || "").replace(/^the\s+/i, "").replace(/×/g, "MULT").toUpperCase();
  }
  function glossRow(t) {
    return '<button class="gloss-term" type="button" data-term="' + t.id + '">' + esc(t.term) + "</button>";
  }
  function glossaryIndex() {
    var terms = (C.glossary || []).slice().sort(function (a, b) { return glossKey(a).localeCompare(glossKey(b)); });
    // Four balanced alphabetical columns (two per page), never splitting a letter group.
    var target = terms.length / 4;
    var cols = [[], [], [], []];
    var ci = 0, count = 0, i = 0;
    while (i < terms.length) {
      var letter = glossKey(terms[i]).charAt(0).toUpperCase();
      var group = [];
      while (i < terms.length && glossKey(terms[i]).charAt(0).toUpperCase() === letter) {
        group.push(terms[i]); i++;
      }
      while (ci < 3 && count >= target * (ci + 1)) ci++;
      cols[ci] = cols[ci].concat(group);
      count += group.length;
    }
    function col(list) {
      var out = "", letter = "";
      list.forEach(function (t) {
        var l = glossKey(t).charAt(0).toUpperCase();
        if (l !== letter) { letter = l; out += '<div class="gloss-letter">' + esc(l) + "</div>"; }
        out += glossRow(t);
      });
      return out;
    }
    var left = '<div class="eyebrow">Chapter VII</div><h2 class="wall-title">The Glossary</h2>'
      + '<p class="lede">' + esc(C.glossaryIntro || "The words the game uses.") + "</p>"
      + '<div class="gloss-grid"><div class="gloss-col">' + col(cols[0]) + "</div><div class=\"gloss-col\">" + col(cols[1]) + "</div></div>";
    var right = '<div class="wall-head slim"><span class="eyebrow">Glossary · continued</span><span class="wall-range">' + terms.length + " terms</span></div>"
      + '<div class="gloss-grid"><div class="gloss-col">' + col(cols[2]) + "</div><div class=\"gloss-col\">" + col(cols[3]) + "</div></div>";
    return { left: page(left, "13"), right: page(right, "14"), tint: "120,92,40", label: "Glossary" };
  }

  function termPage(id) {
    var t = termMap[id];
    if (!t) return glossaryIndex();
    var letter = glossKey(t).charAt(0).toUpperCase();
    var related = (t.related || []).map(function (rid) {
      var rt = termMap[rid];
      return rt ? '<button class="combo" type="button" data-term="' + rt.id + '">' + esc(rt.term) + "</button>" : "";
    }).join("");
    var left = '<div class="term-head"><div class="term-letter">' + esc(letter) + "</div>"
      + '<div class="eyebrow">' + esc(t.category || "Term") + "</div>"
      + '<h2 class="term-name">' + esc(t.term) + "</h2>"
      + '<p class="lede">' + esc(t.short) + "</p></div>";
    var right = '<div class="term-body"><p class="entry-effect">' + kw(t.note) + "</p>"
      + (related ? '<div class="entry-section"><h3 class="entry-label">See also</h3><div class="combo-row">' + related + "</div></div>" : "")
      + '<button class="back-link" type="button" data-glossary>← Back to the glossary</button></div>';
    return { left: page(left, "13"), right: page(right, "14"), tint: "120,92,40", label: "Glossary · " + t.term };
  }

  function spread(state) {
    if (!state) return cover();
    if (state.view === "cover") return cover();
    if (state.view === "reference") return referenceIndex();
    if (state.view === "builds") return buildIndex(state.page || 0);
    if (state.view === "build") return buildSpread(state.id);
    if (state.view === "glossary") return glossaryIndex();
    if (state.view === "term") return termPage(state.id);
    if (state.view === "part" || state.view === "entry") {
      var s = spreadPart(state);
      if (s) return s;
    }
    return cover();
  }

  function titleCards(word) {
    var chars = String(word).toUpperCase().split("");
    var mid = (chars.length - 1) / 2;
    return chars.map(function (ch, i) {
      var r = (i - mid) * 2.4, y = Math.abs(i - mid) * 1.4;
      return '<span class="title-card" style="--r:' + r + "deg;--y:" + y + 'px">' + esc(ch) + "</span>";
    }).join("");
  }

  function byId(id) {
    if (jokerById[id]) return { part: partMap.jokers, entry: jokerById[id] };
    for (var i = 0; i < all.length; i++) if (all[i].entry.id === id) return { part: all[i].part, entry: all[i].entry };
    return null;
  }
  function entry(partId, id) { return entryMap[partId + "/" + id] || null; }

  function pairChip(row, kind) {
    var label = row.entry.name;
    var why = row.why || "";
    return '<button class="combo syn-chip ' + kind + '" type="button" data-part="' + row.part.id + '" data-entry="' + esc(row.entry.id) + '" title="' + esc(why) + '" aria-label="' + esc(label + ". " + why) + '">' + esc(label) + "</button>";
  }
  function synGroup(label, rows, kind) {
    if (!rows || !rows.length) return "";
    return '<div class="syn-group"><span class="syn-label">' + esc(label) + "</span><div class=\"combo-row\">"
      + rows.map(function (r) { return pairChip(r, kind); }).join("") + "</div></div>";
  }
  function synergySection(item) {
    if (!Syn) return combos(item.entry);
    var key = item.part.id + "/" + item.entry.id;
    var pairs = Syn.pairsFor(key);
    var antis = Syn.antisFor(key).filter(Boolean);
    var builds = Syn.buildsFor(key);
    var counters = Syn.countersFor(key);
    var hasPairs = pairs.core.length || pairs.enabler.length || pairs.payoff.length;
    var out = "";
    if (hasPairs) {
      out += '<div class="entry-section"><h3 class="entry-label">Synergy</h3>'
        + synGroup("Core", pairs.core, "syn-core")
        + synGroup("Enabler", pairs.enabler, "syn-enabler")
        + synGroup("Payoff", pairs.payoff, "syn-payoff")
        + "</div>";
    } else {
      out += combos(item.entry);
    }
    if (antis.length) {
      out += '<div class="entry-section"><h3 class="entry-label">Bad with</h3><div class="combo-row">'
        + antis.map(function (r) { return pairChip(r, "syn-anti"); }).join("") + "</div></div>";
    }
    if (builds.length) {
      out += '<div class="entry-section"><h3 class="entry-label">Builds</h3><div class="combo-row">'
        + builds.map(function (b) { return '<button class="combo build-link" type="button" data-build="' + esc(b.id) + '">' + esc(b.name) + "</button>"; }).join("")
        + "</div></div>";
    }
    if (counters) {
      out += '<div class="entry-section syn-counter"><h3 class="entry-label">Counter sheet</h3>'
        + '<p class="build-copy">' + esc(counters.note) + "</p>"
        + (counters.with && counters.with.length ? '<div class="syn-group"><span class="syn-label">Bring</span><div class="combo-row">' + buildChips(counters.with) + "</div></div>" : "")
        + (counters.avoid && counters.avoid.length ? '<div class="syn-group"><span class="syn-label">Avoid</span><div class="combo-row">' + buildChips(counters.avoid, "syn-anti") + "</div></div>" : "")
        + "</div>";
    }
    return out;
  }

  function synergyTip(partId, id) {
    if (!Syn) return "";
    var key = partId + "/" + id;
    var pairs = Syn.pairsFor(key);
    var rows = pairs.core.concat(pairs.enabler).concat(pairs.payoff).slice(0, 2);
    var builds = Syn.buildsFor(key).slice(0, 1);
    if (!rows.length && !builds.length) return "";
    var html = "";
    if (rows.length) {
      html += '<span class="tip-syn-label">Pairs</span>' + rows.map(function (r) {
        return '<span class="syn-mini">' + esc(r.entry.name) + "</span>";
      }).join("");
    }
    if (builds.length) {
      html += '<span class="tip-syn-label">Build</span><span class="syn-mini build">' + esc(builds[0].name) + "</span>";
    }
    return '<div class="tip-syn">' + html + "</div>";
  }

  function tipHTML(partId, id) {
    var item = entry(partId, id);
    if (!item) return "";
    var e = item.entry;
    var r = e.rarity || e.kind || "modifier";
    var syn = synergyTip(partId, id);
    return '<div class="tip-frame">'
      + '<span class="tip-stripe r-' + esc(r) + '" aria-hidden="true"></span>'
      + '<div class="tip-bar"><span class="tip-name">' + esc(e.name) + "</span>" + pill(e) + "</div>"
      + '<div class="tip-body">'
      + '<div class="tip-meta">' + metaLine(e) + "</div>"
      + '<p class="tip-effect">' + kw(e.effect) + "</p>"
      + statline(e)
      + (e.tags && e.tags.length ? '<div class="tip-tags">' + e.tags.slice(0, 4).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" : "")
      + (syn || (e.combos && e.combos.length ? '<div class="tip-combos">' + e.combos.slice(0, 3).map(function (cid) {
        var f = byId(cid);
        return f ? '<button class="combo" type="button" data-part="' + f.part.id + '" data-entry="' + f.entry.id + '">' + esc(f.entry.name) + "</button>" : "";
      }).join("") + "</div>" : ""))
      + '<button class="tip-open" type="button" data-open>Open the full page</button>'
      + '<p class="tip-hint">Click to pin · click again to open</p>'
      + "</div></div>";
  }

  function detailHTML(partId, id) {
    var item = entry(partId, id);
    if (!item) return "";
    var e = item.entry;
    var artHTML;
    if (e.file) {
      artHTML = '<img src="' + esc(art(e)) + '" alt="' + esc(e.name) + '" onerror="Codex.sigilSwap(this)">';
    } else {
      artHTML = '<span class="wc-tile"><img class="wc-ico" src="' + Codex.sigil(e.name) + '" alt=""></span>';
    }
    return '<div class="entry-grid"><div class="entry-art">' + artHTML + "</div><div class=\"entry-body\">"
      + '<div class="entry-head">' + pill(e) + '<h2 class="entry-title" id="entryTitle">' + esc(e.name) + "</h2></div>"
      + '<p class="entry-meta">' + metaLine(e) + "</p>"
      + '<p class="entry-effect">' + kw(e.effect) + "</p>"
      + statline(e)
      + tags(e)
      + synergySection(item)
      + (e.verdict ? '<div class="entry-section"><h3 class="entry-label">The read</h3><p class="entry-verdict">' + esc(e.verdict) + "</p></div>" : "")
      + (e.flavor ? '<p class="entry-flavor">' + esc(e.flavor) + "</p>" : "")
      + '<button class="back-link" type="button" data-part="' + item.part.id + '">← Back to ' + esc(item.part.title) + "</button>"
      + "</div></div>";
  }

  R.parts = C.parts || [];
  R.partMap = partMap;
  R.entryMap = entryMap;
  R.termMap = termMap;
  R.all = all;
  R.byId = byId;
  R.entry = entry;
  R.spread = spread;
  R.tip = tipHTML;
  R.detail = detailHTML;
  R.pageSize = perPage;
  R.perSpread = perSpread;
  R.pages = pageCount;
  R.buildPageCount = buildPageCount;
  R.buildIndex = buildIndex;
  R.buildSpread = buildSpread;
  R.filterEntries = filterEntries;
  R.rarity = rarityLabel;
  R.esc = esc;
  R.kw = kw;
  R.art = art;
  Codex.Render = R;
})();
