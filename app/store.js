// 화면과 서버를 잇는 부분입니다. 기록과 파일은 Vercel Blob에 저장되고, 여러 PC에서 같은 내용을 봅니다.
{
const docs = new Map(), types = new Map(), next = new Map(), subs = [];
const pending = new Map(); // 올렸지만 아직 기록에 적지 않은 파일
const NOFILES = document.documentElement.dataset.files === "off";
let rev = 0, wrote = 0, down = 0, asked = 0, version = "";
const tell = (name, detail) => dispatchEvent(new CustomEvent(name, { detail }));
const bad = code => Object.assign(Error(code), { code });

async function call(url, opt = {}) {
  const r = await fetch(url, { ...opt, headers: { ...(opt.method ? { "x-signage": "1" } : {}), ...opt.headers } }).catch(() => { throw bad("offline"); });
  if (r.ok) return r;
  const code = (await r.json().catch(() => ({}))).error || "server";
  if (r.status === 401) { location.href = "/login"; }
  throw bad(code);
}
const post = (url, body) => call(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(r => r.json());

// 서버의 최신 내용을 받아 바뀐 것이 있을 때만 화면에 알립니다.
let reading = null;
function read(now) { asked = Date.now(); return reading ||= (async () => {
  try {
    const r = await call("/api/state?since=" + rev + (now ? "&now" : ""), { signal: AbortSignal.timeout(20000) });
    const v = r.headers.get("x-version") || "";
    if (version && v && v !== version) tell("signage-new");
    version = v || version;
    if (r.status !== 204) {
      const s = await r.json();
      // 내가 저장하기 전에 만들어진 답이면 버립니다. 다음 번에 다시 받습니다.
      if (s.rev >= wrote) {
        let moved = !rev;
        for (const [k, [n, v]] of Object.entries(s.docs)) if (docs.get(k)?.rev !== n) { docs.set(k, { rev: n, v }); moved = true; }
        for (const k of [...docs.keys()]) if (!Object.hasOwn(s.docs, k)) { docs.delete(k); moved = true; }
        types.clear(); for (const [id, t] of Object.entries(s.types)) types.set(id, t);
        for (const [id, t] of pending) types.set(id, t);
        rev = s.rev;
        if (moved) fire();
      }
    }
    if (down > 1) tell("signage-net", true);
    down = 0;
  } catch (e) { if (++down === 2) tell("signage-net", false); throw e; }
  finally { reading = null; }
})(); }
const boot = (async () => { for (;;) { try { await read(true); return; } catch { await new Promise(r => setTimeout(r, 2000)); } } })();
boot.then(() => {
  // 저장소에는 한 달 사용량이 있어서, 쓰고 있을 때만 30초마다 확인합니다. 돌아오면 바로 확인합니다.
  let used = Date.now();
  const back = () => { const idle = Date.now() - used > 180000; used = Date.now(); if (idle || Date.now() - asked > 30000) read(true).catch(() => {}); };
  for (const t of ["pointerdown", "pointermove", "keydown", "wheel"]) addEventListener(t, back, { passive: true, capture: true });
  setInterval(() => { if (!document.hidden && Date.now() - used < 180000) read().catch(() => {}); }, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) back(); });
});

const base = k => docs.get(k)?.rev || 0;
// 내가 연달아 저장한 것끼리는 충돌로 보지 않습니다.
const follow = (k, b) => { while (next.has(k + "@" + b)) b = next.get(k + "@" + b); return b; };
async function write(k, v, from = base(k)) {
  const b = follow(k, from);
  let r;
  const text = JSON.stringify(v), files = Object.fromEntries([...pending].filter(([id]) => text.includes(id)));
  try { r = await post("/api/docs", { ops: [{ k, v, base: b }], files }); }
  catch (e) { if (e.code === "conflict") await read(true).catch(() => {}); throw e; }
  for (const id in files) pending.delete(id);
  const n = r.revs[k];
  wrote = Math.max(wrote, r.rev);
  if (v === null) { docs.delete(k); for (const x of [...next.keys()]) if (x.startsWith(k + "@")) next.delete(x); }
  else { docs.set(k, { rev: n, v }); if (n > b) next.set(k + "@" + b, n); }
  fire();
}

