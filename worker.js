import PostalMime from "postal-mime";
import { DurableObject } from "cloudflare:workers";
// SMS Solution — Cloudflare Worker
// Single-file Worker. Bind a KV namespace as DB and configure MASTER_KEY.


// ===================== MASTER_KEY configuration and setup =====================
let CONFIG_CACHE = null, CONFIG_CACHE_AT = 0;
const CONFIG_CACHE_MS = 5000;
const MASTER_DOMAINS = { signing: "sms-solution:session-signing:", vault: "sms-solution:user-vault:", config: "sms-solution:config:" };
async function deriveMaster(env, domain) {
  if (!env.MASTER_KEY) throw new Error("MASTER_KEY is not set");
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(MASTER_DOMAINS[domain] + env.MASTER_KEY)));
}
async function setupSign(payload, env) {
  const key = await deriveMaster(env, "signing");
  const k = await crypto.subtle.importKey("raw", key, {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  const d = b64u(enc.encode(JSON.stringify(payload)));
  return d + "." + b64u(await crypto.subtle.sign("HMAC", k, enc.encode(d)));
}
async function setupVerify(token, env) {
  try {
    const [d, sig] = String(token || "").split(".");
    const key = await deriveMaster(env, "signing");
    const k = await crypto.subtle.importKey("raw", key, {name:"HMAC",hash:"SHA-256"}, false, ["verify"]);
    if (!d || !sig || !await crypto.subtle.verify("HMAC", k, b64uToBytes(sig), enc.encode(d))) return null;
    const p = JSON.parse(b64uToStr(d));
    return p.exp > Date.now() ? p : null;
  } catch (_) { return null; }
}
async function encryptConfigSecret(env, value) {
  if (!value) return "";
  const key = await deriveMaster(env, "config");
  const k = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name:"AES-GCM",iv}, k, enc.encode(String(value)));
  return b64u(iv) + "." + b64u(ct);
}
async function decryptConfigSecret(env, value) {
  if (!value) return "";
  try {
    const [iv, ct] = String(value).split(".");
    const key = await deriveMaster(env, "config");
    const k = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["decrypt"]);
    return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b64uToBytes(iv)},k,b64uToBytes(ct)));
  } catch (_) { return ""; }
}
async function getConfig(env, fresh=false) {
  const now=Date.now();
  if (!fresh && CONFIG_CACHE && now-CONFIG_CACHE_AT<CONFIG_CACHE_MS) return structuredClone(CONFIG_CACHE);
  let stored=null;
  try { stored=await env.DB.get("config",{type:"json"}); } catch (_) {}
  const c=stored || {};
  const legacy = !stored;
  const out = {
    ADMIN_USER: c.adminUser || (legacy ? env.ADMIN_USER : ""),
    ADMIN_PASS_HASH: c.adminPassHash || "",
    AGENT_TOKEN: c.agentTokenEnc ? await decryptConfigSecret(env,c.agentTokenEnc) : (legacy ? env.AGENT_TOKEN || "" : ""),
    PANEL_URL: c.panelUrl || (legacy ? env.PANEL_URL || "" : ""),
    RATE_PERCENT: String(c.ratePercent ?? (legacy ? env.RATE_PERCENT : 75) ?? 75),
    DAILY_LIMIT: String(c.dailyLimit ?? (legacy ? env.DAILY_LIMIT : 100) ?? 100),
    WEEK_START: c.weekStart || (legacy ? env.WEEK_START : "monday") || "monday",
    TELEGRAM_USERNAME: c.telegramUsername || (legacy ? env.TELEGRAM_USERNAME : "") || "",
    SITE_NAME: c.siteName || "SMS Solution",
    TELEGRAM_BOT_TOKEN: c.tgBotTokenEnc ? await decryptConfigSecret(env,c.tgBotTokenEnc) : (env.TELEGRAM_BOT_TOKEN || ""),
    RAILWAY_APP_URL: c.railwayUrl || env.RAILWAY_APP_URL || "",
    RAILWAY_API_SECRET: c.railwaySecretEnc ? await decryptConfigSecret(env,c.railwaySecretEnc) : (env.RAILWAY_API_SECRET || ""),
    ALLOCATOR_URL: c.allocatorUrl || env.ALLOCATOR_URL || "",
    ALLOCATOR_SECRET: c.allocatorSecretEnc ? await decryptConfigSecret(env,c.allocatorSecretEnc) : (env.ALLOCATOR_SECRET || ""),
    MASTER_KEY: env.MASTER_KEY || ""
  };
  if (legacy && env.ADMIN_PASS) out.ADMIN_PASS_HASH=await hashPw(env.ADMIN_PASS);
  out.configured=!!(out.ADMIN_USER && out.ADMIN_PASS_HASH && out.AGENT_TOKEN && out.PANEL_URL);
  CONFIG_CACHE=out; CONFIG_CACHE_AT=now;
  return structuredClone(out);
}
async function masterKeyMatches(expected, supplied) {
  const a=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(String(expected))));
  const b=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(String(supplied))));
  let diff=0; for(let i=0;i<a.length;i++) diff|=a[i]^b[i]; return diff===0;
}
function ipOf(req) { return req.headers.get("cf-connecting-ip") || "unknown"; }
async function setupRateBlocked(env, ip) {
  const v=await kvGetJSON(env,"setupfail:"+ip,{count:0});
  return v.count>=5;
}
async function setupBadAttempt(env, ip) {
  const key="setupfail:"+ip, v=await kvGetJSON(env,key,{count:0});
  v.count=(v.count||0)+1;
  await env.DB.put(key,JSON.stringify(v),{expirationTtl:900});
}
async function setupGoodAttempt(env, ip) { await env.DB.delete("setupfail:"+ip); }
async function setupRoute(req, env) {
  if (!env.MASTER_KEY) return J(503,{error:"MASTER_KEY is not set"});
  if (req.method!=="POST") return J(405,{error:"method"});
  let b={}; try { b=await req.json(); } catch (_) {}
  const ip=ipOf(req);
  if (await setupRateBlocked(env,ip)) return J(429,{error:"Too many attempts. Try again in 15 minutes."});
  if (b.action==="auth") {
    if (!(await masterKeyMatches(env.MASTER_KEY,String(b.masterKey||"")))) {
      await setupBadAttempt(env,ip); return J(401,{error:"Incorrect MASTER_KEY"});
    }
    await setupGoodAttempt(env,ip);
    return J(200,{session:await setupSign({ip,exp:Date.now()+3600e3},env),...(await setupPublicConfig(env))});
  }
  const sess=await setupVerify(req.headers.get("x-setup-session"),env);
  if (!sess || !safeEq(sess.ip,ip)) return J(401,{error:"setup_session_expired"});
  const old=await getConfig(env,true);
  if (b.action==="test") {
    const panel=String(b.panelUrl||"").trim(), token=String(b.agentToken||"").trim();
    if (!validPanelUrl(panel) || !token) return J(400,{error:"Enter a valid panel URL and API token."});
    try {
      const r=await fetch(panel.replace(/\/$/,"")+"/api/v1/messages?limit=1",{headers:{Authorization:"Bearer "+token},signal:AbortSignal.timeout(8000)});
      if (r.status===401 || r.status===403) return J(400,{error:"The upstream panel rejected the token."});
      if (!r.ok) return J(400,{error:"Upstream panel returned HTTP "+r.status});
      return J(200,{ok:true});
    } catch (_) { return J(502,{error:"Could not connect to the upstream panel."}); }
  }
  if (b.action==="save") {
    const adminUser=String(b.adminUser||"").trim(), adminPass=String(b.adminPass||"");
    const panelUrl=String(b.panelUrl||old.PANEL_URL||"").trim();
    const rate=Number(b.ratePercent ?? old.RATE_PERCENT), limit=Number(b.dailyLimit ?? old.DAILY_LIMIT);
    const week=String(b.weekStart||old.WEEK_START||"monday").toLowerCase();
    const telegram=String(b.telegramUsername ?? old.TELEGRAM_USERNAME).replace(/^@/,"").trim();
    const siteName=String(b.siteName||old.SITE_NAME||"SMS Solution").trim().slice(0,60);
    if (!/^[A-Za-z0-9_.-]{3,32}$/.test(adminUser||old.ADMIN_USER)) return J(400,{error:"Admin username must be 3-32 characters."});
    if (adminPass && adminPass.length<10) return J(400,{error:"Admin password must be at least 10 characters."});
    if (!validPanelUrl(panelUrl)) return J(400,{error:"Enter a valid HTTPS panel URL."});
    if (!Number.isInteger(rate)||rate<1||rate>100||!Number.isInteger(limit)||limit<0||limit>100000) return J(400,{error:"Rate or daily limit is invalid."});
    if (!["monday","tuesday","wednesday","thursday","friday","saturday","sunday"].includes(week)) return J(400,{error:"Choose a valid week start day."});
    if (telegram && !/^[A-Za-z0-9_]{5,32}$/.test(telegram)) return J(400,{error:"Telegram username is invalid."});
    const agentToken=String(b.agentToken||"").trim();
    const railwayUrl=String(b.railwayUrl ?? old.RAILWAY_APP_URL ?? "").trim().replace(/\/+$/,"");
    if (railwayUrl && !validPanelUrl(railwayUrl)) return J(400,{error:"Enter a valid HTTPS Railway app URL."});
    const railwaySecret=String(b.railwaySecret||"").trim();
    const allocatorUrl=String(b.allocatorUrl ?? old.ALLOCATOR_URL ?? "").trim().replace(/\/+$/,"");
    if (allocatorUrl && !validPanelUrl(allocatorUrl)) return J(400,{error:"Enter a valid HTTPS allocator URL."});
    const allocatorSecret=String(b.allocatorSecret||"").trim();
    const storedCfg=await env.DB.get("config",{type:"json"});
    const tgRaw=String(b.tgBotToken||"").trim();
    if (tgRaw && tgRaw!=="-" && !/^\d{6,12}:[A-Za-z0-9_-]{30,}$/.test(tgRaw)) return J(400,{error:"Telegram bot token looks wrong. Copy it from BotFather."});
    const tgBotTokenEnc=tgRaw==="-"?"":tgRaw?await encryptConfigSecret(env,tgRaw):(storedCfg?.tgBotTokenEnc||"");
    const next={
      adminUser:adminUser||old.ADMIN_USER, adminPassHash:adminPass?await hashPw(adminPass):old.ADMIN_PASS_HASH,
      agentTokenEnc:agentToken?await encryptConfigSecret(env,agentToken):(await env.DB.get("config",{type:"json"}))?.agentTokenEnc || (old.AGENT_TOKEN?await encryptConfigSecret(env,old.AGENT_TOKEN):""),
      panelUrl, ratePercent:rate, dailyLimit:limit, weekStart:week, telegramUsername:telegram, siteName,
      railwayUrl, allocatorUrl, tgBotTokenEnc,
      allocatorSecretEnc:allocatorSecret?await encryptConfigSecret(env,allocatorSecret):(storedCfg?.allocatorSecretEnc || (old.ALLOCATOR_SECRET?await encryptConfigSecret(env,old.ALLOCATOR_SECRET):"")),
      railwaySecretEnc:railwaySecret?await encryptConfigSecret(env,railwaySecret):(storedCfg?.railwaySecretEnc || (old.RAILWAY_API_SECRET?await encryptConfigSecret(env,old.RAILWAY_API_SECRET):""))
    };
    if (!next.adminUser||!next.adminPassHash||!next.agentTokenEnc||!next.panelUrl) return J(400,{error:"Admin username, password and API token are required for the first setup."});
    await env.DB.put("config",JSON.stringify(next)); CONFIG_CACHE=null;
    return J(200,{ok:true});
  }
  return J(400,{error:"bad_request"});
}
function validPanelUrl(v) { try { const u=new URL(v); return u.protocol==="https:" && !u.username && !u.password; } catch (_) { return false; } }
async function setupPublicConfig(env) {
  const c=await getConfig(env,true);
  return {configured:c.configured,adminUser:c.ADMIN_USER||"",adminPassSet:!!c.ADMIN_PASS_HASH,agentTokenLast4:last4(c.AGENT_TOKEN),tgBotTokenLast4:c.TELEGRAM_BOT_TOKEN?last4(c.TELEGRAM_BOT_TOKEN):"",panelUrl:c.PANEL_URL||"",ratePercent:Number(c.RATE_PERCENT),dailyLimit:Number(c.DAILY_LIMIT),weekStart:String(c.WEEK_START),telegramUsername:c.TELEGRAM_USERNAME||"",siteName:c.SITE_NAME||"SMS Solution",railwayUrl:c.RAILWAY_APP_URL||"",railwaySecretLast4:last4(c.RAILWAY_API_SECRET),allocatorUrl:c.ALLOCATOR_URL||"",allocatorSecretLast4:last4(c.ALLOCATOR_SECRET)};
}

