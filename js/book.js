(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render;
  var B = {};

  var current = { view: "cover" };
  var busy = false;
  var leftPage, rightPage, leaf, leafFront, leafBack, pageLabel, prevBtn;

  var MAIN = ["jokers", "tarots", "planets", "spectrals"];
  var REF = (window.CODEX && window.CODEX.reference) || [];

  function isMobile() { return window.matchMedia("(max-width: 760px)").matches; }
  function reduced() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function partOf(s) { return s && (s.view === "part" || s.view === "entry") ? R.partMap[s.partId] : null; }
  function pagesOf(s) {
    if (s && s.view === "builds") return R.buildPageCount();
    var p = partOf(s);
    return p ? R.pages(p, s.filters) : 1;
  }

  function nextState(s) {
    if (!s || s.view === "cover") return { view: "part", partId: "jokers", page: 0 };
    if (s.view === "glossary") return { view: "cover" };
    if (s.view === "term") return { view: "glossary" };
    if (s.view === "reference") return { view: "glossary" };
    if (s.view === "builds") {
      if ((s.page || 0) + 1 < pagesOf(s)) return { view: "builds", page: (s.page || 0) + 1 };
      return { view: "part", partId: "tarots", page: 0 };
    }
    if (s.view === "build") {
      var bi = Codex.Synergy ? Codex.Synergy.archetypes.findIndex(function (b) { return b.id === s.id; }) : -1;
      var builds = Codex.Synergy ? Codex.Synergy.archetypes : [];
      if (bi >= 0 && bi + 1 < builds.length) return { view: "build", id: builds[bi + 1].id };
      return { view: "builds", page: Math.max(0, R.buildPageCount() - 1) };
    }
    var p = partOf(s);
    if (!p) return { view: "cover" };
    var page = s.page || 0;
    if (page + 1 < pagesOf(s)) return { view: "part", partId: p.id, page: page + 1, filters: s.filters };
    if (p.id === "jokers") return { view: "builds", page: 0 };
    var mi = MAIN.indexOf(p.id);
    if (mi >= 0) {
      if (mi + 1 < MAIN.length) return { view: "part", partId: MAIN[mi + 1], page: 0 };
      return { view: "reference" };
    }
    return { view: "reference" };
  }

  function prevState(s) {
    if (!s || s.view === "cover") return { view: "cover" };
    if (s.view === "glossary") return { view: "reference" };
    if (s.view === "term") return { view: "glossary" };
    if (s.view === "reference") return { view: "part", partId: "spectrals", page: Math.max(0, R.pages(R.partMap.spectrals) - 1) };
    if (s.view === "builds") {
      if ((s.page || 0) > 0) return { view: "builds", page: (s.page || 0) - 1 };
      return { view: "part", partId: "jokers", page: Math.max(0, R.pages(R.partMap.jokers) - 1) };
    }
    if (s.view === "build") {
      var builds = Codex.Synergy ? Codex.Synergy.archetypes : [];
      var bi = builds.findIndex(function (b) { return b.id === s.id; });
      if (bi > 0) return { view: "build", id: builds[bi - 1].id };
      return { view: "builds", page: 0 };
    }
    var p = partOf(s);
    if (!p) return { view: "cover" };
    var page = s.page || 0;
    if (page > 0) return { view: "part", partId: p.id, page: page - 1, filters: s.filters };
    if (p.id === "jokers") return { view: "cover" };
    if (p.id === "tarots") return { view: "builds", page: Math.max(0, R.buildPageCount() - 1) };
    var mi = MAIN.indexOf(p.id);
    if (mi > 0) return { view: "part", partId: MAIN[mi - 1], page: Math.max(0, R.pages(R.partMap[MAIN[mi - 1]]) - 1) };
    return { view: "reference" };
  }

  function samePage(a, b) {
    if (!a || !b) return false;
    if (a.view === "part" && b.view === "entry") return a.partId === b.partId && (a.page || 0) === (b.page || 0);
    if (a.view === "entry" && b.view === "entry") return a.partId === b.partId && (a.page || 0) === (b.page || 0);
    if (a.view === "entry" && b.view === "part") return a.partId === b.partId && (a.page || 0) === (b.page || 0);
    if (a.view === "build" && b.view === "build") return a.id === b.id;
    if (a.view === "builds" && b.view === "builds") return (a.page || 0) === (b.page || 0);
    return false;
  }

  function apply(state, s) {
    document.documentElement.style.setProperty("--tint", s.tint || "58,120,92");
    if (pageLabel) pageLabel.textContent = s.label || "";
    if (prevBtn) prevBtn.disabled = !state || state.view === "cover";
    if (Codex.Tabs) Codex.Tabs.set(state);
  }

  function paint(state) {
    var s = R.spread(state);
    leftPage.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    leaf.style.display = "none";
    leaf.classList.remove("turning");
    current = state;
    apply(state, s);
    if (Codex.Overlay) Codex.Overlay.sync(state);
  }

  function finishFlip(state, s) {
    leftPage.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    leaf.classList.remove("turning");
    leaf.style.display = "none";
    current = state;
    apply(state, s);
    if (Codex.Overlay) Codex.Overlay.sync(state);
    busy = false;
  }

  function flipTo(state) {
    if (!state) return;
    if (busy) return;
    if (samePage(current, state) || isMobile() || reduced() || current.view === state.view && state.view === "cover") {
      paint(state);
      return;
    }
    var s = R.spread(state), cur = R.spread(current);
    busy = true;
    leafFront.innerHTML = cur.right;
    leafBack.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    leaf.style.transition = "none";
    leaf.style.display = "block";
    leaf.classList.remove("turning");
    void leaf.offsetWidth;
    leaf.style.transition = "";
    requestAnimationFrame(function () { leaf.classList.add("turning"); });

    var done = function (e) {
      if (e && e.propertyName && e.propertyName !== "transform") return;
      leaf.removeEventListener("transitionend", done);
      finishFlip(state, s);
    };
    leaf.addEventListener("transitionend", done);
    setTimeout(function () { if (busy) done(); }, 1150);
  }

  function goNext() { if (Codex.Router) Codex.Router.go(nextState(current)); }
  function goPrev() { if (Codex.Router) Codex.Router.go(prevState(current)); }

  function init() {
    leftPage = document.getElementById("leftPage");
    rightPage = document.getElementById("rightPage");
    leaf = document.getElementById("leaf");
    leafFront = document.getElementById("leafFront");
    leafBack = document.getElementById("leafBack");
    pageLabel = document.getElementById("pageLabel");
    prevBtn = document.getElementById("prevBtn");

    prevBtn.addEventListener("click", goPrev);
    document.getElementById("nextBtn").addEventListener("click", goNext);
    document.getElementById("corner").addEventListener("click", goNext);

    document.addEventListener("keydown", function (e) {
      if (Codex.Overlay && Codex.Overlay.isOpen && Codex.Overlay.isOpen()) return;
      if (Codex.Search && Codex.Search.isOpen && Codex.Search.isOpen()) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "Escape" && current.view === "build") {
        e.preventDefault();
        if (Codex.Router) Codex.Router.go({ view: "builds", page: 0 });
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); goPrev(); }
    });
  }

  B.init = init;
  B.paint = paint;
  B.flipTo = flipTo;
  B.next = goNext;
  B.prev = goPrev;
  B.current = function () { return current; };
  B.nextState = nextState;
  B.prevState = prevState;
  Codex.Book = B;
})();
