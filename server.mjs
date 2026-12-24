// 세방 사이니지 관리 사이트 (Vercel용).
// 화면은 app, login 폴더에 있고 로그인한 사람에게만 보냅니다. 로그인 화면만 누구나 볼 수 있습니다.
// 기록과 계정은 Vercel Blob(비공개 저장소)의 state.json 하나에, 그림과 파일은 files/ 아래에 저장합니다.
// 설정은 Vercel의 Environment Variables에서만 합니다: SETUP_CODE(필수), REQUEST_FILES(선택). README.md 참고.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { gzipSync } from "node:zlib";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { get as blobGet, put, del, head, issueSignedToken, presignUrl, BlobPreconditionFailedError, BlobStoreSuspendedError } from "@vercel/blob";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ENV = process.env;
ENV.VERCEL_BLOB_RETRIES ||= "2"; // 저장소가 답하지 않을 때 화면이 몇 분씩 멈추지 않게 합니다.
const MB = 1048576, DAY = 86400000;
const SETUP = (ENV.SETUP_CODE || "").trim(), SETUP_OK = SETUP.length >= 12;
const ATTACH = /^(on|1|true)$/i.test((ENV.REQUEST_FILES || "").trim());
const MAX_FILE = (ATTACH ? 200 : 50) * MB, MAX_JSON = 4 * MB, MAX_DOC = 200 * 1024;
const SESSION = 30 * DAY, STATE = "state.json";
const FIRST = ["thaulow", "engadin", "palmer", "windmill", "kenzler", "moras", "syberg", "landeck-day", "frost", "davos"];
const KEY = /^(works\/[\w%.-]{1,300}|months\/\d{4}-\d\d-[1-9]|asks\/\w{1,60})$/;
const BLOB = /^[0-9a-f]{32}$/;
const ID = /^[\w.\-가-힣]{2,30}$/;
const IMAGE = /^image\/(jpeg|png|webp)$/;

const fail = (status, code) => Object.assign(new Error(code), { status, code });
const same = (a, b) => { const h = x => crypto.createHash("sha256").update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };

