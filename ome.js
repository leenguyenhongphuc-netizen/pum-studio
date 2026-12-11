(function(){
"use strict";
const O = window.OME;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const S = {f:{}, db:null, sync:"Đang mở…"};
const PF = O.pfx || "o_", PLAB = O.petLabels || [["c1","Chó 1"],["c2","Chó 2"],["m","Mèo Anh lông dài"]], NEP = O.eps.length;
const LS = { get(k, d){ try{ const v = localStorage.getItem("ome:"+(O.branch ? O.branch + ":" : "")+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
             set(k, v){ try{ localStorage.setItem("ome:"+(O.branch ? O.branch + ":" : "")+k, JSON.stringify(v)); }catch(e){} } };
const G = id => S.f[PF + id] || {};

/* ---------- lưu ---------- */
async function put(id, data, quiet){
  const k = PF + id;
  S.f[k] = Object.assign({}, S.f[k] || {}, data);
  if (S.db){ try{ await S.db.doc("prep/" + k).set(S.f[k]); }catch(e){ toast("Chưa lưu được, thử lại sau."); } }
  else LS.set("f", S.f);
  if (!quiet) render();
}
const canon = v => JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.keys(x).sort().reduce((a, k2) => (a[k2] = x[k2], a), {}) : x);
let rsT = null; const renderSoon = () => { clearTimeout(rsT); rsT = setTimeout(render, 120); };
async function boot(){
  S.f = LS.get("f", {});
  render();
  if (!window.claude || !window.claude.use){ S.sync = "Lưu trên máy này"; render(); return; }
  try{
    const db = await window.claude.use("db");
    if (!db){ S.sync = "Lưu trên máy này"; render(); return; }
    S.db = db; S.sync = "Đang đồng bộ…"; syncLabel();
    db.collection("prep").onSnapshot(snap => {
      const o = {}; snap.docs.forEach(d => { if (d.id.indexOf(PF) === 0) o[d.id] = d.data(); });
      const same = canon(o) === canon(S.f); S.f = o; LS.set("f", S.f);
      if (S.sync !== "Đã đồng bộ"){ S.sync = "Đã đồng bộ"; syncLabel(); }
      if (!same && !editing()) renderSoon();
    }, () => { S.sync = "Mất kết nối dữ liệu"; syncLabel(); });
  }catch(e){ S.sync = "Lưu trên máy này"; syncLabel(); }
}
const editing = () => { const a = document.activeElement; return a && /INPUT|TEXTAREA|SELECT/.test(a.tagName); };
function syncLabel(){ document.querySelectorAll("[data-sync]").forEach(e => e.textContent = S.sync); }

/* ---------- tiện ích ---------- */
let toastT = null;
function toast(t){ let el = $("#toast"); if (!el){ el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role","status"); document.body.appendChild(el); }
  el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200); }
async function copy(t){ try{ await navigator.clipboard.writeText(t); toast("Đã chép"); }catch(e){ toast("Chưa chép được, giữ tay để chép nha."); } }
function todayISO(){ const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10); }
const days = iso => Math.round((new Date(iso + "T00:00:00") - new Date(todayISO() + "T00:00:00")) / 864e5);
const dvn = iso => { const d = new Date(iso + "T00:00:00"); return `${d.getDate()}/${d.getMonth()+1}`; };
const WD = ["CN","T2","T3","T4","T5","T6","T7"];
const wd = iso => WD[new Date(iso + "T00:00:00").getDay()];
function pets(){ const p = G("pets"), r = {}; PLAB.forEach(([k, t]) => r[k] = p[k] || "[" + t + "]"); return Object.assign({c1:"[Chó 1]", c2:"[Chó 2]", m:"[Mèo]"}, r); }
const fill = s => { const p = pets(); return String(s || "").replace(/\{c1\}/g, p.c1).replace(/\{c2\}/g, p.c2).replace(/\{m\}/g, p.m); };
const T = s => esc(fill(s)).replace(/___/g, '<span class="blank">___</span>').replace(/\[([^\]]+)\]/g, '<span class="br">[$1]</span>');
const mmss = x => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, "0")}`;
const partK = p => ({"Hook":"hook","Nút thắt":"knot","Cao trào":"peak","Mồi tập sau":"tease"}[p] || "body");
const VM = Object.fromEntries(O.voice.modes.map(m => [m.k, m]));
const STAT = ["Chưa quay","Đang quay","Đã quay","Đã dựng","Đã đăng"];
const epStat = n => G("ep" + n).st || 0;
const img = (k, cls) => `<img class="${cls || ""}" src="img/ome/${k}.jpg" alt="" loading="lazy">`;
const ctxOf = k => (O.ctx.find(x => x.k === k) || {}).c || "";


/* ---------- đọc to: giọng Hoài My đọc sẵn (audio/ome/), thiếu file thì dùng giọng của máy ---------- */
const SILENT = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAykAWlpaWlpaWlpaWlpaWlpaWnt7e3t7e3t7e3t7e3t7e3t7nJycnJycnJycnJycnJycnL29vb29vb29vb29vb29vb293t7e3t7e3t7e3t7e3t7e3t7/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCowAAAAAAAAMpso+sIAAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";
const TTS = {
  tok:0, cur:null, audio:null, url:null,
  ok(){ return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; },
  pick(){ const vs = (speechSynthesis.getVoices() || []).filter(v => /^vi(-|_|$)/i.test(v.lang));
    for (const re of [/linh/i, /hoaimy|hoai my/i, /google/i, /female|nữ/i]){ const v = vs.find(x => re.test(x.name)); if (v) return v; }
    return vs.find(v => v.localService) || vs[0] || null; },
  clean(t){ return t.replace(/\([^)]*\)/g, " ").replace(/_{2,}/g, " … ").replace(/[“”"«»\[\]]/g, "").replace(/(^|\s)([AB]):\s*/g, "$1Cách $2. ").replace(/\s+/g, " ").trim(); },
  async hash(t){ const b = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 16); },
  async clip(text){ const h = await this.hash(text); const r = await fetch(`audio/ome/${h}.mp3`); if (!r.ok) throw 0; return await r.blob(); },
  mark(btn, on){ btn.classList.toggle("on", on); const sp = btn.querySelector("span"); if (sp) sp.textContent = on ? "Dừng" : "Nghe"; },
  stop(){ this.tok++; try{ speechSynthesis.cancel(); }catch(e){} if (this.audio){ try{ this.audio.pause(); }catch(e){} }
    if (this.url){ URL.revokeObjectURL(this.url); this.url = null; } if (this.cur) this.mark(this.cur, false); this.cur = null; },
  play(btn, raw){
    if (this.cur === btn){ this.stop(); return; }
    this.stop(); const text = this.clean(raw); if (!text) return;
    if (!this.audio){ this.audio = new Audio(); this.audio.preload = "auto"; }
    const a = this.audio, tok = this.tok;
    try{ a.src = SILENT; const p = a.play(); if (p) p.catch(() => {}); }catch(e){}
    this.cur = btn; this.mark(btn, true);
    this.clip(text).then(blob => { if (tok !== this.tok) return;
      this.url = URL.createObjectURL(blob); a.src = this.url; a.onended = () => { if (tok === this.tok) this.stop(); };
      const p = a.play(); if (p) p.catch(() => { if (tok === this.tok) this.speak(btn, text, tok); });
    }).catch(() => { if (tok === this.tok) this.speak(btn, text, tok); });
  },
  speak(btn, text, tok){
    if (!this.ok()){ this.stop(); toast("Máy này chưa đọc to được."); return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = "vi-VN"; const v = this.pick(); if (v) u.voice = v; u.rate = .95;
    u.onend = u.onerror = () => { if (tok === this.tok) this.stop(); }; speechSynthesis.speak(u);
    toast("Câu này chưa có giọng Hoài My, đang dùng giọng của máy.");
  }
};
if ("speechSynthesis" in window) try{ speechSynthesis.getVoices(); }catch(e){}
const SPK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>`;
const spk = raw => TTS.clean(fill(raw)).match(/[A-Za-zÀ-ỹ]/) ? `<button type="button" class="spk" data-spk="${esc(fill(raw))}" aria-label="Nghe giọng đọc mẫu">${SPK}<span>Nghe</span></button>` : "";