// ===================== small helpers =====================
const J = (status, obj, extraHeaders) => new Response(JSON.stringify(obj), {
  status,
  headers: Object.assign({ "content-type": "application/json", "cache-control": "no-store" }, extraHeaders || {})
});
const enc = new TextEncoder();
function b64u(bytes) {
  let bin = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64uToStr(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return atob(s);
}
function b64uToBytes(s) {
  const bin = b64uToStr(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function safeEq(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function hmac(secret, data) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(data));
  return b64u(sig);
}
async function sign(payload, secret) {
  const d = b64u(enc.encode(JSON.stringify(payload)));
  return d + "." + (await hmac(secret, d));
}
async function verify(token, secret) {
  if (!token || !secret) return null;
  const [d, s] = String(token).split(".");
  if (!d || !s || !safeEq(await hmac(secret, d), s)) return null;
  try {
    const p = JSON.parse(b64uToStr(d));
    return p.exp > Date.now() ? p : null;
  } catch (e) { return null; }
}
async function pbkdf2(pw, saltB64u) {
  const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: b64uToBytes(saltB64u), iterations: 100000 }, k, 256
  );
  return b64u(bits);
}
async function hashPw(pw) {
  const salt = b64u(crypto.getRandomValues(new Uint8Array(16)));
  return { salt, hash: await pbkdf2(pw, salt) };
}
const checkPw = async (pw, u) => safeEq(await pbkdf2(pw, u.salt), u.hash);
// Reversible encryption (AES-GCM) so the admin can view passwords. Key is derived from MASTER_KEY.
async function encKey(env) {
  return crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", enc.encode("sms-solution:pwvault:" + (env.MASTER_KEY || ""))), "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function encStr(env, s) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await encKey(env), enc.encode(s));
  return b64u(iv) + "." + b64u(ct);
}
async function decStr(env, v) {
  if (!v) return null;
  try {
    const [i, c] = String(v).split(".");
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64uToBytes(i) }, await encKey(env), b64uToBytes(c));
    return new TextDecoder().decode(pt);
  } catch (e) {
    if (env.LEGACY_SESSION_SECRET) {
      try {
        const oldKey=await crypto.subtle.importKey("raw",await crypto.subtle.digest("SHA-256",enc.encode("pwvault:"+env.LEGACY_SESSION_SECRET)),"AES-GCM",false,["decrypt"]);
        const [i,c]=String(v).split(".");
        const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64uToBytes(i)},oldKey,b64uToBytes(c));
        return new TextDecoder().decode(pt);
      } catch (_) {}
    }
    return null;
  }
}
async function setPw(env, u, pw) { Object.assign(u, await hashPw(pw)); u.pwEnc = await encStr(env, pw); }
// phone: digits with optional leading +, 7-15 digits. Returns "" when invalid.
function cleanPhone(v) {
  const s = String(v || "").trim().replace(/[\s\-().]/g, "").slice(0, 20);
  return /^\+?[0-9]{7,15}$/.test(s) ? s : "";
}
const stOf = u => u.status || "active"; // accounts made before signup existed count as active
function randPw(n = 20) {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const r = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(r, x => A[x % A.length]).join("");
}
// false only when upstream panel clearly rejects the key (401). Network trouble does not block.
async function keyOk(env, key) {
  try {
    const base = String(env.PANEL_URL || "").replace(/\/$/, "");
    const r = await fetch(base + "/api/v1/messages?limit=1", { headers: { Authorization: "Bearer " + key } });
    return r.status !== 401;
  } catch (e) { return true; }
}
const last4 = v => (v ? String(v).slice(-4) : "");

// ===================== KV-backed store =====================
// Everything lives as JSON values under plain string keys in the DB KV namespace.
async function kvGetJSON(env, key, fallback) {
  const v = await env.DB.get(key, { type: "json" });
  return v == null ? fallback : v;
}
async function kvPutJSON(env, key, value) {
  await env.DB.put(key, JSON.stringify(value));
}

// ---- users (small in-memory per-isolate cache, same 30s idea as before) ----
let UC = null, UT = 0;
async function loadUsers(env, fresh = false) {
  const now = Date.now();
  if (!fresh && UC && now - UT < 30000) return structuredClone(UC);
  UC = await kvGetJSON(env, "users", {});
  if (env.LEGACY_SESSION_SECRET) {
    let migrated=false;
    for (const u of Object.values(UC)) {
      for (const field of ["pwEnc","lamixPwEnc","upstreamPwEnc"]) {
        if (!u[field]) continue;
        const plain=await decStr(env,u[field]);
        if (plain!==null) {
          const target=field==="lamixPwEnc"?"upstreamPwEnc":field;
          u[target]=await encStr(env,plain);
          if (target!==field) delete u[field];
          migrated=true;
        }
      }
    }
    if (migrated) await kvPutJSON(env,"users",UC);
  }
  UT = now;
  return structuredClone(UC);
}
async function saveUsers(env, u) {
  await kvPutJSON(env, "users", u);
  UC = structuredClone(u); UT = Date.now();
}
async function findUser(env, name) {
  const k = String(name).toLowerCase();
  let u = (await loadUsers(env))[k];
  if (!u) u = (await loadUsers(env, true))[k];
  return u || null;
}
const mainAdminName = env => env.ADMIN_USER || "";
const nameTaken = (name, users, env) => {
  const k = String(name).toLowerCase();
  return !!users[k] || (!!mainAdminName(env) && mainAdminName(env).toLowerCase() === k);
};

// ---- sessions ----
const SESSION_MS = 30 * 86400e3;
const newToken = (u, role, secret) => sign({ u, role, exp: Date.now() + SESSION_MS }, secret);

// getSession returns { role, username, user?, agentToken? } and, if the token needed renewing,
// sets renewToken on the returned object so the caller can send it back in a header.
async function getSession(req, env, secret) {
  const p = await verify(req.headers.get("x-session"), secret);
  if (!p) return null;
  let s;
  if (p.role === "admin") {
    const AU = mainAdminName(env);
    if (!(AU && safeEq(p.u, AU))) return null;
    s = { role: "admin", username: AU };
  } else {
    const user = await findUser(env, p.u);
    if (!user || user.disabled || stOf(user) !== "active") return null;
    s = { role: "user", username: user.username, user, agentToken: env.AGENT_TOKEN };
  }
  if (p.exp - Date.now() < SESSION_MS / 2) s.renewToken = await newToken(p.u, p.role, secret);
  return s;
}
function withRenewHeaders(resp, session) {
  if (!session || !session.renewToken) return resp;
  const r = new Response(resp.body, resp);
  r.headers.set("x-session-renew", session.renewToken);
  return r;
}

// ---- daily request limit / usage ----
const dayKey = () => new Date().toISOString().slice(0, 10);
const DAILY_LIMIT = env => { const n = parseInt(env.DAILY_LIMIT || "100", 10); return n >= 0 ? n : 100; };
const DEFAULT_RATE = env => Math.min(100, Math.max(1, parseInt(env.RATE_PERCENT || "75", 10) || 75));
const userRate = (u, env) => (u && Number.isInteger(u.rate) && u.rate >= 1 && u.rate <= 100 ? u.rate : DEFAULT_RATE(env));
const userLimit = (u, env) => (u && Number.isInteger(u.limit) && u.limit >= 0 ? u.limit : DAILY_LIMIT(env));

let GC = null, GT = 0;
async function loadUsage(env, fresh = false) {
  const now = Date.now();
  if (!fresh && GC && now - GT < 20000) return GC;
  GC = await kvGetJSON(env, "usage", {}); GT = now;
  return GC;
}
async function saveUsage(env, u) { await kvPutJSON(env, "usage", u); GC = u; GT = Date.now(); }
async function usedToday(env, username, fresh = false) {
  const e = (await loadUsage(env, fresh))[String(username).toLowerCase()];
  return e && e.day === dayKey() ? e.count : 0;
}
async function addUsage(env, username, n) {
  const u = await loadUsage(env, true), k = String(username).toLowerCase(), d = dayKey();
  const e = u[k] && u[k].day === d ? u[k] : { day: d, count: 0 };
  e.count += n; u[k] = e; await saveUsage(env, u);
}

