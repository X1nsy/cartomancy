(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render, C = window.CODEX;
  var S = {};

  var modal, input, results, btn;
  var items = [];

  function build() {
    items = [];
    R.all.forEach(function (item) {
      var e = item.entry;
      items.push({
        kind: "entry", partId: item.part.id, id: e.id, name: e.name,
        meta: R.rarity(e.rarity) + " · " + (e.kind || "").replace(/-/g, " "),
        text: [e.effect, (e.tags || []).join(" "), (e.tags || []).join(" ")].join(" ").toLowerCase()
      });
    });
    (C.glossary || []).forEach(function (t) {
      items.push({
        kind: "term", id: t.id, name: t.term,
        meta: (t.category || "Term"),
        text: [t.short, t.note].join(" ").toLowerCase()
      });
    });
    if (Codex.Synergy) {
      Codex.Synergy.archetypes.forEach(function (b) {
        items.push({
          kind: "build", id: b.id, name: b.name,
          meta: "Build · " + b.difficulty,
          text: [b.tagline, (b.tags || []).join(" "), b.engine, (b.core || []).map(Codex.Synergy.name).join(" ")].join(" ").toLowerCase()
        });
      });
    }
  }

  function row(it) {
    var attrs = it.kind === "entry"
      ? ' data-part="' + it.partId + '" data-entry="' + it.id + '"'
      : it.kind === "build" ? ' data-build="' + it.id + '"'
      : ' data-term="' + it.id + '"';
    return '<button class="search-result" type="button"' + attrs + '>'
      + "<span>" + R.esc(it.name) + "</span>"
      + '<span class="sr-meta">' + R.esc(it.meta) + "</span></button>";
  }

  function starter() {
    var picks = ["baron", "the quiet court", "the-fool", "retrigger"];
    return picks.map(function (name) {
      return items.filter(function (it) { return it.name.toLowerCase() === name || it.id === name; })[0];
    }).filter(Boolean);
  }

  function render(q) {
    var query = String(q || "").trim().toLowerCase();
    var list = query
      ? items.filter(function (it) { return it.name.toLowerCase().indexOf(query) >= 0 || it.text.indexOf(query) >= 0; }).slice(0, 14)
      : starter();
    results.innerHTML = list.length
      ? list.map(row).join("")
      : '<p class="search-empty">No plate or term matches “' + R.esc(q) + '”.</p>';
  }

  function open() {
    if (!modal) return;
    if (Codex.Overlay && Codex.Overlay.close) Codex.Overlay.close({ restore: false });
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    input.value = "";
    render("");
    input.focus();
  }
  function close() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  function isOpen() { return modal && !modal.hidden; }

  function go(it) {
    close();
    if (it.kind === "entry") Codex.Router.go({ view: "entry", partId: it.partId, id: it.id });
    else if (it.kind === "build") Codex.Router.go({ view: "build", id: it.id });
    else Codex.Router.go({ view: "term", id: it.id });
  }

  function init() {
    modal = document.getElementById("searchModal");
    input = document.getElementById("searchInput");
    results = document.getElementById("searchResults");
    btn = document.getElementById("searchBtn");
    build();

    btn.addEventListener("click", open);
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = results.querySelector(".search-result");
        if (first) first.click();
      }
    });
    results.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest(".search-result") : null;
      if (!el) return;
      e.preventDefault();
      if (el.getAttribute("data-term")) go({ kind: "term", id: el.getAttribute("data-term") });
      else if (el.getAttribute("data-build")) go({ kind: "build", id: el.getAttribute("data-build") });
      else go({ kind: "entry", partId: el.getAttribute("data-part"), id: el.getAttribute("data-entry") });
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(); return; }
      if (e.key === "/" && !isOpen() && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "")) {
        e.preventDefault(); open();
      }
    });
  }

  S.init = init;
  S.open = open;
  S.close = close;
  S.isOpen = isOpen;
  Codex.Search = S;
})();