const snap = k => ({ id: k.split("/")[1], exists: docs.has(k), data: () => docs.get(k)?.v, metadata: { fromCache: false } });
const fire = () => subs.forEach(f => f()), sub = f => { subs.push(f); setTimeout(f); };
const db = {
  doc: k => ({ set: (v, from) => write(k, v, from), delete: () => write(k, null), onSnapshot: f => sub(() => f(snap(k))) }),
  collection: c => ({ onSnapshot: f => sub(() => f({ docs: [...docs.keys()].filter(k => k.startsWith(c + "/")).map(snap) })) }),
};

// 목록에 큰 원본 대신 보여 줄 작은 그림을 함께 올립니다.
async function small(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return null;
  const b = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k));
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = "high"; g.drawImage(b, 0, 0, c.width, c.height); b.close();
  return new Promise(ok => c.toBlob(ok, "image/jpeg", .86));
}
async function putFile(id, file) {
  const type = /^[\w.+-]{1,100}\/[\w.+-]{1,100}$/.test(file.type) ? file.type : "application/octet-stream", s = await small(file).catch(() => null);
  // 서버에서 이 파일만 올릴 수 있는 주소를 받아 저장소로 바로 올립니다.
  const to = await post("/api/files/" + id, { type, size: file.size, small: !!s });
  const send = async (url, body) => { const r = await fetch(url, { method: "PUT", body, credentials: "omit" }).catch(() => { throw bad("offline"); }); if (!r.ok) throw bad(r.status === 413 ? "too_large" : "server"); };
  await send(to.file, file);
  if (s) await send(to.small, s).catch(() => {});
  pending.set(id, type); types.set(id, type);
}
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, "0")).join("");
const assets = {
  upload: async (file, o) => { const id = newId(); await putFile(id, o?.type && o.type !== file.type ? new Blob([file], { type: o.type }) : file); return { id }; },
  delete: async id => { await call("/api/files/" + id, { method: "DELETE" }); types.delete(id); pending.delete(id); },
};
const downloads = { save: async ({ filename, data }) => { const u = URL.createObjectURL(data), a = document.createElement("a"); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } };

window.IMG = (kind, id) => `/${kind}/${id}.jpg`;
window.UP = (id, little) => types.has(id) ? `/api/files/${id}${little ? "/small" : ""}` : "";