// ===================== Upstream API client =====================
const MAX_QTY = 30;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const coreCache = {};
async function memo(k, ttl, fn) {
  const c = coreCache[k];
  if (c && Date.now() - c.t < ttl) return c.v;
  const v = await fn();
  coreCache[k] = { t: Date.now(), v };
  return v;
}
async function upstreamApi(env, method, path, body) {
  const base = String(env.PANEL_URL || "").replace(/\/$/, "") + "/api/v1";
  for (let i = 0; i < 3; i++) {
    const r = await fetch(base + path, {
      method,
      headers: { Authorization: "Bearer " + env.AGENT_TOKEN, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 429) {
      await sleep(Math.min(+r.headers.get("retry-after") || 2, 5) * 1000);
      continue;
    }
    let j = {};
    try { j = await r.json(); } catch (e) {}
    if (!r.ok) {
      const e = new Error(j.error || "upstream_" + r.status);
      e.code = j.error || "";
      e.status = r.status;
      throw e;
    }
    return j;
  }
  const e = new Error("rate_limited");
  e.code = "rate_limited";
  throw e;
}
// exact decimal maths (4 places), no floats
const toUnits = s => {
  const m = String(s || "0").match(/^(\d+)(?:\.(\d+))?$/);
  if (!m) return 0n;
  return BigInt(m[1]) * 10000n + BigInt((m[2] || "").padEnd(4, "0").slice(0, 4));
};
const fromUnits = u => (u === 0n ? "0" : (u / 10000n).toString() + "." + (u % 10000n).toString().padStart(4, "0"));
const clientRate = (rate, pct) => fromUnits((toUnits(rate) * BigInt(pct)) / 100n);

async function findClient(env, username) {
  const j = await memo("clients:" + env.AGENT_TOKEN, 60000, () => upstreamApi(env, "GET", "/clients?limit=500"));
  const u = username.toLowerCase();
  const c = (j.clients || []).find(x => String(x.username).toLowerCase() === u);
  return c && !c.disabled ? c : null;
}
async function listRanges(env, pct) {
  const j = await memo("ranges:" + env.AGENT_TOKEN, 30000, () => upstreamApi(env, "GET", "/ranges"));
  return (j.ranges || [])
    .filter(r => r.active && r.unassignedNumbers > 0)
    .map(r => {
      const us = (r.rates || []).map(x => toUnits(x.payoutRate)).filter(u => u > 0n);
      const mn = us.length ? us.reduce((a, b) => (b < a ? b : a)) : null;
      const mx = us.length ? us.reduce((a, b) => (b > a ? b : a)) : null;
      const cr = u => fromUnits((u * BigInt(pct)) / 100n);
      return { id: r.id, name: r.name, prefix: r.prefix, free: r.unassignedNumbers, total: r.numbers,
        rmin: mn === null ? null : cr(mn), rmax: mx === null ? null : cr(mx) };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
async function takeNumbers(env, client, rangeId, qty, pct) {
  const j = await upstreamApi(env, "GET", "/numbers?assigned=false&limit=500&rangeId=" + encodeURIComponent(rangeId));
  const free = (j.records || []).filter(n => n.status === "active").slice(0, qty);
  if (!free.length) { const e = new Error("none_available"); e.code = "none_available"; throw e; }
  const groups = new Map();
  for (const n of free) {
    const k = n.payoutRate || "0";
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(n.number);
  }
  const done = [];
  const stamp = Date.now(); // same time for every rate-group of this one request
  let first = true;
  for (const [rate, nums] of groups) {
    if (!first) await sleep(1100);
    first = false;
    const cr = clientRate(rate, pct);
    await upstreamApi(env, "POST", "/numbers/assign", { client: client.username, numbers: nums, clientPayoutRate: cr });
    for (const n of nums) done.push({ number: n, rate: cr });
    // remember when these numbers were assigned (upstream panel does not tell us)
    try { await recordAssigned(env, client.username, nums, stamp); } catch (e) { console.error("asg save", e && e.message); }
  }
  delete coreCache["ranges:" + env.AGENT_TOKEN];
  return done;
}

// ---- assigned-date tracking (upstream panel gives no assign date, so we keep our own) ----
// KV key "asg:<username>" = { "<number>": <ms timestamp>, ... }. Entries older than ASG_KEEP_DAYS are dropped.
const ASG_KEEP_DAYS = 8;
const asgKey = u => "asg:" + String(u).toLowerCase();
function asgPrune(map) {
  const cut = Date.now() - ASG_KEEP_DAYS * 86400e3;
  for (const k of Object.keys(map)) if (!(Number(map[k]) > cut)) delete map[k];
  return map;
}
async function recordAssigned(env, username, numbers, stamp) {
  const key = asgKey(username);
  const map = asgPrune(await kvGetJSON(env, key, {}));
  const now = stamp || Date.now();
  for (const n of numbers) map[String(n)] = now; // re-assigned number: newest date overwrites the old one
  await kvPutJSON(env, key, map);
}
// Called when the page has loaded its number list. Numbers with no saved date get "first seen" = now.
// Numbers no longer in the list are dropped, so the map never grows.
async function syncAssigned(env, username, current) {
  const key = asgKey(username);
  const map = asgPrune(await kvGetJSON(env, key, {}));
  const now = Date.now();
  const live = new Set(current.map(String));
  const out = {};
  let changed = false;
  for (const n of live) {
    if (map[n]) out[n] = map[n];
    else { out[n] = now; changed = true; }
  }
  if (Object.keys(out).length !== Object.keys(map).length) changed = true;
  if (changed) await kvPutJSON(env, key, out);
  return out;
}
async function handleAssigned(req, env) {
  const secret = env.SESSION_SECRET;
  if (!secret) return J(500, { error: "not_configured" });
  const s = await getSession(req, env, secret);
  if (!s) return J(401, { error: "auth" });
  if (s.role !== "user") return J(403, { error: "forbidden" });
  if (req.method === "GET") {
    return withRenewHeaders(J(200, { map: asgPrune(await kvGetJSON(env, asgKey(s.username), {})) }), s);
  }
  let b = null;
  try { b = await req.json(); } catch (e) {}
  const list = b && Array.isArray(b.numbers) ? b.numbers.slice(0, 50000).map(x => String(x).replace(/[^0-9]/g, "")).filter(Boolean) : null;
  if (!list) return J(400, { error: "Bad request" });
  return withRenewHeaders(J(200, { map: await syncAssigned(env, s.username, list) }), s);
}

let takeLock = Promise.resolve(); // one "take" at a time per isolate
async function coreHandle({ method, query, body }, env) {
  if (!env.AGENT_TOKEN) return { status: 500, json: { error: "not_configured" } };
  try {
    const pct = Math.min(100, Math.max(1, parseInt(env.RATE_PERCENT || "75", 10) || 75));
    const username = String((method === "POST" ? body && body.username : query.username) || "").trim().slice(0, 64);
    if (!username) return { status: 400, json: { error: "username_required" } };
    const client = await findClient(env, username);
    if (!client) return { status: 404, json: { error: "user_not_found" } };

    if (method === "POST") {
      const qty = Math.floor(Number(body.qty));
      if (!body.rangeId || !(qty >= 1)) return { status: 400, json: { error: "bad_request" } };
      const n = Math.min(qty, MAX_QTY);
      const run = takeLock.then(() => takeNumbers(env, client, String(body.rangeId), n, pct));
      takeLock = run.catch(() => {});
      const done = await run;
      return { status: 200, json: { assigned: done.length, numbers: done } };
    }
    return { status: 200, json: { username: client.username, ranges: await listRanges(env, pct), max: MAX_QTY } };
  } catch (e) {
    console.error("request error", e.code || e.message);
    if (e.code === "none_available") return { status: 409, json: { error: "none_available" } };
    if (e.code === "rate_limited") return { status: 429, json: { error: "rate_limited" } };
    return { status: 502, json: { error: "upstream" } };
  }
}

// ===================== weekly income and wallet =====================
const WEEK_START = env => {
  const raw = String(env.WEEK_START ?? "monday").trim().toLowerCase();
  if (/^[0-6]$/.test(raw)) return parseInt(raw, 10);
  const i = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(raw.slice(0, 3));
  return i >= 0 ? i : 1;
};
const pad = n => String(n).padStart(2, "0");
const keyOf = d => d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
const addDays = (k, n) => { const [y, m, d] = k.split("-").map(Number); return keyOf(new Date(Date.UTC(y, m - 1, d + n))); };
const todayKey = () => keyOf(new Date());
function weekList(env, count = 4) {
  const t = todayKey(), [y, m, d] = t.split("-").map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const cur = addDays(t, -((wd - WEEK_START(env) + 7) % 7));
  return Array.from({ length: count }, (_, i) => { const s = addDays(cur, -7 * i); return { start: s, end: addDays(s, 6), current: i === 0 }; });
}
async function fetchWeek(env, apiKey, w) {
  const base = String(env.PANEL_URL || "").replace(/\/$/, "") + "/api/v1/messages";
  const from = new Date(w.start + "T00:00:00.000Z");
  let cur = new Date(w.end + "T23:59:59.999Z");
  if (cur > new Date()) cur = new Date();
  let limit = 1000, count = 0, pay = 0;
  const seen = new Set();
  for (let p = 0; p < 60; p++) {
    if (p > 0) await sleep(1100);
    const q = () => base + "?token=" + encodeURIComponent(apiKey) + "&from=" + encodeURIComponent(from.toISOString()) + "&to=" + encodeURIComponent(cur.toISOString()) + "&limit=" + limit;
    let r;
    for (let t = 0; t < 4; t++) {
      r = await fetch(q());
      if (r.status === 429) { await sleep(Math.min(+r.headers.get("retry-after") || 3, 6) * 1000); continue; }
      if (!r.ok && limit > 10 && p === 0 && (r.status === 400 || r.status === 422)) { limit = limit > 100 ? 100 : 10; continue; }
      break;
    }
    if (!r.ok) throw new Error("upstream_" + r.status);
    const recs = (await r.json()).records || [];
    if (!recs.length) break;
    let freshN = 0;
    for (const m of recs) {
      const k = m.time + "|" + m.number + "|" + m.content;
      if (seen.has(k)) continue;
      seen.add(k); freshN++; count++; pay += parseFloat(m.payout) || 0;
    }
    const next = new Date(Math.min(...recs.map(m => new Date(m.time).getTime())) - 1);
    if (!freshN || next <= from) break;
    cur = next;
  }
  return { count, pay: pay.toFixed(4) };
}
async function weekData(env, username, apiKey) {
  const uk = String(username).toLowerCase();
  const weeks = weekList(env, 4);
  const cache = await kvGetJSON(env, "wcache", {});
  const mine = cache[uk] || {};
  const statuses = (await kvGetJSON(env, "weeks", {}))[uk] || {};
  const notes = (await kvGetJSON(env, "wnotes", {}))[uk] || {};
  const now = Date.now();
  let dirty = false;
  const out = await Promise.all(weeks.map(async w => {
    const c = mine[w.start];
    const final = c && !w.current && c.at >= Date.parse(w.end + "T23:59:59Z") + 3600e3;
    const ttl = w.current ? 300e3 : 6 * 3600e3;
    let amt = c && (final || now - c.at < ttl) ? c : null;
    if (!amt) {
      try { const f = await fetchWeek(env, apiKey, w); amt = { ...f, at: now }; mine[w.start] = amt; dirty = true; }
      catch (e) { amt = c || null; }
    }
    const st = statuses[w.start];
    return { start: w.start, end: w.end, current: w.current, count: amt ? amt.count : null, pay: amt ? amt.pay : null, status: st ? st.status : "pending", note: notes[w.start] || "" };
  }));
  if (dirty) {
    const keep = {};
    for (const w of weeks) if (mine[w.start]) keep[w.start] = mine[w.start];
    cache[uk] = keep; await kvPutJSON(env, "wcache", cache);
  }
  return out;
}
// ---- stats: SMS count + income for today / this week / this month (UTC days, same as the rest of the panel) ----
// Pulls the month's messages once (newest first, paged) and buckets them. Capped at 40 pages so a
// single request stays under the Worker's subrequest limit; `partial` is true if the cap was hit.
async function fetchSince(env, apiKey, from) {
  const base = String(env.PANEL_URL || "").replace(/\/$/, "") + "/api/v1/messages";
  let cur = new Date(), limit = 1000, done = false;
  const seen = new Set(), out = [];
  for (let p = 0; p < 40; p++) {
    if (p > 0) await sleep(1100);
    const q = () => base + "?token=" + encodeURIComponent(apiKey) + "&from=" + encodeURIComponent(from.toISOString()) + "&to=" + encodeURIComponent(cur.toISOString()) + "&limit=" + limit;
    let r;
    for (let t = 0; t < 4; t++) {
      r = await fetch(q());
      if (r.status === 429) { await sleep(Math.min(+r.headers.get("retry-after") || 3, 6) * 1000); continue; }
      if (!r.ok && limit > 10 && p === 0 && (r.status === 400 || r.status === 422)) { limit = limit > 100 ? 100 : 10; continue; }
      break;
    }
    if (!r.ok) throw new Error("upstream_" + r.status);
    const recs = (await r.json()).records || [];
    if (!recs.length) { done = true; break; }
    let freshN = 0;
    for (const m of recs) {
      const k = m.time + "|" + m.number + "|" + m.content;
      if (seen.has(k)) continue;
      seen.add(k); freshN++;
      out.push({ t: Date.parse(m.time), p: toUnits(m.payout) });
    }
    const next = new Date(Math.min(...recs.map(m => new Date(m.time).getTime())) - 1);
    if (!freshN || next <= from) { done = true; break; }
    cur = next;
  }
  return { recs: out, partial: !done };
}
async function computeStats(env, apiKey) {
  const t = todayKey();
  const starts = { today: t, week: weekList(env, 1)[0].start, month: t.slice(0, 8) + "01" };
  const from = new Date([starts.today, starts.week, starts.month].sort()[0] + "T00:00:00.000Z");
  const { recs, partial } = await fetchSince(env, apiKey, from);
  const res = { day: t, partial };
  for (const [name, s] of Object.entries(starts)) {
    const ms = Date.parse(s + "T00:00:00.000Z");
    let c = 0, p = 0n;
    for (const r of recs) if (r.t >= ms) { c++; p += r.p; }
    res[name] = { count: c, pay: fromUnits(p) };
  }
  return res;
}
// cached 5 min in KV (per user) so reopening the Stats tab doesn't hammer upstream panel; `force` skips the cache
async function statsFor(env, id, apiKey, force) {
  const key = "st:" + id;
  if (!force) {
    const c = await kvGetJSON(env, key, null);
    if (c && c.data && c.data.day === todayKey() && Date.now() - c.at < 300e3) return c.data;
  }
  const data = await computeStats(env, apiKey);
  await env.DB.put(key, JSON.stringify({ at: Date.now(), data }), { expirationTtl: 3600 });
  return data;
}
async function setWeekNote(env, username, start, note) {
  const uk = String(username).toLowerCase();
  const all = await kvGetJSON(env, "wnotes", {});
  const mine = all[uk] || {};
  const t = String(note || "").replace(/\s+/g, " ").trim().slice(0, 120);
  if (t) mine[start] = t; else delete mine[start];
  all[uk] = mine; await kvPutJSON(env, "wnotes", all);
}
async function setWeekStatus(env, username, start, status) {
  const uk = String(username).toLowerCase();
  const all = await kvGetJSON(env, "weeks", {});
  const mine = all[uk] || {};
  if (status === "pending") delete mine[start]; else mine[start] = { status, at: Date.now() };
  all[uk] = mine; await kvPutJSON(env, "weeks", all);
}
const METHODS = { bkash: "bKash", nagad: "Nagad", binance: "Binance" };
const cleanAccount = (method, v) => {
  const s = String(v || "").trim().slice(0, 80);
  if (method === "binance") return /^[A-Za-z0-9._@+-]{3,64}$/.test(s) ? s : null;
  const d = s.replace(/[\s-]/g, "").replace(/^\+?88/, "");
  return /^01\d{9}$/.test(d) ? d : null;
};
const payoutOf = u => (u && u.payout && METHODS[u.payout.method] ? { method: u.payout.method, account: u.payout.account } : null);

// ===================== notices (replaces lib/notice.mjs) =====================
const NOTICE_MAX = 200, NOTICE_KEEP_MS = 30 * 86400e3;
const noticeFresh = n => Date.now() - n.at < NOTICE_KEEP_MS;
const forUser = (n, uk) => n.to === "all" || n.to === uk;
function readSet(info, all) {
  const s = new Set(info.read || []);
  if (!info.mig && info.seen) for (const n of all) if (n.at <= info.seen) s.add(n.id);
  return s;
}
async function listFor(env, username) {
  const uk = String(username).toLowerCase();
  const all = (await kvGetJSON(env, "notices", [])).filter(noticeFresh);
  const rs = readSet((await kvGetJSON(env, "ninfo", {}))[uk] || {}, all);
  const items = all.filter(n => forUser(n, uk)).sort((a, b) => b.at - a.at)
    .map(n => ({ id: n.id, text: n.text, at: n.at, personal: n.to !== "all", read: rs.has(n.id) }));
  return { items, unread: items.filter(i => !i.read).length };
}
async function setRead(env, username, id, read) {
  const uk = String(username).toLowerCase();
  const all = (await kvGetJSON(env, "notices", [])).filter(noticeFresh), m = await kvGetJSON(env, "ninfo", {});
  const rs = readSet(m[uk] || {}, all);
  if (id === "all") { for (const n of all) if (forUser(n, uk)) rs.add(n.id); }
  else if (all.some(n => n.id === id && forUser(n, uk))) { read ? rs.add(id) : rs.delete(id); }
  const live = new Set(all.map(n => n.id));
  m[uk] = { read: [...rs].filter(x => live.has(x)), mig: true };
  await kvPutJSON(env, "ninfo", m);
}
async function sendNotice(env, to, text) {
  const now = Date.now();
  const all = (await kvGetJSON(env, "notices", [])).filter(noticeFresh);
  const n = { id: now.toString(36) + Math.random().toString(36).slice(2, 6), to: to === "all" ? "all" : String(to).toLowerCase(), text, at: now };
  all.push(n);
  await kvPutJSON(env, "notices", all.slice(-NOTICE_MAX));
  return n;
}
async function removeNotice(env, id) {
  const all = await kvGetJSON(env, "notices", []);
  await kvPutJSON(env, "notices", all.filter(n => n.id !== id));
}
async function allSent(env) {
  const all = await kvGetJSON(env, "notices", []);
  const keep = all.filter(noticeFresh);
  if (keep.length !== all.length) await kvPutJSON(env, "notices", keep);
  return keep.sort((a, b) => b.at - a.at);
}

// ===================== route handlers =====================
const PATHS = new Set(["messages", "numbers", "ranges"]);
const parseLimit = v => {
  if (v === undefined || v === null || String(v).trim() === "") return null;
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= 100000 ? n : NaN;
};
const parseRate = v => {
  if (v === undefined || v === null || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= 100 ? n : NaN;
};

async function handleAuthGroup(req, env, url) {
  const secret = env.SESSION_SECRET;
  if (!secret) return J(500, { error: "not_configured" });
  const p = url.pathname;

  if (p === "/api/config") {
    const t = String(env.TELEGRAM_USERNAME || "").replace(/^@/, "").replace(/[^A-Za-z0-9_]/g, "");
    return J(200, { features: await getFeatures(env), telegram: t, weekStart: WEEK_START(env), siteName: env.SITE_NAME || "SMS Solution" });
  }

  if (p === "/api/auth") {
    if (req.method !== "POST") return J(405, { error: "method" });
    let b = {}; try { b = await req.json(); } catch (e) {}
    const name = String(b.username || "").trim().slice(0, 64), pw = String(b.password || "").slice(0, 200);
    const ip=ipOf(req), rlKey="authfail:"+ip;
    const rl=await kvGetJSON(env,rlKey,{count:0});
    if (rl.count>=10) return J(429,{error:"Too many attempts. Try again later."});
    if (b.action === "telegram") {
      const tg = await checkTelegram(env, String(b.initData || ""));
      if (!tg) { rl.count++; await env.DB.put(rlKey,JSON.stringify(rl),{expirationTtl:900}); return J(401, { error: "invalid" }); }
      const us = await loadUsers(env, true), id = String(tg.id);
      let u = Object.values(us).find(x => x.tgId === id);
      const full = [tg.first_name, tg.last_name].filter(Boolean).join(" ").slice(0, 60) || ("User " + id);
      if (!u) {
        if (Object.values(us).filter(x => stOf(x) === "pending").length >= 100) return J(429, { error: "Too many waiting requests. Contact admin." });
        u = { username: "tg_" + id, phone: "", status: "pending", createdAt: Date.now(), tgId: id };
        if (nameTaken(u.username, us, env)) return J(400, { error: "invalid" });
        await setPw(env, u, randPw(20));
      }
      u.tgName = full; u.tgPhoto = okPhoto(tg.photo_url || "");
      us[u.username.toLowerCase()] = u; await saveUsers(env, us);
      if (stOf(u) !== "active") return J(403, { error: "pending" });
      if (u.disabled) return J(401, { error: "invalid" });
      return J(200, { token: await newToken(u.username, "user", secret), role: "user", username: u.username, display: u.tgName, photo: u.tgPhoto, tg: u.username === "tg_" + u.tgId && !u.pwUserSet });
    }
    if (!name || !pw) { rl.count++; await env.DB.put(rlKey,JSON.stringify(rl),{expirationTtl:900}); return J(401, { error: "invalid" }); }
    if (b.action === "signup") {
      rl.count++; await env.DB.put(rlKey,JSON.stringify(rl),{expirationTtl:900});
      if (!/^[A-Za-z0-9_.-]{3,32}$/.test(name)) return J(400, { error: "Username must be 3-32 characters: letters, numbers, . _ -" });
      if (pw.length < 6) return J(400, { error: "Password must be at least 6 characters." });
      const phone = cleanPhone(b.phone);
      if (!phone) return J(400, { error: "Enter a valid phone number (7-15 digits)." });
      const us = await loadUsers(env, true);
      if (nameTaken(name, us, env)) return J(400, { error: "That username is already taken." });
      if (Object.values(us).filter(x => stOf(x) === "pending").length >= 100) return J(429, { error: "Too many waiting requests. Contact admin." });
      const nu = { username: name, phone, status: "pending", createdAt: Date.now() };
      await setPw(env, nu, pw);
      us[name.toLowerCase()] = nu; await saveUsers(env, us);
      await env.DB.delete(rlKey);
      return J(200, { ok: true });
    }
    if (b.action === "telegram-link") { // attach this Telegram account to an existing username + password
      const tg = await checkTelegram(env, String(b.initData || ""));
      if (!tg || !name || !pw) return J(401, { error: "invalid" });
      const us = await loadUsers(env, true), id = String(tg.id), target = us[name.toLowerCase()];
      if (!target || !(await checkPw(pw, target)) || target.disabled) { rl.count++; await env.DB.put(rlKey,JSON.stringify(rl),{expirationTtl:900}); return J(401, { error: "invalid" }); }
      if (target.tgId && target.tgId !== id) return J(400, { error: "That account is already linked to another Telegram." });
      const auto = Object.values(us).find(x => x.tgId === id && x.username !== target.username);
      if (auto) {
        if (auto.username !== "tg_" + id || stOf(auto) === "active") return J(400, { error: "This Telegram is already linked to another account." });
        delete us[auto.username.toLowerCase()]; // drop the empty account made on first open
      }
      target.tgId = id; target.tgName = [tg.first_name, tg.last_name].filter(Boolean).join(" ").slice(0, 60) || ("User " + id); target.tgPhoto = okPhoto(tg.photo_url || "");
      us[target.username.toLowerCase()] = target; await saveUsers(env, us);
      await env.DB.delete(rlKey);
      if (stOf(target) !== "active") return J(403, { error: "pending" });
      return J(200, { token: await newToken(target.username, "user", secret), role: "user", username: target.username, display: target.tgName, photo: target.tgPhoto, tg: false });
    }
    const AU = env.ADMIN_USER;
    if (AU && safeEq(name, AU) && env.ADMIN_PASS_HASH && await checkPw(pw, env.ADMIN_PASS_HASH)) {
      await env.DB.delete(rlKey);
      return J(200, { token: await newToken(AU, "admin", secret), role: "admin", username: AU });
    }
    const u = await findUser(env, name);
    if (!u || !(await checkPw(pw, u))) { rl.count++; await env.DB.put(rlKey,JSON.stringify(rl),{expirationTtl:900}); return J(401, { error: "invalid" }); }
    if (stOf(u) !== "active") return J(403, { error: "pending" });
    if (u.disabled) return J(401, { error: "invalid" });
    await env.DB.delete(rlKey);
    return J(200, { token: await newToken(u.username, "user", secret), role: "user", username: u.username });
  }

  const s = await getSession(req, env, secret);
  if (!s) return J(401, { error: "auth" });

  if (p === "/api/admin") {
    if (s.role !== "admin") return J(403, { error: "forbidden" });

    if (req.method === "GET") {
      const users = await loadUsers(env, true);
      const us = await loadUsage(env, true), d = dayKey();
      return withRenewHeaders(J(200, {
        me: s.username, defaultLimit: DAILY_LIMIT(env), defaultRate: DEFAULT_RATE(env),
        users: Object.values(users).map(u => {
          const e = us[u.username.toLowerCase()];
          return { username: u.username, phone: u.phone || "", status: stOf(u), disabled: !!u.disabled, createdAt: u.createdAt || null, key: last4(u.apiKey), used: e && e.day === d ? e.count : 0, limit: userLimit(u, env), rate: userRate(u, env), payout: u.payout && u.payout.method ? { method: u.payout.method, account: u.payout.account } : null };
        }).sort((a, b) => a.username.localeCompare(b.username)),
      }), s);
    }

    let b = {}; try { b = await req.json(); } catch (e) {}
    if (b.action === "features") {
      const f = b.features || {}, next = { cli: !!f.cli, add: !!f.add, mail: !!f.mail };
      await env.DB.put("features", JSON.stringify(next));
      return withRenewHeaders(J(200, { features: next }), s);
    }
    if (b.action === "search") {
      const q = String(b.q || "").trim().toLowerCase().slice(0, 100);
      if (!q) return withRenewHeaders(J(200, { results: [] }), s);
      const all = await loadUsers(env, true), usg = await loadUsage(env, true), dk = dayKey();
      const results = [];
      for (const u of Object.values(all).sort((x, y) => x.username.localeCompare(y.username))) {
        const pw = await decStr(env, u.pwEnc), upstreamPw = await decStr(env, u.upstreamPwEnc);
        const stText = stOf(u) + (u.disabled ? " disabled" : "");
        const hay = [u.username, u.phone, pw, upstreamPw, u.apiKey, stText, u.payout && u.payout.method, u.payout && u.payout.account]
          .filter(Boolean).join("\n").toLowerCase();
        if (!hay.includes(q)) continue;
        const e = usg[u.username.toLowerCase()];
        results.push({
          username: u.username, phone: u.phone || "", status: stOf(u), disabled: !!u.disabled,
          pw: pw || "", upstreamPw: upstreamPw || "", apiKey: u.apiKey || "",
          used: e && e.day === dk ? e.count : 0, limit: userLimit(u, env), rate: userRate(u, env),
          payout: u.payout && u.payout.method ? { method: u.payout.method, account: u.payout.account } : null,
          createdAt: u.createdAt || null,
        });
        if (results.length >= 30) break;
      }
      return withRenewHeaders(J(200, { results }), s);
    }
    if (b.action === "lamixusers") {
      let list;
      try { const j = await upstreamApi(env, "GET", "/clients?limit=500"); list = j.clients || []; }
      catch (e) { return J(502, { error: "Could not load users from Lamix. Try again." }); }
      const mine = await loadUsers(env, true);
      const out = list.map(c => {
        const un = String(c.username || "");
        const m = mine[un.toLowerCase()];
        const st = m ? (stOf(m) === "active" ? (m.disabled ? "disabled" : "active") : stOf(m)) : "none";
        return { username: un, name: String(c.name || ""), disabled: !!c.disabled, hasAccount: !!m, status: st };
      }).filter(c => c.username).sort((x, y) => x.username.localeCompare(y.username));
      return withRenewHeaders(J(200, { users: out }), s);
    }
    const users = await loadUsers(env, true);
    const name = String(b.username || "").trim().slice(0, 64), k = name.toLowerCase();
    const act = b.action;
    if (!name) return J(400, { error: "Username required" });
    const exists = !!users[k];

    if (act === "delete") {
      if (!exists) return J(404, { error: "Not found" });
      delete users[k]; await saveUsers(env, users);
      const us = await loadUsage(env, true); delete us[k]; await saveUsage(env, us);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    if (act === "detail") {
      if (!exists) return J(404, { error: "Not found" });
      const u = users[k], us = await loadUsage(env, true), e = us[k];
      return withRenewHeaders(J(200, {
        username: u.username, phone: u.phone || "", status: stOf(u), disabled: !!u.disabled,
        pw: await decStr(env, u.pwEnc), upstreamPw: await decStr(env, u.upstreamPwEnc), apiKey: u.apiKey || "",
        used: e && e.day === dayKey() ? e.count : 0, limit: userLimit(u, env), rate: userRate(u, env),
        payout: u.payout && u.payout.method ? { method: u.payout.method, account: u.payout.account } : null,
        createdAt: u.createdAt || null, allocate: !!u.allocate, mail: !!u.mail,
      }), s);
    }
    if (act === "approve") {
      if (!exists) return J(404, { error: "Not found" });
      const u = users[k];
      if (stOf(u) !== "pending") return J(400, { error: "This user is not pending." });
      const lp = randPw(20);
      try {
        try { await upstreamApi(env, "POST", "/clients", { username: u.username, name: u.username, password: lp, canUseApi: true, canViewRanges: true, canUseExtendedApi: true }); }
        catch (e) { if (e.code === "invalid_request") await upstreamApi(env, "POST", "/clients", { username: u.username, name: u.username, password: lp, canUseApi: true }); else throw e; }
      } catch (e) { return J(400, { error: "The upstream panel could not create the client: " + (e.code || e.message) }); }
      delete coreCache["clients:" + env.AGENT_TOKEN];
      u.upstreamPwEnc = await encStr(env, lp); u.status = "approved";
      users[k] = u; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    if (act === "activate") {
      if (!exists) return J(404, { error: "Not found" });
      const u = users[k];
      if (stOf(u) === "active") return J(400, { error: "Already active." });
      const key = String(b.apiKey || "").trim();
      if (!key) return J(400, { error: "Paste the API key first." });
      if (!(await keyOk(env, key))) return J(400, { error: "The API key was rejected by the upstream panel. Check it and try again." });
      u.apiKey = key; u.status = "active"; u.disabled = false;
      users[k] = u; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    if (act === "resetlimit") { const us = await loadUsage(env, true); delete us[k]; await saveUsage(env, us); return withRenewHeaders(J(200, { ok: true }), s); }
    if (act === "toggle") {
      if (!exists) return J(404, { error: "Not found" });
      users[k].disabled = !users[k].disabled; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    if (act === "setallocate") {
      if (!exists) return J(404, { error: "Not found" });
      users[k].allocate = !!b.on; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true, allocate: users[k].allocate }), s);
    }
    if (act === "setmail") {
      if (!exists) return J(404, { error: "Not found" });
      users[k].mail = !!b.on; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    if (act === "setlimit") {
      if (!exists) return J(404, { error: "Not found" });
      const n = parseLimit(b.limit);
      if (n === null || Number.isNaN(n)) return J(400, { error: "Limit must be a number from 0 to 100000" });
      users[k].limit = n; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true, limit: n }), s);
    }
    if (act === "setrate") {
      if (!exists) return J(404, { error: "Not found" });
      const n = parseRate(b.rate);
      if (n === null || Number.isNaN(n)) return J(400, { error: "Payout % must be a whole number from 1 to 100" });
      users[k].rate = n; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true, rate: n }), s);
    }
    if (act === "save") {
      if (!exists && nameTaken(name, users, env)) return J(400, { error: "That username is already taken" });
      const u = users[k] || { username: name };
      if (b.password) await setPw(env, u, String(b.password).slice(0, 200));
      if (b.phone) {
        const ph = cleanPhone(b.phone);
        if (!ph) return J(400, { error: "Enter a valid phone number (7-15 digits)." });
        u.phone = ph;
      }
      if (b.apiKey) {
        const key = String(b.apiKey).trim();
        if (!(await keyOk(env, key))) return J(400, { error: "The API key was rejected by the upstream panel. Check it and try again." });
        u.apiKey = key;
        if (exists && u.status === "approved") { u.status = "active"; u.disabled = false; }
      }
      if (!exists) {
        try {
          if (!(await findClient(env, name))) return J(400, { error: "No active upstream client named \"" + name + "\". Create it in the upstream panel first, with the same username." });
        } catch (e) { /* upstream panel unreachable: don't block saving */ }
      }
      const n = parseLimit(b.limit);
      if (Number.isNaN(n)) return J(400, { error: "Limit must be a number from 0 to 100000" });
      if (n !== null) u.limit = n;
      const rt = parseRate(b.rate);
      if (Number.isNaN(rt)) return J(400, { error: "Payout % must be a whole number from 1 to 100" });
      if (rt !== null) u.rate = rt;
      if (!u.hash) return J(400, { error: "Password required for a new user" });
      if (!u.apiKey) {
        if (!exists) u.status = "approved"; // created without an API key: waits for the key
        else if (stOf(u) === "active") return J(400, { error: "API key required" });
      }
      users[k] = u; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true, status: stOf(u) }), s);
    }
    return J(400, { error: "Bad request" });
  }

  const m = p.match(/^\/api\/u\/([a-z]+)$/);
  if (m && PATHS.has(m[1])) {
    if (s.role !== "user" || req.method !== "GET") return J(403, { error: "forbidden" });
    const q = new URLSearchParams(url.search);
    q.set("token", s.user.apiKey);
    const base = String(env.PANEL_URL || "").replace(/\/$/, "");
    const r = await fetch(base + "/api/v1/" + m[1] + "?" + q.toString());
    const h = { "content-type": r.headers.get("content-type") || "application/json", "cache-control": "no-store" };
    if (r.headers.get("retry-after")) h["retry-after"] = r.headers.get("retry-after");
    return withRenewHeaders(new Response(await r.text(), { status: r.status, headers: h }), s);
  }
  return J(404, { error: "not_found" });
}

