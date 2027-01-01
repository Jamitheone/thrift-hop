// Thrift Hop: every rule of a Saturday as plain math. No three.js, no DOM, no clock. Money is always whole cents.
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pickOf = (r, a) => a[Math.floor(r() * a.length)];
const shuffle = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const money = (c) => '$' + (c % 100 ? (c / 100).toFixed(2) : String(c / 100));

// ---------- colour, cloth, cut
export const COLORS = {
  tomato: ['Tomato', '#d8463a', 5], raspberry: ['Raspberry', '#c73a68', 340], blush: ['Blush', '#f0b0b6', 355], rust: ['Rust', '#b9592c', 19], peach: ['Peach', '#f4b088', 24],
  marigold: ['Marigold', '#e8a42a', 40], butter: ['Butter', '#f5da84', 46], olive: ['Olive', '#838c42', 68], sage: ['Sage', '#a3bf9a', 105], forest: ['Forest', '#2f6650', 156],
  teal: ['Teal', '#2f8c8e', 181], sky: ['Sky', '#8cbde4', 206], cobalt: ['Cobalt', '#3a5fc0', 223], lilac: ['Lilac', '#b8a2de', 262], plum: ['Plum', '#723c68', 310],
  navy: ['Navy', '#2b3a66', -1], cocoa: ['Cocoa', '#6d4835', -1], camel: ['Camel', '#c89c68', -1], ivory: ['Ivory', '#f4ead6', -1], charcoal: ['Charcoal', '#403f47', -1],
};
export const PALETTES = {
  warm: { name: 'warm sunset colours', set: ['tomato', 'marigold', 'rust', 'peach', 'butter', 'raspberry'] },
  cool: { name: 'cool sea colours', set: ['teal', 'sky', 'cobalt', 'navy', 'sage', 'lilac'] },
  soft: { name: 'soft sorbet colours', set: ['blush', 'butter', 'sage', 'sky', 'lilac', 'peach'] },
  earthy: { name: 'earthy colours', set: ['olive', 'forest', 'rust', 'cocoa', 'camel', 'marigold'] },
  bold: { name: 'big bold colours', set: ['tomato', 'raspberry', 'cobalt', 'marigold', 'teal', 'plum'] },
};
export const FABRICS = { gingham: 'gingham', floral: 'floral', denim: 'denim', knit: 'knit', cord: 'corduroy', dots: 'polka dot', stripe: 'striped', plaid: 'plaid', satin: 'satin', suede: 'suede', linen: 'linen', swirl: 'swirl print', crochet: 'crochet', leather: 'leather', straw: 'straw', canvas: 'canvas' };
const BUSY = new Set(['gingham', 'floral', 'dots', 'stripe', 'plaid', 'swirl']);
export const ERAS = ['60s', '70s', '80s', '90s'];
// slot, name, fabrics, eras it was made in, worth in dollars, what the hardware clue looks like
export const TYPES = {
  tee: ['top', 'tee', ['stripe', 'linen'], ['70s', '80s', '90s'], 14, 'hem'], blouse: ['top', 'blouse', ['floral', 'dots', 'satin', 'gingham', 'swirl'], ['60s', '70s', '80s'], 24, 'buttons'],
  sweater: ['top', 'sweater', ['knit', 'stripe'], ['60s', '70s', '80s', '90s'], 28, 'cuffs'], camp: ['top', 'camp shirt', ['linen', 'floral', 'stripe', 'plaid', 'swirl'], ['60s', '80s', '90s'], 22, 'buttons'],
  mini: ['bottom', 'mini skirt', ['cord', 'suede', 'denim', 'plaid'], ['60s', '70s', '90s'], 22, 'zipper'], midi: ['bottom', 'pleated skirt', ['satin', 'plaid', 'floral', 'dots', 'gingham'], ['60s', '70s', '80s'], 28, 'zipper'],
  flares: ['bottom', 'flares', ['denim', 'cord'], ['70s'], 34, 'zipper'], trousers: ['bottom', 'wide trousers', ['linen', 'plaid', 'cord', 'denim'], ['60s', '80s', '90s'], 30, 'zipper'],
  shift: ['dress', 'shift dress', ['dots', 'swirl', 'gingham', 'linen'], ['60s'], 40, 'zipper'], wrap: ['dress', 'wrap dress', ['floral', 'swirl', 'satin', 'dots'], ['70s', '80s'], 44, 'ties'], sun: ['dress', 'sundress', ['gingham', 'floral', 'linen', 'stripe'], ['60s', '70s', '90s'], 36, 'buttons'],
  jean: ['outer', 'jean jacket', ['denim', 'cord'], ['70s', '80s', '90s'], 46, 'buttons'], cardi: ['outer', 'cardigan', ['knit', 'crochet'], ['60s', '70s', '90s'], 34, 'buttons'],
  trench: ['outer', 'long coat', ['linen', 'plaid', 'suede'], ['60s', '70s', '90s'], 70, 'buttons'], bomber: ['outer', 'bomber jacket', ['satin', 'suede'], ['80s', '90s'], 58, 'zipper'],
  sneakers: ['shoes', 'sneakers', ['canvas'], ['80s', '90s'], 24, 'eyelets'], boots: ['shoes', 'tall boots', ['leather', 'suede'], ['60s', '70s'], 60, 'zipper'], janes: ['shoes', 'mary janes', ['leather', 'satin'], ['60s', '90s'], 38, 'buckle'], loafers: ['shoes', 'loafers', ['leather', 'suede'], ['60s', '70s', '80s'], 42, 'buckle'],
  tote: ['bag', 'tote bag', ['canvas', 'stripe', 'gingham'], ['70s', '80s', '90s'], 16, 'rivets'], saddle: ['bag', 'saddle bag', ['leather', 'suede'], ['60s', '70s'], 48, 'buckle'], basket: ['bag', 'basket bag', ['straw'], ['60s', '70s', '90s'], 26, 'clasp'],
  beret: ['hat', 'beret', ['knit', 'linen'], ['60s', '80s', '90s'], 18, 'band'], sunhat: ['hat', 'sun hat', ['straw'], ['60s', '70s'], 22, 'band'], scarf: ['hat', 'head scarf', ['satin', 'dots', 'swirl', 'floral'], ['60s', '70s', '80s'], 16, 'edge'],
};
export const SLOTS = ['outer', 'top', 'bottom', 'dress', 'shoes', 'bag', 'hat'];
export const slotOf = (it) => TYPES[it.t][0];
const FREE_COLOR = { denim: ['cobalt', 'navy', 'sky', 'charcoal', 'ivory'], suede: ['rust', 'camel', 'cocoa', 'olive', 'marigold', 'plum', 'teal'], leather: ['cocoa', 'camel', 'tomato', 'charcoal', 'ivory', 'cobalt', 'forest', 'raspberry'], straw: ['camel', 'butter', 'peach', 'rust', 'sage', 'sky', 'raspberry'] };
export const colorsFor = (f) => FREE_COLOR[f] || Object.keys(COLORS);
export const TAGS = { pink: '#f06a92', blue: '#5b9be0', yellow: '#f2c437', green: '#69b578' };
export const FLAWS = [null, 'a missing button', 'a tiny moth hole', 'a loose hem thread', 'a faded shoulder', 'a small tea stain'];
const FLAW_CUT = [1, .8, .75, .9, .8, .7];
// the four things a careful shopper checks. Three or four good ones is always a gem, and nothing else is.
export const CLUES = ['label', 'lining', 'hardware', 'stitch'];
export const isGem = (it) => it.q.filter(Boolean).length >= 3;
export const itemName = (it) => `${COLORS[it.c][0]} ${FABRICS[it.f] === TYPES[it.t][1] ? '' : FABRICS[it.f] + ' '}${TYPES[it.t][1]}`;
export const worthOf = (it) => Math.round(TYPES[it.t][4] * (.55 + .3 * it.q.filter(Boolean).length) * FLAW_CUT[it.flaw]) * 100;
export const STORIES = ['Danced at a rooftop party until the lights came on.', 'There is a ticket stub in the pocket from a matinee long ago.', 'Someone sewed a tiny heart inside the cuff.', 'It smells faintly of oranges.', 'Worn once, to a wedding on a boat.', 'A pressed violet slipped out of the lining.', 'It won second prize at a county fair.', 'The pocket held a shopping list: pears, ribbon, stamps.', 'It has been to the seaside at least nine times.', 'Made at a kitchen table from a paper pattern.', 'It waited thirty years at the back of a wardrobe for you.', 'Someone wore this to learn to drive.', 'A dance card is still tucked inside, every line full.', 'It was somebody\'s lucky exam outfit.', 'The first owner had excellent taste and a very loud laugh.', 'It crossed the country in a yellow suitcase.'];

