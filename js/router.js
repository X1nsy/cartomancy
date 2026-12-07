(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var R = Codex.Render;
  var T = {};

  function split(hash) {
    var raw = String(hash || "").replace(/^#\/?/, "");
    var qi = raw.indexOf("?");
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var query = qi >= 0 ? raw.slice(qi + 1) : "";
    return { path: path.replace(/\/+$/, ""), query: query };
  }

  function parseFilters(qs) {
    var filters = { rarity: [], tag: "", synergy: false };
    if (!qs) return filters;
    qs.split("&").forEach(function (pair) {
      if (!pair) return;
      var eq = pair.indexOf("=");
      var k = eq >= 0 ? pair.slice(0, eq) : pair;
      var v = eq >= 0 ? pair.slice(eq + 1) : "";
      try { v = decodeURIComponent(v); } catch (e) {}
      if (k === "rarity" && v) filters.rarity = v.split(",").filter(Boolean);
      if (k === "tag" && v) filters.tag = v;
      if (k === "synergy" && v === "1") filters.synergy = true;
    });
    return filters;
  }
  function hasFilters(f) { return f && (f.rarity.length || f.tag || f.synergy); }

  function parse(hash) {
    var parts = split(hash);
    var h = parts.path;
    var filters = parseFilters(parts.query);
    function withFilters(s) { if (hasFilters(filters)) s.filters = filters; return s; }
    if (!h) return { view: "closed" };
    if (h === "cover") return { view: "cover" };
    var seg = h.split("/").map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (seg[0] === "glossary") return seg[1] ? { view: "term", id: seg[1] } : { view: "glossary" };
    if (seg[0] === "reference") return { view: "reference" };
    if (seg[0] === "builds") {
      if (!seg[1]) return { view: "builds", page: 0 };
      if (/^p\d+$/.test(seg[1])) {
        return { view: "builds", page: Math.max(0, parseInt(seg[1].slice(1), 10) - 1) };
      }
      return { view: "build", id: seg[1] };
    }
    var p = R.partMap[seg[0]];
    if (!p) return { view: "cover" };
    if (!seg[1]) return withFilters({ view: "part", partId: p.id, page: 0 });
    if (/^p\d+$/.test(seg[1])) {
      var n = parseInt(seg[1].slice(1), 10) - 1;
      return withFilters({ view: "part", partId: p.id, page: Math.max(0, n) });
    }
    var entries = hasFilters(filters) ? R.filterEntries(p, filters) : p.entries;
    var item = null;
    for (var i = 0; i < entries.length; i++) if (entries[i].id === seg[1]) { item = entries[i]; break; }
    if (!item) return withFilters({ view: "part", partId: p.id, page: 0 });
    var per = R.perSpread(p, entries.length);
    return withFilters({ view: "entry", partId: p.id, id: item.id, page: Math.floor(i / per) });
  }

  function queryFor(f) {
    if (!f) return "";
    var params = [];
    if (f.rarity && f.rarity.length) params.push("rarity=" + encodeURIComponent(f.rarity.join(",")));
    if (f.tag) params.push("tag=" + encodeURIComponent(f.tag));
    if (f.synergy) params.push("synergy=1");
    return params.length ? "?" + params.join("&") : "";
  }

  function routeFor(s) {
    if (!s) return "#/";
    if (s.view === "closed") return "#/";
    if (s.view === "cover") return "#/cover";
    if (s.view === "glossary") return "#/glossary";
    if (s.view === "term") return "#/glossary/" + encodeURIComponent(s.id);
    if (s.view === "reference") return "#/reference";
    if (s.view === "builds") return "#/builds" + (s.page ? "/p" + (s.page + 1) : "");
    if (s.view === "build") return "#/builds/" + encodeURIComponent(s.id);
    if (s.view === "entry") return "#/" + s.partId + "/" + encodeURIComponent(s.id) + queryFor(s.filters);
    if (s.view === "part") return "#/" + s.partId + (s.page ? "/p" + (s.page + 1) : "") + queryFor(s.filters);
    return "#/";
  }

  function go(state) {
    var h = routeFor(state);
    if (window.location.hash === h) {
      if (Codex.Book) Codex.Book.flipTo(parse(h));
    } else {
      window.location.hash = h;
    }
  }

  function bind() {
    window.addEventListener("hashchange", function () {
      if (Codex.Book) Codex.Book.flipTo(parse(window.location.hash));
    });
  }

  T.parse = parse;
  T.routeFor = routeFor;
  T.queryFor = queryFor;
  T.go = go;
  T.bind = bind;
  Codex.Router = T;
})();