// 백업 파일은 HTML 파일로 쓰던 때와 같은 모양이라 서로 옮길 수 있습니다.
const KEY = /^(works\/[\w%.-]+|months\/\d{4}-\d\d(-[1-9])?|asks\/\w+)$/;
// 그림 추가 파일: 정해진 달에서 이름이 같은 하위 탭에 그림을 더하기만 합니다. 이미 있는 그림과 다른 기록은 건드리지 않습니다.
async function addTo(j, get) {
  if (!/^\d{4}-\d\d$/.test(j.month) || typeof j.name !== "string" || !Array.isArray(j.works) || !j.works.every(w => KEY.test("works/" + w?.id) && /^[0-9a-f]{32}$/.test(w.blob))) throw bad("file");
  await read(true);
  const at = c => `months/${j.month}-${c}`, all = [1, 2, 3, 4, 5, 6, 7, 8, 9], live = c => docs.has(at(c)) && !docs.get(at(c)).v.gone;
  const c = all.find(c => live(c) && docs.get(at(c)).v.name === j.name) || all.find(c => c > 2 && !docs.has(at(c))) || all.find(c => !docs.has(at(c)));
  if (!c) throw bad("tabs");
  const old = docs.get(at(c))?.v || { name: j.name }, had = Array.isArray(old.ids) ? old.ids : [], more = j.works.filter(w => !had.includes(w.id));
  if (had.length + more.length > 10) throw bad("many");
  for (const w of more) if (!docs.has("works/" + w.id) && !types.has(w.blob)) { const b = await get(w.blob); if (!b) throw bad("file"); await putFile(w.blob, b); }
  const ops = more.filter(w => !docs.has("works/" + w.id)).map(w => ({ k: "works/" + w.id, v: w, base: 0 })), text = JSON.stringify(ops);
  if (more.length) ops.push({ k: at(c), v: { ...old, ids: [...had, ...more.map(w => w.id)], updatedAt: new Date().toISOString() }, base: base(at(c)) });
  const files = Object.fromEntries([...pending].filter(([id]) => text.includes(id)));
  if (ops.length) await post("/api/docs", { ops, files });
  for (const id in files) pending.delete(id);
  try { localStorage.setItem("sebang-period", `${j.month}-${c}`); } catch {}
}
window.STORE = {
  base,
  out: async only => {
    await read(true);
    const D = [...docs].filter(([k]) => !only || /^asks\//.test(k)).map(([k, d]) => [k, d.v]), use = new Set(D.flatMap(([, v]) => [v.blob, ...(v.files || []).map(f => f.id)]).filter(Boolean)), z = new JSZip(), t = {};
    for (const id of use) if (types.has(id)) { t[id] = types.get(id); z.file("blobs/" + id, await (await call(UP(id))).blob(), { compression: "STORE" }); }
    z.file("docs.json", JSON.stringify({ app: "sebang-signage", v: 2, docs: D, types: t }));
    return z.generateAsync({ type: "blob" });
  },
  in: async f => {
    const zip = /^PK/.test(await f.slice(0, 2).text());
    let j, get;
    if (zip) { const z = await JSZip.loadAsync(f); j = JSON.parse(await z.file("docs.json").async("string")); get = async id => { const e = z.file("blobs/" + id); return e ? new Blob([await e.async("arraybuffer")], { type: String(j.types?.[id] || "") }) : null; }; }
    else { j = JSON.parse(await f.text()); get = async id => { const b = j.blobs[id], s = atob(b.data), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: b.type }); }; }
    if (j.app === "sebang-signage-add") return addTo(j, get);
    if (j.app !== "sebang-signage" || !Array.isArray(j.docs)) throw bad("file");
    for (const [k, v] of j.docs) if (!KEY.test(k) || !v || typeof v !== "object") throw bad("file");
    await read(true);
    // 요청 파일을 쓰지 않는 설정이면 글만 옮기고, 이미 올라가 있는 파일만 이어 둡니다.
    let left = 0;
    if (NOFILES) for (const [k, v] of j.docs) if (/^asks\//.test(k) && Array.isArray(v.files)) { const keep = v.files.filter(f => types.has(f?.id)); left += v.files.length - keep.length; v.files = keep; }
    const text = JSON.stringify(j.docs);
    for (const id of Object.keys((zip ? j.types : j.blobs) || {})) if (/^[0-9a-f]{32}$/.test(id) && !types.has(id) && text.includes(id)) { const b = await get(id); if (b) await putFile(id, b); }
    // 한 번에 보낼 수 있는 크기가 정해져 있어서 나눠 보냅니다.
    let ops = [], size = 0;
    const flush = async () => {
      if (!ops.length) return;
      const t = JSON.stringify(ops), files = Object.fromEntries([...pending].filter(([id]) => t.includes(id)));
      await post("/api/docs", { ops, files }); for (const id in files) pending.delete(id); ops = []; size = 0;
    };
    for (const [k, v] of j.docs) {
      const op = { k: /^months\/\d{4}-\d\d$/.test(k) ? k + "-1" : k, v }, n = new Blob([JSON.stringify(op)]).size;
      if (size + n > 2e6 || ops.length >= 1000) await flush();
      ops.push(op); size += n;
    }
    await flush();
    if (left) try { sessionStorage.setItem("signage-left", left); } catch {}
  },
};
window.claude = { use: async n => { if (n === "downloads") return downloads; await boot; return { db, assets }[n] || null; } };

// http 주소에서는 브라우저가 복사 기능을 막아서 예전 방식으로 복사합니다.
if (!navigator.clipboard) Object.defineProperty(navigator, "clipboard", { value: { writeText: async t => {
  const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;top:0;opacity:0"; (document.querySelector("dialog[open]") || document.body).append(a); a.select();
  const ok = document.execCommand("copy"); a.remove(); if (!ok) throw Error("copy");
} } });

