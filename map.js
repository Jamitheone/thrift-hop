// The town as numbers: roads, lots, trees, where the doors are, and how the scooter moves. No three.js here either.
import { rng } from './sim.js';
const spline = (P, closed, step = 2) => { const n = P.length, out = [], at = (i) => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], k = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step)); for (let j = 0; j < k; j++) { const t = j / k, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); out.push([f(0), f(1)]); } }
  if (!closed) out.push(P[n - 1]); return out; };
export const ROADS = [
  { name: 'ring', closed: true, half: 3.6, walk: 1.8, pts: spline([[-96, -14], [-80, -70], [-16, -92], [58, -82], [97, -26], [90, 46], [34, 84], [-42, 82], [-90, 42]], true) },
  { name: 'main', closed: false, half: 4, walk: 2.6, pts: spline([[-97, -2], [-52, 8], [0, 0], [50, -9], [98, 0]], false) },
  { name: 'cross', closed: false, half: 3.6, walk: 2.2, pts: spline([[-14, -91], [7, -46], [0, 0], [-12, 42], [-4, 86]], false) },
];
export const PATHS = [{ half: 1.3, pts: spline([[11, 11], [22, 24], [27, 45], [38, 62], [44, 80]], false) }, { half: 1.3, pts: spline([[24, 28], [44, 25], [64, 34], [86, 40]], false) }];
export const PLAZA = { x: 0, z: 0, r: 15 }, POND = { x: 49, z: 45, r: 10.5 }, FOUNTAIN = { x: 0, z: 0, r: 3.1 }, EDGE = 122;
const near = (pts, x, z) => { let b = 1e9; for (const p of pts) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); };
export const roadDist = (x, z) => Math.min(...ROADS.map((r) => near(r.pts, x, z) - r.half));
const inPark = (x, z, m = 0) => ((x - 47) / (34 + m)) ** 2 + ((z - 42) / (28 + m)) ** 2 < 1;
export const inLot = (L, x, z, m = 0) => { const c = Math.cos(L.a), s = Math.sin(L.a), dx = x - L.x, dz = z - L.z; return Math.abs(dx * c - dz * s) < L.w / 2 + m && Math.abs(dx * s + dz * c) < L.d / 2 + m; };
const clash = (A, B, m) => { for (const [P, Q] of [[A, B], [B, A]]) for (const u of [-1, -.33, .33, 1]) for (const v of [-1, 0, 1]) { const c = Math.cos(P.a), s = Math.sin(P.a), lx = u * P.w / 2, lz = v * P.d / 2; if (inLot(Q, P.x + lx * c + lz * s, P.z - lx * s + lz * c, m)) return true; } return false; };

