// Keeps the player's game safe. Saves, rolling backups, save codes, and updates that never interrupt.
// The same file ships in Husky Hollow and Thrift Hop (test.mjs in each checks they match). Nothing here leaves the phone.
// Rule one: the save key and the fields in it never change meaning. Backups live beside it under key-bak and key-old.
const parse = (t) => { try { const j = JSON.parse(t); return j && typeof j === 'object' && !Array.isArray(j) ? j : null; } catch { return null; } };
export const ahead = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1; return 0; }; // first difference decides
const fnv = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
const day = () => new Date().toISOString().slice(0, 10), MAX = 2e6;

export class Keep {
  // load(text) cleans a save, rank(state) is a list of numbers that only ever go up while playing
  constructor({ key, tag, load, rank, store }) {
    Object.assign(this, { key, tag, load, rank, off: false, bad: '', saved: '', onbad: () => {}, onstale: () => {} });
    try { this.ls = store || localStorage; } catch { this.ls = null; }
    let main = null; try { main = this.ls.getItem(key); } catch { this.fail('blocked'); } this.raw = main; this.back = null;
    const seen = [['', main], ['-bak', this.get('-bak')], ['-old', parse(this.get('-old'))?.t]].map(([k, t]) => ({ k, t, j: typeof t === 'string' && parse(t) })).filter((q) => q.j).map((q) => ({ ...q, r: rank(load(q.t)) }));
    const best = seen.reduce((a, b) => (a && ahead(a.r, b.r) >= 0 ? a : b), null); // the live save wins every tie
    this.text = best ? best.t : null; this.recovered = !!best && best.k !== '';
    if (this.recovered) { if (main) this.put('-broken', main); try { if (this.set('', best.t)) this.raw = best.t; } catch { /* full: write() will say so */ } }
    if (best) { const old = parse(this.get('-old')); if (!old || old.d !== day()) this.put('-old', JSON.stringify({ d: day(), t: best.t })); this.put('-bak', best.t); this.saved = best.r.join(); }
  }
  get(k) { try { return this.ls.getItem(this.key + k); } catch { return null; } }
  set(k, t) { this.ls.setItem(this.key + k, t); return this.ls.getItem(this.key + k) === t; }
  put(k, t) { try { return this.set(k, t); } catch { return false; } } // extras may fail quietly, the save itself may not
  drop(k) { try { this.ls.removeItem(this.key + k); } catch { /* nothing there */ } }
  fail(why) { if (this.bad !== why) { this.bad = why; this.onbad(why); } return false; }
  moved() { try { return this.ls.getItem(this.key) !== this.raw; } catch { return false; } } // another tab saved since we did
  write(s, showing = true) {
    if (this.off) return false; const t = JSON.stringify(s), r = this.rank(s);
    if (this.moved()) { const o = this.get(''); if (o && parse(o) && (!showing || ahead(r, this.rank(this.load(o))) < 0)) { this.off = true; this.onstale(); return false; } } // an old tab never writes over a newer game
    let ok = false; try { ok = this.set('', t); } catch { this.drop('-old'); try { ok = this.set('', t); } catch { ok = false; } } if (!ok) return this.fail(this.ls ? this.bad || 'full' : 'blocked');
    this.raw = t; if (this.bad) { this.bad = ''; this.onbad(''); } if (r.join() !== this.saved && this.put('-bak', t)) this.saved = r.join(); return true;
  }
  async code(s) { // a save as text: tag, pack type, data, checksum
    const t = JSON.stringify(s); let b = new TextEncoder().encode(t), z = 'j'; try { b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); z = 'z'; } catch { /* older browser, longer code */ }
    let q = ''; for (let i = 0; i < b.length; i += 4096) q += String.fromCharCode(...b.subarray(i, i + 4096)); return `${this.tag}1${z}.${btoa(q).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}.${fnv(t)}`;
  }
  async read(code) { // null when it is not a whole, clean code for this game
    const m = String(code).slice(0, 4e5).replace(/\s+/g, '').match(/([A-Z]{2})1([jz])\.([\w-]+)\.([0-9a-f]{8})/); if (!m || m[1] !== this.tag) return null;
    try { let b = Uint8Array.from(atob(m[3].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
      if (m[2] === 'z') { const rd = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > MAX) return null; parts.push(value); } b = new Uint8Array(await new Blob(parts).arrayBuffer()); }
      const t = new TextDecoder().decode(b); if (fnv(t) !== m[4] || !parse(t) || /[<>&]|\\["u]/.test(t)) return null; return this.load(t); } catch { return null; }
  }
  swap(s) { // put another save in place of this one. The old one stays under key-before.
    const t = JSON.stringify(s); if (this.raw) this.put('-before', this.raw); let ok = false; try { ok = this.set('', t); } catch { /* told below */ } if (!ok) return this.fail('full');
    this.put('-bak', t); this.put('-old', JSON.stringify({ d: day(), t })); this.raw = t; this.off = true; return true;
  }
}

// ---------- the screen side
const CSS = `#keep{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:#2a1a3a99;font:600 16px/1.4 ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif;color:#45263c}#keep>div{width:100%;max-width:520px;max-height:88%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;background:#fff8ee;border-radius:28px 28px 0 0;padding:22px 20px max(20px,env(safe-area-inset-bottom))}
#keep h2{font-size:25px;line-height:1.15;margin:0 0 8px;font-weight:800;letter-spacing:-.01em}#keep h3{font-size:18px;margin:20px 0 4px;font-weight:800}#keep p{margin:0 0 10px;text-align:left;font-weight:600;color:inherit}#keep ul{margin:0 0 6px;padding-left:20px}#keep li{margin:0 0 4px}
#keep button{display:block;width:100%;min-height:52px;border:0;border-radius:18px;font:800 17px/1.2 inherit;font-family:inherit;background:#fff;color:#45263c;box-shadow:0 3px 0 #e2cfc9;margin:0 0 10px;padding:8px 14px;touch-action:manipulation;cursor:pointer}#keep button.main{background:#d92a5f;color:#fff;box-shadow:0 4px 0 #9c1743}#keep button:disabled{opacity:.5}#keep button:focus-visible,#keep textarea:focus-visible{outline:3px solid #26305c;outline-offset:2px}
#keep textarea{display:block;width:100%;height:76px;border:2px solid #e2cfc9;border-radius:14px;padding:10px;font:500 16px/1.3 ui-monospace,Menlo,monospace;color:#45263c;background:#fff;resize:none;margin:0 0 10px;-webkit-user-select:text;user-select:text;box-sizing:border-box}#keep .ok{color:#1d6a43}#keep .no{color:#a3123f}#keep a{color:inherit;display:inline-block;padding:12px 8px;margin-left:-8px}
#keepbar{position:fixed;z-index:59;left:12px;right:12px;top:max(10px,env(safe-area-inset-top));max-width:496px;margin:auto;min-height:48px;border:0;border-radius:16px;padding:10px 14px;background:#7c1034;color:#fff;font:700 15px/1.3 ui-rounded,-apple-system,system-ui,sans-serif;box-shadow:0 6px 20px #0004;cursor:pointer}#keepnew{position:fixed;z-index:58;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 168px);min-height:46px;border:0;border-radius:23px;padding:8px 20px;background:#26305c;color:#fff;font:800 15px/1.2 ui-rounded,-apple-system,system-ui,sans-serif;box-shadow:0 6px 18px #0004;cursor:pointer;white-space:nowrap}`;
const mk = (tag, o = {}) => Object.assign(document.createElement(tag), o);
// say(state) = one line about a save, idle() = true when a reload would interrupt nothing, news = [[version, date, [lines]]], gone() = last save before a reload
export function screens(keep, { state, say, idle, news, save }) {
  document.head.append(mk('style', { textContent: CSS })); let box = null, touched = false; const restart = () => { keep.off = true; location.reload(); };
  const bar = (why) => { document.getElementById('keepbar')?.remove(); if (!why) return; const b = mk('button', { id: 'keepbar', textContent: `${why === 'full' ? 'This phone is out of room, so your game is not being saved.' : 'This browser is blocking saves, so your game will be lost when you close it.'} Tap to copy a save code.` }); b.onclick = () => { b.remove(); open(); }; document.body.append(b); };
  keep.onbad = bar; if (keep.bad) bar(keep.bad); keep.onstale = () => { if (!document.hidden) restart(); };
  const look = () => { if (document.hidden) { save(); return; } if (keep.off || keep.moved()) restart(); }; document.addEventListener('visibilitychange', look); addEventListener('pagehide', () => save()); addEventListener('pageshow', (e) => { if (e.persisted) look(); });
  addEventListener('pointerdown', () => { if (!touched) { touched = true; navigator.storage?.persist?.().catch(() => {}); } }, { capture: true });
  const unseen = () => news.length && keep.get('-seen') !== news[0][0]; if (unseen() && !keep.text) keep.put('-seen', news[0][0]); // nothing is new to a new player
  async function open(part = '') {
    const was = document.activeElement; box?.remove(); box = mk('div', { id: 'keep' }); const card = mk('div'); card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-label', 'Saving and updates'); box.append(card); document.body.append(box); for (const t of ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'keydown']) box.addEventListener(t, (e) => e.stopPropagation());
    const shut = () => { box?.remove(); box = null; was?.focus?.({ preventScroll: true }); }; box.onclick = (e) => { if (e.target === box) shut(); }; box.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
    card.innerHTML = `<h2>Your game</h2><p class="${keep.bad ? 'no' : 'ok'}" id="kst">${keep.bad ? 'Not saving right now. Copy a code below to keep your game.' : `Saved on this phone. ${say(state())}.`}</p><h3>Save code</h3><p>Safari can clear a game you have not opened for about a week. A Home Screen copy or another phone starts from zero. Copy this code somewhere safe and you can always bring your game back.</p><textarea id="kout" readonly aria-label="Your save code">Making your code...</textarea><button class="main" id="kcp" disabled>Copy my save code</button><h3>Bring a game back</h3><textarea id="kin" aria-label="Paste a save code" placeholder="Paste a save code here" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p id="kmsg" aria-live="polite" hidden></p><button id="kgo">Check this code</button>${keep.get('-before') ? '<button id="kundo">Go back to the game I had before</button>' : ''}<h3>What is new</h3>${news.slice(0, 4).map(([v, d, L]) => `<p style="margin:8px 0 2px"><b>${d}</b></p><ul>${L.map((l) => `<li>${l}</li>`).join('')}</ul>`).join('')}<p><a href="privacy.html">Privacy</a></p><button id="kx">Close</button>`;
    const $ = (i) => card.querySelector('#' + i), msg = (t, c) => { const m = $('kmsg'); m.hidden = false; m.className = c; m.textContent = t; }; keep.put('-seen', news[0]?.[0] || ''); $('kx').onclick = shut; let next = null;
    $('kin').oninput = () => { next = null; $('kgo').textContent = 'Check this code'; $('kgo').className = ''; };
    const put = (s) => { if (keep.swap(s)) location.reload(); else msg('That did not save. Your game here is unchanged.', 'no'); };
    $('kgo').onclick = async () => { if (next) return put(next); const s = await keep.read($('kin').value); if (!s) return msg('That is not a whole save code for this game. Copy it again, all of it.', 'no'); next = s; msg(`This code holds: ${say(s)}. It takes the place of: ${say(state())}.`, 'ok'); $('kgo').textContent = 'Yes, use this game'; $('kgo').className = 'main'; };
    if ($('kundo')) $('kundo').onclick = () => { const t = keep.get('-before'); if (!t || !parse(t)) return; next = keep.load(t); msg(`The game from before: ${say(next)}. It takes the place of: ${say(state())}.`, 'ok'); $('kgo').textContent = 'Yes, use this game'; $('kgo').className = 'main'; $('kgo').scrollIntoView({ block: 'center' }); };
    const text = await keep.code(state()); if (!box) return; $('kout').value = text; $('kcp').disabled = false; $('kcp').onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(text); ok = true; } catch { $('kout').focus(); $('kout').setSelectionRange(0, text.length); try { ok = document.execCommand('copy'); } catch { /* picked out for a manual copy */ } } $('kcp').textContent = ok ? 'Copied. Paste it in Notes.' : 'Press and hold the code to copy it'; };
    if (part === 'in') { $('kin').scrollIntoView({ block: 'center' }); } else $('kx').focus({ preventScroll: true });
  }
  // updates: fetched in the background, used at the next open, or when the player taps. Never in the middle of anything.
  if ('serviceWorker' in navigator && /^http/.test(location.protocol) && !/[?&]nosw/.test(location.search)) {
    const sw = navigator.serviceWorker, born = performance.now(); let going = false; sw.addEventListener('controllerchange', () => { if (going) restart(); });
    sw.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      const go = () => { if (going || !reg.waiting) return; save(); going = true; reg.waiting.postMessage('go'); };
      let iv = 0; const offer = () => { if (!iv && reg.waiting && sw.controller) { iv = setInterval(look2, 250); look2(); } };
      const look2 = () => { const b = document.getElementById('keepnew'); if (!idle() || box || going) return b?.remove(); if (!touched && performance.now() - born < 15000) return go(); if (b) return; const n = mk('button', { id: 'keepnew', textContent: 'New update ready. Tap to get it' }); n.onclick = () => { n.remove(); go(); }; document.body.append(n); };
      const watch = (w) => { if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') offer(); }); }; reg.addEventListener('updatefound', () => watch(reg.installing)); watch(reg.installing); offer(); // it may have started before we were listening
      setTimeout(() => { reg.active?.postMessage('check'); }, 2500);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
  }
  return { open, unseen };
}