// ---- 계정: 내 비밀번호 바꾸기, 관리자는 같이 쓰는 사람의 이름 고치기, 추가, 삭제
addEventListener("DOMContentLoaded", () => {
  const $ = i => document.getElementById(i), el = (t, p, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
  const TEXT = { wrong: "지금 비밀번호가 맞지 않아요.", password: "비밀번호는 8자 이상으로 정해 주세요.", id: "아이디는 한글, 영문, 숫자로 2자에서 30자까지 정해 주세요.", name: "이름은 30자까지 쓸 수 있어요.", gone: "이미 삭제된 계정이에요. 창을 닫았다가 다시 열어 주세요.", exists: "이미 있는 아이디예요.", wait: "여러 번 틀려서 잠시 막혔어요. 15분 뒤에 다시 해 주세요." };
  const say = (t, err) => { $("umsg").textContent = t; $("umsg").classList.toggle("err", !!err); };
  const attempt = async (fn, done) => { say(""); try { await fn(); say(done); return true; } catch (e) { say(TEXT[e.code] || "저장하지 못했어요. 잠시 뒤에 다시 해 주세요.", true); return false; } };
  const TABS = ["list", "add", "pass"];
  const tab = t => TABS.forEach(x => { $("up-" + x).hidden = x !== t; $("ut-" + x).setAttribute("aria-selected", x === t); $("ut-" + x).tabIndex = x === t ? 0 : -1; });
  const button = (text, label, onclick, more) => { const b = el("button", { type: "button", textContent: text, onclick, ...more }); b.setAttribute("aria-label", label); return b; };
  function row(u) {
    const li = el("li"), who = u.name || u.id;
    const view = () => {
      const rename = button(u.name ? "이름 고치기" : "이름 넣기", `${who} ${u.name ? "이름 고치기" : "이름 넣기"}`, edit);
      const remove = button("삭제", `${who} 삭제`, async () => {
        if (remove.textContent === "삭제") { remove.textContent = "정말 삭제하기"; remove.setAttribute("aria-label", `${who} 정말 삭제하기`); return; }
        if (await attempt(() => post("/api/users", { id: u.id, remove: true }), `${who} 계정을 삭제했어요.`)) show().catch(() => {});
      });
      const sub = [u.name && u.id, u.admin && "관리자"].filter(Boolean).join(" · ");
      li.replaceChildren(el("div", {}, el("b", { textContent: who }), ...(sub ? [el("small", { textContent: sub })] : [])), el("div", { className: "bs" }, rename, ...(u.admin ? [] : [remove])));
      return rename;
    };
    const edit = () => {
      const input = el("input", { value: u.name, maxLength: 30, autocomplete: "off" }), save = el("button", { className: "main", textContent: "저장" }), back = () => { say(""); view().focus(); };
      const form = el("form", { onsubmit: async e => {
        e.preventDefault(); const name = input.value.trim(); save.disabled = true;
        if (await attempt(() => post("/api/users", { id: u.id, rename: true, name }), name ? `${u.id}의 이름을 ‘${name}’(으)로 저장했어요.` : `${u.id}의 이름을 지웠어요.`)) show().catch(() => {});
        save.disabled = false;
      } }, el("label", {}, `${u.id}의 이름`, input), save, el("button", { type: "button", textContent: "취소", onclick: back }));
      form.onkeydown = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); back(); } };
      li.replaceChildren(form); input.focus(); input.select();
    };
    view(); return li;
  }
  async function show() {
    const me = await (await call("/api/me")).json();
    $("uid").textContent = [me.name, me.id, me.admin && "관리자"].filter(Boolean).join(" · ");
    $("utabs").hidden = !me.admin;
    $("ulist").replaceChildren(...(me.users || []).sort((a, b) => b.admin - a.admin || (a.name || a.id).localeCompare(b.name || b.id, "ko")).map(row));
    return me;
  }
  for (const t of TABS) {
    $("ut-" + t).onclick = () => { say(""); tab(t); };
    $("ut-" + t).onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: 2 }[e.key]; if (d) { const n = TABS[(TABS.indexOf(t) + d) % 3]; say(""); tab(n); $("ut-" + n).focus(); } };
  }
  $("acct").onclick = async () => { say(""); try { const me = await show(); $("uadd").reset(); $("upass").reset(); tab(me.admin ? "list" : "pass"); $("users").showModal(); } catch {} };
  $("uclose").onclick = () => $("users").close();
  $("upass").onsubmit = async e => { e.preventDefault(); if (await attempt(() => post("/api/password", { now: $("unow").value, password: $("unew").value }), "비밀번호를 바꿨어요.")) e.target.reset(); };
  $("uadd").onsubmit = async e => { e.preventDefault(); const id = $("nid").value.trim(), name = $("nname").value.trim(); if (await attempt(() => post("/api/users", { id, name, password: $("npw").value }), `${name || id} 계정을 만들었어요.`)) { e.target.reset(); tab("list"); show().catch(() => {}); } };
  $("logout").onclick = async () => { try { await post("/api/logout", {}); location.href = "/login"; } catch {} };
});
}
