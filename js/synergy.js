(function () {
  "use strict";
  var Codex = window.Codex = window.Codex || {};
  var C = window.CODEX || { parts: [] };
  var Data = window.SYNERGY || { archetypes: [], edges: [], counters: {} };
  var Syn = {};

  var partMap = {};
  var entryMap = {};
  (C.parts || []).forEach(function (p) {
    partMap[p.id] = p;
    (p.entries || []).forEach(function (e) {
      entryMap[p.id + "/" + e.id] = { part: p, entry: e, key: p.id + "/" + e.id };
    });
  });

  function entry(key) { return entryMap[key] || null; }
  function name(key) { var x = entry(key); return x ? x.entry.name : key; }
  function otherKey(edge, key) { return edge.from === key ? edge.to : edge.from; }

  function record(edge, key) {
    var ok = otherKey(edge, key);
    var found = entry(ok);
    if (!found) return null;
    return {
      key: ok,
      part: found.part,
      entry: found.entry,
      why: edge.why,
      relation: edge.relation,
      phase: edge.phase,
      archetypes: edge.archetypes || []
    };
  }

  function edgesFor(key) {
    return (Data.edges || []).filter(function (e) { return e.from === key || e.to === key; });
  }

  function pairsFor(key) {
    var out = { core: [], enabler: [], payoff: [] };
    edgesFor(key).forEach(function (edge) {
      if (!out[edge.relation]) return;
      var row = record(edge, key);
      if (row) out[edge.relation].push(row);
    });
    return out;
  }

  function antisFor(key) {
    return edgesFor(key).filter(function (e) { return e.relation === "anti"; }).map(function (edge) {
      return record(edge, key);
    }).filter(Boolean);
  }

  function archetype(id) {
    var list = Data.archetypes || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function buildsFor(key) {
    return (Data.archetypes || []).filter(function (b) {
      return (b.core || []).indexOf(key) >= 0
        || (b.enablers || []).indexOf(key) >= 0
        || (b.payoff || []).indexOf(key) >= 0;
    });
  }

  function countersFor(key) { return (Data.counters || {})[key] || null; }

  function searchBuilds(q) {
    var query = String(q || "").toLowerCase();
    return (Data.archetypes || []).filter(function (b) {
      var text = [b.name, b.tagline, (b.tags || []).join(" "), (b.core || []).map(name).join(" ")]
        .join(" ").toLowerCase();
      return !query || text.indexOf(query) >= 0;
    });
  }

  function cardList(keys) {
    return (keys || []).map(entry).filter(Boolean);
  }

  Syn.entry = entry;
  Syn.name = name;
  Syn.edgesFor = edgesFor;
  Syn.pairsFor = pairsFor;
  Syn.antisFor = antisFor;
  Syn.archetype = archetype;
  Syn.buildsFor = buildsFor;
  Syn.countersFor = countersFor;
  Syn.searchBuilds = searchBuilds;
  Syn.cardList = cardList;
  Syn.archetypes = Data.archetypes || [];
  Syn.data = Data;
  Codex.Synergy = Syn;
})();