export function buildTown() {
  const r = rng(424242), lots = [], trees = [], posts = [], places = {};
  // a lot faces the road: local +z is the front door
  const lotAt = (road, i, side, w, d, gap) => { const P = road.pts, n = P.length, p = P[i], q = P[(i + 1) % n] || p, o = P[i - 1] || p, tx = q[0] - o[0], tz = q[1] - o[1], l = Math.hypot(tx, tz) || 1, nx = -tz / l * side, nz = tx / l * side, off = road.half + road.walk + gap + d / 2; return { x: p[0] + nx * off, z: p[1] + nz * off, a: Math.atan2(-nx, -nz), w, d, nx, nz, px: p[0], pz: p[1], road: road.name }; };
  const free = (L, m = .4) => { for (const u of [-1, -.5, 0, .5, 1]) for (const v of [-1, 0, 1]) { const c = Math.cos(L.a), s = Math.sin(L.a), lx = u * L.w / 2, lz = v * L.d / 2, x = L.x + lx * c + lz * s, z = L.z - lx * s + lz * c; if (roadDist(x, z) < 1.7 || Math.hypot(x, z) < PLAZA.r + 1 || inPark(x, z) || Math.hypot(x, z) > EDGE - 2) return false; } return !lots.some((o) => clash(L, o, m)); };
  const idx = (road, f) => Math.floor(f * road.pts.length), [ring, main, cross] = ROADS;
  const add = (key, road, f, side, w, d, gap, o) => { const L = { ...lotAt(road, idx(road, f), side, w, d, gap), kind: key, key, ...o }; lots.push(L); const off = road.half - .6; places[key] = { x: L.px + L.nx * off, z: L.pz + L.nz * off, lot: L }; };
  add('barn', ring, .13, -1, 17, 13, 7, { h: 8 }); add('boutique', main, .68, 1, 11, 9, .4, { h: 7.6 }); add('market', main, .27, -1, 13, 9, .4, { h: 5.4 }); add('home', ring, .42, -1, 10, 8.5, 6, { h: 5.4 });
  add('yard0', ring, .8, 1, 10, 8, 7, { h: 5 }); add('yard1', ring, .72, -1, 10, 8, 7, { h: 5 }); add('yard2', ring, .9, 1, 10, 8, 7, { h: 5 });
  let n = 0; for (const [road, kind, gapA, dw] of [[main, 'shop', .4, [7.5, 11]], [cross, 'shop', .4, [7.5, 10.5]], [ring, 'cottage', 5, [8, 11]]]) for (const side of [1, -1]) for (let i = 2, P = road.pts; i < P.length - 2;) {
    const w = dw[0] + r() * (dw[1] - dw[0]), d = kind === 'shop' ? 8 + r() * 1.5 : 7 + r() * 2, L = { ...lotAt(road, i, side, w, d, gapA), kind, h: kind === 'shop' ? 6.4 + Math.floor(r() * 3) * 1.6 : 4.4 + r() * 1.2, id: n };
    if (free(L, kind === 'shop' ? .05 : 2)) { lots.push(L); n++; i += Math.max(1, Math.floor((w + (kind === 'shop' ? .4 : 5 + r() * 7)) / 2)); } else i++; }
  const ok = (x, z, m) => roadDist(x, z) > m && Math.hypot(x, z) > PLAZA.r + 2 && Math.hypot(x - POND.x, z - POND.z) > POND.r + 2 && !lots.some((L) => inLot(L, x, z, 1.6)) && PATHS.every((p) => near(p.pts, x, z) > p.half + 1) && !Object.values(places).some((p) => { const L = p.lot, dx = x - p.x, dz = z - p.z, t = -(dx * L.nx * -1 + dz * L.nz * -1), side = Math.abs(dx * L.nz - dz * L.nx); return t > -2 && t < 16 && side < 7; }) && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < 4.2);
  for (const road of [main, cross]) for (const side of [1, -1]) for (let i = 4; i < road.pts.length - 4; i += 7) { const L = lotAt(road, i, side, 0, 0, -.7); if (Math.hypot(L.x, L.z) > PLAZA.r + 3 && !Object.values(places).some((p) => Math.hypot(p.x - L.x, p.z - L.z) < 6) && ROADS.every((q) => q === road || near(q.pts, L.x, L.z) > q.half + 1)) (i % 2 ? posts : trees).push({ x: L.x, z: L.z, s: .72 + r() * .12, k: 0, street: true }); }
  for (let k = 0; k < 900 && trees.length < 175; k++) { const park = k < 220, x = park ? 13 + r() * 68 : (r() * 2 - 1) * 128, z = park ? 14 + r() * 56 : (r() * 2 - 1) * 128, R = Math.hypot(x, z); if (R > 134 || (park && !inPark(x, z, -2)) || !ok(x, z, 3.2)) continue; trees.push({ x, z, s: .85 + r() * .6, k: Math.floor(r() * 3) }); }
  const benches = []; for (const a of [.7, 2.2, 3.9, 5.4]) benches.push({ x: POND.x + Math.cos(a) * (POND.r + 2.4), z: POND.z + Math.sin(a) * (POND.r + 2.4), a: Math.PI / 2 - a + Math.PI }); for (const a of [.35, 1.9, 3.5, 5.0]) benches.push({ x: Math.cos(a) * 7.5, z: Math.sin(a) * 7.5, a: Math.PI / 2 - a });
  const T = { lots, trees, posts, benches, places }; T.solid = [...trees.map((t) => [t.x, t.z, .55]), ...posts.map((t) => [t.x, t.z, .3]), ...benches.map((b) => [b.x, b.z, .9]), [FOUNTAIN.x, FOUNTAIN.z, FOUNTAIN.r], [POND.x, POND.z, POND.r]];
  T.fields = {}; return T;
}
export const placeAt = (T, key, day) => T.places[key === 'yard' ? 'yard' + day.yard : key];