/* ---------- icon ---------- */
const I = {
  home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  tool:'<path d="M14 7l3-3 3 3-3 3"/><path d="M17 7 7 17l-3 1 1-3L15 5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  img:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 8"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
};
const ic = k => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const NAV = [["tong-quan","Tổng quan","home"],["tap",NEP + " tập","film"],["viec","Việc cần làm","check"],["xuong","Xưởng","tool"],["thoai","Thoại","mic"],["boi-canh","Bối cảnh","img"],["thi-truong","Thị trường","chart"],["cai-dat","Cài đặt","gear"]];
const TAB = [["tong-quan","Tổng quan","home"],["tap",NEP + " tập","film"],["viec","Việc","check"],["xuong","Xưởng","tool"],["them","Thêm","more"]];

/* ---------- router ---------- */
function route(){ const h = (location.hash || "#/tong-quan").slice(2).split("/"); return {k:h[0] || "tong-quan", a:h[1]}; }
function shell(r){
  const cur = r.k === "tap" ? "tap" : r.k;
  $("#nav").innerHTML = NAV.map(([k,t,i]) => `<a href="#/${k}" ${cur===k?'aria-current="page"':""}>${ic(i)}<span>${t}</span></a>`).join("");
  const inMore = ["thoai","boi-canh","thi-truong","cai-dat","them"].includes(cur);
  $("#tabbar").innerHTML = TAB.map(([k,t,i]) => `<a href="#/${k}" ${(cur===k || (k==="them" && inMore))?'aria-current="page"':""}>${ic(i)}<span>${t}</span></a>`).join("");
  syncLabel();
}
function render(){
  const r = route(); shell(r);
  const V = {"tong-quan":vHome, tap:r.a ? () => vEp(+r.a) : vList, viec:vTasks, xuong:vXuong, thoai:vVoice, "boi-canh":vCtx, "thi-truong":vMarket, "cai-dat":vSet, them:vMore}[r.k] || vHome;
  if (render.last !== location.hash) TTS.stop();
  const y = window.scrollY; const same = render.last === location.hash;
  $("#view").innerHTML = V(); bind(); render.last = location.hash;
  if (!same) window.scrollTo(0, 0); else window.scrollTo(0, y);
}
window.addEventListener("hashchange", render);

