(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render;
  var O = {};

  var tip, modal, entryBody, closeBtn;
  var pinnedKey = null;
  var hoverKey = null;
  var modalKey = null;
  var lastFocus = null;
  var hideTimer = 0;
  var suppressHover = false;
  var mouseX = 0, mouseY = 0, suppressX = 0, suppressY = 0;
  var HOVER_SEL = ".wall-card[data-entry],.bt-mini[data-entry],.build-plate[data-entry],.build-chip[data-entry],.boss-chip[data-entry]";

  function keyOf(el) { return el ? el.getAttribute("data-part") + "/" + el.getAttribute("data-entry") : null; }
  function hoverFor(node) { return node && node.closest ? node.closest(HOVER_SEL) : null; }
  function cardFor(partId, id) {
    var sel = '.wall-card[data-part="' + partId + '"][data-entry="' + id + '"]';
    return document.querySelector("#leftPage " + sel) || document.querySelector("#rightPage " + sel);
  }
  function tipFor(partId, id) {
    if (!R || !R.tip) return;
    var html = R.tip(partId, id);
    if (!html) return;
    tip.innerHTML = html;
    tip.hidden = false;
  }
  function topbarBottom() {
    var tb = document.querySelector(".topbar");
    return (tb ? tb.getBoundingClientRect().bottom : 0) + 8;
  }
  function place(el) {
    if (!el || tip.hidden) return;
    var r = el.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = window.innerWidth, vh = window.innerHeight;
    var minTop = topbarBottom();
    var maxTop = vh - h - 8;
    var above = r.top - h - 10;
    var below = r.bottom + 10;
    var left = r.left + r.width / 2 - w / 2;
    var top;
    if (above >= minTop) {
      top = above;
    } else if (below <= maxTop) {
      top = below;
    } else {
      /* no room above or below: sit beside the card, clamped vertically */
      top = Math.max(minTop, Math.min(r.top, maxTop));
      var rightSide = r.right + 10;
      var leftSide = r.left - w - 10;
      if (rightSide + w <= vw - 8) left = rightSide;
      else if (leftSide >= 8) left = leftSide;
    }
    left = Math.max(8, Math.min(left, vw - w - 8));
    top = Math.max(minTop, Math.min(top, maxTop));
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  function showFor(el) {
    var partId = el.getAttribute("data-part"), id = el.getAttribute("data-entry");
    hoverKey = partId + "/" + id;
    tipFor(partId, id);
    place(el);
  }
  function hideTip() {
    tip.hidden = true;
    hoverKey = null;
  }
  function clearPinned() {
    pinnedKey = null;
    document.querySelectorAll(".wall-card.is-pinned").forEach(function (el) { el.classList.remove("is-pinned"); });
  }
  function showPinned() {
    if (!pinnedKey) return;
    if (modal && !modal.hidden) return;
    var parts = pinnedKey.split("/");
    var el = cardFor(parts[0], parts[1]);
    if (!el) { tip.hidden = true; return; }
    el.classList.add("is-pinned");
    if (!hoverKey) { tipFor(parts[0], parts[1]); place(el); }
  }

  function openModal(partId, id, origin) {
    if (!R || !R.detail) return;
    lastFocus = origin || document.activeElement;
    entryBody.innerHTML = R.detail(partId, id);
    modal.hidden = false;
    modalKey = partId + "/" + id;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
    hideTip();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    var restore = lastFocus;
    modal.hidden = true;
    modalKey = null;
    document.body.style.overflow = "";
    lastFocus = null;
    if (restore && restore.focus && restore.isConnected) {
      restore.focus();
      setTimeout(function () {
        if (document.activeElement === document.body && restore.isConnected) restore.focus();
      }, 0);
    }
    if (pinnedKey) { showPinned(); }
  }
  function isOpen() { return modal && !modal.hidden; }

  function sync(state) {
    if (!state) return;
    if (isOpen()) closeModal();
    if (state.view === "entry") {
      pinnedKey = state.partId + "/" + state.id;
      hoverKey = null;
      suppressHover = true;
      suppressX = mouseX;
      suppressY = mouseY;
      showPinned();
      var el = cardFor(state.partId, state.id);
      if (el && el.scrollIntoView) {
        try { el.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) { el.scrollIntoView(false); }
      }
      if (el) place(el);
    } else {
      clearPinned();
      hideTip();
    }
  }

  function init() {
    tip = document.getElementById("cardTip");
    modal = document.getElementById("entryModal");
    entryBody = document.getElementById("entryBody");
    closeBtn = document.getElementById("entryClose");

    document.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!suppressHover) return;
      if (Math.abs(mouseX - suppressX) < 6 && Math.abs(mouseY - suppressY) < 6) return;
      suppressHover = false;
      if (isOpen()) return;
      var card = hoverFor(e.target);
      if (card) { clearTimeout(hideTimer); showFor(card); }
    }, true);
    document.addEventListener("mouseover", function (e) {
      if (isOpen() || suppressHover) return;
      var card = hoverFor(e.target);
      if (card) { clearTimeout(hideTimer); showFor(card); }
    });
    document.addEventListener("mouseout", function (e) {
      var card = hoverFor(e.target);
      if (!card) return;
      if (card.contains(e.relatedTarget)) return;
      hideTimer = setTimeout(function () {
        if (pinnedKey) showPinned(); else hideTip();
      }, 80);
    });
    document.addEventListener("focusin", function (e) {
      suppressHover = false;
      if (isOpen()) return;
      var card = hoverFor(e.target);
      if (card) showFor(card);
    });
    document.addEventListener("focusout", function (e) {
      var card = hoverFor(e.target);
      if (card && pinnedKey) showPinned(); else if (card) hideTip();
    });

    document.addEventListener("click", function (e) {
      var close = e.target.closest ? e.target.closest("#entryClose") : null;
      if (close) { e.preventDefault(); closeModal(); return; }
      if (e.target === modal) { closeModal(); return; }

      var open = e.target.closest ? e.target.closest("[data-open]") : null;
      if (open) {
        e.preventDefault();
        var target = modalKey || pinnedKey || hoverKey;
        if (target) openModal.apply(null, target.split("/"));
        return;
      }

      var buildCard = e.target.closest ? e.target.closest(".bt-mini[data-entry],.build-plate[data-entry],.build-chip[data-entry],.boss-chip[data-entry]") : null;
      if (buildCard) {
        e.preventDefault();
        openModal(buildCard.getAttribute("data-part"), buildCard.getAttribute("data-entry"), buildCard);
        return;
      }

      var combo = e.target.closest ? e.target.closest(".combo[data-entry]") : null;
      if (combo) {
        e.preventDefault();
        var cp = combo.getAttribute("data-part"), ce = combo.getAttribute("data-entry");
        closeModal();
        if (Codex.Router) Codex.Router.go({ view: "entry", partId: cp, id: ce });
        return;
      }

      var build = e.target.closest ? e.target.closest("[data-build]") : null;
      if (build) {
        e.preventDefault();
        closeModal();
        if (Codex.Router) Codex.Router.go({ view: "build", id: build.getAttribute("data-build") });
        return;
      }

      var ref = e.target.closest ? e.target.closest(".ref-row[data-entry]") : null;
      if (ref) {
        e.preventDefault();
        openModal(ref.getAttribute("data-part"), ref.getAttribute("data-entry"), ref);
        return;
      }

      var card = e.target.closest ? e.target.closest(".wall-card") : null;
      if (card) {
        e.preventDefault();
        var partId = card.getAttribute("data-part"), id = card.getAttribute("data-entry");
        var key = partId + "/" + id;
        if (pinnedKey === key) { openModal(partId, id); return; }
        if (Codex.Router) Codex.Router.go({ view: "entry", partId: partId, id: id });
        return;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); closeModal(); }
        else if (pinnedKey) {
          var partId = pinnedKey.split("/")[0];
          var cur = Codex.Book && Codex.Book.current ? Codex.Book.current() : null;
          var pg = cur && cur.partId === partId && typeof cur.page === "number" ? cur.page : 0;
          clearPinned(); hideTip();
          if (Codex.Router) Codex.Router.go({ view: "part", partId: partId, page: pg });
        }
      }
    });

    window.addEventListener("resize", function () { if (pinnedKey) showPinned(); });
    window.addEventListener("scroll", function () { if (pinnedKey) showPinned(); }, true);
  }

  O.init = init;
  O.sync = sync;
  O.open = openModal;
  O.close = closeModal;
  O.isOpen = isOpen;
  O.pin = function (partId, id) { pinnedKey = partId + "/" + id; showPinned(); };
  O.clear = function () { clearPinned(); hideTip(); };
  Codex.Overlay = O;
})();
