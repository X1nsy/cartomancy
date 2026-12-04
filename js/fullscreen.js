(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var F = {};
  var button = null;

  function fsElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }
  function theater() {
    return document.body.classList.contains("is-theater");
  }
  function active() {
    return !!fsElement() || theater();
  }
  function refresh() {
    var on = active();
    if (fsElement()) document.body.classList.remove("is-theater");
    document.body.classList.toggle("is-fullscreen", !!fsElement());
    if (button) {
      button.classList.toggle("on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.setAttribute("aria-label", on ? "Exit fullscreen" : "Enter fullscreen");
      button.setAttribute("title", on ? "Exit fullscreen" : "Fullscreen");
    }
    requestAnimationFrame(function () {
      window.dispatchEvent(new Event("resize"));
    });
  }
  function enterTheater() {
    document.body.classList.add("is-theater");
    refresh();
  }
  function exitTheater() {
    document.body.classList.remove("is-theater");
    refresh();
  }
  function exit() {
    if (fsElement()) {
      var done = function () { refresh(); };
      var p = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen();
      if (p && p.then) p.then(done, done); else setTimeout(done, 0);
      return;
    }
    if (theater()) exitTheater();
  }
  function toggle() {
    if (active()) { exit(); return; }
    var root = document.documentElement;
    var request = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!request) { enterTheater(); return; }
    var settled = false;
    var fallback = function () {
      if (settled) return;
      settled = true;
      if (!active()) enterTheater();
    };
    try {
      var p = request.call(root);
      if (p && p.then) {
        p.then(function () {
          if (active()) {
            settled = true;
            refresh();
            return;
          }
          if (settled) return;
          settled = true;
          enterTheater();
        }, fallback);
      }
      setTimeout(fallback, 350);
    } catch (e) {
      fallback();
    }
  }

  document.addEventListener("fullscreenchange", refresh);
  document.addEventListener("webkitfullscreenchange", refresh);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && theater()) {
      e.preventDefault();
      e.stopPropagation();
      exitTheater();
    }
  }, true);

  F.init = function () {
    button = document.getElementById("fullscreenBtn");
    if (button) button.addEventListener("click", toggle);
    refresh();
  };
  F.toggle = toggle;
  F.exit = exit;
  F.isActive = active;
  Codex.Fullscreen = F;
})();