/* ---------- Tổng quan ---------- */
function nextEp(){ return O.eps.find(e => epStat(e.n) < 4) || O.eps[O.eps.length - 1]; }
function vHome(){
  const tet = days(O.tet), nx = nextEp(), d = days(nx.date);
  const cnt = i => O.eps.filter(e => epStat(e.n) >= i).length;
  const tAll = O.tasks.flatMap(w => w.items), tDone = tAll.filter(t => G("t_" + t.id).done).length;
  const p = G("pets");
  return `<section class="hero"><p class="kick">Thử đi cùng Pum × Ổ Mê</p><h1 class="disp h-hero">${esc(O.series)}</h1>
  <p class="lead muted">${esc(O.sub)}</p>${branchSw()}
  <div class="stats">
    <div class="stat"><b class="num">${tet > 0 ? tet : 0}</b><span>ngày đến Tết</span></div>
    <div class="stat"><b class="num">${cnt(2)}/${NEP}</b><span>tập đã quay</span></div>
    <div class="stat"><b class="num">${cnt(4)}/${NEP}</b><span>tập đã đăng</span></div>
    <div class="stat"><b class="num">${tDone}/${tAll.length}</b><span>việc xong</span></div>
  </div></section>
  ${!p.c1 ? `<a class="notice link" href="#/cai-dat">${O.branch ? "Nhập tên bé trước nha (chưa có thì bỏ qua), tên sẽ tự thay vào mọi kịch bản. →" : "Nhập tên 2 chó và mèo trước nha, tên sẽ tự thay vào mọi kịch bản. →"}</a>` : ""}
  <section class="card next"><p class="kick">Tập tiếp theo · ${wd(nx.date)} ${dvn(nx.date)} ${d > 0 ? `· còn ${d} ngày` : d === 0 ? "· đăng hôm nay" : `· trễ ${-d} ngày`}</p>
    <h2 class="h-sec">Tập ${nx.n} · ${T(nx.title)}</h2><p class="muted">${T(nx.goal)}</p>
    <div class="row"><a class="btn brown" href="#/tap/${nx.n}">Mở kịch bản</a><span class="chip">${STAT[epStat(nx.n)]}</span><span class="chip sky">${VM[nx.voice].name}</span></div></section>
  <h2 class="h-sec sp">Việc tuần này</h2>
  ${taskBlock(O.tasks.find(w => w.items.some(t => !G("t_" + t.id).done)) || O.tasks[0])}
  <p><a class="lnk" href="#/viec">Xem tất cả việc →</a></p>
  <h2 class="h-sec sp">Nguyên tắc</h2><ul class="rules">${O.rules.map(r => `<li>${T(r)}</li>`).join("")}</ul>`;
}

