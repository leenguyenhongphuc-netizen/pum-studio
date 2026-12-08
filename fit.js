"use strict";
/* Pum Studio · series 45 ngày Pum thử gọn đón Tết */
const F = window.FIT;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const vnd = n => Math.round(n).toLocaleString("vi-VN") + "đ";
const num1 = n => Number(n).toLocaleString("vi-VN", {maximumFractionDigits:1});
const I = (p, w = 22) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  today: I('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  train: I('<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>'),
  food: I('<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>'),
  film: I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
  more: I('<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'),
  prog: I('<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>'),
  shop: I('<path d="M5 8h14l-1.5 11h-11z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
  grow: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  old: I('<path d="M4 6h16v12H4z"/><path d="M4 10h16"/>')
};
const ROUTES = [
  {k:"hom-nay", name:"Hôm nay", icon:ICON.today, tab:true},
  {k:"tap", name:"Tập luyện", short:"Tập", icon:ICON.train, tab:true},
  {k:"an", name:"Ăn uống", short:"Ăn", icon:ICON.food, tab:true},
  {k:"noi-dung", name:"Nội dung", icon:ICON.film, tab:true},
  {k:"tien-do", name:"Tiến độ", icon:ICON.prog},
  {k:"mua-sam", name:"Mua sắm & review", icon:ICON.shop},
  {k:"tiep-thi", name:"Tiếp thị", icon:ICON.grow},
  {k:"them", name:"Thêm", icon:ICON.more, mobileOnly:true}
];
const DAY_ROUTES = ["hom-nay", "tap", "an", "noi-dung"];
const KIND = {life:"Sinh hoạt", check:"Cân đo", train:"Tập", meal:"Ăn", try:"Pum thử", cook:"Nấu", app:"App", live:"Live", walk:"Đi bộ"};

/* ---------- lưu dữ liệu: dùng bảng prep, mã bắt đầu bằng f_ ---------- */
const S = { db:null, f:{}, sync:"Đang mở dữ liệu…" };
const LS = { get(k, d){ try{ const v = localStorage.getItem("pumfit:"+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
             set(k, v){ try{ localStorage.setItem("pumfit:"+k, JSON.stringify(v)); }catch(e){} } };
const G = id => S.f[id] || {};
const canon = v => JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.keys(x).sort().reduce((a, k2) => (a[k2] = x[k2], a), {}) : x);
async function put(id, data, quiet){
  S.f[id] = Object.assign({}, S.f[id] || {}, data);
  if (S.db){ try{ await S.db.doc("prep/" + id).set(S.f[id]); }catch(e){ toast("Chưa lưu được, thử lại sau."); } }
  else LS.set("f", S.f);
  if (!quiet) render();
}
async function drop(id){
  delete S.f[id];
  if (S.db){ try{ await S.db.doc("prep/" + id).delete(); }catch(e){ toast("Chưa xoá được."); } } else LS.set("f", S.f);
  render();
}
async function boot(){
  S.f = LS.get("f", {});
  render();
  if (!window.claude || !window.claude.use){ S.sync = "Lưu trên máy này"; render(); return; }
  try{
    const db = await window.claude.use("db");
    if (!db){ S.sync = "Lưu trên máy này"; render(); return; }
    S.db = db; S.sync = "Đang đồng bộ…"; render();
    db.collection("prep").onSnapshot(snap => {
      const o = {}; snap.docs.forEach(d => { if (/^f_/.test(d.id)) o[d.id] = d.data(); });
      const same = canon(o) === canon(S.f); S.f = o; LS.set("f", S.f);
      if (S.sync !== "Đã đồng bộ"){ S.sync = "Đã đồng bộ"; shell(route()); }
      if (!same) renderSoon();
    }, () => { S.sync = "Mất kết nối dữ liệu"; render(); });
  }catch(e){ S.sync = "Lưu trên máy này"; render(); }
}

/* ---------- ngày ---------- */
const DAY0 = new Date(F.start + "T00:00:00");
function todayISO(){ const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10); }
const realDay = () => Math.round((new Date(todayISO()+"T00:00:00") - DAY0) / 864e5) + 1;
const toStart = () => 1 - realDay();
const toTet = () => Math.round((new Date(F.tet+"T00:00:00") - new Date(todayISO()+"T00:00:00")) / 864e5);
const clampDay = n => Math.max(1, Math.min(45, n));
const defaultDay = () => clampDay(realDay());
const dateVN = iso => { const d = new Date(iso + "T00:00:00"); return `${d.getDate()}/${d.getMonth()+1}`; };
const DAYOF = n => F.days[n - 1];
function meal(code){ return F.recipes[code] ? Object.assign({type:"r", code}, F.recipes[code]) : Object.assign({type:"e", code}, F.eatout[code]); }
function swapOf(n, slot){ const w = (G("f_d_" + n).swap || {})[slot]; return w && w.name ? w : null; }
function foodOf(n){
  const d = DAYOF(n); let kcal = d.kcal, p = d.protein, k = 0;
  ["sáng","trưa","xế","tối","khuya"].forEach(s => { const w = swapOf(n, s); if (!w || !d.meals[s]) return; const o = meal(d.meals[s]); kcal += (Number(w.kcal) || 0) - o.kcal; p += (Number(w.p) || 0) - o.p; k++; });
  return {kcal: Math.round(kcal), p: Math.round(p), k};
}
function swapNote(n){
  const sw = G("f_d_" + n).swap || {}, d = DAYOF(n), L = {"sáng":"sáng","trưa":"trưa","xế":"xế","tối":"tối","khuya":"khuya"};
  const a = Object.keys(sw).filter(k => sw[k] && sw[k].name).map(k => `bữa ${L[k]} Pum ăn ${sw[k].name}${sw[k].place ? " tại " + sw[k].place : ""} (khoảng ${sw[k].kcal} kcal)${sw[k].note ? ", " + sw[k].note : ""}`);
  return a.length ? `Hôm nay ăn khác kế hoạch: ${a.join("; ")}. Chỉ để tham khảo, hãy xem clip thật để biết quay gì. ` : "";
}
function nowMin(){ const d = new Date(); return d.getHours()*60 + d.getMinutes(); }
const tmin = t => { const [h, m] = t.split(":").map(Number); return h*60 + m; };

/* ---------- khung ---------- */
let toastT;
function toast(t){ let el = $("#toast"); if (!el){ el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role","status"); document.body.appendChild(el); } el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2600); }
function route(){ const h = location.hash.replace(/^#\/?/, "") || "hom-nay"; const [k, a] = h.split("/"); return {k: ROUTES.some(r => r.k === k) ? k : "hom-nay", a}; }
function curDay(r){ const n = Number(r.a); return n >= 1 && n <= 45 ? n : defaultDay(); }
function shell(r){
  const navItems = ROUTES.filter(x => !x.mobileOnly);
  $("#nav").innerHTML = navItems.map(x => `<a href="#/${x.k}" ${r.k===x.k?'aria-current="page"':''}>${x.icon}<span>${x.name}</span></a>`).join("") +
    `<a href="dung.html#/san-xuat/${100 + (DAY_ROUTES.includes(r.k) ? curDay(r) : defaultDay())}">${ICON.film}<span>Quay & dựng</span></a>` ;
  const tabs = ROUTES.filter(x => x.tab || x.mobileOnly);
  const inMore = ["tien-do","mua-sam","tiep-thi","them"].includes(r.k);
  $("#tabbar").innerHTML = tabs.map(x => `<a href="#/${x.k}" ${(r.k===x.k || (x.k==="them" && inMore))?'aria-current="page"':''}>${x.icon}<span>${x.short||x.name}</span></a>`).join("");
  const s = S.sync; ["#syncTop", "#railFoot"].forEach(sel => { const el = $(sel); if (el) el.textContent = s; });
}
let rsT = null;
function renderSoon(){ if (rsT) return; rsT = requestAnimationFrame(() => { rsT = null; render(true); }); }
function render(keepScroll){
  const r = route(); shell(r);
  const v = $("#view"); const y = window.scrollY;
  const focusId = document.activeElement && document.activeElement.id;
  if (focusId && /^(m-|in-)/.test(focusId) && keepScroll) return;   /* đang gõ thì không vẽ lại */
  const fn = {"hom-nay":vToday, "tap":vTrain, "an":vFood, "noi-dung":vContent, "tien-do":vProg, "mua-sam":vShop, "tiep-thi":vGrow, "them":vMore}[r.k];
  const rk = location.hash, keepOpen = S.lastRk === rk ? [...v.querySelectorAll("details")].map(d => d.open) : []; S.lastRk = rk;
  v.innerHTML = fn(r); bind(v, r);
  if (keepOpen.length) v.querySelectorAll("details").forEach((d, i) => { if (keepOpen[i]) d.open = true; });
  if (keepScroll) window.scrollTo(0, y);
  document.title = `${ROUTES.find(x => x.k === r.k).name} · Pum Studio`;
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });

function dayPick(r, n){
  const real = realDay();
  return `<div class="daypick dprog" role="toolbar" aria-label="Chọn ngày">${F.days.map(d => {
    const dn = G("f_d_" + d.n).done || {}, tot = d.timeline.length, k = Object.keys(dn).filter(x => /^t\d/.test(x) && dn[x]).length;
    return `<button type="button" data-day="${d.n}" aria-pressed="${d.n===n}" class="${k>=tot&&tot?"done":""} ${d.n===real?"real":""}" aria-label="Ngày ${d.n}, ${d.dow} ${dateVN(d.date)}">${d.n}<small>${dateVN(d.date)}</small><i style="--p:${tot?Math.round(k/tot*100):0}%"></i></button>`; }).join("")}</div>`;
}
function pager(r, n){
  return `<div class="pager"><button type="button" data-day="${n-1}" ${n<=1?"disabled":""}><small>Hôm trước</small>Ngày ${n-1}</button><button type="button" class="nx" data-day="${n+1}" ${n>=45?"disabled":""}><small>Hôm sau</small>Ngày ${n+1}</button></div>`;
}
function dayHead(d, label){
  const flag = {checkin:"Check-in số đo", final:"Tổng kết", milestone:"Mốc lớn", special:"Ngày đầu", holiday:"Ngày lễ"}[d.flag];
  return `<p class="kicker">${esc(label)} · ${esc(d.dow)} ${dateVN(d.date)} · tuần ${d.week}${flag?` <span class="tag soft">${flag}</span>`:""}</p>`;
}

/* ---------- lời chào, nhắc việc, tổng kết (chỉ trong thời gian series 23/12 – 6/2) ---------- */
const inProject = () => { const r = realDay(); return r >= -15 && r <= 46; };
function part(h){ return h < 5 ? "khuya" : h < 10 ? "sáng" : h < 12 ? "gần trưa" : h < 14 ? "trưa" : h < 17 ? "chiều" : h < 20 ? "chiều tối" : "tối"; }
function greeting(){
  const h = new Date().getHours(), p = part(h);
  return {"khuya":"Khuya rồi, Pum ngủ thôi", "sáng":"Chào buổi sáng, Pum", "gần trưa":"Gần trưa rồi, Pum", "trưa":"Buổi trưa nè, Pum",
          "chiều":"Chiều nay Pum live tới 17:00", "chiều tối":"Chiều tối rồi, Pum", "tối":"Tối nay Pum live tới 24:00"}[p];
}
function dayStats(n){
  const d = DAYOF(n), dn = G("f_d_" + n).done || {}, c = G("f_c_" + n);
  const tl = d.timeline, done = tl.filter((t, i) => dn["t"+i]).length;
  const trainI = tl.findIndex(t => t.ref === "workout");
  const meals = ["sáng","trưa","xế","tối"], mealDone = meals.filter((m, i) => dn["m_" + m] || tl.some((t, j) => t.ref === m && dn["t"+j])).length;
  const shots = tl.filter(t => t.film), shotDone = shots.filter((t) => (c.shots || {})[tl.indexOf(t)]).length;
  const nm = nowMin(), isToday = n === realDay();
  const overdue = tl.map((t, i) => [t, i]).filter(([t, i]) => !dn["t"+i] && isToday && t.t !== "00:00" && tmin(t.end || t.t) + 20 < nm && !["live","life"].includes(t.kind));
  const next = tl.findIndex((t, i) => !dn["t"+i] && (!isToday || tmin(t.end || t.t) >= nm || t.t === "00:00"));
  return {d, done, total: tl.length, pct: Math.round(done / tl.length * 100), trained: trainI >= 0 ? !!dn["t"+trainI] : null, mealDone, shots: shots.length, shotDone, overdue, next};
}
function verdict(s){
  if (s.pct >= 100) return `Đủ hết ${s.total} việc. Ngày ${s.d.n} xong gọn gàng.`;
  if (s.pct >= 75) return `Còn ${s.total - s.done} việc nữa là đủ. Gần lắm rồi.`;
  if (s.pct >= 40) return `Mới được một nửa. Việc nào bỏ thì ghi lý do vào ghi chú để mai tính lại.`;
  return `Hôm nay lỡ nhịp. Không sao, mai bắt đầu lại từ bữa sáng là được.`;
}
function summaryCard(n, title){
  const s = dayStats(n);
  const row = (l, v, ok) => `<li class="${ok ? "ok" : ""}"><span>${l}</span><b>${v}</b></li>`;
  return `<section class="card t-sum"><h2 class="h-sec disp">${esc(title)}</h2>
    <p class="t-verdict">${esc(verdict(s))}</p>
    <ul class="t-sumlist">
      ${row("Việc trong ngày", `${s.done}/${s.total}`, s.done === s.total)}
      ${s.trained !== null ? row("Buổi tập", s.trained ? "Xong" : "Chưa", s.trained) : ""}
      ${row("Bữa ăn theo kế hoạch", `${s.mealDone}/4`, s.mealDone === 4)}
      ${row("Cảnh đã quay", `${s.shotDone}/${s.shots}`, s.shotDone === s.shots)}
    </ul></section>`;
}
function greetSheet(){
  if (!inProject() || route().k !== "hom-nay") return;
  const h = new Date().getHours(), key = "greet:" + todayISO() + ":" + part(h);
  if (LS.get(key, false)) return; LS.set(key, true);
  const r = realDay();
  let body = "";
  if (r < 1){
    const left = F.prep.filter(p => !G("f_a_" + p.id).done);
    body = `<p class="lead">Còn ${1 - r} ngày tới Ngày 1. ${left.length ? `Còn ${left.length} việc chuẩn bị:` : "Đã chuẩn bị xong hết."}</p>
      ${left.length ? `<ul class="t-left">${left.slice(0, 4).map(p => `<li>${esc(p.text)}</li>`).join("")}</ul>` : ""}`;
  } else if (r <= 45){
    const s = dayStats(r);
    if (h < 10 && r > 1){ const y = dayStats(r - 1); body += `<p class="t-yday">Hôm qua: xong ${y.done}/${y.total} việc${y.trained ? ", có tập" : y.trained === false ? ", chưa tập" : ""}.</p>`; }
    body += `<p class="lead">Ngày ${r}: ${esc(s.d.title)}</p>`;
    if (s.overdue.length) body += `<p><b>Còn ${s.overdue.length} việc đã qua giờ mà chưa tick:</b></p><ul class="t-left">${s.overdue.slice(0, 4).map(([t]) => `<li><b>${esc(t.t)}</b> ${esc(t.text)}</li>`).join("")}</ul>`;
    else if (s.next >= 0){ const t = s.d.timeline[s.next]; body += `<p>Việc tiếp theo: <b>${esc(t.t)} · ${esc(t.text)}</b></p>`; }
    if (h >= 21 || h < 5) body += `<p class="t-verdict">${esc(verdict(s))}</p>`;
  } else if (r === 46){
    body = `<p class="lead">Mùng 1 Tết rồi. 45 ngày đã xong, giờ là lúc mặc đồ Tết.</p>`;
  }
  if (!body) return;
  const sh = $("#sheet"), bg = $("#sheetBg");
  sh.innerHTML = `<div class="in t-greet"><button class="btn small ghost close" type="button" data-close>Đóng</button>
    <p class="t-hi">${esc(greeting())}</p>${body}
    <div class="row f-mt"><button class="btn rose" type="button" data-close>Xem lịch hôm nay</button></div></div>`;
  sh.classList.add("open", "greet"); bg.classList.add("open");
  const close = () => { sh.classList.remove("open", "greet"); bg.classList.remove("open"); };
  sh.querySelectorAll("[data-close]").forEach(b => b.onclick = close); bg.onclick = close;
}

/* ---------- HÔM NAY ---------- */
const PARTS = [["Buổi sáng", 0, 690], ["Buổi trưa", 690, 840], ["Chiều", 840, 1140], ["Tối", 1140, 1500]];
function tlItem(t, i, dn, nextI, n){
  const ok = !!dn["t"+i];
  const link = t.ref === "workout" ? `#/tap/${n}` : (["sáng","trưa","xế","tối"].includes(t.ref) ? `#/an/${n}` : "");
  return `<li class="k-${t.kind} ${ok?"done":""} ${i===nextI?"is-next":""}" id="tli-${i}">
    <input type="checkbox" id="tl-${i}" data-tl="${i}" ${ok?"checked":""} aria-label="Đã xong: ${esc(t.text)}">
    <span class="t num">${esc(t.t)}${t.end?`<small>–${esc(t.end)}</small>`:""}</span>
    <div class="b"><label for="tl-${i}"><b>${esc(t.text)}</b>${t.detail?`<span class="d">${esc(t.detail)}</span>`:""}${t.film?`<span class="film">Quay: ${esc(t.film)}</span>`:""}</label>
      <div class="t-acts">${guide(t.g)}${link?`<a class="t-open" href="${link}">${t.ref === "workout" ? "Xem giáo án" : "Xem món"} →</a>`:""}</div></div></li>`;
}
function vToday(r){
  const n = curDay(r), d = DAYOF(n), real = realDay(), before = real < 1, isToday = n === real;
  const dn = G("f_d_" + n).done || {};
  const s = dayStats(n), nextI = isToday ? s.next : -1;
  const w = d.workout, pw = F.products[d.productWeek - 1];
  const h = new Date().getHours();
  let html = dayPick(r, n);
  html += `<section class="t-head">
    <div>
      <p class="t-hi">${isToday ? esc(greeting()) : before && n === 1 ? `Còn ${1 - real} ngày nữa bắt đầu` : `${esc(d.dow)} ${dateVN(d.date)}`}</p>
      <h1 class="disp t-day">Ngày ${n}<span>/45</span></h1>
      <p class="t-title">${esc(d.title)}</p>
    </div>
    <div class="t-stamp" aria-label="Đếm ngược tới Tết"><b class="num">${Math.max(0, Math.round((new Date(F.tet+"T00:00:00") - new Date(d.date+"T00:00:00"))/864e5))}</b><span>ngày nữa<br>tới Tết</span></div>
  </section>
  <div class="t-prog"><div class="progress"><i style="width:${s.pct}%"></i></div><span class="small-t">Đã xong ${s.done}/${s.total} việc</span></div>`;
  if (isToday && s.next >= 0){
    const t = d.timeline[s.next];
    html += `<section class="t-now">
      <p class="t-nowlab">${s.overdue.length ? `Còn ${s.overdue.length} việc đã qua giờ · việc tiếp theo` : "Việc tiếp theo"}</p>
      <h2 class="t-nowtitle"><span class="num">${esc(t.t)}</span> ${esc(t.text)}</h2>
      ${t.detail ? `<p class="t-nowd">${esc(t.detail)}</p>` : ""}
      <div class="t-nowbtns"><button class="btn rose" type="button" data-donenow="${s.next}">Xong việc này</button><a class="btn ghost" href="#tli-${s.next}" data-jump="${s.next}">Xem cách làm</a></div>
      ${s.overdue.length ? `<p class="t-over">Chưa tick: ${s.overdue.slice(0,3).map(([x, i]) => `<a href="#tli-${i}" data-jump="${i}">${esc(x.t)} ${esc(x.text.split(":")[0])}</a>`).join(" · ")}</p>` : ""}
    </section>`;
  }
  if (before) html += prepCard();
  if (["checkin","final","special"].includes(d.flag)) html += measureForm(d.date, n === 1 ? "Số đo Ngày 1" : `Cân đo Ngày ${n}`);
  if ((isToday && (h >= 21 || h < 5)) || n < real) html += summaryCard(n, n < real ? `Ngày ${n} đã qua` : "Tổng kết hôm nay");
  html += `<div class="t-grid"><section class="card t-plan"><h2 class="h-sec disp">Lịch ngày ${n}</h2><p class="muted">Live 14:00–17:00 và 20:00–24:00. Bấm ô vuông khi xong, mở "Cách làm" để xem từng bước.</p>
    ${PARTS.map(([lab, a, b]) => { const items = d.timeline.map((t, i) => [t, i]).filter(([t]) => { const m = t.t === "00:00" ? 1440 : tmin(t.t); return m >= a && m < b; });
      return items.length ? `<h3 class="t-part">${lab}</h3><ol class="f-tl">${items.map(([t, i]) => tlItem(t, i, dn, nextI, n)).join("")}</ol>` : ""; }).join("")}
  </section>
  <aside class="t-side">
    <section class="card t-nums"><h2 class="h-sec disp">Con số hôm nay</h2><dl>
      <div><dt>Ăn</dt><dd class="num">${num1(foodOf(n).kcal)} kcal</dd></div><div><dt>Đạm</dt><dd class="num">${foodOf(n).p} g</dd></div>
      <div><dt>Bước chân</dt><dd class="num">${num1(d.steps)}</dd></div><div><dt>Tập</dt><dd class="num">${w.dur} phút</dd></div></dl>
      <a class="btn small ghost" href="#/tap/${n}">${esc(w.title)}</a></section>
    ${d.event ? `<section class="card t-ev"><h2 class="h-sec disp">${esc(d.event.name)}</h2><p>${esc(d.event.place)}</p><p class="muted">${esc(d.event.t)}–${esc(d.event.end)}${d.event.note ? " · " + esc(d.event.note) : ""}</p></section>` : ""}
    <section class="card"><h2 class="h-sec disp">Chuyện kể hôm nay</h2><p class="t-q">${esc(d.story)}?</p><p class="muted">Kể lúc đi bộ chiều, 1–2 phút.</p></section>
    <section class="card"><h2 class="h-sec disp">Đồ đang dùng</h2><p><b>${esc(d.review.item)}</b> · tuần ${pw.wk}: ${esc(pw.title.toLowerCase())}</p><p class="muted">${esc(d.review.line)}</p><a class="btn small ghost" href="#/mua-sam">Chấm điểm</a></section>
    <section class="card"><h2 class="h-sec disp">Lên video</h2><p><b>${esc(d.yt.title)}</b></p><p class="muted">YouTube ${esc(d.yt.len)} · ${d.tiktok.length} clip TikTok</p><a class="btn small ghost" href="#/noi-dung/${n}">Kịch bản và dựng</a></section>
  </aside></div>`;
  if (n === 45) html += `<section class="card notice-c"><h3>${esc(F.tet1.title)}</h3><p>${esc(F.tet1.text)}</p></section>`;
  html += pager(r, n);
  return html;
}

const ART = window.PUMART || {ex:()=>"", shot:()=>"", measure:()=>"", dish:()=>"", scene:()=>""};
const say = t => `<span class="sayline">${esc(t)}</span>${window.PUMDECB ? ` <button type="button" class="f-tts" data-say="${esc(t)}" aria-label="Nghe đoạn này">▶ Nghe</button>` : ""}`;
function guide(g){
  if (!g || !Object.keys(g).length) return "";
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  let h = "";
  if (g.scene || g.dish) h += `<div class="gpics">${g.scene ? ART.scene(g.scene) : ""}${g.dish ? ART.dish(g.dish, ((F.recipes[g.dish]||{}).ing)||[]) : ""}</div>`;
  if (g.pic === "measure") h += ART.measure();
  if (g.steps && g.steps.length) h += `<p class="gh">Các bước</p><ol class="gsteps">${li(g.steps.filter(Boolean))}</ol>`;
  if (g.ex && g.ex.length) h += `<p class="gh">Các bài chính</p><div class="gex">${g.ex.map(k => `<figure>${ART.ex(k)}<figcaption>${esc((F.ex[k]||{}).name||k)}</figcaption></figure>`).join("")}</div>`;
  if (g.shot) h += `<p class="gh">Quay thế nào</p><div class="gshot">${ART.shot(g.shot)}<p>${esc(F.shots[g.shot]||"")}</p></div>`;
  if (g.why) h += `<p class="gh">Vì sao chọn</p><p>${esc(g.why)}</p>`;
  if (g.say && g.say.length) h += `<p class="gh">Nói tại chỗ</p><ul class="gsay">${g.say.map(x => `<li>${say(x)}</li>`).join("")}</ul>`;
  if (g.vo) h += `<p class="gh">Lồng tiếng, thu buổi tối</p><p class="gvo">${say(g.vo)}</p>`;
  if (g.story) h += `<p class="gh">Chuyện kể hôm nay</p><p class="gvo">${esc(g.story)}?</p>`;
  if (g.review) h += `<p class="gh">Nói về đồ đang dùng</p><p>${esc(g.review)}</p>`;
  if (g.note) h += `<p class="muted">${esc(g.note)}</p>`;
  return `<details class="f-guide"><summary>Cách làm</summary><div class="gin">${h}</div></details>`;
}
function prepCard(){
  const done = F.prep.filter(p => G("f_a_" + p.id).done).length;
  return `<section class="card f-prep"><div class="sec-head"><h2 class="h-sec disp">Còn ${toStart()} ngày đến Ngày 1</h2><span class="muted">Chuẩn bị ${done}/${F.prep.length}</span></div>
    <p class="muted">Series bắt đầu thứ Tư 23/12. Làm xong các việc này trước:</p>
    <ul class="check">${F.prep.map(p => { const ok = G("f_a_" + p.id).done; return `<li class="${ok?"done":""}"><input type="checkbox" id="pp-${p.id}" data-aff="${p.id}" ${ok?"checked":""}><label for="pp-${p.id}"><span>${esc(p.text)}</span> <small class="muted">trước ${dateVN(p.by)}</small></label></li>`; }).join("")}</ul></section>`;
}
function measureForm(date, title){
  const m = G("f_m_" + date);
  const fld = (k, l, u, st) => `<label class="f">${l}<span class="in-u"><input id="m-${k}" type="number" inputmode="decimal" step="${st||0.1}" value="${m[k] ?? ""}" placeholder="–"><em>${u}</em></span></label>`;
  return `<section class="card f-meas"><div class="sec-head"><h2 class="h-sec disp">${esc(title)}</h2><span class="muted">${dateVN(date)} · cân trước khi ăn</span></div>
    <details class="f-ex"><summary>Đo ở đâu, đo thế nào</summary>${ART.measure()}</details>
    <div class="f-mgrid">${fld("w","Cân nặng","kg")}${fld("eo","Vòng eo (ngang rốn)","cm")}${fld("hong","Vòng hông","cm")}${fld("dui","Vòng đùi","cm")}${fld("nl","Năng lượng 1–5","/5",1)}${fld("ngu","Giấc ngủ 1–5","/5",1)}</div>
    <label class="f">Ghi chú<textarea id="m-note" rows="2" placeholder="Cảm giác hôm nay, chụp ảnh chưa…">${esc(m.note||"")}</textarea></label>
    <div class="row"><button class="btn rose" type="button" data-savem="${date}">Lưu số đo</button><span class="muted">Nhớ chụp 3 ảnh cùng góc, cùng bộ đồ.</span></div></section>`;
}

/* ---------- TẬP LUYỆN ---------- */
const ytLink = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
function exDetail(e){
  if (!e) return "";
  return `<details class="f-ex"><summary>Cách làm</summary>
    <ol>${(e.how||[]).map(x => `<li>${esc(x)}</li>`).join("")}</ol>
    ${e.fix?`<p><b>Lỗi hay gặp:</b> ${esc(e.fix)}</p>`:""}
    ${e.easy||e.hard?`<p>${e.easy?`<b>Dễ hơn:</b> ${esc(e.easy)}. `:""}${e.hard?`<b>Khó hơn:</b> ${esc(e.hard)}.`:""}</p>`:""}
    ${e.yt?`<p><a href="${ytLink(e.yt)}" target="_blank" rel="noopener">Xem video hướng dẫn trên YouTube ↗</a></p>`:""}</details>`;
}
function vTrain(r){
  const n = curDay(r), d = DAYOF(n), w = d.workout, rec = G("f_d_" + n), dn = rec.done || {};
  const P = {1:"Chặng 1, tuần 1–2: làm quen, tạ nhẹ, học đúng tư thế.", 2:"Chặng 2, tuần 3–4: làm đủ số lần đúng tư thế thì tăng tạ 5–10%.", 3:"Chặng 3, tuần 5–6: giữ tạ, thêm hiệp, chạy liền 30 phút."}[d.phase];
  const pl = w.place ? F.places[w.place] : null;
  const doneN = w.blocks.filter((b, i) => dn["w"+i]).length;
  let html = dayPick(r, n);
  html += `<section class="p-head">${dayHead(d, "Tập luyện")}<h1 class="disp t-pagetitle">${esc(w.title)}</h1>
    <p class="lead">${esc(w.where)} · khoảng ${w.dur} phút · ${doneN}/${w.blocks.length} bài xong</p></section>`;
  html += `<div class="p-grid"><div class="p-main"><section class="card"><h2 class="h-sec disp">Bài tập hôm nay</h2><p class="muted">Bấm ô vuông khi xong từng bài. Hình động là nhịp lên xuống mẫu.</p>
    <ol class="f-blocks">${w.blocks.map((b, i) => { const e = F.ex[b.ex] || {}; const ok = !!dn["w"+i];
      const spec = [b.sets && b.sets !== "1" ? `${esc(b.sets)}${/vòng/.test(b.sets)?"":" hiệp"}` : "", esc(b.reps), b.rest && b.rest !== "–" ? `nghỉ ${esc(b.rest)}` : ""].filter(Boolean).join(" · ");
      return `<li class="${ok?"done":""}"><input type="checkbox" id="wb-${i}" data-wb="${i}" ${ok?"checked":""} aria-label="Xong ${esc(e.name||b.ex)}">
        <div class="b-pic">${ART.ex(b.ex)}</div>
        <div class="b-txt"><label for="wb-${i}"><b>${esc(e.name || b.ex)}</b></label>${e.muscle?` <span class="tag soft">${esc(e.muscle)}</span>`:""}
        <p class="spec">${spec}</p>${b.load?`<p class="muted">Mức: ${esc(b.load)}</p>`:""}
        ${F.share[b.ex]?`<p class="f-share"><b>Nói trong video:</b> ${esc(F.share[b.ex][0])}. <b>Mẹo:</b> ${esc(F.share[b.ex][1])}.</p>`:""}${exDetail(e)}</div></li>`; }).join("")}</ol>
    <label class="f">Ghi lại hôm nay (mức tạ, quãng chạy, cảm giác)<textarea id="in-wlog" rows="3" placeholder="Ví dụ: goblet squat 8 kg 3×12 nhẹ; chạy 1′ hơi hụt hơi">${esc(rec.wlog||"")}</textarea></label>
    <button class="btn ghost small" type="button" data-savelog="${n}">Lưu ghi chú</button></section></div>`;
  const wk = F.days.filter(y => y.week === d.week);
  html += `<aside class="p-side"><section class="card"><h2 class="h-sec disp">Tuần ${d.week}</h2>
    <p class="muted">Ngày ${wk[0].n}–${wk[wk.length-1].n} (${dateVN(wk[0].date)}–${dateVN(wk[wk.length-1].date)}). ${esc(P)}</p>
    <div class="f-week">${wk.map(dd => `<button type="button" class="${dd.n===n?"cur":""}" data-day="${dd.n}"><b>${esc(dd.dow)} ${dateVN(dd.date)}</b><span>${esc(dd.workout.title)}</span></button>`).join("")}</div>
    <p class="muted f-mt">Tập buổi sáng 8:30, riêng thứ Sáu học lớp 17:30.</p></section>
    ${pl?`<section class="card"><h2 class="h-sec disp">Hôm nay tập ở</h2><p><b>${esc(pl.name)}</b></p><p class="muted">${esc(pl.addr)}</p></section>`:""}
    <section class="card"><details class="f-ex"><summary>Nơi tập ở Buôn Ma Thuột</summary><p class="muted">Danh sách gom từ các trang tổng hợp, có thể đã cũ. Gọi hỏi giá, giờ vắng, có cho quay không.</p>
    <dl class="f-places">${Object.values(F.places).filter(p => /Gym|Yoga|yoga/.test(p.type)).map(p => `<dt>${esc(p.name)} <span class="tag soft">${esc(p.type)}</span></dt><dd>${esc(p.addr)}<br><span class="muted">${esc(p.note)}</span></dd>`).join("")}</dl></details></section></aside></div>`;
  html += pager(r, n);
  return html;
}

/* ---------- ĂN UỐNG ---------- */
function swapForm(slot, n, w){
  const opts = Object.entries(F.recipes).map(([k, m]) => `<option value="${k}">${esc(m.name)} · ${m.kcal} kcal · ${m.p} g đạm</option>`).join("");
  return `<details class="f-ex f-swap"><summary>${w ? "Sửa món đã đổi" : "Hôm nay ăn món khác?"}</summary>
    <label class="f">Chọn trong thực đơn của series<select id="sw-r-${slot}"><option value="">Chọn món…</option>${opts}</select></label>
    <p class="muted small-t">Hoặc ăn ngoài, nhập tay (số ước tính thôi, không cần chính xác):</p>
    <label class="f">Tên món<input id="sw-n-${slot}" value="${esc(w && w.mode==="e" ? w.name : "")}" placeholder="Ví dụ: Vịt luộc, gỏi vịt"></label>
    <label class="f">Quán, giá<input id="sw-w-${slot}" value="${esc(w ? w.place||"" : "")}" placeholder="Tên quán, khoảng bao nhiêu tiền"></label>
    <div class="row"><label class="f">Kcal ước tính<input id="sw-k-${slot}" inputmode="numeric" value="${w && w.mode==="e" ? w.kcal : ""}" placeholder="500"></label><label class="f">Đạm (g)<input id="sw-p-${slot}" inputmode="numeric" value="${w && w.mode==="e" ? w.p : ""}" placeholder="25"></label></div>
    <label class="f">Vì sao đổi, hoặc quay được gì<input id="sw-t-${slot}" value="${esc(w ? w.note||"" : "")}" placeholder="Ví dụ: đi quay quán mới, có cảnh gỏi vịt"></label>
    <div class="row"><button class="btn small" type="button" data-swsave="${slot}">Lưu món đã đổi</button>${w ? `<button class="btn small ghost" type="button" data-swundo="${slot}">Về món trong kế hoạch</button>` : ""}</div></details>`;
}
function mealCard(slot, code, n){
  const m0 = meal(code), w = swapOf(n, slot), dn = (G("f_d_" + n).done || {});
  let m = m0;
  if (w){
    const rc = w.mode === "r" && F.recipes[w.code] ? meal(w.code) : null;
    m = rc ? Object.assign({}, rc, {swapped:true}) : {type:"e", code:"swap", name:w.name, kcal:Number(w.kcal)||0, p:Number(w.p)||0, where:w.place||"Ăn ngoài", order:w.note||"", cost:"", swapped:true, custom:true, ing:[]};
    code = rc ? w.code : "swap";
  }
  const ok = !!dn["m_" + slot];
  const label = {"sáng":"Bữa sáng 9:45","trưa":"Bữa trưa","xế":"Bữa xế 13:40","tối":"Bữa tối","khuya":"Nếu đói lúc live"}[slot];
  let body = "";
  if (m.type === "r"){
    body = `<details class="f-ex"><summary>Nguyên liệu, nơi mua, cách nấu (${m.min} phút)</summary>
      ${m.ing.length?`<table class="f-tab"><thead><tr><th>Nguyên liệu</th><th>Lượng</th><th>Mua ở</th></tr></thead><tbody>${m.ing.map(([k,q]) => { const g = F.ing[k]; return `<tr><td>${esc(g.name)}</td><td class="num">${num1(q)} ${esc(g.u)}</td><td>${esc(F.places[g.where].name)}</td></tr>`; }).join("")}</tbody></table>`:""}
      <ol>${m.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>${m.tip?`<p><b>Mẹo:</b> ${esc(m.tip)}</p>`:""}</details>`;
  } else if (m.custom){
    body = `<p><b>Ở đâu:</b> ${esc(m.where)}</p>${m.order?`<p><b>Ghi chú:</b> ${esc(m.order)}</p>`:""}<p class="muted">Số kcal và đạm là Pum tự ước tính.</p>`;
  } else {
    body = `<p><b>Ở đâu:</b> ${esc(m.where)}</p><p><b>Gọi món:</b> ${esc(m.order)}</p><p class="muted">Giá ${esc(m.cost)} · ghi giá thật và tên quán vào ô dưới</p>`;
  }
  body += `<p class="muted small-t">${w ? `Kế hoạch gốc: ${esc(m0.name)} · ${m0.kcal} kcal · ${m0.p} g đạm` : ""}</p>` + swapForm(slot, n, w);
  return `<li class="f-meal ${ok?"done":""}"><input type="checkbox" id="ml-${slot}" data-ml="${slot}" ${ok?"checked":""} aria-label="Đã ăn ${esc(m.name)}">
    <div><div class="f-mealrow"><div class="f-mealpic">${ART.dish(code, m.ing || [])}</div><div><p class="kicker">${label}${m.swapped?' <span class="tag">Đã đổi</span>':""}${m.type==="e"?' <span class="tag">Ăn ngoài</span>':""}</p><label for="ml-${slot}"><b>${esc(m.name)}</b></label>
    <p class="spec">Khoảng ${m.kcal} kcal · ${m.p} g đạm</p></div></div>${F.rwhy[code] && !m.custom?`<p class="f-share"><b>Vì sao chọn:</b> ${esc(F.rwhy[code])}</p>`:""}${body}</div></li>`;
}
function vFood(r){
  const n = curDay(r), d = DAYOF(n), rec = G("f_d_" + n);
  const wk = String(Math.min(6, d.week)), shop = F.shopping[wk] || [], shopDone = G("f_sh_" + wk).done || {};
  const total = shop.reduce((a, x) => a + x.cost, 0), boughtN = shop.filter(x => shopDone[x.id]).length;
  const byPlace = {}; shop.forEach(x => (byPlace[x.where] = byPlace[x.where] || []).push(x));
  let html = dayPick(r, n);
  html += `<section class="p-head">${dayHead(d, "Ăn uống")}<h1 class="disp t-pagetitle">Thực đơn ngày ${n}</h1>
    <p class="lead"><b class="num">${num1(foodOf(n).kcal)} kcal</b> · ${foodOf(n).p} g đạm${foodOf(n).k?` (đã tính ${foodOf(n).k} món đổi)`:""}. Mục tiêu mỗi ngày ${F.profile.kcal} kcal, ${F.profile.protein} đạm.</p></section>`;
  html += `<div class="p-grid"><div class="p-main"><section class="card"><h2 class="h-sec disp">Các bữa trong ngày</h2><p class="muted">3 bữa chính và 1 bữa xế trước live. Không ăn vặt trong lúc live. Thứ Bảy có 1 bữa thả ga.</p>
    <ul class="f-meals">${["sáng","trưa","xế","tối","khuya"].map(s => mealCard(s, d.meals[s], n)).join("")}</ul>
    <label class="f">Ghi chú ăn uống (quán, giá thật, có ăn thêm gì)<textarea id="in-flog" rows="2">${esc(rec.flog||"")}</textarea></label>
    <button class="btn ghost small" type="button" data-saveflog="${n}">Lưu ghi chú</button></section>
    <section class="card"><details class="f-ex"><summary>Tất cả món (${Object.keys(F.recipes).length} món, đổi món cùng bữa nếu kcal gần bằng)</summary>
    <div class="f-lib">${Object.entries(F.recipes).map(([k, m]) => `<details class="f-ex"><summary><b>${esc(m.name)}</b> · ${m.kcal} kcal · ${m.p} g đạm · bữa ${esc(m.meal)}</summary>${ART.dish(k, m.ing)}
      ${m.ing.length?`<p>${m.ing.map(([i,q]) => `${esc(F.ing[i].name)} ${num1(q)} ${esc(F.ing[i].u)}`).join(" · ")}</p>`:""}<ol>${m.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></details>`).join("")}</div></details></section></div>`;
  html += `<aside class="p-side"><section class="card"><h2 class="h-sec disp">Đi chợ tuần ${wk}</h2>
    <p class="muted">Đã mua ${boughtN}/${shop.length} món · ước tính ${vnd(total)}. Pum ghi giá thật khi mua để làm clip.</p>
    ${Object.entries(byPlace).map(([pk, arr]) => `<h3 class="f-h3">${esc(F.places[pk].name)}</h3><p class="muted small-t">${esc(F.places[pk].addr)}</p>
      <ul class="check">${arr.map(x => { const ok = !!shopDone[x.id]; return `<li class="${ok?"done":""}"><input type="checkbox" id="sh-${x.id}" data-sh="${wk}|${x.id}" ${ok?"checked":""}><label for="sh-${x.id}"><span>${esc(x.name)}: ${esc(x.buy)}</span> <small class="muted">${x.cost?`~${vnd(x.cost)}`:""}</small></label></li>`; }).join("")}</ul>`).join("")}</section></aside></div>`;
  html += pager(r, n);
  return html;
}

/* ---------- NỘI DUNG ---------- */
function vContent(r){
  const n = curDay(r), d = DAYOF(n), c = G("f_c_" + n), sh = c.shots || {}, tk = c.tk || {};
  const shots = d.timeline.map((t, i) => [i, t]).filter(([i, t]) => t.film), shotN = shots.filter(([i]) => sh[i]).length;
  const special = ["checkin","final","milestone"].includes(d.flag) || n === 1;
  const ask = `Dựng tập "${d.yt.title}" (YouTube ${d.yt.len}) và ${d.tiktok.length} clip TikTok cho series ${F.series}. Clip của Pum ở: ${c.drive || "[dán link thư mục Google Drive]"}. Theo khung: ${d.yt.parts.join(" / ")}. ${swapNote(n)}Không làm thon người, chấm ${special?"9":"8"}/10 trước khi gửi.`;
  let html = dayPick(r, n);
  html += `<section class="p-head">${dayHead(d, "Nội dung")}<h1 class="disp t-pagetitle">${esc(d.yt.title)}</h1>
    <p class="lead">YouTube ${esc(d.yt.len)} · ${d.tiktok.length} clip TikTok · đã quay ${shotN}/${shots.length} cảnh</p>
    <div class="p-cta"><a class="btn rose" href="dung.html#/san-xuat/${100 + n}">Mở kịch bản và dựng</a><button class="btn ghost" type="button" data-copy="${esc(d.yt.title)}">Chép tiêu đề</button></div></section>`;
  html += `<div class="p-grid"><div class="p-main">
    <section class="card"><h2 class="h-sec disp">Cảnh cần quay</h2><ul class="check">${shots.map(([i, t]) => { const ok = !!sh[i]; return `<li class="${ok?"done":""}"><input type="checkbox" id="sc-${i}" data-sc="${i}" ${ok?"checked":""}><label for="sc-${i}"><span><b class="num">${esc(t.t)}</b> ${esc(t.film)}</span> <small class="muted">${esc(t.text)}</small></label></li>`; }).join("")}</ul></section>
    <section class="card"><h2 class="h-sec disp">Khung tập YouTube</h2><ol class="f-parts">${d.yt.parts.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
    <label class="f">Link tập đã đăng<input id="in-yt" type="url" value="${esc(c.yt||"")}" placeholder="https://youtube.com/…"></label></section>
    <section class="card"><h2 class="h-sec disp">Clip TikTok</h2><ol class="f-tk">${d.tiktok.map((t, i) => `<li><p><b>${esc(t.hook)}</b></p><p class="muted">${esc(t.what)}</p>
      <div class="row"><input id="in-tk${i}" class="f-in" type="url" value="${esc(tk[i]||"")}" placeholder="Link clip đã đăng" aria-label="Link clip ${i+1}"><button class="btn small ghost" type="button" data-copy="${esc(t.hook)} ${esc(F.hashtag)} #giamcan #buonmathuot">Chép caption</button></div></li>`).join("")}</ol></section></div>
  <aside class="p-side"><section class="card"><h2 class="h-sec disp">Từ clip tới video</h2>
    <ol class="p-steps"><li>Quay theo kịch bản, bấm "Đã quay" từng cảnh.</li><li>Trong phần Dựng và đăng, tải clip vào đúng cảnh. Clip tự lên Google Drive.</li><li>Gắn xong trước 22:00 rồi nhắn Claude câu bên dưới. AI dựng trong đêm.</li><li>Sáng hôm sau duyệt bản nháp, đạt ${special?"9":"8"}/10 thì đăng.</li></ol>
    <button class="btn ghost small f-mt" type="button" data-copy="Dựng Ngày ${n} (tập ${100 + n}) series 45 ngày từ Pum Studio">Chép câu nhắn Claude</button>
    <details class="f-ex f-mt"><summary>Chỉ có link thư mục Drive?</summary>
    <label class="f">Link thư mục Google Drive chứa clip hôm nay<input id="in-drive" type="url" value="${esc(c.drive||"")}" placeholder="https://drive.google.com/…"></label>
    <div class="row"><button class="btn small" type="button" data-savec="${n}">Lưu link</button><button class="btn small ghost" type="button" data-copy="${esc(ask)}">Chép yêu cầu dựng</button></div></details></section>
    <section class="card"><h2 class="h-sec disp">Luật của series</h2><ul class="p-list">${F.rules.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section></aside></div>`;
  html += pager(r, n);
  return html;
}

/* ---------- TIẾN ĐỘ ---------- */
function measures(){ return Object.entries(S.f).filter(([k]) => /^f_m_/.test(k)).map(([k, v]) => Object.assign({date:k.slice(4)}, v)).filter(m => m.w || m.eo).sort((a, b) => a.date < b.date ? -1 : 1); }
function chart(ms, key, unit){
  const pts = ms.filter(m => Number(m[key]) > 0); if (pts.length < 1) return `<p class="muted">Chưa có số ${key==="w"?"cân":"vòng eo"}. Ngày 1 (23/12) cân đo lần đầu.</p>`;
  const W = 640, H = 220, pad = 36, xs = d => (new Date(d) - DAY0) / 864e5;
  const x0 = 0, x1 = 44, vals = pts.map(p => Number(p[key])), lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
  const X = t => pad + (Math.max(x0, Math.min(x1, t)) - x0) / (x1 - x0) * (W - pad*2), Y = v => H - pad + (pad*2 - H) * (v - lo) / ((hi - lo) || 1);
  const path = pts.map((p, i) => `${i?"L":"M"}${X(xs(p.date)).toFixed(1)},${Y(Number(p[key])).toFixed(1)}`).join(" ");
  const ticks = [lo, Math.round((lo+hi)/2), hi];
  return `<svg class="f-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ ${key==="w"?"cân nặng":"vòng eo"}">
    ${ticks.map(t => `<line x1="${pad}" x2="${W-pad}" y1="${Y(t)}" y2="${Y(t)}" class="gl"/><text x="4" y="${Y(t)+4}" class="ax">${t}</text>`).join("")}
    ${[1,8,15,22,29,36,43].map(dn => `<text x="${X(dn-1)}" y="${H-10}" class="ax" text-anchor="middle">N${dn}</text>`).join("")}
    <path d="${path}" class="ln"/>${pts.map(p => `<circle cx="${X(xs(p.date))}" cy="${Y(Number(p[key]))}" r="5" class="pt"><title>${dateVN(p.date)}: ${p[key]} ${unit}</title></circle>`).join("")}
    <text x="${W-pad}" y="${Y(Number(pts[pts.length-1][key]))-10}" text-anchor="end" class="lab">${num1(pts[pts.length-1][key])} ${unit}</text></svg>`;
}
function vProg(){
  const ms = measures(), first = ms.find(m => m.w), last = [...ms].reverse().find(m => m.w);
  const lost = first && last ? first.w - last.w : 0;
  const weekAgo = last ? [...ms].reverse().find(m => m.w && (new Date(last.date) - new Date(m.date)) / 864e5 >= 6) : null;
  const perWeek = weekAgo ? (weekAgo.w - last.w) / ((new Date(last.date) - new Date(weekAgo.date)) / 864e5 / 7) : 0;
  const eo0 = ms.find(m => m.eo), eo1 = [...ms].reverse().find(m => m.eo);
  const stat = (l, v, s) => `<div><dt>${l}</dt><dd class="num">${v}</dd>${s?`<small>${s}</small>`:""}</div>`;
  let html = `<section class="p-head"><p class="kicker">Tiến độ · mục tiêu ${esc(F.profile.goal.toLowerCase())}</p><h1 class="disp t-pagetitle">${first ? `${lost >= 0 ? "Đã giảm" : "Đang tăng"} ${num1(Math.abs(lost))} kg` : "Chưa có số đo"}</h1>
    <dl class="p-stats">${stat("Lúc bắt đầu", `${F.profile.w0} kg`, `${F.profile.h} cm`)}${stat("Cân gần nhất", last ? `${num1(last.w)} kg` : "–", last ? dateVN(last.date) : "")}${stat("Vòng eo", eo1 ? `${num1(eo1.eo)} cm` : "–", eo0 && eo1 && eo0 !== eo1 ? `từ ${num1(eo0.eo)} cm` : "")}${stat("Còn tới Tết", `${Math.max(0, toTet())} ngày`, "")}</dl></section>`;
  if (perWeek > 1) html += `<div class="notice warnbox">Tuần qua giảm ${num1(perWeek)} kg, nhanh hơn mức an toàn 1 kg/tuần. Ăn thêm 1 bữa xế hoặc thêm cơm vào bữa trưa, đừng ép tiếp.</div>`;
  html += `<div class="p-grid"><div class="p-main"><section class="card"><h2 class="h-sec disp">Cân nặng</h2>${chart(ms, "w", "kg")}<h2 class="h-sec disp f-mt">Vòng eo</h2>${chart(ms, "eo", "cm")}</section>
    <section class="card"><h2 class="h-sec disp">Lịch sử số đo</h2>${ms.length ? `<table class="f-tab"><thead><tr><th>Ngày</th><th>Cân</th><th>Eo</th><th>Hông</th><th>Đùi</th><th></th></tr></thead><tbody>${[...ms].reverse().map(m => `<tr><td>${dateVN(m.date)}</td><td class="num">${m.w??"–"}</td><td class="num">${m.eo??"–"}</td><td class="num">${m.hong??"–"}</td><td class="num">${m.dui??"–"}</td><td><button class="linkish" type="button" data-delm="${m.date}">Xoá</button></td></tr>`).join("")}</tbody></table>` : `<p class="muted">Ngày 1 (23/12) Pum nhập số đầu tiên.</p>`}</section></div>
    <aside class="p-side">${measureForm(todayISO(), "Nhập số đo hôm nay")}
    <section class="card"><h2 class="h-sec disp">Vì sao chỉ 3–5 kg</h2><ul class="p-list">${F.why.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section></aside></div>`;
  return html;
}

/* ---------- MUA SẮM & REVIEW ---------- */
const ST = [["chua","Chưa mua"],["dang","Đang dùng"],["xong","Đã review"]];
function prodItem(it){
  const s = G("f_p_" + it.id), st = s.st || "chua", lab = ST.find(x => x[0] === st)[1];
  return `<article class="f-prod"><div class="f-prodtop"><h3>${esc(it.name)}</h3><span class="tag ${st==="xong"?"":"soft"}">${lab}${s.score?` · ${esc(s.score)}/10`:""}</span></div>
    <p class="muted">${esc(it.budget)}</p><p><b>Tiêu chí:</b> ${esc(it.crit)}</p><p><b>Cách thử:</b> ${esc(it.test)}</p>
    <details class="f-ex" ${st!=="chua"?"open":""}><summary>Ghi giá, chấm điểm, gắn link</summary>
      <div class="f-pgrid">
        <label class="f">Trạng thái<select id="in-st-${it.id}" data-pst="${it.id}">${ST.map(([k,l]) => `<option value="${k}" ${st===k?"selected":""}>${l}</option>`).join("")}</select></label>
        <label class="f">Giá đã trả<input id="in-pr-${it.id}" type="number" inputmode="numeric" value="${esc(s.price||"")}" placeholder="đ"></label>
        <label class="f">Mua ở đâu<input id="in-wh-${it.id}" value="${esc(s.where||"")}" placeholder="Cửa hàng / link"></label>
        <label class="f">Điểm /10<input id="in-sc-${it.id}" type="number" min="1" max="10" value="${esc(s.score||"")}"></label>
      </div>
      <label class="f">Điểm cộng, điểm trừ<textarea id="in-nt-${it.id}" rows="2">${esc(s.note||"")}</textarea></label>
      <div class="f-pgrid two"><label class="f">Link Shopee affiliate<input id="in-sp-${it.id}" type="url" value="${esc(s.shopee||"")}"></label><label class="f">Link TikTok Shop<input id="in-tt-${it.id}" type="url" value="${esc(s.tiktok||"")}"></label></div>
      <button class="btn small rose" type="button" data-savep="${it.id}">Lưu</button></details></article>`;
}
function vShop(){
  const all = F.products.flatMap(p => p.items);
  const spent = all.reduce((a, it) => a + (Number(G("f_p_" + it.id).price) || 0), 0);
  const nDone = all.filter(it => G("f_p_" + it.id).st === "xong").length;
  const curW = DAYOF(defaultDay()).productWeek, cur = F.products[curW - 1];
  let html = `<section class="p-head"><p class="kicker">Mua sắm & review</p><h1 class="disp t-pagetitle">Tuần ${curW}: ${esc(cur.title.toLowerCase())}</h1>
    <dl class="p-stats">${[["Đã review", `${nDone}/${all.length} món`], ["Đã chi", vnd(spent)], ["Quy tắc", "dùng 7 ngày, nói 1 điểm trừ"]].map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join("")}</dl></section>`;
  html += `<section class="card f-cur"><h2 class="h-sec disp">Đồ tuần này</h2><p class="muted">So sánh để quay: ${esc(cur.compare)}</p><div class="f-prods">${cur.items.map(prodItem).join("")}</div></section>`;
  html += `<h2 class="h-sec disp f-mt">Các tuần khác</h2>` + F.products.filter(p => p.wk !== curW).map(p => { const dn = p.items.filter(it => G("f_p_" + it.id).st === "xong").length;
    return `<details class="card f-wk"><summary><b>Tuần ${p.wk}: ${esc(p.title)}</b><span class="muted">${dn}/${p.items.length} đã review</span></summary><p class="muted">So sánh để quay: ${esc(p.compare)}</p><div class="f-prods">${p.items.map(prodItem).join("")}</div></details>`; }).join("");
  return html;
}

/* ---------- TIẾP THỊ ---------- */
function vGrow(){
  const fl = G("f_fl"), tt = Number(fl.tt)||0, yt = Number(fl.yt)||0, sv = Number(fl.sv)||0;
  const stages = [...new Set(F.affiliate.map(a => a.stage))];
  const brands = Object.entries(S.f).filter(([k]) => /^f_b_/.test(k)).map(([k, v]) => Object.assign({id:k}, v)).sort((a, b) => (b.at||0) - (a.at||0));
  const ms = measures(), lost = ms.length > 1 && ms[0].w && ms[ms.length-1].w ? num1(ms[0].w - ms[ms.length-1].w) : "…";
  const reviewed = F.products.flatMap(p => p.items).filter(it => G("f_p_" + it.id).st === "xong").map(it => it.name);
  const kit = `Cùng Pum Thử · ${F.series}\nKênh: TikTok ${tt.toLocaleString("vi-VN")} người theo dõi · YouTube ${yt.toLocaleString("vi-VN")} người đăng ký\nNội dung: nhật ký giảm cân thật 45 ngày ở Buôn Ma Thuột, đăng YouTube mỗi ngày và 2–4 clip TikTok mỗi ngày; review đồ tập, đồ ăn healthy, chăm sóc da sau tập.\nKết quả đến nay: giảm ${lost} kg, số đo công khai trên video.\nĐã review: ${reviewed.length ? reviewed.join(", ") : "đang cập nhật"}.\nCam kết: dùng thật ít nhất 7 ngày, nói cả điểm trừ, ghi rõ hợp tác.\nLiên hệ: [Zalo/email của Pum]`;
  const P = (t) => esc(t);
  const wkNow = DAYOF(defaultDay()).productWeek, pw = F.products[wkNow - 1];
  const ai = [
    ["Tìm sản phẩm tuần này", `Tìm 5 sản phẩm "${pw.title}" trên Shopee và TikTok Shop phù hợp nữ mới tập, giá trong khoảng ${pw.items.map(i => i.budget).join(", ")}. So giá, đánh giá, hoa hồng affiliate nếu thấy. Tiêu chí: ${pw.items.map(i => i.crit).join("; ")}.`],
    ["Soạn tin xin hàng mẫu", `Soạn tin nhắn ngắn, lịch sự để Pum (kênh Cùng Pum Thử, series ${F.series}, TikTok ${tt} người theo dõi) xin hàng mẫu từ nhà bán trên TikTok Shop cho nhóm "${pw.title}". Nêu rõ Pum sẽ dùng thật 7 ngày và nói cả điểm trừ.`],
    ["Soạn email gửi nhãn hàng", `Soạn email giới thiệu kênh Cùng Pum Thử gửi nhãn hàng ngành đồ thể thao / đồ ăn healthy / mỹ phẩm, kèm media kit sau:\n${kit}`]
  ];
  let html = `<section class="p-head"><p class="kicker">Tiếp thị</p><h1 class="disp t-pagetitle">${tt.toLocaleString("vi-VN")} / 1.000 người theo dõi TikTok</h1>
    <p class="lead">Đủ 1.000 mới đăng ký được TikTok Shop affiliate. Shopee thì làm được ngay.</p>
    <div class="progress p-bar"><i style="width:${Math.min(100, tt/10)}%"></i></div></section><div class="p-grid"><div class="p-main">`;
  const nums = `<section class="card"><h2 class="h-sec disp">Số liệu kênh</h2><div class="f-pgrid">
    <label class="f">TikTok người theo dõi<input id="in-fl-tt" type="number" inputmode="numeric" value="${tt||""}"></label>
    <label class="f">YouTube người đăng ký<input id="in-fl-yt" type="number" inputmode="numeric" value="${yt||""}"></label>
    <label class="f">Video Shopee trong 30 ngày<input id="in-fl-sv" type="number" inputmode="numeric" value="${sv||""}"></label></div>
    <p class="muted">Shopee Video cần ít nhất 5 video gốc trong 30 ngày (không logo TikTok/YouTube) mới gắn link vào video. Hiện có ${sv}/5.</p>
    <button class="btn small ghost" type="button" data-savefl>Lưu số liệu</button></section>`;
  html += `<section class="card"><h2 class="h-sec disp">Affiliate từng bước</h2>${stages.map(st => `<h3 class="f-h3">${esc(st)}</h3><ul class="check">${F.affiliate.filter(a => a.stage === st).map(a => { const ok = G("f_a_" + a.id).done; return `<li class="${ok?"done":""}"><input type="checkbox" id="af-${a.id}" data-aff="${a.id}" ${ok?"checked":""}><label for="af-${a.id}"><span>${esc(a.text)}</span></label></li>`; }).join("")}</ul>`).join("")}
    <p class="muted">Pum tự đăng nhập, xác minh và bấm gửi. Claude chỉ soạn sẵn nội dung.</p></section>`;
  html += `<section class="card"><h2 class="h-sec disp">Nhờ Claude soạn</h2><p class="muted">Bấm để chép yêu cầu, dán vào Claude.</p><div class="p-ai">${ai.map(([l, t]) => `<button class="btn ghost" type="button" data-copy="${P(t)}">${esc(l)}</button>`).join("")}</div></section>`;
  html += `<section class="card"><div class="sec-head"><h2 class="h-sec disp">Media kit</h2><button class="btn small ghost" type="button" data-copy="${P(kit)}">Chép</button></div><pre class="f-kit">${esc(kit)}</pre></section></div><aside class="p-side">` + nums;
  html += `<section class="card"><h2 class="h-sec disp">Nhãn hàng đã liên hệ</h2>
    <div class="f-pgrid"><label class="f">Tên<input id="in-bn" placeholder="Tên nhãn hàng / cửa hàng"></label>
    <label class="f">Nhóm<select id="in-bk">${F.brands.map(b => `<option>${esc(b)}</option>`).join("")}</select></label>
    <label class="f">Kênh liên hệ<input id="in-bc" placeholder="Email, Zalo, fanpage"></label></div>
    <button class="btn small rose" type="button" data-addb>Thêm</button>
    ${brands.length ? `<table class="f-tab"><thead><tr><th>Tên</th><th>Nhóm</th><th>Trạng thái</th><th></th></tr></thead><tbody>${brands.map(b => `<tr><td>${esc(b.name)}<br><small class="muted">${esc(b.ch||"")}</small></td><td>${esc(b.kind)}</td><td><select data-bst="${b.id}" aria-label="Trạng thái ${esc(b.name)}">${["Đã gửi","Đang trao đổi","Đồng ý","Từ chối"].map(s => `<option ${b.st===s?"selected":""}>${s}</option>`).join("")}</select></td><td><button class="linkish" type="button" data-delb="${b.id}">Xoá</button></td></tr>`).join("")}</tbody></table>` : `<p class="muted">Chưa có. Bắt đầu từ tuần 3 khi có số liệu 2 tuần.</p>`}</section></aside></div>`;
  return html;
}

/* ---------- THÊM (điện thoại) ---------- */
function vMore(){
  const n = defaultDay();
  const row = (href, icon, t, sub) => `<a class="m-row" href="${href}">${icon}<span><b>${t}</b><small>${sub}</small></span><i aria-hidden="true">›</i></a>`;
  return `<section class="p-head"><h1 class="disp t-pagetitle">Thêm</h1><p class="lead">${esc(F.series)} · ${esc(F.hashtag)}</p></section>
  <nav class="m-list card" aria-label="Các mục khác">
    ${row("#/tien-do", ROUTES.find(x => x.k === "tien-do").icon, "Tiến độ", "Cân nặng, vòng eo, biểu đồ")}
    ${row("#/mua-sam", ROUTES.find(x => x.k === "mua-sam").icon, "Mua sắm & review", "Đồ tuần này, giá, điểm, link affiliate")}
    ${row("#/tiep-thi", ROUTES.find(x => x.k === "tiep-thi").icon, "Tiếp thị", "Số liệu kênh, affiliate, nhãn hàng")}
    ${row(`dung.html#/san-xuat/${100 + n}`, ICON.film, "Quay & dựng", "Kịch bản từng cảnh, gửi AI dựng, bộ đăng bài")}
  </nav>
  <p class="muted f-mt">${esc(S.sync)}</p>`;
}

/* ---------- nghe giọng đọc mẫu (Hoài My) ---------- */
const VOICE = {a:null, cur:null};
const vclean = t => t.replace(/\([^)]*\)/g, " ").replace(/_{2,}/g, " … ").replace(/[“”"«»]/g, "").replace(/\s+/g, " ").trim();
async function vhash(t){ const b = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 16); }
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-say]"); if (!b) return;
  e.preventDefault();
  if (!VOICE.a){ VOICE.a = new Audio(); }
  const a = VOICE.a;
  if (VOICE.cur === b){ a.pause(); b.textContent = "▶ Nghe"; VOICE.cur = null; return; }
  if (VOICE.cur) VOICE.cur.textContent = "▶ Nghe";
  try{ a.src = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA"; a.play().catch(() => {}); }catch(_){}
  VOICE.cur = b; b.textContent = "■ Dừng";
  try{
    const r = await fetch(`audio/${await vhash(vclean(b.dataset.say))}.enc`); if (!r.ok) throw 0;
    const blob = new Blob([await window.PUMDECB(await r.arrayBuffer())], {type:"audio/mpeg"});
    if (VOICE.cur !== b) return;
    a.src = URL.createObjectURL(blob); a.onended = () => { b.textContent = "▶ Nghe"; VOICE.cur = null; };
    await a.play();
  }catch(err){ b.textContent = "▶ Nghe"; VOICE.cur = null; toast("Chưa có giọng đọc cho đoạn này"); }
});
/* ---------- gắn sự kiện ---------- */
function softProgress(n){
  const d = DAYOF(n), dn = G("f_d_" + n).done || {}, k = d.timeline.filter((t, i) => dn["t"+i]).length;
  const bar = document.querySelector(".t-prog .progress i"); if (bar) bar.style.width = Math.round(k/d.timeline.length*100) + "%";
  const tx = document.querySelector(".t-prog .small-t"); if (tx) tx.textContent = `Đã xong ${k}/${d.timeline.length} việc`;
  const b = document.querySelector(`.daypick [data-day="${n}"] i`); if (b) b.style.setProperty("--p", Math.round(k/d.timeline.length*100) + "%");
}
function copy(t){ (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Đã chép"), () => { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); try{ document.execCommand("copy"); toast("Đã chép"); }catch(e){ toast("Chưa chép được"); } a.remove(); }); }
const val = id => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
function bind(v, r){
  const n = curDay(r);
  v.querySelectorAll("[data-day]").forEach(b => b.onclick = () => { location.hash = `#/${DAY_ROUTES.includes(r.k) ? r.k : "hom-nay"}/${b.dataset.day}`; });
  const cur = v.querySelector('.daypick [aria-pressed="true"]'); if (cur){ const st = cur.parentElement; st.scrollLeft += cur.getBoundingClientRect().left - st.getBoundingClientRect().left - st.clientWidth / 2 + cur.offsetWidth / 2; }
  const tick = (key) => c => { const rec = G("f_d_" + n); const done = Object.assign({}, rec.done || {}); done[key(c)] = c.checked;
    const li = c.closest("li"); if (li) li.classList.toggle("done", c.checked);
    put("f_d_" + n, {done}, true).then(() => { if (c.dataset.tl != null){ softProgress(n); if (document.querySelector(".t-now")) render(true); } }); };
  v.querySelectorAll("[data-tl]").forEach(c => c.onchange = () => tick(x => "t" + x.dataset.tl)(c));
  v.querySelectorAll("[data-donenow]").forEach(b => b.onclick = () => { const i = b.dataset.donenow; const done = Object.assign({}, G("f_d_" + n).done || {}); done["t" + i] = true; put("f_d_" + n, {done}).then(() => toast("Xong một việc")); });
  v.querySelectorAll("[data-jump]").forEach(a => a.onclick = e => { e.preventDefault(); const li = document.getElementById("tli-" + a.dataset.jump); if (!li) return; const g = li.querySelector("details.f-guide"); if (g) g.open = true; li.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"}); });
  v.querySelectorAll("[data-wb]").forEach(c => c.onchange = () => tick(x => "w" + x.dataset.wb)(c));
  v.querySelectorAll("[data-ml]").forEach(c => c.onchange = () => tick(x => "m_" + x.dataset.ml)(c));
  v.querySelectorAll("[data-aff]").forEach(c => c.onchange = () => { const li = c.closest("li"); if (li) li.classList.toggle("done", c.checked); put("f_a_" + c.dataset.aff, {done:c.checked}, true); });
  v.querySelectorAll("[data-sh]").forEach(c => c.onchange = () => { const [w, id] = c.dataset.sh.split("|"); const done = Object.assign({}, G("f_sh_" + w).done || {}); done[id] = c.checked; const li = c.closest("li"); if (li) li.classList.toggle("done", c.checked); put("f_sh_" + w, {done}, true); });
  v.querySelectorAll("[data-sc]").forEach(c => c.onchange = () => { const shots = Object.assign({}, G("f_c_" + n).shots || {}); shots[c.dataset.sc] = c.checked; const li = c.closest("li"); if (li) li.classList.toggle("done", c.checked); put("f_c_" + n, {shots}, true); });
  v.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => copy(b.dataset.copy));
  v.querySelectorAll("[data-savem]").forEach(b => b.onclick = () => {
    const o = {}; ["w","eo","hong","dui","nl","ngu"].forEach(k => { const x = val("m-" + k).replace(",", "."); if (x !== "") o[k] = Number(x); });
    o.note = val("m-note");
    if (o.w && (o.w < 35 || o.w > 120)){ toast("Số cân có vẻ chưa đúng, kiểm tra lại nha."); return; }
    put("f_m_" + b.dataset.savem, o).then(() => toast("Đã lưu số đo"));
  });
  v.querySelectorAll("[data-delm]").forEach(b => b.onclick = () => { if (confirm("Xoá số đo ngày này?")) drop("f_m_" + b.dataset.delm); });
  v.querySelectorAll("[data-savelog]").forEach(b => b.onclick = () => put("f_d_" + n, {wlog: val("in-wlog")}).then(() => toast("Đã lưu")));
  v.querySelectorAll("[data-swsave]").forEach(b => b.onclick = () => {
    const slot = b.dataset.swsave, rk = val("sw-r-" + slot), nm = val("sw-n-" + slot).trim();
    let o;
    if (rk && F.recipes[rk]) o = {mode:"r", code:rk, name:F.recipes[rk].name, kcal:F.recipes[rk].kcal, p:F.recipes[rk].p, place:val("sw-w-" + slot), note:val("sw-t-" + slot)};
    else if (nm){ const k = Number(val("sw-k-" + slot).replace(",", ".")), pp = Number(val("sw-p-" + slot).replace(",", ".")) || 0; if (!k || k < 50 || k > 2500){ toast("Nhập kcal ước tính, khoảng 50 đến 2.500."); return; } o = {mode:"e", name:nm, kcal:Math.round(k), p:Math.round(pp), place:val("sw-w-" + slot), note:val("sw-t-" + slot)}; }
    else { toast("Chọn một món hoặc nhập tên món ăn ngoài."); return; }
    o.at = new Date().toISOString();
    const swap = Object.assign({}, G("f_d_" + n).swap || {}); swap[slot] = o;
    put("f_d_" + n, {swap}).then(() => toast("Đã đổi món, số của ngày tự cập nhật"));
  });
  v.querySelectorAll("[data-swundo]").forEach(b => b.onclick = () => { const swap = Object.assign({}, G("f_d_" + n).swap || {}); delete swap[b.dataset.swundo]; put("f_d_" + n, {swap}).then(() => toast("Đã về món trong kế hoạch")); });
  v.querySelectorAll("[data-saveflog]").forEach(b => b.onclick = () => put("f_d_" + n, {flog: val("in-flog")}).then(() => toast("Đã lưu")));
  v.querySelectorAll("[data-savec]").forEach(b => b.onclick = () => { const tk = {}; DAYOF(n).tiktok.forEach((t, i) => { tk[i] = val("in-tk" + i); }); put("f_c_" + n, {drive: val("in-drive"), yt: val("in-yt"), tk}).then(() => toast("Đã lưu")); });
  ["in-yt"].concat(DAYOF(n).tiktok.map((t, i) => "in-tk" + i)).forEach(id => { const el = document.getElementById(id); if (el) el.onchange = () => { const tk = Object.assign({}, G("f_c_" + n).tk || {}); DAYOF(n).tiktok.forEach((t, i) => { tk[i] = val("in-tk" + i); }); put("f_c_" + n, {yt: val("in-yt"), tk}, true).then(() => toast("Đã lưu link")); }; });
  v.querySelectorAll("[data-savep]").forEach(b => b.onclick = () => { const id = b.dataset.savep; put("f_p_" + id, {st: val("in-st-"+id), price: Number(val("in-pr-"+id)) || "", where: val("in-wh-"+id), score: val("in-sc-"+id), note: val("in-nt-"+id), shopee: val("in-sp-"+id), tiktok: val("in-tt-"+id)}).then(() => toast("Đã lưu")); });
  v.querySelectorAll("[data-pst]").forEach(s => s.onchange = () => put("f_p_" + s.dataset.pst, {st: s.value}, true).then(() => toast("Đã đổi trạng thái")));
  v.querySelectorAll("[data-savefl]").forEach(b => b.onclick = () => put("f_fl", {tt: Number(val("in-fl-tt"))||0, yt: Number(val("in-fl-yt"))||0, sv: Number(val("in-fl-sv"))||0}).then(() => toast("Đã lưu")));
  v.querySelectorAll("[data-addb]").forEach(b => b.onclick = () => { const name = val("in-bn"); if (!name){ toast("Nhập tên trước nha."); return; } put("f_b_" + Date.now().toString(36), {name, kind: val("in-bk"), ch: val("in-bc"), st:"Đã gửi", at: Date.now()}); });
  v.querySelectorAll("[data-bst]").forEach(s => s.onchange = () => put(s.dataset.bst, {st: s.value}));
  v.querySelectorAll("[data-delb]").forEach(b => b.onclick = () => { if (confirm("Xoá nhãn hàng này?")) drop(b.dataset.delb); });
}

boot();
setTimeout(greetSheet, 900);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(greetSheet, 600); });