export function makeItem(r, id, { t, e, c, gem, lo, hi, slot, tag } = {}) {
  let types = Object.keys(TYPES).filter((k) => (!t || k === t) && (!slot || TYPES[k][0] === slot) && (!e || TYPES[k][3].includes(e)));
  if (c) types = types.filter((k) => TYPES[k][2].some((f) => colorsFor(f).some((x) => c.includes(x))));
  t = pickOf(r, types); const T = TYPES[t], fabs = T[2].filter((f) => !c || colorsFor(f).some((x) => c.includes(x))), f = pickOf(r, fabs), cols = colorsFor(f).filter((x) => !c || c.includes(x));
  const col = pickOf(r, cols), c2 = pickOf(r, ['ivory', 'butter', 'blush', 'navy', 'tomato', 'forest', 'sky', 'marigold'].filter((x) => x !== col));
  const good = gem ? 3 + (r() < .35 ? 1 : 0) : Math.floor(r() * 2.6), q = shuffle(r, [0, 1, 2, 3].map((i) => i < good));
  const flaw = r() < (gem ? .2 : .42) ? 1 + Math.floor(r() * 5) : 0;
  const it = { id, t, f, c: col, c2, e: e || pickOf(r, T[3]), q, flaw: flaw === 1 && T[5] !== 'buttons' ? 3 : flaw, price: 0, tag: tag || pickOf(r, Object.keys(TAGS)), story: Math.floor(r() * STORIES.length) };
  it.price = Math.max(100, Math.min(Math.round((lo + r() * (hi - lo)) / 50) * 50, Math.round(worthOf(it) * 1.4 / 50) * 50)); return it; // never a tag that feels like a trick
}

