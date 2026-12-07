(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render, C = window.CODEX;
  var Tabs = {};

  var TABS = [
    { id: "jokers", label: "Jokers" },
    { id: "builds", label: "Builds" },
    { id: "tarots", label: "Tarots" },
    { id: "planets", label: "Planets" },
    { id: "spectrals", label: "Spectrals" },
    { id: "reference", label: "Reference" },
    { id: "glossary", label: "Glossary" }
  ];
  var REF = C.reference || [];

  function routeForTab(id) {
    if (id === "builds") return { view: "builds", page: 0 };
    if (id === "reference") return { view: "reference" };
    if (id === "glossary") return { view: "glossary" };
    return { view: "part", partId: id, page: 0 };
  }

  function set(state) {
    var active = "";
    if (state && (state.view === "builds" || state.view === "build")) active = "builds";
    else if (state && (state.view === "part" || state.view === "entry")) {
      active = REF.indexOf(state.partId) >= 0 ? "reference" : state.partId;
    } else if (state && state.view === "reference") active = "reference";
    else if (state && (state.view === "glossary" || state.view === "term")) active = "glossary";
    document.querySelectorAll(".chapter-tab").forEach(function (b) {
      var on = b.getAttribute("data-tab") === active;
      b.classList.toggle("on", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
  }

  function init() {
    var nav = document.getElementById("tabs");
    if (!nav) return;
    nav.innerHTML = TABS.map(function (t) {
      return '<button class="chapter-tab" type="button" data-tab="' + t.id + '">' + t.label + "</button>";
    }).join("");
    nav.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".chapter-tab") : null;
      if (!b) return;
      Codex.Router.go(routeForTab(b.getAttribute("data-tab")));
    });
  }

  function currentFilters() {
    var c = Codex.Book && Codex.Book.current ? Codex.Book.current() : null;
    var f = c && c.filters ? c.filters : null;
    return {
      rarity: f && f.rarity ? f.rarity.slice() : [],
      tag: f && f.tag ? f.tag : "",
      synergy: !!(f && f.synergy)
    };
  }
  function currentPart() {
    var c = Codex.Book && Codex.Book.current ? Codex.Book.current() : null;
    return c && (c.view === "part" || c.view === "entry") ? c.partId : null;
  }
  function applyFilters(f) {
    var partId = currentPart();
    if (!partId || !Codex.Router) return;
    Codex.Router.go({ view: "part", partId: partId, page: 0, filters: f });
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-glossary],[data-term],[data-view],[data-builds],[data-build],[data-part],[data-filter-rarity],[data-filter-synergy],[data-filter-clear]") : null;
    if (!el) return;

    if (el.hasAttribute("data-glossary")) {
      e.preventDefault();
      Codex.Router.go({ view: "glossary" });
      return;
    }
    if (el.hasAttribute("data-term")) {
      e.preventDefault();
      Codex.Router.go({ view: "term", id: el.getAttribute("data-term") });
      return;
    }
    if (el.hasAttribute("data-builds")) {
      e.preventDefault();
      Codex.Router.go({ view: "builds", page: 0 });
      return;
    }
    if (el.hasAttribute("data-build")) {
      e.preventDefault();
      Codex.Router.go({ view: "build", id: el.getAttribute("data-build") });
      return;
    }
    if (el.hasAttribute("data-filter-rarity")) {
      e.preventDefault();
      var f = currentFilters();
      var r = el.getAttribute("data-filter-rarity");
      var i = f.rarity.indexOf(r);
      if (i >= 0) f.rarity.splice(i, 1); else f.rarity.push(r);
      applyFilters(f);
      return;
    }
    if (el.hasAttribute("data-filter-synergy")) {
      e.preventDefault();
      var sf = currentFilters();
      sf.synergy = !sf.synergy;
      applyFilters(sf);
      return;
    }
    if (el.hasAttribute("data-filter-clear")) {
      e.preventDefault();
      applyFilters({ rarity: [], tag: "", synergy: false });
      return;
    }
    if (el.getAttribute("data-view") === "reference") {
      e.preventDefault();
      Codex.Router.go({ view: "reference" });
      return;
    }
    if (el.getAttribute("data-view") === "builds") {
      e.preventDefault();
      Codex.Router.go({ view: "builds", page: 0 });
      return;
    }
    if (el.hasAttribute("data-entry")) return;
    if (el.hasAttribute("data-part")) {
      e.preventDefault();
      Codex.Router.go({ view: "part", partId: el.getAttribute("data-part"), page: 0 });
    }
  });

  document.addEventListener("change", function (e) {
    var sel = e.target.closest ? e.target.closest("[data-filter-tag]") : null;
    if (!sel) return;
    var f = currentFilters();
    f.tag = sel.value;
    applyFilters(f);
  });

  Tabs.init = init;
  Tabs.set = set;
  Codex.Tabs = Tabs;

  document.addEventListener("DOMContentLoaded", function () {
    Tabs.init();
    Codex.Search.init();
    Codex.Overlay.init();
    Codex.CRT.init();
    Codex.Fullscreen.init();
    Codex.Book.init();
    Codex.Router.bind();
    Codex.Book.paint(Codex.Router.parse(window.location.hash));
  });
})();
