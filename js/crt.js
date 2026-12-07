(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var C = {};
  var KEY = "cartomancy.crt.v1";
  var root = document.documentElement;
  var state = { on: true, value: 40 };
  var initialized = false;
  var btn, btnVal, toggle, range, output, panel, ctl;

  function clamp(n) {
    n = Math.round(Number(n));
    if (isNaN(n)) return 40;
    return Math.max(0, Math.min(100, n));
  }
  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.value === "number") state.value = clamp(parsed.value);
        if (parsed && typeof parsed.on === "boolean") state.on = parsed.on;
      } else if (window.matchMedia && window.matchMedia("(prefers-contrast: more)").matches) {
        state.on = false;
      }
    } catch (e) {}
  }
  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ on: state.on, value: state.value }));
    } catch (e) {}
  }
  function apply() {
    var strength = state.on ? state.value : 0;
    root.style.setProperty("--crt-strength", String(strength / 100));
    root.setAttribute("data-crt", strength > 0 ? "on" : "off");
    if (btnVal) btnVal.textContent = state.on ? String(state.value) : "off";
    if (btn) btn.setAttribute("aria-label", "CRT effect: " + (state.on ? state.value + " percent" : "off"));
    if (toggle) {
      toggle.textContent = state.on ? "On" : "Off";
      toggle.setAttribute("aria-pressed", state.on ? "true" : "false");
    }
    if (range) {
      range.value = String(state.value);
      range.disabled = !state.on;
    }
    if (output) output.textContent = state.value + "%";
    if (panel) panel.classList.toggle("is-off", !state.on);
  }
  function setOn(on) {
    state.on = !!on;
    apply();
    save();
  }
  function setValue(v) {
    state.value = clamp(v);
    apply();
    save();
  }
  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function openPanel() {
    if (!panel) return;
    panel.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
  }
  function init() {
    if (initialized) return;
    initialized = true;
    ctl = document.getElementById("crtCtl");
    btn = document.getElementById("crtBtn");
    btnVal = document.getElementById("crtBtnVal");
    toggle = document.getElementById("crtToggle");
    range = document.getElementById("crtRange");
    output = document.getElementById("crtOutput");
    panel = document.getElementById("crtPanel");
    if (btn && panel) {
      btn.addEventListener("click", function () {
        if (panel.hidden) openPanel(); else closePanel();
      });
    }
    if (toggle) toggle.addEventListener("click", function () { setOn(!state.on); });
    if (range) range.addEventListener("input", function () { setValue(range.value); });
    document.addEventListener("click", function (e) {
      if (ctl && !ctl.contains(e.target)) closePanel();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel && !panel.hidden) {
        e.preventDefault();
        closePanel();
        if (btn) btn.focus();
      }
    });
    apply();
  }

  load();
  apply();
  document.addEventListener("DOMContentLoaded", init);

  C.init = init;
  C.apply = apply;
  C.state = state;
  Codex.CRT = C;
})();