async function handleWallet(req, env, url) {
  const secret = env.SESSION_SECRET;
  if (!secret) return J(500, { error: "not_configured" });
  const s = await getSession(req, env, secret);
  if (!s) return J(401, { error: "auth" });
  const p = url.pathname;
  let b = {};
  if (req.method === "POST") { try { b = await req.json(); } catch (e) {} }
  const STATUS = new Set(["pending", "success", "rejected"]);

  if (p === "/api/wallet") {
    if (s.role !== "user") return J(403, { error: "forbidden" });
    if (req.method === "GET") {
      return withRenewHeaders(J(200, {
        weekStart: WEEK_START(env),
        weeks: await weekData(env, s.username, s.user.apiKey),
        payout: payoutOf(s.user),
        methods: Object.entries(METHODS).map(([id, label]) => ({ id, label })),
      }), s);
    }
    const users = await loadUsers(env, true);
    const u = users[s.username.toLowerCase()];
    if (!u) return J(404, { error: "Not found" });

    if (b.action === "setpayout") {
      const method = String(b.method || "");
      if (!METHODS[method]) return J(400, { error: "Choose a payout method." });
      const account = cleanAccount(method, b.account);
      if (!account) return J(400, { error: method === "binance" ? "Enter your Binance Pay ID or UID." : "Enter a valid " + METHODS[method] + " number (01XXXXXXXXX)." });
      u.payout = { method, account }; users[s.username.toLowerCase()] = u; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true, payout: u.payout }), s);
    }
    if (b.action === "setpassword") {
      const cur = String(b.current || "").slice(0, 200), next = String(b.password || "").slice(0, 200);
      const tgFirst = u.tgId && u.username === "tg_" + u.tgId && !u.pwUserSet; // Telegram account that has never chosen its own password
      if (!tgFirst && (!cur || !(await checkPw(cur, u)))) return J(400, { error: "Your current password is wrong." });
      if (next.length < 6) return J(400, { error: "New password must be at least 6 characters." });
      if (!tgFirst && next === cur) return J(400, { error: "New password must be different from the current one." });
      await setPw(env, u, next); u.pwUserSet = true; users[s.username.toLowerCase()] = u; await saveUsers(env, users);
      return withRenewHeaders(J(200, { ok: true }), s);
    }
    return J(400, { error: "Bad request" });
  }

  if (p === "/api/walletadmin") {
    if (s.role !== "admin") return J(403, { error: "forbidden" });
    const users = await loadUsers(env);
    if (req.method === "GET") {
      return withRenewHeaders(J(200, {
        weekStart: WEEK_START(env),
        users: Object.values(users).map(u => u.username).sort((a, c) => a.localeCompare(c)),
      }), s);
    }
    const act = b.action;
    if (act === "stats") {
      const who = String(b.user || "");
      let id, key;
      if (who === "__admin__") {
        if (!env.AGENT_TOKEN) return J(400, { error: "Admin API token (AGENT_TOKEN) is not set." });
        id = "__admin__"; key = env.AGENT_TOKEN;
      } else {
        const u = users[who.toLowerCase()];
        if (!u) return J(404, { error: "User not found" });
        if (stOf(u) !== "active" || !u.apiKey) return J(400, { error: "User has no active API key." });
        id = u.username.toLowerCase(); key = u.apiKey;
      }
      try { return withRenewHeaders(J(200, { ok: true, stats: await statsFor(env, id, key, !!b.force) }), s); }
      catch (e) { return J(502, { error: "Could not load stats from upstream panel. Try again." }); }
    }
    if (act === "weekview" || act === "weekset" || act === "weeknote") {
      const u = users[String(b.user || "").toLowerCase()];
      if (!u) return J(404, { error: "User not found" });
      if (act === "weekset") {
        if (!STATUS.has(b.status) || !weekList(env, 4).some(w => w.start === b.start)) return J(400, { error: "Bad request" });
        await setWeekStatus(env, u.username, b.start, b.status);
      }
      if (act === "weeknote") {
        if (!weekList(env, 4).some(w => w.start === b.start)) return J(400, { error: "Bad request" });
        await setWeekNote(env, u.username, b.start, b.note);
      }
      return withRenewHeaders(J(200, { ok: true, weeks: await weekData(env, u.username, u.apiKey), payout: payoutOf(u) }), s);
    }
    return J(400, { error: "Bad request" });
  }
  return J(404, { error: "not_found" });
}

