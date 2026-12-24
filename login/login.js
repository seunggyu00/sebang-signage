const $ = i => document.getElementById(i);
const TEXT = {
  wrong: "아이디나 비밀번호가 맞지 않아요.",
  wait: "여러 번 틀려서 잠시 막혔어요. 15분 뒤에 다시 해 주세요.",
  id: "아이디는 한글, 영문, 숫자로 2자에서 30자까지 정해 주세요.",
  password: "비밀번호는 8자 이상으로 정해 주세요.",
  code: "확인 번호가 맞지 않아요. Vercel에 적은 SETUP_CODE 값을 그대로 적어 주세요.",
  nocode: "Vercel 설정에 SETUP_CODE가 없거나 12자보다 짧아요. 12자 이상으로 넣고 다시 배포(Redeploy)해 주세요.",
  store: "저장소(Blob)를 열지 못했어요. Vercel의 Storage에서 Private 저장소가 이 프로젝트에 연결됐는지 확인하고 다시 배포(Redeploy)해 주세요.",
  full: "Vercel 저장소가 멈춰 있어요. Vercel의 Storage 화면에서 사용량을 확인해 주세요.",
  made: "관리자 계정이 이미 있어요. 새로고침해서 로그인해 주세요.",
};
let fresh = false;
let saved = "";
try { saved = localStorage.getItem("signage-id") || ""; } catch {}
$("id").value = saved;
$("keep").checked = !!saved;
$(saved ? "pw" : "id").focus();

function setup(again) {
  fresh = true;
  if (again) $("first").textContent = "관리자 아이디와 비밀번호를 다시 정해요. 확인 번호는 Vercel에 새로 적은 SETUP_CODE예요.";
  $("reset").hidden = true;
  $("first").hidden = $("setup").hidden = false;
  $("pw").autocomplete = "new-password";
  $("pw").placeholder = "비밀번호 (8자 이상)";
  $("go").textContent = again ? "관리자 다시 정하기" : "관리자 계정 만들기";
}
fetch("/api/setup").then(r => r.json()).then(r => {
  if (r.error) $("err").textContent = TEXT[r.error] || "";
  else if (r.fresh) { setup(); if (!r.ready) $("err").textContent = TEXT.nocode; }
  else if (r.reset) { $("reset").hidden = false; $("reset").onclick = () => setup(true); }
}).catch(() => {});

$("f").onsubmit = async e => {
  e.preventDefault();
  const id = $("id").value.trim(), password = $("pw").value, say = t => { $("err").textContent = t; };
  say("");
  if (!id) { $("id").focus(); return say("아이디를 적어 주세요."); }
  if (!password) { $("pw").focus(); return say("비밀번호를 적어 주세요."); }
  if (fresh && password !== $("pw2").value) { $("pw2").focus(); return say("비밀번호 두 개가 서로 달라요."); }
  $("go").disabled = true;
  try {
    const r = await fetch(fresh ? "/api/setup" : "/api/login", {
      method: "POST",
      headers: { "content-type": "application/json", "x-signage": "1" },
      body: JSON.stringify({ id, password, code: $("code").value.trim() }),
    });
    if (r.ok) {
      try { if ($("keep").checked) localStorage.setItem("signage-id", id); else localStorage.removeItem("signage-id"); } catch {}
      return location.replace("/");
    }
    say(TEXT[(await r.json().catch(() => ({}))).error] || "로그인하지 못했어요. 잠시 뒤에 다시 해 주세요.");
  } catch { say("사이트에 연결하지 못했어요. 인터넷 연결을 확인해 주세요."); }
  $("go").disabled = false;
};