/* ---------- Danh sách tập ---------- */
function vList(){
  return `<h1 class="disp h-page">${NEP} tập</h1><p class="lead muted">${(() => { const k = O.eps.filter(e => e.date < O.tet).length; return `Tập 1–${k} trước Tết, tập ${k+1}–${NEP} sau Tết.`; })()} Bấm một tập để xem kịch bản, cách quay và lời thoại.</p>
  <ol class="eplist">${O.eps.map(e => { const s = epStat(e.n), d = days(e.date);
    return `<li><a href="#/tap/${e.n}" class="ep s${s}"><span class="epn num">${e.n}</span>
      <span class="epb"><b>${T(e.title)}</b><small>${wd(e.date)} ${dvn(e.date)} · ~${e.len} · ${VM[e.voice].name}</small></span>
      <span class="chip ${s>=4?"ok":s>=2?"sky":""}">${STAT[s]}</span>${s < 4 && d < 0 ? '<span class="late">trễ</span>' : ""}</a></li>`; }).join("")}</ol>`;
}

/* ---------- Một tập ---------- */
function vEp(n){
  const e = O.eps.find(x => x.n === n); if (!e) return vList();
  const st = G("ep" + n), shots = st.shots || {}, vm = VM[e.voice];
  const prev = O.eps.find(x => x.n === n - 1), next = O.eps.find(x => x.n === n + 1);
  const done = e.shots.filter(s => shots[s.id]).length;
  return `<a class="lnk" href="#/tap">← 16 tập</a>
  <p class="kick">Tập ${e.n}/${NEP} · ${wd(e.date)} ${dvn(e.date)} · dài ~${e.len}</p>
  <h1 class="disp h-page">${T(e.title)}</h1>
  <div class="imgs">${e.img.map(k => `<figure>${img(k)}<figcaption>${T(ctxOf(k))}</figcaption></figure>`).join("")}</div>
  <section class="card"><h2>Mục tiêu</h2><p>${T(e.goal)}</p>
    <h2>Chuẩn bị trước khi quay</h2><p class="pl">${T(e.prep)}</p>
    <div class="voicebox"><span class="chip sky">${ic("mic")} ${vm.name}</span><p class="small">${esc(vm.how)}</p></div></section>
  <section class="card arc"><h2>Mạch kịch</h2><ol>
    <li><b>Hook 3 giây đầu</b><span>${T(e.drama.hook)}</span></li>
    <li><b>Nút thắt giữa tập</b><span>${T(e.drama.mid)}</span></li>
    <li><b>Mồi tập sau</b><span>${T(e.drama.end)}</span></li></ol>
    <p class="small muted">Drama chỉ lấy từ chuyện xảy ra thật. Chỗ nào không xảy ra thì bỏ, đừng diễn lại.</p></section>
  ${e.branches ? `<section class="card"><h2>Kịch bản rẽ nhánh · chọn theo chuyện xảy ra thật</h2><ul>${e.branches.map(b => `<li>${T(b)}</li>`).join("")}</ul></section>` : ""}
  ${e.rules ? `<section class="card"><h2>Thể lệ · Pum chốt trước khi đăng</h2><ul>${e.rules.map(b => `<li>${T(b)}</li>`).join("")}</ul></section>` : ""}
  <section><h2 class="h-sec sp">Hook <small class="muted">· chọn 1</small></h2>
    <div class="hooks">${e.hooks.map(h => `<button type="button" class="hook" data-copy="${esc(fill(h))}"><span>${T(h)}</span><small>Chép</small></button>`).join("")}</div></section>
  <section><h2 class="h-sec sp">Từng cảnh <small class="muted num">· đã quay ${done}/${e.shots.length}</small></h2>
  <ol class="shots">${(() => { let t = 0; return e.shots.map((s, i) => { const a = t; t += s.sec; let head = "";
    if (!i || e.shots[i-1].part !== s.part){ let b = a; for (let j = i; j < e.shots.length && e.shots[j].part === s.part; j++) b += e.shots[j].sec;
      head = `<li class="part p-${partK(s.part)}"><b>${esc(s.part)}</b><span class="num">${mmss(a)}–${mmss(b)}</span></li>`; }
    return head + `<li class="shot ${shots[s.id] ? "done" : ""}">
    <div class="sh-h"><b class="num">${s.id}</b><span class="num muted">${mmss(a)} · ${String(s.sec).replace(".", ",")} giây</span>
      <label class="tick"><input type="checkbox" data-shot="${s.id}" ${shots[s.id] ? "checked" : ""}> Đã quay</label></div>
    <dl>
      <dt>Quay gì</dt><dd>${T(s.what)}</dd>
      ${s.say ? `<dt class="say">Nói tại chỗ ${spk(s.say)}</dt><dd class="say">${T(s.say)}</dd>` : ""}
      ${s.vo ? `<dt class="vo">Lồng tiếng ${spk(s.vo)}</dt><dd class="vo">${T(s.vo)}</dd>` : ""}
      ${s.text ? `<dt>Chữ trên hình</dt><dd>${T(s.text)}</dd>` : ""}
      ${s.extra ? `<dt>Quay thêm</dt><dd>${T(s.extra)}</dd>` : ""}
    </dl></li>`; }).join(""); })()}</ol>
  <p class="small muted">Mỗi cảnh quay dư gấp 2–3 lần thời lượng dựng. Mini Pum xuất hiện một lần ở cảnh cuối.</p></section>
  ${e.fallback ? `<section class="notice"><b>Không có sự cố thật?</b> ${T(e.fallback)}</section>` : ""}
  <section class="card"><h2>Đăng bài</h2>
    <p><b>Lời mời cuối:</b> ${T(e.cta)}</p>
    <p class="cap">${T(e.caption)}</p><p class="muted">${esc(e.tags)}</p>
    <div class="row"><button class="btn ghost small" type="button" data-copy="${esc(fill(e.caption) + "\n\n" + e.tags)}">Chép caption + hashtag</button>
    <button class="btn ghost small" type="button" data-copymd="${n}">Chép cả kịch bản</button></div>
    ${e.note ? `<p class="small note">${T(e.note)}</p>` : ""}</section>
  <section class="card prod"><h2>Quay & dựng</h2>
    <label class="f">Tình trạng<select data-ep="st">${STAT.map((t,i) => `<option value="${i}" ${(st.st||0)===i?"selected":""}>${t}</option>`).join("")}</select></label>
    <label class="f">Link thư mục clip (Google Drive…)<input data-ep="clip" value="${esc(st.clip || "")}" placeholder="https://"></label>
    <label class="f">Link bài đã đăng<input data-ep="post" value="${esc(st.post || "")}" placeholder="https://www.tiktok.com/…"></label>
    <label class="f">Ghi chú thật sau khi quay (số đo, câu Pum nói, chuyện xảy ra)<textarea data-ep="memo" rows="4">${esc(st.memo || "")}</textarea></label>
    <div class="row"><button class="btn brown" type="button" data-send="${n}">${st.req ? "Gửi lại phiếu dựng" : "Gửi dựng"}</button>
    ${st.req ? `<span class="small muted">Đã gửi ${new Date(st.req.at).toLocaleString("vi-VN")} · ${esc(st.req.status)}</span>` : ""}</div>
    <p class="small muted">Gửi dựng xong, nhắn trong chat Claude \"dựng tập Ổ Mê ${n}\" kèm link clip. Claude dựng theo bảng cảnh này và luật trung thực của kênh.</p></section>
  ${e.confirm && e.confirm.length ? `<section class="card"><h2>Pum cần xác nhận</h2><ul>${e.confirm.map(c => `<li>${T(c)}</li>`).join("")}</ul></section>` : ""}
  <nav class="pn">${prev ? `<a class="btn ghost" href="#/tap/${prev.n}">← Tập ${prev.n}</a>` : "<span></span>"}${next ? `<a class="btn ghost" href="#/tap/${next.n}">Tập ${next.n} →</a>` : ""}</nav>`;
}
function md(n){
  const e = O.eps.find(x => x.n === n), F = s => fill(s);
  const L = [`# Ổ Mê · Tập ${e.n}/${NEP} · ${F(e.title)}`, "", `Đăng: ${dvn(e.date)} · dài ~${e.len} · ${VM[e.voice].name}`, "", `**Mục tiêu:** ${F(e.goal)}`, "", `**Chuẩn bị:** ${F(e.prep)}`, "", `**Hook:** ${e.hooks.map(F).join(" / ")}`, ""];
  (e.branches || []).forEach(b => L.push("- " + F(b)));
  (e.rules || []).forEach(b => L.push("- " + F(b)));
  L.splice(6, 0, `**Hook:** ${F(e.drama.hook)} · **Nút thắt:** ${F(e.drama.mid)} · **Mồi tập sau:** ${F(e.drama.end)}`, "");
  let tt = 0;
  e.shots.forEach(s => { L.push(`## ${s.id} · ${s.part} · ${mmss(tt)} · ${s.sec} giây`, `- **Quay gì:** ${F(s.what)}`); tt += s.sec; if (s.say) L.push(`- **Nói tại chỗ:** ${F(s.say)}`); if (s.vo) L.push(`- **Lồng tiếng:** ${F(s.vo)}`); if (s.text) L.push(`- **Chữ trên hình:** ${F(s.text)}`); if (s.extra) L.push(`- **Quay thêm:** ${F(s.extra)}`); L.push(""); });
  L.push(`**Lời mời:** ${F(e.cta)}`, "", `**Caption:** ${F(e.caption)}`, "", e.tags);
  const st = G("ep" + n); if (st.memo) L.push("", `**Ghi chú thật của Pum:** ${st.memo}`); if (st.clip) L.push(`**Clip:** ${st.clip}`);
  return L.join("\n");
}