async function handleNotice(req, env, url) {
  const secret = env.SESSION_SECRET;
  if (!secret) return J(500, { error: "not_configured" });
  const s = await getSession(req, env, secret);
  if (!s) return J(401, { error: "auth" });
  const p = url.pathname;
  let b = {};
  if (req.method === "POST") { try { b = await req.json(); } catch (e) {} }

  if (p === "/api/notice") {
    if (s.role !== "user") return J(403, { error: "forbidden" });
    if (req.method === "GET") return withRenewHeaders(J(200, await listFor(env, s.username)), s);
    if (b.action === "read") { await setRead(env, s.username, String(b.id || "").slice(0, 40), b.read !== false); return withRenewHeaders(J(200, { ok: true }), s); }
    if (b.action === "readall") { await setRead(env, s.username, "all", true); return withRenewHeaders(J(200, { ok: true }), s); }
    return J(400, { error: "Bad request" });
  }
  if (p === "/api/noticeadmin") {
    if (s.role !== "admin") return J(403, { error: "forbidden" });
    const users = await loadUsers(env, true);
    if (req.method === "GET") {
      return withRenewHeaders(J(200, {
        users: Object.values(users).map(u => u.username).sort((a, c) => a.localeCompare(c)),
        items: await allSent(env),
      }), s);
    }
    if (b.action === "send") {
      const text = String(b.text || "").trim().slice(0, 500);
      if (!text) return J(400, { error: "Write a message first." });
      const to = String(b.to || "all");
      if (to !== "all" && !users[to.toLowerCase()]) return J(404, { error: "User not found" });
      await sendNotice(env, to, text);
      return withRenewHeaders(J(200, { ok: true, items: await allSent(env) }), s);
    }
    if (b.action === "delete") {
      await removeNotice(env, String(b.id || "").slice(0, 40));
      return withRenewHeaders(J(200, { ok: true, items: await allSent(env) }), s);
    }
    return J(400, { error: "Bad request" });
  }
  return J(404, { error: "not_found" });
}