// ---- 저장소
// S는 마지막으로 읽은 내용입니다. 여러 서버가 동시에 떠 있을 수 있어서, 쓸 때는 읽은 뒤로 바뀌지 않았을 때만 저장됩니다.
let S = null, etag = "", readAt = 0, reading = null, packed = null;
const plainTag = t => String(t || "").replace(/^W\//, "");
const adopt = (state, tag, at = Date.now()) => { S = state; etag = tag; readAt = at; packed = null; };
const begin = () => ({ app: "sebang-signage-vercel", rev: 1, docs: { "months/2026-12-1": [1, { ids: FIRST }] }, types: {}, users: {}, secret: crypto.randomBytes(32).toString("hex") });
async function storage(fn) {
  if (!ENV.BLOB_STORE_ID && !ENV.BLOB_READ_WRITE_TOKEN) throw fail(503, "store");
  try { return await fn(); }
  catch (e) {
    if (e.status || e instanceof BlobPreconditionFailedError) throw e;
    console.error("저장소:", e.name, e.message);
    throw fail(503, e instanceof BlobStoreSuspendedError ? "full" : "store");
  }
}
// age(밀리초)보다 오래된 내용이면 다시 읽습니다. exact는 저장이 계속 엇갈릴 때 저장소에 번호를 직접 물어봅니다.
async function load(age, exact) {
  if (S && Date.now() - readAt < age) return;
  if (reading) return reading;
  const at = Date.now();
  reading = storage(async () => {
    const tag = exact ? plainTag((await head(STATE)).etag) : "";
    const r = await blobGet(STATE, { access: "private", useCache: false, ...(S && etag && !exact ? { ifNoneMatch: etag } : {}), abortSignal: AbortSignal.timeout(15000) });
    if (r?.statusCode === 304) { readAt = at; return; }
    if (!r) { if (!S || etag) adopt(begin(), "", at); else readAt = at; return; }
    const s = JSON.parse(await new Response(r.stream).text());
    if (!s.docs || !s.types || !s.users || !s.secret || !(s.rev > 0)) throw Error("state.json을 읽지 못했습니다. history 폴더의 최근 파일로 바꿔 주세요.");
    adopt(s, tag || plainTag(r.blob.etag), at);
  }).finally(() => { reading = null; });
  return reading;
}
// 로그인하지 않은 요청 때문에 저장소 사용량이 줄줄이 늘지 않도록 한 시간에 30번까지만 다시 읽습니다.
let outside = [];
async function loadOutside() {
  if (S) {
    if (Date.now() - readAt < 2000) return;
    outside = outside.filter(t => t > Date.now() - 3600000);
    if (outside.length >= 30) return;
    outside.push(Date.now());
  }
  return load(0);
}
let queue = Promise.resolve();
function change(fn) {
  const run = queue.then(async () => {
    const start = Date.now();
    await load(60000);
    for (let i = 0; i < 6; i++) {
      const next = { ...S, docs: { ...S.docs }, types: { ...S.types }, users: { ...S.users } };
      let out, error;
      try { out = fn(next); } catch (e) { error = e; }
      if (error || out?.same) {
        // 저장하지 않는 결론은 방금 읽은 내용으로만 내립니다.
        if (readAt < start) { await load(0); continue; }
        if (error) throw error;
        return out;
      }
      const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      if (etag && next.day !== day) {
        try { await put(`history/${day}.json`, JSON.stringify(S), { access: "private", contentType: "application/json", allowOverwrite: true, ttlDays: 60 }); }
        catch (e) { console.error("하루치 기록을 따로 남기지 못했습니다:", e.message); }
      }
      next.day = day;
      try {
        const r = await storage(() => put(STATE, JSON.stringify(next), { access: "private", contentType: "application/json", cacheControlMaxAge: 60, ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }) }));
        adopt(next, plainTag(r.etag));
        return out;
      } catch (e) {
        if (!(e instanceof BlobPreconditionFailedError) && !(e.code === "store" && !etag)) { readAt = 0; throw e; }
        // 다른 서버가 먼저 저장했습니다. 새로 읽고 다시 합니다.
        const first = !etag;
        await new Promise(r => setTimeout(r, 40 + Math.random() * 120 * (i + 1)));
        readAt = 0; await load(0, i > 1 && !first);
        if (first && !etag) throw e;
      }
    }
    throw fail(503, "server");
  });
  queue = run.catch(() => {});
  return run;
}
function stateBody() {
  if (!packed) { const j = JSON.stringify({ rev: S.rev, docs: S.docs, types: S.types }); packed = { plain: Buffer.from(j), gz: gzipSync(j) }; }
  return packed;
}

// ---- 계정: 비밀번호는 scrypt로 바꾼 값만 저장합니다.
const scrypt = promisify(crypto.scrypt);
const hash = async (pw, salt) => (await scrypt(pw.normalize("NFC"), salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64 * MB })).toString("hex");
const userOf = (id, s = S) => (Object.hasOwn(s.users, id) ? s.users[id] : null);
async function newPass(id, pw) {
  if (!ID.test(id)) throw fail(400, "id");
  if (pw.length < 8 || pw.length > 200) throw fail(400, "password");
  const salt = crypto.randomBytes(16).toString("hex");
  return { salt, hash: await hash(pw, salt) };
}
async function check(id, pw) {
  const u = userOf(id), h = Buffer.from(await hash(pw, u?.salt || "0".repeat(32)), "hex");
  return !!u && crypto.timingSafeEqual(h, Buffer.from(u.hash, "hex"));
}
// 이름은 화면에 보여 주기만 합니다. 로그인에는 아이디를 씁니다. 비워 두면 이름을 지웁니다.
function label(name) {
  const n = String(name ?? "").replace(/[\p{Cc}\p{Cf}]/gu, "").trim();
  if (n.length > 30) throw fail(400, "name");
  return n ? { name: n } : {};
}
// 관리자가 아직 없으면 SETUP_CODE를 아는 사람만 만들 수 있습니다. 나중에 SETUP_CODE를 새 값으로 바꾸면 관리자를 다시 정할 수 있습니다.
const codeMark = s => crypto.createHmac("sha256", s.secret).update(`setup ${SETUP}`).digest("hex");
const fresh = (s = S) => !Object.keys(s.users).length;
const canReset = (s = S) => !fresh(s) && SETUP_OK && s.setup !== codeMark(s);