// ---------- one Saturday
export const FRIENDS = [{ name: 'Clementine', hue: 'marigold', skin: 5, hair: 2, hc: 0 }, { name: 'Juniper', hue: 'sage', skin: 1, hair: 0, hc: 3 }, { name: 'Pepper', hue: 'tomato', skin: 7, hair: 3, hc: 0 }, { name: 'Marzipan', hue: 'lilac', skin: 3, hair: 4, hc: 5 }, { name: 'Sorrel', hue: 'teal', skin: 4, hair: 5, hc: 1 }];
export const OCCASIONS = [
  ['a picnic by the pond', 'Bring the jam. I am bringing the blanket and too many olives.'], ['the roller disco', 'They fixed the mirror ball. We are not missing this.'], ['a gallery opening', 'Free cheese and we get to say "hmm" at things.'],
  ['brunch with my grandmother', 'She will comment on everything. She will love you.'], ['the outdoor movie', 'It is a romance with a dog in it, so I will be crying.'], ['a rooftop birthday', 'There will be string lights and at least three cakes.'],
  ['the flower market', 'I need moral support and someone to carry peonies.'], ['the record fair', 'I am finding that one song if it takes all night.'], ['a train trip to the coast', 'Window seats, sandwiches, dramatic staring.'], ['the bake sale', 'I am judging. You are my very stylish assistant.'],
];
const WANT = { outer: 'a jacket or coat', dress: 'a dress', bottom: 'a great skirt or trousers', top: 'a top with personality', bag: 'a proper bag', shoes: 'good shoes' };
export const PLACES = { market: 'Corner Market', barn: 'The Thrift Barn', yard: 'Yard Sale', boutique: 'Second Bloom', home: 'Home' };
export const COUPONS = {
  p15: { k: 'pct', v: 15, title: '15% off', note: 'Any total' }, p20: { k: 'pct', v: 20, title: '20% off', note: 'Any total' }, p30: { k: 'pct', v: 30, min: 2000, title: '30% off', note: 'When the total is $20 or more' },
  d3: { k: 'off', v: 300, title: '$3 off', note: 'Any total' }, d5: { k: 'off', v: 500, title: '$5 off', note: 'Any total' }, d8: { k: 'off', v: 800, min: 2400, title: '$8 off', note: 'When the total is $24 or more' }, free: { k: 'free', n: 3, title: 'Cheapest free', note: 'With three pieces or more' },
};
export const START_CASH = 4000, STACK = 3;
export function saturday(seed, n = 1) {
  const r = rng(seed * 7919 + n * 104729), friend = pickOf(r, FRIENDS), [occasion, chat] = OCCASIONS[(n * 3 + Math.floor(r() * 3)) % OCCASIONS.length], era = pickOf(r, ERAS), pal = pickOf(r, Object.keys(PALETTES));
  const wants = Object.keys(WANT).filter((s) => Object.values(TYPES).some((T) => T[0] === s && T[3].includes(era) && T[2].some((f) => colorsFor(f).some((c) => PALETTES[pal].set.includes(c))))), want = pickOf(r, wants), half = pickOf(r, Object.keys(TAGS));
  const c = PALETTES[pal].set, fit = (o) => ({ e: era, c, ...o }), price = { barn: { lo: 400, hi: 1500 }, yard: { lo: 300, hi: 1200 }, boutique: { lo: 1200, hi: 3200 } };
  const plan = { // duplicates of what the friend wants wait in more than one shop, so any order works
    barn: [fit({ slot: want, hi: 1200, tag: half }), fit({}), { gem: true }, { gem: true }, { tag: half }, { slot: 'bottom' }, { slot: 'top' }, { slot: 'shoes' }, { slot: 'outer' }, {}, {}, {}, {}, {}],
    yard: [fit({ gem: true }), fit({ slot: want }), { slot: 'bag' }, { slot: 'dress' }, { slot: 'hat' }, {}, {}, {}, {}],
    boutique: [fit({ slot: want, gem: true, hi: 2400 }), { gem: true }, { gem: true }, { gem: true }, fit({}), { slot: 'dress' }, { slot: 'shoes' }, {}, {}, {}],
  };
  const racks = {}; for (const p in plan) racks[p] = shuffle(r, plan[p].map((o, i) => makeItem(r, `${n}-${p}-${i}`, { ...price[p], ...o })));
  const pages = shuffle(r, Object.keys(COUPONS)).slice(0, 3); if (!pages.some((k) => COUPONS[k].k === 'pct')) pages[0] = 'p20'; if (!pages.some((k) => COUPONS[k].k === 'off')) pages[2] = 'd5';
  const kinds = Object.keys(SELLERS), sellerKind = kinds[(n + Math.floor(r() * 2)) % kinds.length];
  return { seed, n, friend, occasion, chat, era, pal, want, half, racks, pages, wind: Array.from({ length: 6 }, () => pickOf(r, ['p15', 'd3', 'd3', 'p20', 'd5'])), seller: sellerKind, yard: Math.floor(r() * 3), decor: shuffle(r, Object.keys(DECOR)).slice(0, 3), theme: n % 4,
    ask: `Help me shine for ${occasion}? I am dreaming of ${WANT[want]}, very ${era}, in ${PALETTES[pal].name}.` };
}
export const wantText = (w) => WANT[w];
export const tagPrice = (it, half) => half && it.tag === half ? Math.round(it.price / 2) : it.price;