// ===================== star notes + copy colours (synced from the browser every 2 hours) =====================
const MARK_NUM = /^[\w+.-]{3,30}$/;
const MARK_MAX = 20000;
function cleanMarks(b) {
  const stars = {}, colors = {};
  let n = 0;
  if (b && b.stars && typeof b.stars === "object") {
    for (const [k, v] of Object.entries(b.stars)) {
      if (n >= MARK_MAX) break;
      if (!MARK_NUM.test(k) || !v || typeof v !== "object") continue;
      stars[k] = { n: String(v.n || "").replace(/\s+/g, " ").trim(), t: Number(v.t) > 0 ? Math.floor(Number(v.t)) : Date.now() };
      n++;
    }
  }
  if (b && b.colors && typeof b.colors === "object") {
    for (const [k, v] of Object.entries(b.colors)) {
      if (n >= MARK_MAX) break;
      if (!MARK_NUM.test(k) || (v !== 1 && v !== 2)) continue;
      colors[k] = v;
      n++;
    }
  }
  const pw = (b && typeof b.pw === "string") ? [...b.pw].slice(0, 100).join("") : null;
  const pws = (b && Array.isArray(b.pws)) ? [0, 1, 2, 3, 4].map(i => [...String(b.pws[i] || "")].slice(0, 1000).join("")) : null;
  const psel = Math.min(4, Math.max(0, (Number(b && b.psel) | 0) || 0));
  return { stars, colors, pw, pws, psel };
}
async function handleMarks(req, env) {
  const secret = env.SESSION_SECRET;
  if (!secret) return J(500, { error: "not_configured" });
  const s = await getSession(req, env, secret);
  if (!s) return J(401, { error: "auth" });
  if (s.role !== "user") return J(403, { error: "forbidden" });
  const key = "marks:" + String(s.username).toLowerCase();
  if (req.method === "GET") {
    return withRenewHeaders(J(200, await kvGetJSON(env, key, { stars: {}, colors: {}, pw: "", mod: 0 })), s);
  }
  let b = null;
  try { b = await req.json(); } catch (e) {}
  if (!b || typeof b !== "object") return J(400, { error: "Bad request" });
  const { stars, colors, pw, pws, psel } = cleanMarks(b);
  const mod = Math.min(Number(b.mod) || Date.now(), Date.now() + 86400e3);
  // password note: if an older page did not send it, keep what is already saved
  const old = await kvGetJSON(env, key, null);
  const keepPws = pws !== null ? pws : ((old && Array.isArray(old.pws)) ? old.pws : null);
  const keepPsel = pws !== null ? psel : ((old && Number(old.psel)) || 0);
  const keepPw = keepPws ? String(keepPws[keepPsel] || "") : (pw === null ? String((old && old.pw) || "") : pw);
  const rec = { stars, colors, pw: keepPw, mod, at: Date.now() };
  if (keepPws) { rec.pws = keepPws; rec.psel = keepPsel; }
  await kvPutJSON(env, key, rec);
  return withRenewHeaders(J(200, { ok: true, mod }), s);
}