// 서명에 비밀번호 값을 섞어서, 비밀번호를 바꾸면 예전 로그인이 모두 풀립니다.
const sign = (body, u) => crypto.createHmac("sha256", S.secret + u.hash).update(body).digest("base64url");
const ticket = id => { const body = Buffer.from(JSON.stringify([id, Date.now() + SESSION])).toString("base64url"); return `${body}.${sign(body, userOf(id))}`; };
const badge = req => /(?:^|;\s*)signage=([\w-]+)\.([\w-]+)/.exec(req.headers.cookie || "");
function session(req) {
  const raw = badge(req);
  if (!raw) return null;
  try {
    const [id, until] = JSON.parse(Buffer.from(raw[1], "base64url").toString()), u = userOf(id);
    if (!u || !(until > Date.now()) || !same(raw[2], sign(raw[1], u))) return null;
    return { id, until, admin: !!u.admin, hash: u.hash };
  } catch { return null; }
}
async function who(req, age) {
  if (!badge(req)) return null;
  if (!S) await loadOutside();
  if (session(req)) await load(age); else await loadOutside();
  return session(req);
}
// 저장하는 순간에도 계정이 그대로인지 다시 확인합니다.
const still = (s, me) => { const u = userOf(me.id, s); if (!u || u.hash !== me.hash) throw fail(401, "login"); return u; };
const secure = req => /^https\b/.test(req.headers["x-forwarded-proto"] || "");
const cookie = (req, v, age) => `signage=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure(req) ? "; Secure" : ""}`;

// 계속 틀리면 15분 동안 막습니다. 다른 사람이 일부러 틀려서 내 계정을 막지 못하도록 접속한 곳별로 셉니다.
const misses = new Map();
const addr = req => req.headers["x-real-ip"] || req.socket.remoteAddress || "";
const missed = k => { const m = misses.get(k); if (m && m.until < Date.now()) { misses.delete(k); return 0; } return m?.n || 0; };
function miss(k) {
  if (misses.size > 5000) for (const x of misses.keys()) missed(x);
  misses.set(k, { n: missed(k) + 1, until: Date.now() + 15 * 60000 });
}
function gate(limits) { // [이름, 한도]
  if (limits.some(([k, n]) => missed(k) >= n)) throw fail(429, "wait");
  limits.forEach(([k]) => miss(k)); // 동시에 여러 번 보내도 세도록 먼저 셉니다.
  return () => limits.forEach(([k]) => misses.delete(k));
}

// ---- 기록
const askFiles = v => (Array.isArray(v?.files) ? v.files : []).map(f => f?.id).filter(Boolean);
function writeDocs({ ops, files = {} } = {}, me) {
  if (!Array.isArray(ops) || !ops.length || ops.length > 2000 || !files || typeof files !== "object") throw fail(400, "bad");
  for (const o of ops) {
    if (!o || typeof o.k !== "string" || !KEY.test(o.k)) throw fail(400, "bad");
    if (o.v !== null && (typeof o.v !== "object" || Array.isArray(o.v) || JSON.stringify(o.v).length > MAX_DOC)) throw fail(400, "bad");
  }
  const add = Object.entries(files), text = JSON.stringify(ops);
  for (const [id, t] of add) if (!BLOB.test(id) || !/^[\w.+-]{1,100}\/[\w.+-]{1,100}$/.test(t) || !text.includes(id) || (!ATTACH && !IMAGE.test(t))) throw fail(400, "bad");
  return change(s => {
    still(s, me);
    const todo = ops.filter(o => JSON.stringify(s.docs[o.k]?.[1] ?? null) !== JSON.stringify(o.v));
    // base는 화면이 보고 있던 번호입니다. 그사이 다른 사람이 바꿨으면 덮어쓰지 않습니다.
    if (todo.some(o => o.base !== undefined && o.base !== (s.docs[o.k]?.[0] || 0))) throw fail(409, "conflict");
    if (!ATTACH && todo.some(o => o.k.startsWith("asks/") && askFiles(o.v).some(id => !Object.hasOwn(s.types, id)))) throw fail(400, "nofiles");
    const more = add.filter(([id]) => !Object.hasOwn(s.types, id));
    for (const [id, t] of more) s.types[id] = t;
    if (todo.length || more.length) s.rev++;
    for (const o of todo) if (o.v === null) delete s.docs[o.k]; else s.docs[o.k] = [s.rev, o.v];
    return { same: !todo.length && !more.length, rev: s.rev, revs: Object.fromEntries(ops.map(o => [o.k, s.docs[o.k]?.[0] || 0])) };
  });
}
async function json(req, max = MAX_JSON) {
  const parts = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > max) throw fail(413, "too_large"); parts.push(c); }
  try { return JSON.parse(Buffer.concat(parts).toString("utf8")); } catch { throw fail(400, "bad"); }
}