// ---------- the till
export function ring(prices, stack) {
  let t = prices.reduce((a, b) => a + b, 0); const start = t, steps = [];
  for (const id of stack) { const c = COUPONS[id], ok = t >= (c.min || 0) && prices.length >= (c.n || 1) && t > 0; const off = !ok ? 0 : Math.min(t, c.k === 'pct' ? Math.round(t * c.v / 100) : c.k === 'off' ? c.v : Math.min(...prices)); steps.push({ id, ok, before: t, off, after: t - off }); t -= off; }
  return { start, total: t, saved: start - t, steps };
}
export function bestStack(prices, held) {
  let best = { stack: [], total: ring(prices, []).total }; const seen = new Set();
  const go = (stack, left) => { const k = stack.join(); if (seen.has(k)) return; seen.add(k); const t = ring(prices, stack).total; if (t < best.total) best = { stack, total: t }; if (stack.length < STACK) left.forEach((id, i) => go([...stack, id], left.filter((_, j) => j !== i))); };
  go([], held); return best;
}

// ---------- friendly haggling: every seller has a tell, and one kind of kindness that moves them. Nobody ever storms off.
export const SELLERS = {
  clearing: { who: 'The mover', tell: 'Boxes everywhere. They keep checking the time and the sky.', key: null, floor: .42, soft: .42, open: 'Everything must go before the truck comes. Make me an offer!' },
  tender: { who: 'The collector', tell: 'They smooth every sleeve before letting go of it.', key: 'story', floor: .8, soft: .45, open: 'Oh, you found that one. I wore it the summer I learned to swim.' },
  chatty: { who: 'The neighbour', tell: 'Leaning on the table, lemonade in hand, hoping for company.', key: 'chat', floor: .76, soft: .42, open: 'Lovely day for it! Have you come far?' },
  proud: { who: 'The dressmaker', tell: 'Chin up, tape measure round the neck. These seams were done by hand.', key: 'praise', floor: .8, soft: .48, open: 'Take your time. I made half of these myself.' },
};
export const TALK = { story: ['Ask for its story', { tender: 'Really? You want to hear it? Sit, sit. Oh, you should have it.', chatty: 'Hm, no idea! My cousin left it here.', proud: 'The story is in the seams, dear.', clearing: 'Long story, short morning!' }], chat: ['Chat about the day', { chatty: 'Ha! You are good company. Here, have a lemonade.', tender: 'Mm. Yes, very warm.', proud: 'I suppose the light is good for sewing.', clearing: 'Nice day for lifting boxes!' }], praise: ['Admire the work', { proud: 'You noticed the seams. Nobody notices the seams!', tender: 'It is nice, isn\'t it. I remember the day I got it.', chatty: 'Oh, stop! I just bought it, I did not make it.', clearing: 'Great, then take it home with you!' }] };
export function haggle(kind, tag) { return { kind, tag, mood: .5, warm: false, tried: [], offers: 0, ask: tag, done: false, paid: 0, say: SELLERS[kind].open, final: false }; }
export const floorOf = (h) => Math.ceil(h.tag * (h.warm || !SELLERS[h.kind].key ? SELLERS[h.kind].soft : SELLERS[h.kind].floor) / 25) * 25;
export function talk(h, what) { if (h.done || h.tried.includes(what)) return h; h.tried.push(what); const hit = SELLERS[h.kind].key === what; h.say = TALK[what][1][h.kind]; h.mood = Math.min(1, h.mood + (hit ? .4 : .06)); if (hit) { h.warm = true; h.ask = Math.min(h.ask, Math.round(h.tag * .85 / 25) * 25); } return h; }
export function offer(h, c) {
  if (h.done) return h; c = Math.max(0, Math.min(h.ask, Math.round(c))); const f = floorOf(h); h.offers++;
  if (c >= f || c >= h.ask) { h.done = true; h.paid = c; h.mood = Math.min(1, h.mood + .2); h.say = c <= f * 1.12 ? 'Oh, you are good at this. Deal!' : 'Deal! Pleasure doing business.'; return h; }
  if (h.offers >= 3) { h.final = true; h.ask = Math.max(f, Math.min(h.ask, Math.round((f + h.ask) / 2 / 25) * 25)); h.say = `Let us meet at ${money(h.ask)} and both be happy.`; return h; }
  const near = c > f * .8; h.mood = Math.max(.15, h.mood - (near ? .04 : .14)); h.ask = Math.max(f, Math.round((h.ask * .62 + Math.max(c, f) * .38) / 25) * 25); h.say = near ? `So close. ${money(h.ask)} and it is yours.` : `Ha! Bless you. How about ${money(h.ask)}?`; return h;
}