async function handleRequest(req, env, url) {
  let body = null;
  if (req.method === "POST") { try { body = await req.json(); } catch (e) {} }
  const query = Object.fromEntries(url.searchParams);
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s || s.role !== "user") return J(401, { error: "auth" });
  query.username = s.username;
  if (body) body.username = s.username;

  const limit = userLimit(s.user, env);
  const used = await usedToday(env, s.username, req.method === "POST");
  if (req.method === "POST") {
    const want = Math.floor(Number(body && body.qty)) || 0;
    if (used >= limit) return J(429, { error: "daily_limit", used, limit });
    if (want > limit - used) return J(429, { error: "daily_limit", used, limit });
  }
  const callEnv = {
    AGENT_TOKEN: s.agentToken,
    PANEL_URL: env.PANEL_URL,
    RATE_PERCENT: String(userRate(s.user, env)),
  };
  const r = await coreHandle({ method: req.method, query, body }, callEnv);
  let j = r.json;
  if (req.method === "POST" && r.status === 200 && j.assigned) { await addUsage(env, s.username, j.assigned); j = { ...j, used: used + j.assigned, limit }; }
  else if (req.method === "GET" && r.status === 200) j = { ...j, used, limit };
  return withRenewHeaders(J(r.status, j), s);
}

// ===================== CLI search (asks the always-on backend which ranges run a sender) =====================
// Needs RAILWAY_APP_URL (plain variable) and RAILWAY_API_SECRET (encrypted secret). If either is missing
// the rest of the site works as normal and only CLI search answers "not configured".
async function handleCliSearch(req, env, url) {
  if (req.method !== "GET") return J(405, { error: "bad_request" });
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s || s.role !== "user") return J(401, { error: "auth" });
  const cli = String(url.searchParams.get("cli") || "").trim().slice(0, 60);
  if (!cli) return withRenewHeaders(J(400, { error: "bad_request" }), s);
  const base = String(env.RAILWAY_APP_URL || "").trim().replace(/\/+$/, "");
  const secret = String(env.RAILWAY_API_SECRET || "").trim();
  if (!base || !secret) return withRenewHeaders(J(503, { error: "cli_not_configured" }), s);
  // Backend messages may name the upstream service; never pass that name to the browser.
  const clean = v => String(v == null ? "" : v).replace(new RegExp(["la", "mix"].join(""), "gi"), "the panel").slice(0, 300);
  // Never pass the backend's own 401/403 through: the browser would treat it as "session expired" and log the user out.
  try {
    const up = await fetch(base + "/cli-search?cli=" + encodeURIComponent(cli), {
      headers: { "x-api-key": secret },
      signal: AbortSignal.timeout(20000),
    });
    let data = null;
    try { data = await up.json(); } catch (e) {}
    if (!data) return withRenewHeaders(J(502, { error: "cli_upstream", msg: "The CLI backend returned an unexpected response." }), s);
    if (!up.ok) return withRenewHeaders(J(502, { error: "cli_upstream", msg: clean(data.error) || "The CLI search failed. Please try again." }), s);
    return withRenewHeaders(J(200, data), s);
  } catch (e) {
    return withRenewHeaders(J(502, { error: "cli_upstream", msg: "Could not reach the CLI backend. Please try again shortly." }), s);
  }
}


// ===================== CLI range rates (rate + SMS-per-number shown next to each CLI result) =====================
// The browser sends range names; we ask the allocator for the panel rate, then return ONLY this user's
// payout-% rate and the per-number limit. The raw panel rate and memo never leave the server.
const RRATE_KEY = "rrates", RRATE_TTL = 30 * 60 * 1000;
// memo text as shown to users: one line, upstream service name hidden, length capped
const cleanMemo = v => String(v == null ? "" : v).replace(new RegExp(["la", "mix"].join(""), "gi"), "the panel").replace(/\s+/g, " ").trim().slice(0, 140);
async function handleCliRates(req, env) {
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s) return J(401, { error: "auth" });
  if (req.method !== "POST") return withRenewHeaders(J(405, { error: "bad_request" }), s);
  let b = {}; try { b = await req.json(); } catch (e) {}
  const names = [...new Set((Array.isArray(b.names) ? b.names : []).map(n => String(n || "").trim().slice(0, 160)).filter(Boolean))].slice(0, 40);
  if (!names.length) return withRenewHeaders(J(400, { error: "bad_request" }), s);
  const base = String(env.ALLOCATOR_URL || "").trim().replace(/\/+$/, "");
  const secret = String(env.ALLOCATOR_SECRET || "").trim();
  if (!base || !secret) return withRenewHeaders(J(200, { rates: {} }), s);
  const pct = userRate(s.user, env);
  const cache = await kvGetJSON(env, RRATE_KEY, {});
  const now = Date.now(), raw = {}, missing = [];
  for (const n of names) {
    const c = cache[rkeyS(n)];
    if (c && now - c.ts < RRATE_TTL) raw[n] = c; else missing.push(n);
  }
  if (missing.length) {
    try {
      const up = await fetch(base + "/rates", {
        method: "POST",
        headers: { "x-api-key": secret, "content-type": "application/json" },
        body: JSON.stringify({ names: missing }),
        signal: AbortSignal.timeout(100000),
      });
      let data = null; try { data = await up.json(); } catch (e) {}
      if (up.ok && data && data.rates) {
        let changed = false;
        for (const n of missing) {
          const r = data.rates[n]; if (!r) continue;
          const m = String(r.rate || "").match(/\d+(?:\.\d+)?/);
          const pn = Number(r.perNum);
          const e = { rate: m ? m[0] : "", perNum: Number.isInteger(pn) && pn > 0 ? pn : null, memo: cleanMemo(r.memo), ts: now };
          raw[n] = e; cache[rkeyS(n)] = e; changed = true;
        }
        if (changed) {
          if (Object.keys(cache).length > 3000) for (const k of Object.keys(cache)) if (now - cache[k].ts > RRATE_TTL) delete cache[k];
          if (Object.keys(cache).length <= 3000) await kvPutJSON(env, RRATE_KEY, cache);
          await rememberPerNum(env, missing.filter(n => raw[n]).map(n => ({ name: n, perNum: raw[n].perNum })));
        }
      }
    } catch (e) { /* rates are optional: CLI search keeps working without them */ }
  }
  const rates = {};
  for (const n of names) {
    const r = raw[n]; if (!r) continue;
    rates[n] = { rate: r.rate ? clientRate(r.rate, pct) : "", perNum: r.perNum || null, memo: r.memo || "" };
  }
  return withRenewHeaders(J(200, { rates }), s);
}

// ===================== Range allocate (admin decides which users get it; lives inside the CLI popup) =====================
// Needs ALLOCATOR_URL and ALLOCATOR_SECRET (set on /setup). The browser never sees the secret.
const ALLOC_MAX = 500;
// Per-number SMS limit of each range ("10 per num" in the panel memo). Learned from range searches, read by the Numbers tab.
const RMEMO_KEY = "rmemo";
const rkeyS = v => String(v == null ? "" : v).toLowerCase().replace(/[^a-z0-9]/g, "");
async function rememberPerNum(env, rows) {
  try {
    const map = await kvGetJSON(env, RMEMO_KEY, {});
    let changed = false;
    for (const r of rows) {
      const k = rkeyS(r.name), n = Number(r.perNum);
      if (!k || !Number.isInteger(n) || n < 1 || n > 100000) continue;
      if (map[k] !== n) { map[k] = n; changed = true; }
    }
    if (changed && Object.keys(map).length <= 3000) await kvPutJSON(env, RMEMO_KEY, map);
  } catch (e) { /* best effort only */ }
}
async function handleRangeMemo(req, env) {
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s) return J(401, { error: "auth" });
  if (req.method !== "GET") return J(405, { error: "bad_request" });
  return withRenewHeaders(J(200, { memo: await kvGetJSON(env, RMEMO_KEY, {}) }), s);
}
async function handleAllocate(req, env, url) {
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s) return J(401, { error: "auth" });
  const enabled = (await getFeatures(env)).add && (s.role === "admin" || !!(s.user && s.user.allocate));
  if (req.method === "GET" && url.searchParams.get("status")) return withRenewHeaders(J(200, { enabled }), s);
  if (!enabled) return withRenewHeaders(J(403, { error: "alloc_off" }), s);
  const base = String(env.ALLOCATOR_URL || "").trim().replace(/\/+$/, "");
  const secret = String(env.ALLOCATOR_SECRET || "").trim();
  if (!base || !secret) return withRenewHeaders(J(503, { error: "alloc_not_configured" }), s);
  const clean = v => String(v == null ? "" : v).replace(new RegExp(["la", "mix"].join(""), "gi"), "the panel").slice(0, 300);
  // Never pass the backend's own 401/403 through: the browser would treat it as "session expired".
  const fail = msg => withRenewHeaders(J(502, { error: "cli_upstream", msg }), s);
  try {
    if (req.method === "GET") {
      const q = String(url.searchParams.get("q") || "").trim().slice(0, 80);
      if (!q) return withRenewHeaders(J(400, { error: "bad_request" }), s);
      const up = await fetch(base + "/ranges?q=" + encodeURIComponent(q), { headers: { "x-api-key": secret }, signal: AbortSignal.timeout(90000) });
      let data = null; try { data = await up.json(); } catch (e) {}
      if (!data || !up.ok) return fail(clean(data && data.error) || "The range search failed. Please try again.");
      // rate = the panel rate x this user's payout % (same % the Request tab uses)
      const pct = userRate(s.user, env);
      const rows = (Array.isArray(data.rows) ? data.rows : []).slice(0, 50).map(r => {
        const m = String(r.rate || "").match(/\d+(?:\.\d+)?/);
        const pn = Number(r.perNum);
        return {
          name: String(r.name || "").slice(0, 120),
          prefix: String(r.prefix || "").slice(0, 20),
          rate: m ? clientRate(m[0], pct) : "",
          perNum: Number.isInteger(pn) && pn > 0 ? pn : null,
          memo: cleanMemo(r.memo),
        };
      }).filter(r => r.name);
      await rememberPerNum(env, rows);
      return withRenewHeaders(J(200, { rows }), s);
    }
    if (req.method === "POST") {
      let b = {}; try { b = await req.json(); } catch (e) {}
      const range = String(b.range || "").trim().slice(0, 160);
      const amount = Number(b.amount);
      if (!range || !Number.isInteger(amount) || amount < 1 || amount > ALLOC_MAX) return withRenewHeaders(J(400, { error: "bad_request" }), s);
      const up = await fetch(base + "/allocate", {
        method: "POST",
        headers: { "x-api-key": secret, "content-type": "application/json" },
        body: JSON.stringify({ range, amount }),
        signal: AbortSignal.timeout(110000),
      });
      let data = null; try { data = await up.json(); } catch (e) {}
      if (!data) return fail("The backend returned an unexpected response. Check the panel before trying again.");
      if (up.ok && data.ok) {
        console.log("allocate", s.username, range, data.allocated);
        await rememberPerNum(env, [{ name: data.range || range, perNum: data.perNum }]);
        return withRenewHeaders(J(200, { ok: true, allocated: Number(data.allocated) || 0, range: String(data.range || range) }), s);
      }
      return fail(clean(data.message || data.error) || "Allocation failed.");
    }
    return withRenewHeaders(J(405, { error: "bad_request" }), s);
  } catch (e) {
    // A POST that timed out may still have gone through: tell the user to check before retrying.
    return fail(req.method === "POST" ? "No answer from the backend in time. Check your numbers before trying again." : "Could not reach the backend. Please try again shortly.");
  }
}

