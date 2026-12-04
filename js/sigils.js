window.Codex = window.Codex || {};
(function () {
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  Codex.sigil = function (name) {
    var h = hash(name || "?");
    var cells = [];
    for (var y = 0; y < 9; y++) {
      for (var x = 0; x < 9; x++) {
        if (x > 0 && x < 8 && y > 0 && y < 8 && ((h >> ((x * 7 + y * 3) % 31)) & 1)) {
          cells.push('<rect x="' + (x + 3) + '" y="' + (y + 5) + '" width="1" height="1"/>');
        }
      }
    }
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 21" shape-rendering="crispEdges">' +
      '<rect width="16" height="21" fill="#f7efd8"/>' +
      '<rect x="0.5" y="0.5" width="15" height="20" fill="none" stroke="#111" stroke-width="1"/>' +
      '<g fill="#171717">' + cells.join("") + "</g>" +
      '<text x="8" y="19" font-family="monospace" font-size="2.2" text-anchor="middle" fill="#171717">' +
      String(name || "").slice(0, 10).toUpperCase() +
      "</text></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  };

  Codex.sigilSwap = function (img) {
    img.onerror = null;
    img.src = Codex.sigil(img.alt || "?");
  };
})();