// ---------- the mirror
const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
export function pairScore(a, b) { const A = COLORS[a][2], B = COLORS[b][2]; if (A < 0 || B < 0) return A < 0 && B < 0 ? 86 : 94; const d = hueGap(A, B); return d <= 32 ? 100 : d <= 62 ? 84 : d < 105 ? 60 : d < 140 ? 78 : 96; }
export const wornList = (w) => SLOTS.map((s) => w[s]).filter(Boolean);
export const isDressed = (w) => !!(w.dress || (w.top && w.bottom));
export function judge(w, day) {
  const L = wornList(w); if (!L.length) return { colour: 0, era: 0, ask: 0, total: 0, hearts: 0, notes: [] };
  let s = 0, k = 0; const big = (it) => ({ dress: 3, outer: 2.5, top: 2, bottom: 2 }[slotOf(it)] || 1);
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const m = big(L[i]) * big(L[j]); s += pairScore(L[i].c, L[j].c) * m; k += m; }
  let colour = k ? s / k : 80; const busy = L.filter((i) => BUSY.has(i.f) && big(i) >= 2).length; if (busy > 1) colour -= 8 * (busy - 1); if (L.length >= 4) colour += 4;
  const same = Math.max(...ERAS.map((e) => L.filter((i) => i.e === e).length)) / L.length, right = L.filter((i) => i.e === day.era).length / L.length, era = 40 + 20 * same + 60 * Math.min(1, right * 1.5);
  const P = PALETTES[day.pal].set, inPal = L.filter((i) => P.includes(i.c)).length, hasWant = L.some((i) => slotOf(i) === day.want), perfect = L.some((i) => slotOf(i) === day.want && i.e === day.era && P.includes(i.c));
  const ask = 25 + (hasWant ? 20 : 0) + Math.min(35, inPal * 18) + (perfect ? 20 : 0);
  const cl = (v) => Math.round(Math.max(0, Math.min(100, v))), out = { colour: cl(colour), era: cl(era), ask: cl(ask) }; out.total = Math.round((out.colour + out.era + out.ask) / 3);
  out.hearts = !isDressed(w) ? Math.min(2, 1 + (out.total > 60)) : out.total >= 88 ? 5 : out.total >= 72 ? 4 : 3; out.perfect = perfect;
  out.notes = [out.colour >= 90 ? 'The colours are singing.' : out.colour >= 75 ? 'Those colours get along nicely.' : 'A brave mix of colours. I like brave.', out.era >= 85 ? `Pure ${day.era}. I can hear the radio.` : out.era >= 65 ? `A little ${day.era} sparkle in there.` : 'Every decade at once. Very you.', perfect ? 'And that is EXACTLY the piece I dreamed of.' : hasWant ? `You even found ${WANT[day.want]}.` : 'You always look like yourself, and that is the point.'];
  return out;
}
export function bestOutfit(items, day) {
  const by = (s) => items.filter((i) => slotOf(i) === s); let best = null, top = -1; const val = (w) => { const j = judge(w, day); return j.total + (isDressed(w) ? 200 : 0) + wornList(w).length * .5; };
  const bases = [...by('dress').map((d) => ({ dress: d })), ...by('top').flatMap((t) => by('bottom').map((b) => ({ top: t, bottom: b })))]; if (!bases.length) bases.push({ top: by('top')[0], bottom: by('bottom')[0] });
  bases.sort((a, b) => val(b) - val(a)); for (let w of bases.slice(0, 14)) { for (const s of ['outer', 'shoes', 'bag', 'hat']) { let v = val(w), keep = w; for (const i of by(s)) { const x = { ...w, [s]: i }, y = val(x) + (s === 'shoes' ? 4 : 0); if (y > v) { v = y; keep = x; } } w = keep; } const v = val(w); if (v > top) { top = v; best = w; } }
  return best;
}
export function wear(w, it) { const s = slotOf(it), x = { ...w }; if (x[s]?.id === it.id) { delete x[s]; return x; } x[s] = it; if (s === 'dress') { delete x.top; delete x.bottom; } if (s === 'top' || s === 'bottom') delete x.dress; return x; }

