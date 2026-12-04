import fs from "node:fs";
import vm from "node:vm";

const root = process.cwd();
const ctx = { window: {} };
vm.createContext(ctx);
for (const file of ["data/cards.js", "data/synergies.js"]) {
  vm.runInContext(fs.readFileSync(`${root}/${file}`, "utf8"), ctx, { filename: file });
}

const codex = ctx.window.CODEX || { parts: [] };
const synergy = ctx.window.SYNERGY || { archetypes: [], edges: [], counters: {} };
const entries = new Map();
for (const part of codex.parts || []) {
  for (const entry of part.entries || []) entries.set(`${part.id}/${entry.id}`, { part, entry });
}

const errors = [];
const warnings = [];
const relations = new Set(["core", "enabler", "payoff", "anti"]);
const phases = new Set(["early", "mid", "late", "any"]);
const buildIds = new Set();

for (const build of synergy.archetypes) {
  if (!build.id || buildIds.has(build.id)) errors.push(`build id missing/duplicate: ${build.id}`);
  buildIds.add(build.id);
  for (const field of ["name", "tagline", "difficulty", "consistency", "engine", "pivot", "tags", "core", "enablers", "payoff", "bossNotes"]) {
    if (!build[field] || (Array.isArray(build[field]) && !build[field].length)) errors.push(`build ${build.id}: missing ${field}`);
  }
  if (build.core && build.core.length < 2) errors.push(`build ${build.id}: core needs at least 2 cards`);
  for (const field of ["core", "enablers", "payoff", "anti"]) {
    for (const key of build[field] || []) {
      if (!entries.has(key)) errors.push(`build ${build.id}: unknown ${field} key ${key}`);
    }
  }
  for (const note of build.bossNotes || []) {
    if (!entries.has(note.boss)) errors.push(`build ${build.id}: unknown boss ${note.boss}`);
  }
}

const pairSeen = new Map();
for (const edge of synergy.edges) {
  if (!entries.has(edge.from)) errors.push(`edge missing from: ${edge.from}`);
  if (!entries.has(edge.to)) errors.push(`edge missing to: ${edge.to}`);
  if (edge.from === edge.to) errors.push(`self edge: ${edge.from}`);
  if (!relations.has(edge.relation)) errors.push(`bad relation: ${edge.relation}`);
  if (!phases.has(edge.phase)) errors.push(`bad phase: ${edge.phase}`);
  if (!edge.why || edge.why.length > 140) errors.push(`bad why (${edge.why ? edge.why.length : 0}): ${edge.from} -> ${edge.to}`);
  for (const id of edge.archetypes || []) if (!buildIds.has(id)) errors.push(`edge ${edge.from} -> ${edge.to}: unknown build ${id}`);
  const pair = [edge.from, edge.to].sort().join("|");
  if (pairSeen.has(pair)) errors.push(`duplicate pair: ${edge.from} <-> ${edge.to} (first relation ${pairSeen.get(pair)})`);
  else pairSeen.set(pair, edge.relation);
}

for (const [key, counter] of Object.entries(synergy.counters)) {
  if (!entries.has(key)) errors.push(`counter missing boss: ${key}`);
  else if (entries.get(key).part.id !== "bosses") errors.push(`counter key is not a boss: ${key}`);
  if (!counter.note) errors.push(`counter ${key}: missing note`);
  for (const field of ["with", "avoid"]) {
    for (const card of counter[field] || []) if (!entries.has(card)) errors.push(`counter ${key}: unknown ${field} card ${card}`);
  }
}

const touched = { jokers: new Set(), consumables: new Set(), bosses: new Set() };
for (const edge of synergy.edges) {
  for (const key of [edge.from, edge.to]) {
    const item = entries.get(key);
    if (!item) continue;
    if (item.part.id === "jokers") touched.jokers.add(key);
    if (["tarots", "planets", "spectrals"].includes(item.part.id)) touched.consumables.add(key);
  }
}
for (const key of Object.keys(synergy.counters)) touched.bosses.add(key);

const allConsumables = ["tarots", "planets", "spectrals"].flatMap((id) => {
  const part = (codex.parts || []).find((p) => p.id === id);
  return (part ? part.entries : []).map((e) => `${id}/${e.id}`);
});
const missingConsumables = allConsumables.filter((key) => !touched.consumables.has(key));
const bossTotal = ((codex.parts || []).find((p) => p.id === "bosses") || { entries: [] }).entries.length;
const missingBosses = ((codex.parts || []).find((p) => p.id === "bosses") || { entries: [] }).entries
  .map((e) => `bosses/${e.id}`)
  .filter((key) => !touched.bosses.has(key));

if (touched.jokers.size < 60) warnings.push(`only ${touched.jokers.size} jokers have edges (target 60)`);
if (missingConsumables.length) warnings.push(`${missingConsumables.length} consumables have no edge: ${missingConsumables.join(", ")}`);
if (missingBosses.length) warnings.push(`${missingBosses.length} bosses have no counter: ${missingBosses.join(", ")}`);

console.log(`builds: ${synergy.archetypes.length}`);
console.log(`edges: ${synergy.edges.length}`);
console.log(`jokers covered: ${touched.jokers.size} / 150`);
console.log(`consumables covered: ${touched.consumables.size} / ${allConsumables.length}`);
console.log(`boss counters: ${touched.bosses.size} / ${bossTotal}`);
console.log(`warnings: ${warnings.length}`);
for (const warning of warnings) console.log(`  - ${warning}`);
console.log(`errors: ${errors.length}`);
for (const error of errors) console.log(`  - ${error}`);
process.exit(errors.length ? 1 : 0);
