(() => {
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
document.head.append(el('style', { textContent: `
#tmPanel{position:fixed;inset:0;z-index:9001;overflow:auto;background:#fff;color:#10243e;font:15px/1.5 system-ui;padding:calc(14px + env(safe-area-inset-top)) 14px 40px}
#tmPanel button,#tmPanel input{border:1px solid #1447d1;border-radius:8px;background:none;color:inherit;padding:8px 12px;margin:3px;font:inherit}
#tmPanel details,#tmPanel .row{border-bottom:1px solid #ccd;padding:8px 0;overflow-wrap:anywhere}
#tmPanel pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}
@media(prefers-color-scheme:dark){#tmPanel{background:#0d1b2e;color:#e8eef5}}` }));
const sess = () => { try { return localStorage.getItem('msp_sess') || ''; } catch (e) { return ''; } };
let data = null, panel = null, otp = '', timer = 0, tapAt = 0, pending = 0, busy = false, note = '', filter = '', view = [], wait = 0;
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
  const a = otp || note || 'Copy email', b = otp ? 'OTP · tap to copy' : 'Double tap for inbox';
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
  if (panel && !filter) { view = d.mails; render(); } else paint();
}
function body(text) {
  return el('pre', {}, ...text.split(/(https?:\/\/[^\s<>"]+)/).map((p, i) => i % 2 ? el('a', { href: p, textContent: p, target: '_blank', rel: 'noopener noreferrer' }) : p));
}
const button = (textContent, onclick) => el('button', { textContent, onclick });
const close = () => { panel?.remove(); panel = null; filter = ''; };
async function show(addr) {
  filter = addr.trim().toLowerCase();
  const d = await call('?addr=' + encodeURIComponent(filter)); if (!d) return;
  view = d.mails; render(); panel.scrollTop = 0;
}
function render() {
  const open = new Set([...panel.querySelectorAll('details[open]')].map(d => d.dataset.id));
  const search = el('input', { placeholder: 'পুরোনো ইমেইল পেস্ট করুন', value: filter });
  panel.replaceChildren(
    button('বন্ধ করুন', close), 
    el('div', {}, search, button('মেইল দেখুন', () => show(search.value)), button('সব', () => show(''))),
    el('h3', { textContent: filter ? filter : 'ইনবক্স' }),
    ...(view.length ? view.map(m => {
      const d = el('details', { open: open.has(String(m.id)) },
        el('summary', { textContent: (m.otp ? m.otp + ' · ' : '') + (m.subject || '(বিষয় নেই)') }),
        el('small', { textContent: m.frm + ' → ' + m.addr + ' · ' + new Date(m.at).toLocaleString() }), body(m.body));
      d.dataset.id = m.id; return d;
    }) : [el('p', { textContent: 'কোনো মেইল নেই।' })]),
    el('h3', { textContent: 'ইমেইল হিস্ট্রি' }),
    ...data.boxes.map(b => el('div', { className: 'row' }, b.addr, el('br'),
      button('কপি', () => copy(b.addr)), button('মেইল', () => show(b.addr)),
      button('মুছুন', async () => { if (confirm(b.addr + ' মুছবেন?')) { await load({ action: 'delete', addr: b.addr }); await show(''); } }))));
}
function openPanel() {
  close(); panel = el('div', { id: 'tmPanel' }); document.body.append(panel);
  view = data.mails; render();
}
let next = makeLocal();
document.addEventListener('click', e => {
  if (!e.target.closest?.('#mailBox') || !data) return;
  const now = Date.now(), double = now - tapAt < 400;
  tapAt = double ? 0 : now;
  if (double) { clearTimeout(pending); openPanel(); return; }
  if (otp) { copy(otp); return; }
  const addr = next + '@' + pick(data.domains);
  copy(addr); // must run inside the tap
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