// ---------- things for the room, from the yard sale
export const DECOR = { lamp: ['Mushroom lamp', 400], fern: ['Fern in a teapot', 300], records: ['Crate of records', 500], rug: ['Round rug', 600], poster: ['Travel poster', 250], globe: ['Tiny globe', 350], cat: ['Ceramic cat', 200], clock: ['Sunburst clock', 450], vase: ['Tulip vase', 250], stool: ['Painted stool', 400], phone: ['Curly cord phone', 300], disco: ['Mirror ball', 500] };
export const DECOR_AT = { lamp: [.84, .59], fern: [.9, .87], records: [.7, .87], rug: [.4, .86], poster: [.14, .37], globe: [.71, .59], cat: [.53, .87], clock: [.13, .2], vase: [.6, .59], stool: [.09, .8], phone: [.5, .59], disco: [.31, .2] };

// ---------- the save. Damaged data loses only the damaged part, never the game.
export const LOOKS = { skin: 8, hair: 8, hc: 8, shape: 4, glasses: 4, scoot: 6, dog: 4 };
const STARTER = [['tee', 'linen', 'ivory', 'navy', '90s'], ['trousers', 'denim', 'cobalt', 'ivory', '90s'], ['sneakers', 'canvas', 'ivory', 'tomato', '90s'], ['tote', 'canvas', 'camel', 'ivory', '90s'], ['sun', 'linen', 'sage', 'ivory', '90s']].map(([t, f, c, c2, e], i) => ({ id: 's' + i, t, f, c, c2, e, q: [false, false, false, true], flaw: 0, price: 0, tag: 'blue', story: 15 }));
export const fresh = () => ({ v: 1, made: false, me: { skin: 3, hair: 1, hc: 1, shape: 1, glasses: 0, scoot: 0, dog: 1 }, sat: 1, seed: 1, cash: START_CASH, saved: 0, best: 0, closet: STARTER.map((i) => ({ ...i })), looks: [], decor: [], coupons: ['p15'], wear: ['s0', 's1', 's2'], day: null, mute: false, music: true, taught: [] });
const int = (v, lo, hi, d) => Number.isFinite(v) && v >= lo && v <= hi ? Math.floor(v) : d, arr = (v) => Array.isArray(v) ? v : [];
export function cleanItem(j) {
  if (!j || typeof j !== 'object' || typeof j.id !== 'string' || !Object.hasOwn(TYPES, j.t) || !TYPES[j.t][2].includes(j.f) || !Object.hasOwn(COLORS, j.c) || !Object.hasOwn(COLORS, j.c2) || !ERAS.includes(j.e) || !Array.isArray(j.q) || j.q.length !== 4) return null;
  return { id: j.id.slice(0, 40), t: j.t, f: j.f, c: j.c, c2: j.c2, e: j.e, q: j.q.map(Boolean), flaw: int(j.flaw, 0, 5, 0), price: int(j.price, 0, 1e5, 0), tag: Object.hasOwn(TAGS, j.tag) ? j.tag : 'blue', story: int(j.story, 0, STORIES.length - 1, 0), ...(j.paid !== undefined ? { paid: int(j.paid, 0, 1e5, 0) } : {}) };
}
export const freshDay = () => ({ done: [], bag: [], coins: [], wind: [], x: null, z: null, h: 0, target: null, met: false });
export function load(text) {
  const s = fresh(); let j; try { j = JSON.parse(text); } catch { return s; } if (!j || typeof j !== 'object' || Array.isArray(j)) return s;
  s.made = j.made === true; for (const k in LOOKS) s.me[k] = int(j.me?.[k], 0, LOOKS[k] - 1, s.me[k]);
  s.sat = int(j.sat, 1, 1e6, 1); s.seed = int(j.seed, 1, 4e9, 1); s.cash = int(j.cash, 0, 1e7, START_CASH); s.saved = int(j.saved, 0, 1e9, 0); s.best = int(j.best, 0, 1e9, 0); s.mute = j.mute === true; s.music = j.music !== false;
  const seen = new Set(), uniq = (a) => a.map(cleanItem).filter((i) => i && !seen.has(i.id) && seen.add(i.id));
  s.closet = uniq(arr(j.closet)); for (const i of STARTER) if (!seen.has(i.id)) { s.closet.push({ ...i }); seen.add(i.id); }
  s.coupons = arr(j.coupons).filter((c) => Object.hasOwn(COUPONS, c)).slice(-99); if (!Array.isArray(j.coupons)) s.coupons = ['p15'];
  s.decor = arr(j.decor).filter((d) => d && Object.hasOwn(DECOR, d.d) && Number.isFinite(d.x) && Number.isFinite(d.y)).map((d) => ({ d: d.d, x: Math.max(0, Math.min(1, d.x)), y: Math.max(0, Math.min(1, d.y)) })).filter((d, i, a) => a.findIndex((e) => e.d === d.d) === i);
  s.looks = arr(j.looks).filter((l) => l && Array.isArray(l.items)).map((l) => ({ sat: int(l.sat, 1, 1e6, 1), hearts: int(l.hearts, 1, 5, 3), friend: FRIENDS.some((f) => f.name === l.friend) ? l.friend : 'Juniper', occasion: typeof l.occasion === 'string' ? l.occasion.slice(0, 60).replace(/[<>&]/g, '') : '', items: l.items.map(cleanItem).filter(Boolean) })).filter((l) => l.items.length).slice(-40);
  s.wear = arr(j.wear).filter((id) => s.closet.some((i) => i.id === id)); if (!s.wear.length) s.wear = ['s0', 's1', 's2']; s.taught = arr(j.taught).filter((t) => typeof t === 'string').slice(0, 30);
  const d = j.day; if (d && typeof d === 'object' && !Array.isArray(d)) { const f = freshDay(); f.done = arr(d.done).filter((p) => Object.hasOwn(PLACES, p) && p !== 'home'); f.bag = uniq(arr(d.bag)).map((i) => ({ paid: 0, ...i })); f.coins = arr(d.coins).filter((i) => Number.isInteger(i) && i >= 0 && i < 99); f.wind = arr(d.wind).filter((i) => Number.isInteger(i) && i >= 0 && i < 6); f.met = d.met === true;
    if (Number.isFinite(d.x) && Number.isFinite(d.z) && Math.hypot(d.x, d.z) < 130) { f.x = d.x; f.z = d.z; f.h = Number.isFinite(d.h) ? d.h : 0; } if (Object.hasOwn(PLACES, d.target)) f.target = d.target; s.day = f; }
  return s;
}
// numbers that only go up as you play, most important first. Tells a newer game from an older copy.
export const rank = (s) => [+s.made, s.sat, s.saved, s.closet.length, s.decor.length, s.day ? 1 : 0, s.day?.done.length || 0, s.day?.bag.length || 0, s.day?.coins.length || 0, s.taught.length];
// ---------- what the player does, as pure state changes
export function buy(s, place, items, prices, total, used = []) {
  if (total > s.cash || !items.length) return false; const sum = prices.reduce((a, b) => a + b, 0) || 1; let left = total;
  items.forEach((it, i) => { const share = i === items.length - 1 ? left : Math.min(left, Math.round(total * prices[i] / sum)); left -= share; s.day.bag.push({ ...it, paid: share }); });
  s.cash -= total; for (const u of used) { const i = s.coupons.indexOf(u); if (i >= 0) s.coupons.splice(i, 1); } visit(s, place); return true;
}
export function visit(s, place) { if (!s.day.done.includes(place)) s.day.done.push(place); }
export const savedOn = (it) => Math.max(0, worthOf(it) - (it.paid || 0));
export function finishDay(s, day, worn) {
  const j = judge(worn, day), saved = s.day.bag.reduce((a, i) => a + savedOn(i), 0), have = new Set(s.closet.map((i) => i.id)); s.closet.push(...s.day.bag.filter((i) => !have.has(i.id))); s.wear = wornList(worn).map((i) => i.id);
  s.looks.push({ sat: s.sat, hearts: j.hearts, friend: day.friend.name, occasion: day.occasion, items: wornList(worn) }); s.looks = s.looks.slice(-40); s.saved += saved; const record = saved > s.best; if (record) s.best = saved;
  s.sat++; s.cash += START_CASH; s.day = null; return { ...j, saved, record };
}
