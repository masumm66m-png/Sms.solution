(() => {
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
document.head.append(el('style', { textContent: `
#tmPanel{position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg,#0d1b2e);color:var(--text,#e8eef5);padding:0 12px 40px}
#tmPanel .top{position:sticky;top:0;background:var(--bg,#0d1b2e);padding:calc(10px + env(safe-area-inset-top)) 0 8px;z-index:1}
#tmPanel .bar1{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-weight:800;font-size:18px}
#tmPanel .tabs3{display:flex;gap:6px}#tmPanel .tabs3 button{flex:1}
#tmPanel button,#tmPanel input{border:1px solid var(--line,#456);border-radius:12px;background:var(--card,transparent);color:var(--text,inherit);padding:8px 10px;margin:0;font:600 13px system-ui}
#tmPanel button.on{background:var(--accent,#3d7bf6);border-color:transparent;color:#fff}
#tmPanel details,#tmPanel .card{background:var(--card,transparent);border:1px solid var(--line,#456);border-radius:18px;padding:10px 12px;margin:8px 0;overflow-wrap:anywhere}
#tmPanel summary{font-weight:700}#tmPanel small{color:var(--muted,#89a)}
#tmPanel .acts3{display:flex;gap:6px;margin-top:8px}#tmPanel .acts3 button{flex:1}
#tmPanel input{width:100%;box-sizing:border-box;height:42px;margin:8px 0}
#tmPanel pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 system-ui}` }));
let tab = 'inbox', old = [];
const sess = () => { try { return localStorage.getItem('msp_sess') || ''; } catch (e) { return ''; } };
let data = null, panel = null, otp = '', timer = 0, pending = 0, busy = false, note = '', filter = '', wait = 0;
const pick = a => a[crypto.getRandomValues(new Uint32Array(1))[0] % a.length];
const first = 'alice emma olivia sophia mia grace lily nora ethan liam noah lucas james henry oliver jack'.split(' ');
const last = 'carter brooks hayes parker reed foster morgan bennett collins turner walker miller cooper ward'.split(' ');
const makeLocal = () => pick(first) + '.' + pick(last) + (10 + crypto.getRandomValues(new Uint16Array(1))[0] % 9000);
const copy = t => navigator.clipboard.writeText(t).catch(() => prompt('কপি করুন', t));
const say = (text, ms = 1500) => { note = text; clearTimeout(timer); paint(); timer = setTimeout(() => { note = otp = ''; paint(); }, ms); };
function paint() {
  const box = document.getElementById('mailBox'); if (!box) return;
  box.closest('.nhead')?.classList.toggle('mailon', !!data);
  const span = box.querySelector('span'), em = box.querySelector('em');
  const a = otp || note || 'Copy email', b = otp ? 'OTP · tap to copy' : 'Tap to copy';
  if (span.textContent !== a) span.textContent = a;
  if (em.textContent !== b) em.textContent = b;
  box.classList.toggle('ok', !!otp);
}

async function call(query = '', post) {
  const r = await fetch('/api/mail' + query, { method: post ? 'POST' : 'GET', headers: { 'x-session': sess() }, body: post ? JSON.stringify(post) : undefined });
  if (r.status === 401 || r.status === 403) { data = null; panel?.remove(); panel = null; paint(); wait = Date.now() + 30000; return null; }
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function load(post) {
  if (!sess()) { data = null; paint(); return; }
  const d = await call('', post); if (!d) return;
  data = d;
  const seen = localStorage.getItem('tm_seen');
  const fresh = seen !== null && d.mails.find(m => m.id > +seen && m.otp);
  localStorage.setItem('tm_seen', d.mails[0]?.id || 0);
  if (fresh) { otp = fresh.otp; say('', 30000); }
  if (panel && tab !== 'old') render(); paint();
}
function body(text) {
  return el('pre', {}, ...text.split(/(https?:\/\/[^\s<>"]+)/).map((p, i) => i % 2 ? el('a', { href: p, textContent: p, target: '_blank', rel: 'noopener noreferrer' }) : p));
}
const button = (textContent, onclick) => el('button', { textContent, onclick });
const close = () => { panel?.remove(); panel = null; filter = ''; old = []; };
async function show(addr) {
  filter = addr.trim().toLowerCase(); tab = 'old';
  if (!filter) { old = []; render(); return; }
  const d = await call('?addr=' + encodeURIComponent(filter)); if (!d) return;
  old = d.mails; render(); panel.scrollTop = 0;
}
function render() {
  const open = new Set([...panel.querySelectorAll('details[open]')].map(d => d.dataset.id));
  const mails = list => list.length ? list.map(m => {
    const d = el('details', { open: open.has(String(m.id)) },
      el('summary', { textContent: (m.otp ? m.otp + ' · ' : '') + (m.subject || '(বিষয় নেই)') }),
      el('small', { textContent: m.frm + ' → ' + m.addr + ' · ' + new Date(m.at).toLocaleString() }), body(m.body));
    d.dataset.id = m.id; return d;
  }) : [el('p', { textContent: 'কোনো মেইল নেই।' })];
  const tabBtn = (id, label) => el('button', { textContent: label, className: tab === id ? 'on' : '', onclick: () => { tab = id; render(); panel.scrollTop = 0; } });
  let content;
  if (tab === 'history') content = data.boxes.map(b => el('div', { className: 'card' }, b.addr,
    el('div', { className: 'acts3' }, button('কপি', () => copy(b.addr)), button('মেইল', () => show(b.addr)),
      button('মুছুন', async () => { if (confirm(b.addr + ' মুছবেন?')) await load({ action: 'delete', addr: b.addr }); }))));
  else if (tab === 'old') {
    const search = el('input', { placeholder: 'পুরোনো ইমেইল ঠিকানা পেস্ট করুন', value: filter });
    content = [search, el('div', { className: 'acts3' }, button('মেইল দেখুন', () => show(search.value))), ...(filter ? mails(old) : [])];
  } else content = mails(data.mails);
  panel.replaceChildren(el('div', { className: 'top' },
    el('div', { className: 'bar1' }, 'ইমেইল', button('✕', close)),
    el('div', { className: 'tabs3' }, tabBtn('inbox', 'ইনবক্স'), tabBtn('history', 'হিস্ট্রি'), tabBtn('old', 'পুরোনো মেইল'))),
    ...content);
}
function openPanel() {
  close(); tab = 'inbox'; panel = el('div', { id: 'tmPanel' }); document.body.append(panel); render();
}
let next = makeLocal();
document.addEventListener('click', e => {
  if (!e.target.closest?.('#mailBox') || !data) return;
  if (e.target.closest('.mopen')) { openPanel(); return; }
  if (otp) { copy(otp); return; }
  const addr = next + '@' + pick(data.domains);
  copy(addr); // must run inside the tap
  clearTimeout(pending);
  pending = setTimeout(() => {
    next = makeLocal(); say('Copied ✓');
    load({ addr }).catch(() => say('আবার চাপুন', 4000));
  }, 400);
});
async function tick() {
  if (document.hidden || busy || Date.now() < wait) return;
  busy = true; try { await load(); } catch (e) {} busy = false;
}
setInterval(tick, 5000); setInterval(paint, 500); document.addEventListener('visibilitychange', tick); tick();
})();