// ---------- the guide: a grid flood from each door, cheaper on roads, so the petal trail and the bot always know the way
const N = 126, CELL = 2, O = -N; // 2 m cells over -126..126
export const blocked = (T, x, z, m = .75) => Math.hypot(x, z) > EDGE || T.solid.some((c) => (x - c[0]) ** 2 + (z - c[1]) ** 2 < (c[2] + m) ** 2) || T.lots.some((L) => inLot(L, x, z, m));
function grid(T) { if (T.grid) return T.grid; const g = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = O + (i + .5) * CELL, z = O + (j + .5) * CELL; g[j * N + i] = blocked(T, x, z, 1.1) ? 0 : roadDist(x, z) < -.6 ? 1 : PATHS.some((p) => near(p.pts, x, z) < p.half + .6) ? 1.15 : 2.4; } return (T.grid = g); }
export function field(T, x, z) {
  const key = Math.round(x) + ',' + Math.round(z); if (T.fields[key]) return T.fields[key]; const g = grid(T), D = new Float32Array(N * N).fill(1e9), B = []; const put = (c, d) => { D[c] = d; (B[Math.floor(d * 2)] ??= []).push(c); };
  put(Math.floor((z - O) / CELL) * N + Math.floor((x - O) / CELL), 0);
  for (let b = 0; b < B.length; b++) for (let k = 0; B[b] && k < B[b].length; k++) { const c = B[b][k], d = D[c]; if (Math.floor(d * 2) < b) continue; const i = c % N, j = (c - i) / N; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a = i + di, e = j + dj; if ((!di && !dj) || a < 0 || e < 0 || a >= N || e >= N) continue; const q = e * N + a; if (!g[q] || (di && dj && (!g[j * N + a] || !g[e * N + i]))) continue; const v = d + (di && dj ? 1.414 : 1) * g[q]; if (v < D[q] - 1e-4) put(q, v); } }
  return (T.fields[key] = D);
}
export function route(T, D, x, z, steps = 40) { // points to follow from here, smoothed
  let i = Math.floor((x - O) / CELL), j = Math.floor((z - O) / CELL); const out = []; if (i < 0 || j < 0 || i >= N || j >= N) return out;
  if (D[j * N + i] > 1e8) { let b = 1e9, c = null; for (let e = -4; e <= 4; e++) for (let a = -4; a <= 4; a++) { const v = D[(j + e) * N + i + a]; if (v < 1e8 && a * a + e * e < b) { b = a * a + e * e; c = [i + a, j + e]; } } if (!c) return out; [i, j] = c; }
  for (let k = 0; k < steps; k++) { let b = D[j * N + i], c = null; for (let e = -1; e <= 1; e++) for (let a = -1; a <= 1; a++) { const p = i + a, q = j + e; if (p < 0 || q < 0 || p >= N || q >= N) continue; if (a && e && (D[j * N + p] > 1e8 || D[q * N + i] > 1e8)) continue; const v = D[q * N + p]; if (v < b) { b = v; c = [p, q]; } } if (!c) break; [i, j] = c; out.push([O + (i + .5) * CELL, O + (j + .5) * CELL]); }
  return out.map((p, k) => { const w = out.slice(Math.max(0, k - 2), k + 3); return [w.reduce((s, q) => s + q[0], 0) / w.length, w.reduce((s, q) => s + q[1], 0) / w.length]; });
}
// ---------- treats lying about town, same seed same spots
export function treats(T, seed, coins = 28, wind = 6) {
  const r = rng(seed * 31 + 5), out = { coins: [], wind: [] }, D = field(T, T.places.home.x, T.places.home.z), fine = (x, z) => !blocked(T, x, z, 1.3) && D[Math.floor((z - O) / CELL) * N + Math.floor((x - O) / CELL)] < 1e8;
  const lines = [...ROADS, ...ROADS, ...PATHS]; let guard = 0;
  while (out.coins.length < coins && guard++ < 4000) { const L = pick(r, lines), i = 3 + Math.floor(r() * (L.pts.length - 9)), off = (r() - .5) * L.half * 1.1; for (let k = 0; k < 3 && out.coins.length < coins; k++) { const p = L.pts[i + k * 1], q = L.pts[i + k + 1]; if (!q) break; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, x = p[0] - (q[1] - p[1]) / l * off, z = p[1] + (q[0] - p[0]) / l * off; if (fine(x, z) && !out.coins.some((c) => Math.hypot(c[0] - x, c[1] - z) < 1.6)) out.coins.push([x, z]); } }
  while (out.wind.length < wind && guard++ < 9000) { const x = (r() * 2 - 1) * 100, z = (r() * 2 - 1) * 90; if (fine(x, z) && roadDist(x, z) < 14 && !out.wind.some((c) => Math.hypot(c[0] - x, c[1] - z) < 25)) out.wind.push([x, z]); }
  return out;
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
// ---------- the scooter. go = thumb down, steer = -1..1. Bumping anything just slides you off with a wobble.
export const TOP = 12.5;
export const scooter = (x, z, h) => ({ x, z, h, v: 0, turn: 0, bump: 0, dist: 0 });
export const ang = (a) => { a %= Math.PI * 2; return a > Math.PI ? a - Math.PI * 2 : a < -Math.PI ? a + Math.PI * 2 : a; };
export function ride(T, s, go, steer, dt, guide) {
  const rd = roadDist(s.x, s.z), top = TOP * (rd < 1.8 ? 1 : .8) * (1 - .22 * Math.abs(steer)); s.v += ((go ? top : 0) - s.v) * (1 - Math.exp(-dt * (go ? 1.5 : 2.8))); if (!go && s.v < .15) s.v = 0;
  let want = steer * 1.9; if (guide && go && Math.abs(steer) < .12) { const d = ang(Math.atan2(guide[0] - s.x, guide[1] - s.z) - s.h); if (Math.abs(d) < 1.15 || s.bump > 0 || Math.hypot(s.x, s.z) > 104 || (s.lost = Math.max(0, (s.lost || 0) - dt)) > 0) want = -Math.max(-1.35, Math.min(1.35, d * 1.9)); } // light hands follow the petals
  s.turn += (want - s.turn) * (1 - Math.exp(-dt * 7)); s.h = ang(s.h - s.turn * dt * Math.min(1, .25 + s.v / 6) * (s.v > .3 ? 1 : 0)); const x0 = s.x, z0 = s.z; s.x += Math.sin(s.h) * s.v * dt; s.z += Math.cos(s.h) * s.v * dt; s.bump = Math.max(0, s.bump - dt * 2.5);
  let hit = false; const R = .62;
  // no real progress for a second with the thumb down: slip past posts and planters, back to the road
  s.jt = go ? (s.jt || 0) + dt : 0; if (s.jt <= dt) { s.jx = x0; s.jz = z0; } if (s.jt > 1.3) { if (Math.hypot(s.x - s.jx, s.z - s.jz) < 1.6) s.ghost = 1.5; s.jt = 0; } s.ghost = Math.max(0, (s.ghost || 0) - dt);
  if (s.ghost > 0) { let b = 1e9, q = null; for (const r of ROADS) for (const p of r.pts) { const d = (p[0] - s.x) ** 2 + (p[1] - s.z) ** 2; if (d < b) { b = d; q = p; } } if (b > 2) { const l = Math.sqrt(b); s.x = x0 + (q[0] - x0) / l * dt * 4; s.z = z0 + (q[1] - z0) / l * dt * 4; } s.h = ang(s.h + Math.max(-1, Math.min(1, ang(Math.atan2(guide ? guide[0] - s.x : q[0] - s.x, guide ? guide[1] - s.z : q[1] - s.z) - s.h))) * dt * 3); }
  if (!(s.ghost > 0)) for (const c of T.solid) { const dx = s.x - c[0], dz = s.z - c[1], m = c[2] + R, d2 = dx * dx + dz * dz; if (d2 < m * m) { const d = Math.sqrt(d2) || 1; s.x = c[0] + dx / d * m; s.z = c[1] + dz / d * m; hit = [dx / d, dz / d]; } }
  for (const L of T.lots) { const dx = s.x - L.x, dz = s.z - L.z; if (dx * dx + dz * dz > 260) continue; const c = Math.cos(L.a), n = Math.sin(L.a), lx = dx * c - dz * n, lz = dx * n + dz * c, px = L.w / 2 + R - Math.abs(lx), pz = L.d / 2 + R - Math.abs(lz); if (px > 0 && pz > 0) { let ux = 0, uz = 0; if (px < pz) ux = Math.sign(lx) || 1; else uz = Math.sign(lz) || 1; const k = Math.min(px, pz), wx = ux * c + uz * n, wz = -ux * n + uz * c; s.x += wx * k; s.z += wz * k; hit = [wx, wz]; } }
  const E = Math.hypot(s.x, s.z); if (E > EDGE) { s.x *= EDGE / E; s.z *= EDGE / E; hit = [-s.x / E, -s.z / E]; }
  s.stuck = go && Math.hypot(s.x - x0, s.z - z0) < s.v * dt * .25 ? (s.stuck || 0) + dt : Math.max(0, (s.stuck || 0) - dt * .7);
  if (hit && (s.stuck > .35 || blocked(T, s.x, s.z, .5))) { let b = 1e9, q = null; for (const r of ROADS) for (const p of r.pts) { const d = (p[0] - x0) ** 2 + (p[1] - z0) ** 2; if (d < b) { b = d; q = p; } } const l = Math.sqrt(b) || 1; s.x = x0 + (q[0] - x0) / l * dt * 3; s.z = z0 + (q[1] - z0) / l * dt * 3; if (blocked(T, s.x, s.z, .4)) { s.x = x0; s.z = z0; } s.v *= .8; s.h = ang(s.h + Math.sign(ang(Math.atan2(q[0] - x0, q[1] - z0) - s.h)) * dt * 3); hit = false; s.lost = 1.6; } // wedged between two walls: ease back to the road
  if (hit) { const into = -(Math.sin(s.h) * hit[0] + Math.cos(s.h) * hit[1]); if (into > 0) { if (into > .5) s.lost = 1.6; if (s.v > 3 && into > .45 && s.bump <= 0) s.bump = 1; const gx = guide && Math.abs(steer) < .3 ? guide[0] - s.x : Math.sin(s.h), gz = guide && Math.abs(steer) < .3 ? guide[1] - s.z : Math.cos(s.h), k = -hit[1] * gx + hit[0] * gz >= 0 ? 1 : -1, slide = Math.sign(ang(Math.atan2(-hit[1] * k, hit[0] * k) - s.h)); s.v *= 1 - Math.min(.9, into * dt * 7); s.h = ang(s.h + slide * into * dt * 6.5); } }
  s.dist += Math.hypot(s.x - x0, s.z - z0); return s;
}
export const facing = (T, D, x, z) => { const R = route(T, D, x, z, 5), p = R[3] || R.at(-1); return p ? Math.atan2(p[0] - x, p[1] - z) : 0; };
export function botSteer(s, R) { const p = R[Math.min(3, R.length - 1)]; if (!p) return 0; const d = ang(Math.atan2(p[0] - s.x, p[1] - s.z) - s.h); return Math.max(-1, Math.min(1, -d * 1.8)) || .13; }