/* ---------- Việc ---------- */
function taskBlock(w){
  return `<section class="card tasks"><h3>${esc(w.w)}</h3><ul>${w.items.map(t => { const d = G("t_" + t.id).done;
    return `<li class="${d ? "done" : ""}"><label class="tk"><input type="checkbox" data-task="${t.id}" ${d ? "checked" : ""}><span><b>${T(t.t)}</b><small>${T(t.how)}</small></span></label></li>`; }).join("")}</ul></section>`;
}
function vTasks(){ return `<h1 class="disp h-page">Việc cần làm</h1><p class="lead muted">Làm gì, làm ra sao, theo từng đợt. Tick xong là lưu cho mọi máy.</p>${O.tasks.map(taskBlock).join("")}`; }

/* ---------- Xưởng ---------- */
const XST = ["Chưa liên hệ","Đã gọi/nhắn","Đã đến xem","Đã báo giá","Chọn","Không hợp"];
function vXuong(){
  const groups = [...new Set(O.xuong.map(x => x.g))];
  return `<h1 class="disp h-page">Xưởng ở Ban Mê</h1><p class="lead muted">Danh sách để bắt đầu hỏi cho căn đầu tiên. Chốt xưởng và đặt cọc trước khoảng 8/1, hẹn giao chậm nhất 22/1.</p>
  <p class="notice">${esc(O.xuongNote)}</p>
  ${groups.map(g => `<h2 class="h-sec sp">${esc(g)}</h2><div class="xs">${O.xuong.map((x, i) => [x, i]).filter(([x]) => x.g === g).map(([x, i]) => { const s = G("x" + i), tel = x.phone.replace(/\D/g, "");
    return `<article class="card x">${x.pick ? '<span class="chip ok">Gọi trước</span>' : ""}<h3>${esc(x.name)}</h3><p>${esc(x.role)}</p>
      <p class="small muted">${esc(x.addr)}</p>
      <div class="row"><a class="btn brown small" href="tel:${tel}">Gọi ${esc(x.phone)}</a>${x.zalo ? `<a class="btn ghost small" href="https://zalo.me/${tel}" target="_blank" rel="noopener">Zalo</a>` : ""}
      <a class="btn ghost small" href="https://www.google.com/maps/search/${encodeURIComponent(x.name + " " + x.addr)}" target="_blank" rel="noopener">Bản đồ</a></div>
      <label class="f">Tình trạng<select data-x="${i}" data-k="st">${XST.map((t, j) => `<option value="${j}" ${(s.st||0)===j?"selected":""}>${t}</option>`).join("")}</select></label>
      <label class="f">Ghi chú (giá, ngày giao, ván gì, có cho quay không)<textarea data-x="${i}" data-k="memo" rows="2">${esc(s.memo || "")}</textarea></label>
      <a class="small lnk" href="${esc(x.src)}" target="_blank" rel="noopener">Nguồn thông tin</a></article>`; }).join("")}</div>`).join("")}
  <h2 class="h-sec sp">8 câu hỏi khi gọi xưởng</h2><ol class="card asks">${O.ask.map(a => `<li>${T(a)}</li>`).join("")}</ol>
  <h2 class="h-sec sp">Tin nhắn Zalo mẫu</h2><section class="card"><p class="cap">${T(O.zaloMsg)}</p><button class="btn ghost small" type="button" data-copy="${esc(O.zaloMsg)}">Chép tin nhắn</button></section>`;
}