// ===================== temp mail =====================
const MAIL_KEEP = 30 * 86400e3;
const EMPTY_KEEP = 3600e3; // an address that got no mail is dropped after 1 hour
export class MailStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS box(addr TEXT PRIMARY KEY, user TEXT, at INTEGER)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS msg(id INTEGER PRIMARY KEY AUTOINCREMENT, addr TEXT, frm TEXT, subject TEXT, body TEXT, otp TEXT, at INTEGER)");
    try { this.sql.exec("ALTER TABLE msg ADD COLUMN html TEXT"); } catch (e) {}
  }
  create(addr, user) {
    this.sql.exec("INSERT OR IGNORE INTO box VALUES(?,?,?)", addr, user, Date.now());
    return this.sql.exec("SELECT user FROM box WHERE addr=?", addr).one().user === user;
  }
  has(addr) { return this.sql.exec("SELECT 1 FROM box WHERE addr=? AND (at>? OR EXISTS(SELECT 1 FROM msg WHERE msg.addr=box.addr))", addr, Date.now() - EMPTY_KEEP).toArray().length > 0; }
  add(addr, frm, subject, body, otp, html) {
    this.sql.exec("DELETE FROM msg WHERE at<?", Date.now() - MAIL_KEEP);
    this.sql.exec("INSERT INTO msg(addr,frm,subject,body,otp,at,html) VALUES(?,?,?,?,?,?,?)", addr, frm, subject, body, otp, Date.now(), html);
  }
  html(user, id) {
    const r = this.sql.exec("SELECT m.html FROM msg m JOIN box b ON b.addr=m.addr WHERE b.user=? AND m.id=?", user, id).toArray()[0];
    return (r && r.html) || "";
  }
  remove(addr, user) {
    if (!this.sql.exec("SELECT 1 FROM box WHERE addr=? AND user=?", addr, user).toArray().length) return;
    this.sql.exec("DELETE FROM msg WHERE addr=?", addr);
    this.sql.exec("DELETE FROM box WHERE addr=?", addr);
  }
  list(user, addr = "") {
    this.sql.exec("DELETE FROM box WHERE user=? AND at<? AND NOT EXISTS(SELECT 1 FROM msg WHERE msg.addr=box.addr)", user, Date.now() - EMPTY_KEEP);
    return {
      boxes: this.sql.exec("SELECT addr,at,(SELECT COUNT(*) FROM msg WHERE msg.addr=box.addr) AS n FROM box WHERE user=? ORDER BY at DESC LIMIT 200", user).toArray(),
      mails: this.sql.exec("SELECT m.id,m.addr,m.frm,m.subject,m.body,m.otp,m.at FROM msg m JOIN box b ON b.addr=m.addr WHERE b.user=? AND (?='' OR m.addr=?) ORDER BY m.id DESC LIMIT 50", user, addr, addr).toArray()
    };
  }
}
/* ---- Telegram Mini App login: needs the TELEGRAM_BOT_TOKEN secret ---- */
async function hmacRaw(key, msg) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)));
}
async function checkTelegram(env, initData) {
  const tok = String((await getConfig(env)).TELEGRAM_BOT_TOKEN || "");
  if (!tok || !initData || initData.length > 4000) return null;
  const sp = new URLSearchParams(initData), hash = sp.get("hash") || "";
  sp.delete("hash");
  const data = [...sp.entries()].map(([k, v]) => k + "=" + v).sort().join("\n");
  const secretKey = await hmacRaw(new TextEncoder().encode("WebAppData"), tok);
  const hex = [...(await hmacRaw(secretKey, data))].map(b => b.toString(16).padStart(2, "0")).join("");
  if (!safeEq(hex, hash)) return null;
  if (Date.now() / 1000 - Number(sp.get("auth_date") || 0) > 86400) return null;
  try { const u = JSON.parse(sp.get("user") || ""); return u && u.id ? u : null; } catch (e) { return null; }
}
const okPhoto = u => { try { const x = new URL(u); return x.protocol === "https:" && (x.hostname === "t.me" || x.hostname.endsWith(".telesco.pe") || x.hostname.endsWith(".cdn-telegram.org")) ? u : ""; } catch (e) { return ""; } };
async function getFeatures(env) {
  let f = null;
  try { f = await env.DB.get("features", { type: "json" }); } catch (e) {}
  return { cli: !f || f.cli !== false, add: !f || f.add !== false, mail: !f || f.mail !== false };
}
const mailStore = env => env.MAIL.get(env.MAIL.idFromName("all"));
function findOtp(t) {
  const m = t.match(/(?:code|otp|pin|passcode|কোড)\D{0,60}?\b(\d{4,8})\b/i) || t.match(/\b(\d{4,8})\b\D{0,40}?(?:code|otp|কোড)/i);
  if (m) return m[1];
  return (t.match(/\b\d{4,8}\b/g) || []).find(n => !/^20\d\d$/.test(n)) || "";
}
const htmlText = h => String(h || "").replace(/<(style|script)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<a\s[^>]*href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "$2 $1 ")
  .replace(/<\/(p|div|tr|h\d)>|<br[^>]*>/gi, "\n").replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/[ \t]+/g, " ").trim();
async function handleMail(req, env, url) {
  const s = await getSession(req, env, env.SESSION_SECRET);
  if (!s) return J(401, { error: "auth" });
  if (!(await getFeatures(env)).mail) return J(403, { error: "mail_off" });
  if (s.role !== "user" || !s.user.mail) return J(403, { error: "mail_off" });
  const domains = String(env.MAIL_DOMAIN || "").toLowerCase().split(",").map(d => d.trim()).filter(Boolean);
  if (!domains.length) return J(503, { error: "MAIL_DOMAIN is not set" });
  const user = "user:" + s.username.toLowerCase(), store = mailStore(env);
  const id = Number(url.searchParams.get("id")) || 0;
  if (req.method === "GET" && id) return withRenewHeaders(J(200, { html: await store.html(user, id) }), s);
  let addr = String(url.searchParams.get("addr") || "").trim().toLowerCase();
  if (req.method === "POST") {
    let b = {}; try { b = await req.json(); } catch (e) {}
    const a = String(b.addr || "").toLowerCase(), [local, domain] = a.split("@");
    if (b.action === "delete") await store.remove(a, user);
    else {
      if (!/^[a-z]+\.[a-z]+\d{2,4}$/.test(local) || !domains.includes(domain)) return J(400, { error: "bad_request" });
      if (!await store.create(a, user)) return J(409, { error: "taken" });
    }
  }
  return withRenewHeaders(J(200, { domains, ...await store.list(user, addr) }), s);
}

// ===================== Worker entry: routes API, falls through to static assets =====================
export default {
  async email(message, env) {
    if (!(await getFeatures(env)).mail) return message.setReject("Mail is disabled");
    const addr = String(message.to).toLowerCase(), store = mailStore(env);
    if (!await store.has(addr)) return message.setReject("Unknown address");
    const m = await PostalMime.parse(message.raw);
    const subject = String(m.subject || "").slice(0, 300);
    const body = String(m.text || htmlText(m.html)).slice(0, 20000);
    await store.add(addr, String(m.from?.address || message.from), subject, body, findOtp(subject + "\n" + body), String(m.html || "").slice(0, 300000));
  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      if (p === "/api/setup") return await setupRoute(req, env);
      if (p.startsWith("/api/")) {
        if (!env.MASTER_KEY) return J(503, { error: "not_configured" });
        const cfg = await getConfig(env);
        if (!cfg.configured) return J(503, { error: "not_configured" });
        const rawSessionSecret = env.SESSION_SECRET || "";
        env = Object.assign({}, env, cfg, {
          SESSION_SECRET: b64u(await deriveMaster(env, "signing")),
          LEGACY_SESSION_SECRET: rawSessionSecret
        });
      }
      if (p === "/api/auth" || p === "/api/admin" || p === "/api/config" || p.startsWith("/api/u/")) {
        return await handleAuthGroup(req, env, url);
      }
      if (p === "/api/wallet" || p === "/api/walletadmin") {
        return await handleWallet(req, env, url);
      }
      if (p === "/api/notice" || p === "/api/noticeadmin") {
        return await handleNotice(req, env, url);
      }
      if (p === "/api/mail") { try { return await handleMail(req, env, url); } catch (e) { return J(500, { error: String((e && e.message) || e).slice(0, 80) }); } }
      if (p === "/api/marks") {
        return await handleMarks(req, env);
      }
      if (p === "/api/assigned") {
        return await handleAssigned(req, env);
      }
      if (p === "/api/request") {
        return await handleRequest(req, env, url);
      }
      if ((p === "/api/cli-search" || p === "/api/cli-rates") && !(await getFeatures(env)).cli) {
        return J(403, { error: "cli_off" });
      }
      if (p === "/api/cli-search") {
        return await handleCliSearch(req, env, url);
      }
      if (p === "/api/cli-rates") {
        return await handleCliRates(req, env);
      }
      if (p === "/api/allocate") {
        return await handleAllocate(req, env, url);
      }
      if (p === "/api/rangememo") {
        return await handleRangeMemo(req, env);
      }
          } catch (e) {
      console.error("worker error", e && e.message);
      return J(500, { error: "server" });
    }
    if (!env.MASTER_KEY && p === "/setup") return new Response("MASTER_KEY is not set", {status:503,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
    if (p === "/setup") return env.ASSETS.fetch(req);
    const cfg = env.MASTER_KEY ? await getConfig(env) : {configured:false};
    if (!cfg.configured && (p === "/" || p === "/index.html")) {
      return new Response("<!doctype html><meta charset=utf-8><meta name=viewport content=width=device-width><title>SMS Solution</title><main style='font:16px system-ui;padding:40px;text-align:center'><h1>SMS Solution</h1><p>Setup required, visit <a href=/setup>/setup</a></p></main>", {headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
    }
    return env.ASSETS.fetch(req);
  }
};
