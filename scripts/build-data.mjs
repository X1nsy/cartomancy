import fs from 'node:fs';
import vm from 'node:vm';

const root = 'C:/Users/SBerry/Downloads/Projects/balatro-codex';
const tmp = 'C:/Users/SBerry/AppData/Local/Temp/opencode';
const read = f => fs.readFileSync(f, 'utf8');

const clean = s => String(s || '')
  .replace(/\u00a0/g, ' ')
  .replace(/\u00e2\u0080\u0099/g, "'")
  .replace(/\u00c2/g, '')
  .replace(/Drag to rearrange/gi, '')
  .replace(/(^|[\s(])[Xx](?=\d)/g, '$1\u00d7')
  .replace(/\s+/g, ' ')
  .replace(/\s+([,.;:])/g, '$1')
  .trim();

const slug = s => String(s).toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/['\u2019]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const norm = s => String(s).toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]/g, '');

function parseLua(text) {
  const out = [];
  const re = /\n\s{4}(j_[a-z0-9_]+)\s*=\s*\{/g;
  let m;
  while ((m = re.exec(text))) {
    const start = text.indexOf('{', m.index);
    let depth = 0, i = start;
    for (; i < text.length; i++) {
      const c = text[i];
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (!depth) { i++; break; } }
    }
    const block = text.slice(start, i);
    const field = k => {
      const mm = block.match(new RegExp('\\b' + k + '\\s*=\\s*(?:"([^"]*)"|([^,\\n]+))'));
      return mm ? (mm[1] !== undefined ? mm[1] : mm[2].trim()) : null;
    };
    out.push({ key: m[1], name: field('name'), rarity: Number(field('rarity')), cost: field('cost'), effect: field('effect') });
  }
  return out;
}

function statsFrom(effect) {
  const out = {};
  const c = effect.match(/\+(\d+)\s*Chips/i);
  if (c) out.chips = '+' + c[1];
  const x = effect.match(/(?:\u00d7|x|X)\s*(\d+(?:\.\d+)?)\s*Mult/);
  if (x) out.mult = '\u00d7' + x[1];
  else {
    const m = effect.match(/\+(\d+)\s*Mult/i);
    if (m) out.mult = '+' + m[1];
  }
  return out;
}

function autoTags(effect) {
  const t = [];
  const add = (re, label) => { if (re.test(effect) && !t.includes(label)) t.push(label); };
  add(/(?:\u00d7|x|X)\s*\d+(?:\.\d+)?\s*Mult/, '\u00d7Mult');
  add(/\+\d+\s*Mult/, '+Mult');
  add(/Chips/i, 'Chips');
  add(/money|\$\d|sell|interest/i, 'Economy');
  add(/retrigger|again/i, 'Retrigger');
  add(/held in hand/i, 'Held in hand');
  add(/discard/i, 'Discard');
  add(/hand size/i, 'Hand size');
  add(/destroy/i, 'Destroy');
  add(/create|copy|duplicate|spawn/i, 'Create');
  add(/level/i, 'Level up');
  add(/increase|gain|scaling|per/i, 'Scaling');
  add(/suit|rank/i, 'Deck');
  add(/face card/i, 'Face cards');
  add(/scored|scoring/i, 'On score');
  add(/blind|ante/i, 'Blind');
  add(/shop|pack|voucher/i, 'Shop');
  add(/edition|foil|holo|poly|negative/i, 'Edition');
  add(/seal|enhanc/i, 'Enhancement');
  return t.slice(0, 4);
}

const FILE_OVERRIDES = {
  'Riff-raff': 'Riff-Raff.png',
  'D\u00e9j\u00e0 Vu': 'Deja_Vu.png',
  "Director's Cut": "Director's_Cut.png",
  'Top-up': 'Top-up_Tag.png',
  'Top-Up': 'Top-up_Tag.png',
  'Canio': 'Canio.png'
};

const NAME_FIX = { 'Caino': 'Canio', 'Seance': 'S\u00e9ance' };

function fileFor(name, kind) {
  if (FILE_OVERRIDES[name]) return FILE_OVERRIDES[name];
  const base = String(name).replace(/ /g, '_');
  if (kind === 'deck') return base + '_Deck.png';
  if (kind === 'tag') return base + '_Tag.png';
  return base + '.png';
}

const lua = parseLua(read(tmp + '/jokers-data.lua'));
const data = JSON.parse(read(tmp + '/polychrome-data.json'));
const byType = t => data.filter(e => e.Type === t);
const byNorm = new Map(data.map(e => [norm(e.Name), e]));

const sandbox = { window: {} };
vm.runInNewContext(read(root + '/data/cards.js'), sandbox);
const old = sandbox.window.CODEX;
const curated = new Map();
for (const p of old.parts) for (const e of p.entries) curated.set(norm(e.name), e);

const RAR = ['', 'common', 'uncommon', 'rare', 'legendary'];
const jokers = lua.map(j => {
  const name = NAME_FIX[j.name] || j.name;
  const d = byNorm.get(norm(name)) || byNorm.get(norm(j.name)) || {};
  const c = curated.get(norm(name)) || curated.get(norm(j.name)) || {};
  const effect = clean(c.effect || d.Effect || j.effect || '');
  return {
    id: slug(name), name, kind: 'joker',
    rarity: RAR[j.rarity] || 'common',
    cost: j.cost && !isNaN(+j.cost) ? +j.cost : '\u2014',
    effect,
    stats: c.stats || statsFrom(effect),
    tags: c.tags || autoTags(effect),
    combos: c.combos || [],
    verdict: c.verdict || '',
    flavor: c.flavor || '',
    ...(c.edition ? { edition: c.edition } : {}),
    file: fileFor(name, 'joker')
  };
});

const tarots = byType('Tarot').map(e => ({
  id: slug(e.Name), name: e.Name, kind: 'tarot', rarity: 'tarot', cost: 3,
  effect: clean(e.Effect), stats: {}, tags: autoTags(clean(e.Effect)), combos: [], verdict: '', flavor: '',
  file: fileFor(e.Name, 'tarot')
}));

const planets = byType('Planet').map(e => {
  const effect = clean(e.Effect)
    .replace(/\+(\d+)\s*mult/gi, '+$1 Mult')
    .replace(/\+(\d+)\s*chips/gi, '+$1 Chips');
  return {
    id: slug(e.Name), name: e.Name, kind: 'planet', rarity: 'planet', cost: 3,
    effect, stats: statsFrom(effect), tags: autoTags(effect), combos: [], verdict: '', flavor: '',
    file: fileFor(e.Name, 'planet')
  };
});

const spectrals = byType('Spectral').map(e => {
  const name = e.Name === 'Soul' ? 'The Soul' : e.Name;
  const effect = clean(e.Effect);
  return {
    id: slug(name), name, kind: 'spectral', rarity: 'spectral', cost: 4,
    effect, stats: {}, tags: autoTags(effect), combos: [], verdict: '', flavor: '',
    file: fileFor(name, 'spectral')
  };
});

const UPGRADES = new Set(['Liquidation', 'Glow Up', 'Reroll Glut', 'Omen Globe', 'Observatory', 'Nacho Tong',
  'Recyclomancy', 'Money Tree', 'Antimatter', 'Tarot Tycoon', 'Planet Tycoon', 'Illusion', 'Petroglyph', 'Retcon', 'Palette']);

const vouchers = byType('Voucher')
  .filter(e => e.Name !== 'Name' && clean(e.Effect) !== 'Effect')
  .map(e => {
    const name = e.Name.replace(/\u2019/g, "'");
    const effect = clean(e.Effect);
    return {
      id: slug(name), name, kind: 'voucher', rarity: 'voucher', cost: '\u2014',
      effect, stats: {}, tags: [UPGRADES.has(name) ? 'Upgrade' : 'Base'], combos: [], verdict: '', flavor: '',
      file: fileFor(name, 'voucher')
    };
  });

const DECK_ORDER = ['Red', 'Blue', 'Yellow', 'Green', 'Black', 'Magic', 'Nebula', 'Ghost', 'Abandoned',
  'Checkered', 'Zodiac', 'Painted', 'Anaglyph', 'Plasma', 'Erratic'];
const decks = DECK_ORDER.map(name => {
  const e = byType('Deck').find(x => x.Name === name);
  return {
    id: slug(name), name, kind: 'deck', rarity: 'deck', cost: '\u2014',
    effect: clean(e ? e.Effect : ''), stats: {}, tags: ['Deck'], combos: [], verdict: '', flavor: '',
    file: fileFor(name, 'deck')
  };
});

const packs = byType('Pack').map(e => {
  const name = e.Name;
  const size = /^Jumbo/.test(name) ? 'Jumbo' : /^Mega/.test(name) ? 'Mega' : 'Normal';
  const type = name.replace(/^(Jumbo|Mega) /, '');
  return {
    id: slug(name), name, kind: 'pack', rarity: 'pack',
    cost: size === 'Jumbo' ? 6 : size === 'Mega' ? 8 : 4,
    effect: clean(e.Effect), stats: {}, tags: [type, size], combos: [], verdict: '', flavor: '', file: null
  };
});

const tags = byType('Tag').map(e => {
  let name = e.Name === 'Skip' ? 'Speed' : e.Name === 'Top-Up' ? 'Top-up' : e.Name;
  const effect = clean(e.Effect);
  return {
    id: slug(name), name, kind: 'tag', rarity: 'tag', cost: '\u2014',
    effect, stats: {}, tags: ['Tag'], combos: [], verdict: '', flavor: '', file: fileFor(name, 'tag')
  };
});

function textOf(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
const bossHtml = read(tmp + '/bosses.html');
const bossRows = [...bossHtml.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(m => m[1]);
const bosses = [];
for (const r of bossRows) {
  const tds = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m => m[1]);
  if (tds.length < 3) continue;
  const nm = tds[1].match(/title="([^"]+)">([^<]+)<\/a>/);
  if (!nm || !/^The /.test(nm[2])) continue;
  const effect = textOf(tds[2]);
  bosses.push({
    id: slug(nm[2]), name: nm[2], kind: 'boss', rarity: 'boss', cost: '\u2014',
    effect, stats: {}, tags: autoTags(effect).slice(0, 2), combos: [], verdict: '', flavor: '',
    file: fileFor(nm[2], 'boss')
  });
}

const HANDS = [
  ['High Card', 5, 1], ['Pair', 10, 2], ['Two Pair', 20, 2], ['Three of a Kind', 30, 3],
  ['Straight', 30, 4], ['Flush', 35, 4], ['Full House', 40, 4], ['Four of a Kind', 60, 7],
  ['Straight Flush', 100, 8], ['Five of a Kind', 120, 12], ['Flush House', 140, 14], ['Flush Five', 160, 16]
];
const hands = HANDS.map(([name, chips, mult], i) => ({
  id: slug(name), name, kind: 'hand', rarity: i < 9 ? 'hand' : 'hand-secret', cost: '\u2014',
  effect: `Base score at level 1: ${chips} Chips \u00d7 ${mult} Mult.`,
  stats: { chips: String(chips), mult: String(mult) },
  tags: [i < 9 ? 'Base hand' : 'Secret hand'], combos: [], verdict: '', flavor: '', file: null
}));

const STAKES = [
  ['White', 'The base stake. No extra rules.'],
  ['Red', 'Small Blind gives no reward money.'],
  ['Green', 'Required score scales faster per Ante.'],
  ['Black', 'Eternal Jokers can appear in the Shop.'],
  ['Blue', 'Start each round with -1 discard.'],
  ['Purple', 'Required score scales faster per Ante.'],
  ['Orange', 'Perishable Jokers can appear in the Shop.'],
  ['Gold', 'Rental Jokers can appear in the Shop. Lose $3 at the end of each round.']
];
const stakes = STAKES.map(([name, effect], i) => ({
  id: slug(name), name, kind: 'stake', rarity: 'stake', cost: '\u2014', effect,
  stats: {}, tags: [i ? 'Cumulative' : 'Base'], combos: [], verdict: '', flavor: '', file: null
}));

const MODS = [
  ['Enhancement', 'Bonus', '+30 Chips when scored.'],
  ['Enhancement', 'Mult', '+4 Mult when scored.'],
  ['Enhancement', 'Wild', 'Counts as every suit.'],
  ['Enhancement', 'Glass', '\u00d72 Mult when scored. 1 in 4 chance to be destroyed.'],
  ['Enhancement', 'Steel', '\u00d71.5 Mult while held in hand.'],
  ['Enhancement', 'Stone', '+50 Chips when scored. No rank or suit.'],
  ['Enhancement', 'Gold', '$3 if held in hand at the end of the round.'],
  ['Enhancement', 'Lucky', '1 in 5 chance for +20 Mult; 1 in 15 chance for $20.'],
  ['Seal', 'Gold Seal', '$3 when scored.'],
  ['Seal', 'Red Seal', 'Retriggers the card once.'],
  ['Seal', 'Blue Seal', 'Creates a Planet card for the final hand if held.'],
  ['Seal', 'Purple Seal', 'Creates a Tarot card when discarded.'],
  ['Edition', 'Base', 'No edition effect.'],
  ['Edition', 'Foil', '+50 Chips. +$2 sell value.'],
  ['Edition', 'Holographic', '+10 Mult. +$3 sell value.'],
  ['Edition', 'Polychrome', '\u00d71.5 Mult. +$5 sell value.'],
  ['Edition', 'Negative', '+1 Joker or consumable slot. +$5 sell value.'],
  ['Sticker', 'Eternal', 'Cannot be sold or destroyed.'],
  ['Sticker', 'Perishable', 'Debuffed after 5 rounds.'],
  ['Sticker', 'Rental', 'Lose $3 at the end of the round.']
];
const modifiers = MODS.map(([cat, name, effect]) => ({
  id: slug(cat + '-' + name), name, kind: 'modifier', rarity: cat.toLowerCase(),
  cost: '\u2014', effect, stats: {}, tags: [cat], combos: [], verdict: '', flavor: '', file: null
}));

const extraGlossary = [
  { id: 'eternal', term: 'Eternal', category: 'Sticker', short: 'A Joker that cannot be sold or destroyed.', note: 'Eternal Jokers appear on Black Stake and above. They are powerful but lock a slot forever.', related: ['sticker', 'joker'] },
  { id: 'perishable', term: 'Perishable', category: 'Sticker', short: 'A Joker that debuffs itself after 5 rounds.', note: 'Perishable Jokers appear on Orange Stake and above. They are cheap tempo, not long-term investments.', related: ['sticker', 'debuffed'] },
  { id: 'rental', term: 'Rental', category: 'Sticker', short: 'A Joker that costs $3 at the end of every round.', note: 'Rental Jokers appear on Gold Stake. They are strong effects with a running cost; plan your economy around them.', related: ['sticker', 'economy'] },
  { id: 'skip', term: 'Skip', category: 'Run', short: 'Pass a Blind to take its Tag instead of playing it.', note: 'Skipping gives up the Blind reward and the Shop visit. Take it when the Tag is worth more than the round.', related: ['tag', 'blind'] },
  { id: 'level', term: 'Level', category: 'Poker', short: 'The upgrade level of a Poker Hand.', note: 'Planet cards raise a hand\u2019s level, adding chips and mult to its base score. Levels persist for the run.', related: ['planet', 'hand'] },
  { id: 'blind-size', term: 'Blind Size', category: 'Run', short: 'The score required to beat a Blind.', note: 'Blind size scales with Ante and Stake. Boss Blinds often multiply it or add a rule.', related: ['blind', 'ante', 'stake'] }
];
const glossary = [...old.glossary];
for (const t of extraGlossary) if (!glossary.some(g => g.id === t.id)) glossary.push(t);

const part = (id, numeral, label, title, short, blurb, intro, note, accent, tint, layout, entries) => ({
  id, numeral, label, title, short, blurb, intro, note, accent, tint, layout,
  legend: [['Chips', 'chips'], ['Mult', 'mult'], ['\u00d7Mult', 'xmult'], ['Money', 'money']],
  entries
});

const parts = [
  part('jokers', 'II', 'Jokers', 'The Jokers', '150 jokers, every rarity.',
    'The heart of the deck. Passive engines that bend every hand.',
    'Every Joker in the game, grouped by rarity. Hover a plate for its effect; click to pin it; click again to open the full page.',
    'Jokers are the run. The rest of the book is support.', '#3fae6a', '58,120,92', 'wall', jokers),
  part('tarots', 'III', 'Tarots', 'The Tarots', '22 one-shot rituals.',
    'Twenty-two ways to change a card, a suit, or the shape of the run.',
    'The full major arcana. Each Tarot is a single-use ritual; hover for the exact effect.',
    'Tarots are tempo. Spend them on the hand you are about to play.', '#8e6bd6', '86,64,128', 'wall', tarots),
  part('planets', 'IV', 'Planets', 'The Planets', '12 hands, levelled up.',
    'Permanent upgrades to the poker hands you keep playing.',
    'Every Planet card and the hand it levels. Hover for the chips and mult it adds.',
    'Planets compound. Pick a hand and keep feeding it.', '#29a9b8', '32,96,120', 'wall', planets),
  part('spectrals', 'V', 'Spectrals', 'The Spectrals', '18 strange rituals.',
    'The weird ones: copies, seals, destruction, and shortcuts.',
    'Spectral cards are the strange aisle of the shop. Hover for the cost and the consequence.',
    'Spectrals are powerful and often destroy something. Read before you cast.', '#4a7bd5', '64,80,150', 'wall', spectrals),
  part('vouchers', 'VI', 'Vouchers', 'The Vouchers', '32 shop upgrades.',
    'Permanent shop and run upgrades, in base and upgraded tiers.',
    'Every Voucher in the game. Hover for the effect; the base and upgraded tiers sit side by side.',
    'Vouchers are the long game. Buy the ones that fix your economy or your slots.', '#d9b45a', '120,92,40', 'wall', vouchers),
  part('decks', 'VI', 'Decks', 'The Decks', '15 starting decks.',
    'Every starting deck and the rule it changes.',
    'The fifteen base decks. Hover for the modifier each one brings to the run.',
    'The deck is the first decision of the run. Pick the one that supports your plan.', '#3fae6a', '70,100,90', 'wall', decks),
  part('packs', 'VI', 'Packs', 'The Booster Packs', '15 packs, three sizes.',
    'Arcana, Celestial, Standard, Buffoon, and Spectral packs.',
    'Every booster pack, its size, and what it contains. Hover for the pick count.',
    'Packs are tempo and variance. Buy them when you can use the contents now.', '#8e6bd6', '110,70,100', 'rows', packs),
  part('tags', 'VI', 'Tags', 'The Tags', '24 skip rewards.',
    'What you get for skipping a Blind.',
    'Every Tag in the game. Hover for the reward and the situation it is worth taking.',
    "A Tag is a trade: the Blind's money and Shop for a shortcut.", '#29a9b8', '90,90,110', 'wall', tags),
  part('bosses', 'VI', 'Boss Blinds', 'The Boss Blinds', '23 rules that ruin plans.',
    'Every Boss Blind and the rule it imposes.',
    'The full Boss Blind roster. Hover for the rule and the counter you need to bring.',
    'Boss Blinds are checks. Build a deck that can survive the ones that counter you.', '#c0453a', '130,60,60', 'wall', bosses),
  part('hands', 'VI', 'Poker Hands', 'The Poker Hands', '12 hands, base scores.',
    'The base chips and mult of every Poker Hand.',
    'Every Poker Hand and its level-1 score. Secret hands are included at the bottom.',
    'Know the base score before you build around a hand.', '#3fae6a', '60,100,110', 'rows', hands),
  part('stakes', 'VI', 'Stakes', 'The Stakes', '8 difficulty tiers.',
    'The cumulative rules that make each Stake harder.',
    'Every Stake in order. Hover for the rule it adds; each tier keeps the ones below it.',
    'Stakes stack. The run gets harder in specific, predictable ways.', '#d9b45a', '100,80,60', 'rows', stakes),
  part('modifiers', 'VI', 'Modifiers', 'The Modifiers', 'Enhancements, seals, editions, stickers.',
    'Everything that can be attached to a card or a Joker.',
    'The full modifier set: 8 enhancements, 4 seals, 5 editions, and 3 in-run stickers.',
    'Modifiers are multipliers on your cards. Learn the few that matter to your build.', '#8e6bd6', '80,80,120', 'rows', modifiers)
];

const out = {
  meta: { name: 'Cartomancy', subtitle: 'A Balatro Codex', generated: new Date().toISOString().slice(0, 10), total: parts.reduce((n, p) => n + p.entries.length, 0) },
  parts,
  reference: ['vouchers', 'decks', 'packs', 'tags', 'bosses', 'hands', 'stakes', 'modifiers'],
  glossaryIntro: old.glossaryIntro,
  glossary
};

fs.writeFileSync(root + '/data/cards.js', 'window.CODEX = ' + JSON.stringify(out, null, 2) + ';\n');

const manifest = [];
for (const p of parts) for (const e of p.entries) if (e.file) manifest.push({ part: p.id, id: e.id, file: e.file, url: 'https://balatrowiki.org/images/' + encodeURIComponent(e.file) });
fs.writeFileSync(root + '/data/art-manifest.json', JSON.stringify(manifest, null, 2) + '\n');

console.log('jokers', jokers.length, 'tarots', tarots.length, 'planets', planets.length, 'spectrals', spectrals.length);
console.log('vouchers', vouchers.length, 'decks', decks.length, 'packs', packs.length, 'tags', tags.length, 'bosses', bosses.length);
console.log('hands', hands.length, 'stakes', stakes.length, 'modifiers', modifiers.length, 'glossary', glossary.length);
console.log('total', out.meta.total, 'art', manifest.length);
console.log('rarity', jokers.reduce((a, e) => (a[e.rarity] = (a[e.rarity] || 0) + 1, a), {}));
console.log('sample baron', JSON.stringify(jokers.find(e => e.id === 'baron'), null, 1));