/* ---------- Thoại ---------- */
function vVoice(){
  return `<h1 class="disp h-page">Thoại: nói trực tiếp hay lồng tiếng?</h1><p class="lead">${esc(O.voice.lead)}</p>
  <div class="xs">${O.voice.modes.map(m => `<article class="card"><h3>${esc(m.name)}</h3><p><b>Khi nào:</b> ${esc(m.when)}</p><p class="small">${esc(m.how)}</p></article>`).join("")}</div>
  <h2 class="h-sec sp">Từng tập dùng gì</h2>
  <div class="tbl"><table><thead><tr><th>Tập</th><th>Chính</th><th>Có lồng tiếng ở</th></tr></thead><tbody>
  ${O.eps.map(e => `<tr><td><a href="#/tap/${e.n}">${e.n} · ${T(e.title)}</a></td><td>${VM[e.voice].name}</td><td>${e.shots.filter(s => s.vo).map(s => s.id).join(", ") || "—"}</td></tr>`).join("")}</tbody></table></div>
  <h2 class="h-sec sp">Đồ thu tiếng</h2><ul class="card">${O.voice.gear.map(g => `<li>${esc(g)}</li>`).join("")}</ul>`;
}

/* ---------- Bối cảnh ---------- */
function vCtx(){
  return `<h1 class="disp h-page">Bối cảnh</h1><p class="lead muted">${esc(O.ctxNote)}</p>
  <div class="gal">${O.ctx.map(c => { const eps = O.eps.filter(e => e.img.includes(c.k)).map(e => `<a href="#/tap/${e.n}">tập ${e.n}</a>`).join(", ");
    return `<figure>${img(c.k)}<figcaption>${T(c.c)}${eps ? `<small>Dùng ở ${eps}</small>` : ""}</figcaption></figure>`; }).join("")}</div>`;
}

