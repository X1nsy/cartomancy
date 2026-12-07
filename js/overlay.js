(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render;
  var O = {};

  var panel, panelBody, closeBtn;
  var panelKey = null;
  var activeTrigger = null;
  var lastFocus = null;
  var CARD_SEL = ".wall-card[data-entry],.bt-mini[data-entry],.build-plate[data-entry],.build-chip[data-entry],.boss-chip[data-entry],.combo[data-entry],.ref-row[data-entry]";
  var NAV_SEL = "[data-build],[data-builds],[data-glossary],[data-term],[data-view]";

  function isMobile() { return window.matchMedia("(max-width: 760px)").matches; }
  function keyOf(el) {
    return el ? el.getAttribute("data-part") + "/" + el.getAttribute("data-entry") : null;
  }
  function cardFor(partId, id) {
    var sel = '.wall-card[data-part="' + partId + '"][data-entry="' + id + '"]';
    return document.querySelector("#leftPage " + sel) || document.querySelector("#rightPage " + sel);
  }
  function topbarBottom() {
    var top = 8;
    var tb = document.querySelector(".topbar");
    if (tb && getComputedStyle(tb).display !== "none") top = tb.getBoundingClientRect().bottom + 8;
    var tabs = document.querySelector(".chapter-tabs");
    if (tabs) {
      var r = tabs.getBoundingClientRect();
      if (r.height) top = Math.max(top, r.bottom + 8);
    }
    return top;
  }
  function mark(el, on) {
    if (!el) return;
    if (on) {
      el.setAttribute("aria-expanded", "true");
      el.setAttribute("aria-controls", "cardPanel");
      el.setAttribute("aria-haspopup", "dialog");
    } else {
      el.removeAttribute("aria-expanded");
      el.removeAttribute("aria-controls");
      el.removeAttribute("aria-haspopup");
    }
  }

  function place() {
    if (!panel || panel.hidden) return;
    if (isMobile()) {
      panel.style.left = "";
      panel.style.top = "";
      return;
    }
    var anchor = activeTrigger && activeTrigger.isConnected ? activeTrigger : null;
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = panel.offsetWidth, h = panel.offsetHeight;
    var minTop = topbarBottom();
    if (!anchor) {
      panel.style.left = Math.max(8, vw - w - 16) + "px";
      panel.style.top = Math.max(minTop, Math.min((vh - h) / 2, vh - h - 8)) + "px";
      return;
    }
    var r = anchor.getBoundingClientRect();
    var gap = 12;
    var left = r.right + gap;
    if (left + w > vw - 8) left = r.left - gap - w;
    if (left < 8) left = Math.max(8, Math.min(r.left, vw - w - 8));
    var top = r.top + r.height / 2 - h / 2;
    top = Math.max(minTop, Math.min(top, vh - h - 8));
    panel.style.left = left + "px";
    panel.style.top = top + "px";
  }

  function open(partId, id, origin) {
    if (!R || !R.panel || !panel) return;
    var key = partId + "/" + id;
    var wasOpen = !panel.hidden;
    if (wasOpen && panelKey === key) {
      place();
      return;
    }
    var fromPanel = wasOpen && origin && panel.contains(origin);
    if (wasOpen) mark(activeTrigger, false);
    panelKey = key;
    panelBody.innerHTML = R.panel(partId, id);
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    if (!fromPanel) {
      lastFocus = origin && origin.isConnected ? origin : document.activeElement;
      activeTrigger = origin && origin.isConnected ? origin : cardFor(partId, id);
    } else if (!activeTrigger) {
      activeTrigger = cardFor(partId, id);
    }
    mark(activeTrigger, true);
    place();
    if (!fromPanel && closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function close(opts) {
    if (!panel || panel.hidden) return;
    var restore = lastFocus && lastFocus.isConnected ? lastFocus : null;
    if (!restore && panelKey) {
      var bits = panelKey.split("/");
      restore = cardFor(bits[0], bits[1]);
    }
    if (activeTrigger) mark(activeTrigger, false);
    panel.hidden = true;
    panel.setAttribute("aria-hidden", "true");
    panelKey = null;
    activeTrigger = null;
    lastFocus = null;
    if ((!opts || opts.restore !== false) && restore && restore.focus) {
      restore.focus({ preventScroll: true });
    }
  }

  function isOpen() { return !!panel && !panel.hidden; }

  function sync(state) {
    if (!state) return;
    if (state.view === "entry") {
      var key = state.partId + "/" + state.id;
      var el = cardFor(state.partId, state.id);
      if (isOpen() && panelKey === key) {
        activeTrigger = el || activeTrigger;
        place();
      } else {
        open(state.partId, state.id, el);
      }
      if (el && el.scrollIntoView) {
        try { el.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) { el.scrollIntoView(false); }
      }
      place();
    } else {
      close({ restore: false });
    }
  }

  function init() {
    panel = document.getElementById("cardPanel");
    panelBody = document.getElementById("panelBody");
    closeBtn = document.getElementById("panelClose");
    if (!panel) return;

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      if (t.closest("#panelClose")) {
        e.preventDefault();
        close();
        return;
      }

      var card = t.closest(CARD_SEL);
      if (card && panel.contains(card)) {
        e.preventDefault();
        var cp = card.getAttribute("data-part"), ce = card.getAttribute("data-entry");
        if (panelKey === cp + "/" + ce) close();
        else open(cp, ce, card);
        return;
      }
      if (panel.contains(t)) {
        if (t.closest(NAV_SEL)) close({ restore: false });
        return;
      }

      if (card) {
        e.preventDefault();
        var partId = card.getAttribute("data-part"), id = card.getAttribute("data-entry");
        if (panelKey === partId + "/" + id) close();
        else open(partId, id, card);
        return;
      }

      if (isOpen()) close({ restore: false });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !isOpen()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    }, true);

    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
  }

  O.init = init;
  O.sync = sync;
  O.open = open;
  O.close = close;
  O.toggle = function (partId, id, origin) {
    if (isOpen() && panelKey === partId + "/" + id) close();
    else open(partId, id, origin);
  };
  O.isOpen = isOpen;
  Codex.Overlay = O;
})();