// ---- 화면 파일: 만들 때 적어 둔 목록(files.json)에 있는 것만 보냅니다.
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", json: "application/json", jpg: "image/jpeg", png: "image/png", woff2: "font/woff2" };
const screens = new Map();
// 화면을 열어 둔 사이에 사이트가 바뀌었는지 브라우저가 알 수 있게 보내는 값입니다.
const VERSION = crypto.createHash("sha256").update(fs.readFileSync(path.join(HERE, "app", "files.json"))).digest("hex").slice(0, 12);
for (const [name, tag] of Object.entries(JSON.parse(fs.readFileSync(path.join(HERE, "app", "files.json"), "utf8")))) {
  const ext = name.split(".").pop(), open = name.startsWith("login/"), at = open ? name : name.replace(/^app\//, "");
  screens.set(at === "index.html" ? "/" : at === "login/index.html" ? "/login" : `/${at}`, { file: path.join(HERE, name), open, text: /^(html|js|json)$/.test(ext), html: ext === "html", type: TYPES[ext], tag: `"${tag}${ATTACH ? "a" : ""}"` });
}
function body(f) {
  if (!f.gz) {
    f.plain = fs.readFileSync(f.file);
    if (f.html && !f.open && !ATTACH) f.plain = Buffer.from(f.plain.toString("utf8").replace("<html ", '<html data-files="off" '));
    f.gz = gzipSync(f.plain);
  }
  return f;
}
const UPLOAD = new URL(ENV.VERCEL_BLOB_API_URL || "https://vercel.com/api/blob").origin;
const CSP = ["default-src 'self'", "script-src 'self' 'wasm-unsafe-eval'", "style-src 'self' 'unsafe-inline'", "font-src 'self' data: blob:",
  "img-src 'self' data: blob: https://artvee.com https://*.artvee.com", "media-src 'self' data: blob:",
  `connect-src 'self' data: blob: https://artvee.com https://*.artvee.com https://www.wikidata.org ${UPLOAD}`,
  "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-ancestors 'none'"].join("; ");

function send(res, status, b, headers = {}) {
  const out = typeof b === "string" || Buffer.isBuffer(b) ? b : JSON.stringify(b);
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store", "content-length": Buffer.byteLength(out), ...headers });
  res.end(out);
}
const go = (res, to) => { res.writeHead(302, { location: to, "cache-control": "no-store" }); res.end(); };
const zips = req => /\bgzip\b/.test(req.headers["accept-encoding"] || "");
const INLINE = /^(image\/(jpeg|png|webp|gif)|application\/pdf)$/;

async function handle(req, res) {
  const url = new URL(req.url, "http://x"), p = url.pathname, get = req.method === "GET" || req.method === "HEAD";
  res.setHeader("x-content-type-options", "nosniff");
  res.setHeader("referrer-policy", "no-referrer");
  res.setHeader("x-frame-options", "DENY");
  res.setHeader("x-robots-tag", "noindex, nofollow");
  if (p === "/robots.txt" && get) return send(res, 200, "User-agent: *\nDisallow: /\n", { "content-type": "text/plain" });
  // 다른 사이트가 이 사이트에 몰래 요청을 보내지 못하게 합니다.
  if (!get && (req.headers["x-signage"] !== "1" || !/^(same-origin|none)?$/.test(req.headers["sec-fetch-site"] || ""))) throw fail(403, "origin");

  if (p === "/api/login" && req.method === "POST") {
    const b = await json(req, 4096), id = String(b?.id ?? "").trim().slice(0, 60), pw = String(b?.password ?? "").slice(0, 300), ip = addr(req);
    const clear = gate([[`a ${ip}`, 20], [`i ${ip} ${id}`, 10], [`i ${id}`, 200]]);
    if (!S) await loadOutside();
    let ok = await check(id, pw);
    if (!ok) { const old = etag; await loadOutside(); if (etag !== old) ok = await check(id, pw); } // 다른 서버에서 방금 바꾼 비밀번호일 수 있습니다.
    if (!ok) throw fail(401, "wrong");
    clear();
    return send(res, 200, { ok: true }, { "set-cookie": cookie(req, ticket(id), SESSION / 1000) });
  }
  if (p === "/api/setup" && get) {
    if (!S || fresh()) await loadOutside();
    return send(res, 200, { fresh: fresh(), reset: canReset(), ready: SETUP_OK });
  }
  if (p === "/api/setup" && req.method === "POST") {
    const b = await json(req, 4096), id = String(b?.id ?? "").trim(), clear = gate([[`s ${addr(req)}`, 10], ["s", 100]]);
    if (!SETUP_OK) throw fail(403, "nocode");
    if (!same(String(b?.code ?? "").trim(), SETUP)) throw fail(403, "code");
    const u = await newPass(id, String(b?.password ?? ""));
    await change(s => {
      if (!fresh(s) && !canReset(s)) throw fail(409, "made");
      for (const [k, x] of Object.entries(s.users)) if (x.admin) delete s.users[k];
      s.users[id] = { ...u, admin: true };
      s.setup = codeMark(s);
    });
    clear();
    return send(res, 200, { ok: true }, { "set-cookie": cookie(req, ticket(id), SESSION / 1000) });
  }

  const f = screens.get(p);
  if (get && f) {
    const me = f.open && p !== "/login" ? null : await who(req, 300000).catch(e => { if (f.open || p === "/") return null; throw e; });
    if (!me && !f.open) return p === "/" ? go(res, "/login") : send(res, 401, { error: "login" });
    if (me && p === "/login") return go(res, "/");
    const headers = { "content-type": f.type, etag: f.tag, vary: "accept-encoding, cookie", "cache-control": f.text ? "private, no-cache" : "private, max-age=604800" };
    if (f.html) headers["content-security-policy"] = CSP;
    if (plainTag(req.headers["if-none-match"]) === f.tag) { res.writeHead(304, headers); return res.end(); }
    if (f.text) { const b = body(f), z = zips(req), out = z ? b.gz : b.plain; res.writeHead(200, { ...headers, ...(z ? { "content-encoding": "gzip" } : {}), "content-length": out.length }); return res.end(req.method === "HEAD" ? undefined : out); }
    res.writeHead(200, { ...headers, "content-length": fs.statSync(f.file).size });
    return req.method === "HEAD" ? res.end() : pipeline(fs.createReadStream(f.file), res);
  }

  const now = p === "/api/state" && url.searchParams.has("now");
  const me = p.startsWith("/api/") ? await who(req, now ? 0 : 10000) : null;
  if (!me) throw p.startsWith("/api/") ? fail(401, "login") : fail(404, "none");

  if (p === "/api/logout" && req.method === "POST") return send(res, 200, { ok: true }, { "set-cookie": cookie(req, "", 0) });
  if (p === "/api/me" && get) return send(res, 200, { id: me.id, name: userOf(me.id).name || "", admin: me.admin, ...(me.admin ? { users: Object.entries(S.users).map(([id, u]) => ({ id, name: u.name || "", admin: !!u.admin })) } : {}) });
  if (p === "/api/password" && req.method === "POST") {
    const b = await json(req, 4096), clear = gate([[`p ${me.id}`, 10]]);
    if (!(await check(me.id, String(b?.now ?? "").slice(0, 300)))) throw fail(403, "wrong");
    clear();
    const u = await newPass(me.id, String(b?.password ?? ""));
    await change(s => { s.users[me.id] = { ...still(s, me), ...u }; });
    return send(res, 200, { ok: true }, { "set-cookie": cookie(req, ticket(me.id), SESSION / 1000) });
  }
  if (p === "/api/users" && req.method === "POST") {
    if (!me.admin) throw fail(403, "admin");
    const b = await json(req, 4096), id = String(b?.id ?? "").trim(), name = label(b?.name);
    const u = b?.remove || b?.rename ? null : await newPass(id, String(b?.password ?? ""));
    await change(s => {
      if (!still(s, me).admin) throw fail(403, "admin");
      if (u) { if (Object.hasOwn(s.users, id)) throw fail(409, "exists"); s.users[id] = { ...u, admin: false, ...name }; }
      else if (b.rename) { if (!Object.hasOwn(s.users, id)) throw fail(400, "gone"); const { name: _, ...rest } = s.users[id]; s.users[id] = { ...rest, ...name }; }
      else { if (!Object.hasOwn(s.users, id) || s.users[id].admin) throw fail(400, "id"); delete s.users[id]; }
    });
    return send(res, 200, { ok: true });
  }
  if (p === "/api/state" && get) {
    const headers = { "x-version": VERSION, ...(me.until - Date.now() < SESSION - DAY ? { "set-cookie": cookie(req, ticket(me.id), SESSION / 1000) } : {}) };
    if (url.searchParams.get("since") === String(S.rev)) { res.writeHead(204, { "cache-control": "no-store", ...headers }); return res.end(); }
    const b = stateBody();
    return zips(req) ? send(res, 200, b.gz, { ...headers, "content-encoding": "gzip" }) : send(res, 200, b.plain, headers);
  }
  if (p === "/api/docs" && req.method === "POST") { const { same: _, ...out } = await writeDocs(await json(req), me); return send(res, 200, out); }

  // 파일은 이 서버를 거치지 않고 브라우저에서 저장소로 바로 올립니다. 여기서는 15분 동안 그 파일 하나만 올릴 수 있는 주소를 만들어 줍니다.
  const m = /^\/api\/files\/([0-9a-f]{32})(\/small)?$/.exec(p);
  if (!m) throw fail(404, "none");
  const id = m[1], known = Object.hasOwn(S.types, id), at = x => `files/${id}${x ? ".small" : ""}`;
  if (req.method === "POST" && !m[2]) {
    const b = await json(req, 4096), type = String(b?.type ?? ""), size = Number(b?.size);
    if (known || (!ATTACH && !IMAGE.test(type))) throw fail(400, "bad");
    if (!(size >= 0) || size > MAX_FILE) throw fail(413, "too_large");
    const link = async (pathname, maximumSizeInBytes) => {
      const o = { pathname, operations: ["put"], maximumSizeInBytes, validUntil: Date.now() + 15 * 60000 };
      return (await presignUrl(await issueSignedToken(o), { operation: "put", access: "private", pathname, maximumSizeInBytes, addRandomSuffix: false, allowOverwrite: true })).presignedUrl;
    };
    const [file, small] = await storage(() => Promise.all([link(at(), Math.max(1, size)), b?.small ? link(at(true), 3 * MB) : null]));
    return send(res, 200, { file, small });
  }
  if (req.method === "DELETE" && !m[2]) {
    await change(s => {
      still(s, me);
      if (JSON.stringify(s.docs).includes(id)) throw fail(409, "used");
      if (!Object.hasOwn(s.types, id)) return { same: true };
      delete s.types[id]; s.rev++;
    });
    await del([at(), at(true)]).catch(e => console.error("파일을 지우지 못했습니다:", e.message));
    return send(res, 200, { ok: true });
  }
  if (!get) throw fail(404, "none");
  if (!known) { await load(0); if (!Object.hasOwn(S.types, id)) throw fail(404, "none"); }
  const read = x => storage(() => blobGet(at(x), { access: "private" }));
  let r = m[2] ? await read(true) : null, type = r ? "image/jpeg" : S.types[id];
  r ||= await read(false);
  if (!r) throw fail(404, "none");
  const ok = INLINE.test(type), headers = { "content-type": ok ? type : "application/octet-stream", "content-disposition": ok ? "inline" : "attachment", "cache-control": "private, max-age=31536000, immutable" };
  if (type !== "application/pdf") headers["content-security-policy"] = "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox";
  res.writeHead(200, headers);
  if (req.method === "HEAD") { await r.stream.cancel(); return res.end(); }
  return pipeline(Readable.fromWeb(r.stream), res);
}

const server = http.createServer((req, res) => handle(req, res).catch(e => {
  const status = e.status || 500;
  if (!e.status && !/PREMATURE_CLOSE|ECONNRESET|EPIPE|ABORT/.test(e.code || "")) console.error(req.method, req.url.split("?")[0], e.message);
  if (res.headersSent) return res.destroy();
  send(res, status, { error: e.status ? e.code : "server" });
}));
server.listen(Number(ENV.PORT || 3000));