/* ---------- Thị trường ---------- */
function vMarket(){
  const M = O.market, v = G("mk");
  return `<h1 class="disp h-page">${esc(O.marketTitle || "Thử thị trường")}</h1><p class="lead">${esc(M.lead)}</p>
  <section class="card"><h2>Số hiện tại · cập nhật mỗi Chủ nhật</h2>
  ${M.m.map(m => `<div class="mk"><label for="mk_${m.k}"><b>${esc(m.name)}</b><small>${esc(m.how)} · ngưỡng ${esc(m.good)}</small></label>
    <input id="mk_${m.k}" inputmode="decimal" data-mk="${m.k}" value="${esc(v[m.k] || "")}" placeholder="—"></div>`).join("")}
  ${v.at ? `<p class="small muted">Cập nhật ${new Date(v.at).toLocaleDateString("vi-VN")}</p>` : ""}</section>
  <h2 class="h-sec sp">Cách đọc kết quả</h2><ul class="card">${M.read.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
  <p class="small muted">${esc(M.note)}</p>`;
}

/* ---------- Cài đặt, Thêm ---------- */
function branchSw(){
  const g = !!O.branch;
  return `<p class="small"><span class="chip">${g ? "Nhánh mới: golden nhà Pum" : "Nhánh cũ: nhà bố mẹ, 2 chó 1 mèo (lưu trữ)"}</span> <button type="button" data-branch="${g ? "cu" : "golden"}" style="border:0;background:none;padding:10px 4px;font:inherit;font-weight:800;text-decoration:underline;cursor:pointer;color:inherit">${g ? "Mở nhánh cũ" : "Về nhánh golden"}</button></p>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-branch]"); if (!b) return; try{ localStorage.setItem("ome:nhanh", b.dataset.branch); }catch(_){} location.replace(location.pathname + "?r=" + Date.now()); });
function vSet(){
  const p = G("pets");
  return `<h1 class="disp h-page">Cài đặt</h1><section class="card"><h2>${O.branch ? "Bé của Pum" : "3 boss"}</h2><p class="small muted">${esc(O.petNote || "Tên nhập vào sẽ thay {tên} trong mọi kịch bản.")}</p>
  ${PLAB.map(([k,t]) => `<label class="f">${t} · tên<input data-pet="${k}" value="${esc(p[k] || "")}"></label>
    <label class="f">${t} · giống, tuổi, tính cách<input data-pet="${k}i" value="${esc(p[k+"i"] || "")}"></label>`).join("")}</section>
  <section class="card"><h2>Kênh đăng</h2><label class="f">Series đăng ở<select data-pet="ch">${["Chưa chọn","Kênh Thử đi cùng Pum hiện có","Kênh mới riêng"].map(t => `<option ${p.ch===t?"selected":""}>${t}</option>`).join("")}</select></label></section>
  ${branchSw()}<p class="small muted">${esc(S.sync)}</p>`;
}
function vMore(){ return `<h1 class="disp h-page">Thêm</h1><div class="more">${NAV.slice(4).map(([k,t,i]) => `<a class="card" href="#/${k}">${ic(i)}<b>${t}</b></a>`).join("")}<a class="card" href="index.html">${ic("home")}<b>Về trang chọn</b></a></div>`; }

/* ---------- sự kiện ---------- */
function bind(){
  document.querySelectorAll("[data-spk]").forEach(b => b.onclick = () => TTS.play(b, b.dataset.spk));
  document.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => copy(b.dataset.copy));
  document.querySelectorAll("[data-copymd]").forEach(b => b.onclick = () => copy(md(+b.dataset.copymd)));
  document.querySelectorAll("[data-task]").forEach(c => c.onchange = () => put("t_" + c.dataset.task, {done:c.checked}));
  const r = route();
  document.querySelectorAll("[data-shot]").forEach(c => c.onchange = () => { const st = G("ep" + r.a); put("ep" + r.a, {shots:Object.assign({}, st.shots || {}, {[c.dataset.shot]:c.checked})}); });
  document.querySelectorAll("[data-ep]").forEach(el => el.onchange = () => { const k = el.dataset.ep; put("ep" + r.a, {[k]: k === "st" ? +el.value : el.value.trim()}, k !== "st"); if (k !== "st") toast("Đã lưu"); });
  document.querySelectorAll("[data-send]").forEach(b => b.onclick = async () => { const n = +b.dataset.send;
    await put("ep" + n, {req:{at:Date.now(), status:"chờ dựng", script:md(n)}, st:Math.max(epStat(n), 2)}); toast("Đã gửi. Giờ nhắn trong chat Claude nha."); });
  document.querySelectorAll("[data-x]").forEach(el => el.onchange = () => { put("x" + el.dataset.x, {[el.dataset.k]: el.dataset.k === "st" ? +el.value : el.value.trim()}, el.dataset.k !== "st"); if (el.dataset.k !== "st") toast("Đã lưu"); });
  document.querySelectorAll("[data-mk]").forEach(el => el.onchange = () => { put("mk", {[el.dataset.mk]: el.value.trim(), at:Date.now()}, true); toast("Đã lưu"); });
  document.querySelectorAll("[data-pet]").forEach(el => el.onchange = () => { put("pets", {[el.dataset.pet]: el.value.trim()}, true); toast("Đã lưu"); });
}

boot();
})();
