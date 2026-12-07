(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render;
  var B = {};

  var current = { view: "closed" };
  var target = null;
  var pending = null;
  var busy = false;
  var leftPage, rightPage, leaf, leafFront, leafBack, pageLabel, prevBtn, filterDock, bookEl, closedCover;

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

  function orderOf(s) {
    if (!s || s.view === "closed") return [0, 0];
    if (s.view === "cover") return [0, 1];
    if (s.view === "part" || s.view === "entry") {
      var p = partOf(s);
      var group = MAIN.indexOf(p ? p.id : "jokers");
      return [10 + Math.max(0, group) * 10, s.page || 0];
    }
    if (s.view === "builds") return [20, s.page || 0];
    if (s.view === "build") {
      var bi = Codex.Synergy ? Codex.Synergy.archetypes.findIndex(function (b) { return b.id === s.id; }) : 0;
      return [20, bi];
    }
    if (s.view === "reference") return [60, 0];
    if (s.view === "glossary") return [70, 0];
    if (s.view === "term") return [70, 1];
    return [99, 0];
  }
  function direction(a, b) {
    var x = orderOf(a), y = orderOf(b);
    if (y[0] !== x[0]) return y[0] > x[0] ? 1 : -1;
    return y[1] >= x[1] ? 1 : -1;
  }
  function isEditable(el) {
    if (!el) return false;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return true;
    return !!(el.isContentEditable || (el.closest && el.closest("[contenteditable='true'],[contenteditable='']")));
  }


  function nextState(s) {
    if (!s || s.view === "closed") return { view: "cover" };
    if (s.view === "cover") return { view: "part", partId: "jokers", page: 0 };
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
    if (!s || s.view === "closed") return { view: "closed" };
    if (s.view === "cover") return { view: "closed" };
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
    if (prevBtn) prevBtn.disabled = !state || state.view === "closed";
    if (filterDock) {
      filterDock.innerHTML = s.toolbar || "";
      filterDock.hidden = !s.toolbar;
    }
    if (Codex.Tabs) Codex.Tabs.set(state);
  }

  function paint(state) {
    var s = R.spread(state);
    leftPage.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    leaf.style.display = "none";
    leaf.className = "leaf";
    leafFront.innerHTML = "";
    leafBack.innerHTML = "";
    if (bookEl) {
      bookEl.classList.toggle("is-closed", !!state && state.view === "closed");
      bookEl.classList.remove("is-opening");
    }
    if (closedCover) {
      closedCover.classList.remove("turning");
      closedCover.style.transition = "";
      closedCover.style.transform = "";
    }
    current = state;
    target = state;
    pending = null;
    busy = false;
    apply(state, s);
    if (Codex.Overlay) Codex.Overlay.sync(state);
  }

  function finishFlip(state, s) {
    leftPage.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    leaf.className = "leaf";
    leaf.style.display = "none";
    leafFront.innerHTML = "";
    leafBack.innerHTML = "";
    current = state;
    target = state;
    apply(state, s);
    if (Codex.Overlay) Codex.Overlay.sync(state);
    busy = false;
    if (pending) {
      var next = pending;
      pending = null;
      window.setTimeout(function () { flipTo(next); }, 0);
    }
  }

  function openBook(state) {
    if (isMobile() || reduced()) { paint(state); return; }
    var s = R.spread(state);
    busy = true;
    target = state;
    leftPage.innerHTML = s.left;
    rightPage.innerHTML = s.right;
    if (bookEl) {
      bookEl.classList.remove("is-closed");
      bookEl.classList.add("is-opening");
    }
    closedCover.classList.remove("turning");
    closedCover.style.transition = "none";
    closedCover.style.transform = "rotateY(0deg)";
    void closedCover.offsetWidth;
    closedCover.style.transition = "";
    closedCover.style.transform = "";
    requestAnimationFrame(function () { closedCover.classList.add("turning"); });

    var settled = false;
    var done = function (e) {
      if (settled) return;
      if (e && e.propertyName && e.propertyName !== "transform") return;
      settled = true;
      closedCover.removeEventListener("transitionend", done);
      closedCover.classList.remove("turning");
      if (bookEl) bookEl.classList.remove("is-opening");
      finishFlip(state, s);
    };
    closedCover.addEventListener("transitionend", done);
    setTimeout(done, 780);
  }

  function closeBook(state) {
    if (isMobile() || reduced()) { paint(state); return; }
    busy = true;
    target = state;
    if (bookEl) bookEl.classList.add("is-opening");
    closedCover.classList.add("turning");
    closedCover.style.transition = "none";
    void closedCover.offsetWidth;
    closedCover.style.transition = "";
    requestAnimationFrame(function () { closedCover.classList.remove("turning"); });

    var settled = false;
    var done = function (e) {
      if (settled) return;
      if (e && e.propertyName && e.propertyName !== "transform") return;
      settled = true;
      closedCover.removeEventListener("transitionend", done);
      var queued = pending;
      paint(state);
      if (queued) setTimeout(function () { flipTo(queued); }, 0);
    };
    closedCover.addEventListener("transitionend", done);
    setTimeout(done, 680);
  }

  function flipTo(state) {
    if (!state) return;
    if (state.view !== "entry" && Codex.Overlay && Codex.Overlay.isOpen && Codex.Overlay.isOpen()) {
      Codex.Overlay.close({ restore: false });
    }
    if (busy) { pending = state; target = state; return; }
    if (current.view === "closed" && state.view !== "closed") { openBook(state); return; }
    if (current.view !== "closed" && state.view === "closed") { closeBook(state); return; }
    if (samePage(current, state) || JSON.stringify(current) === JSON.stringify(state) || isMobile() || reduced() || current.view === state.view && state.view === "cover") {
      paint(state);
      return;
    }
    var s = R.spread(state), cur = R.spread(current);
    var forward = direction(current, state) >= 0;
    busy = true;
    target = state;
    leaf.className = "leaf" + (forward ? "" : " left");
    if (forward) {
      leafFront.innerHTML = cur.right;
      leafBack.innerHTML = s.left;
      rightPage.innerHTML = s.right;
    } else {
      leafFront.innerHTML = cur.left;
      leafBack.innerHTML = s.right;
      leftPage.innerHTML = s.left;
    }
    leaf.style.transition = "none";
    leaf.style.display = "block";
    void leaf.offsetWidth;
    leaf.style.transition = "";
    requestAnimationFrame(function () { leaf.classList.add("turning"); });

    var settled = false;
    var done = function (e) {
      if (settled) return;
      if (e && e.propertyName && e.propertyName !== "transform") return;
      settled = true;
      leaf.removeEventListener("transitionend", done);
      finishFlip(state, s);
    };
    leaf.addEventListener("transitionend", done);
    setTimeout(done, 950);
  }

  function goNext() {
    var base = busy && target ? target : current;
    if (Codex.Router) Codex.Router.go(nextState(base));
  }
  function goPrev() {
    var base = busy && target ? target : current;
    if (Codex.Router) Codex.Router.go(prevState(base));
  }

  function init() {
    leftPage = document.getElementById("leftPage");
    rightPage = document.getElementById("rightPage");
    leaf = document.getElementById("leaf");
    leafFront = document.getElementById("leafFront");
    leafBack = document.getElementById("leafBack");
    pageLabel = document.getElementById("pageLabel");
    prevBtn = document.getElementById("prevBtn");
    filterDock = document.getElementById("filterDock");
    bookEl = document.getElementById("book");
    closedCover = document.getElementById("closedCover");

    prevBtn.addEventListener("click", goPrev);
    document.getElementById("nextBtn").addEventListener("click", goNext);
    if (closedCover) {
      closedCover.addEventListener("click", function () {
        if (current.view === "closed" && Codex.Router) Codex.Router.go({ view: "cover" });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (Codex.Overlay && Codex.Overlay.isOpen && Codex.Overlay.isOpen()) return;
      if (Codex.Search && Codex.Search.isOpen && Codex.Search.isOpen()) return;
      if (isEditable(e.target)) return;
      if (e.key === "Escape" && current.view === "build") {
        e.preventDefault();
        if (Codex.Router) Codex.Router.go({ view: "builds", page: 0 });
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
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
