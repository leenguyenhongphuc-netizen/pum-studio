(function(){
"use strict";
const D = window.LAM, P = D.P;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const AX = "xyz";
const DIRN = {"x-":"TRÁI","x+":"PHẢI","y-":"TRƯỚC","y+":"SAU","z-":"DƯỚI","z+":"TRÊN"};
const SC = {
  CF:{n:"Vít Confirmat 7×50",c:"#C62F28",bit:"mũi khoan bậc 5/7",len:50},
  W40:{n:"Vít gỗ 4×40 đầu chìm",c:"#D97706",bit:"mũi Ø3 + mũi loe",len:40},
  W30:{n:"Vít gỗ 4×30 đầu chìm",c:"#1D5FBF",bit:"mũi Ø3 + mũi loe",len:30},
  B25:{n:"Vít gỗ 3,5×25 đầu chìm",c:"#0F766E",bit:"mũi Ø2,5 + mũi loe",len:25},
  W50:{n:"Vít gỗ 4×50 đầu chìm",c:"#7C3AED",bit:"mũi Ø3 + mũi loe",len:50},
  KE:{n:"Ke góc thép L 40×40 + 4 vít 3,5×16",c:"#4B5563",bit:"mũi Ø2,5",len:16}
};

/* ---------- lưu tiến độ ---------- */
const LS = { get(k, d){ try{ const v = localStorage.getItem("nha:"+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
             set(k, v){ try{ localStorage.setItem("nha:"+k, JSON.stringify(v)); }catch(e){} } };
const S = {st: LS.get("st", {done:{}, mode:"tu"}), db:null};
function save(){
  LS.set("st", S.st);
  if (S.db) S.db.doc("prep/n_tiendo").set(S.st).catch(() => { $("#sync").textContent = "Chưa lưu lên mạng"; });
}
async function bootDb(){
  if (!window.claude || !window.claude.use){ $("#sync").textContent = "Lưu trên máy này"; return; }
  const db = await window.claude.use("db"); if (!db){ $("#sync").textContent = "Lưu trên máy này"; return; }
  S.db = db;
  db.collection("prep").onSnapshot(snap => {
    const d = snap.docs.find(x => x.id === "n_tiendo");
    if (d){ const v = d.data(); if (JSON.stringify(v) !== JSON.stringify(S.st)){ S.st = Object.assign({done:{}, mode:"tu"}, v); LS.set("st", S.st); render(true); } }
    $("#sync").textContent = "Đã đồng bộ";
  }, () => { $("#sync").textContent = "Đang dùng bản trên máy"; });
}
const done = id => !!S.st.done[id];

/* ---------- tiện ích hình ---------- */
const box = p => P[p].box;
const size = (p, i) => box(p)[2*i+1] - box(p)[2*i];
const thin = p => [0,1,2].reduce((a, i) => size(p, i) < size(p, a) ? i : a, 0);
const mm = v => Math.round(v);
const svg = (vb, body, label) => `<svg viewBox="${vb}" role="img" aria-label="${esc(label || "Hình hướng dẫn")}" font-family="Nunito,system-ui,sans-serif" font-weight="800">${body}</svg>`;
const fig = (s, cap) => `<figure class="fig">${s}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
const T = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" font-size="${o.s||14}" text-anchor="${o.a||"middle"}" fill="${o.c||"#3A2A20"}"${o.r?` transform="rotate(${o.r} ${x} ${y})"`:""} paint-order="stroke" stroke="#fff" stroke-width="${o.h==null?3:o.h}">${esc(t)}</text>`; };
const R = (x, y, w, h, o) => { o = o || {}; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx||0}" fill="${o.f||"#EBD9B4"}" stroke="${o.s||"#4A3428"}" stroke-width="${o.w==null?1.5:o.w}"${o.d?` stroke-dasharray="${o.d}"`:""}/>`; };
const L = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||"#4A3428"}" stroke-width="${o.w||1.5}"${o.d?` stroke-dasharray="${o.d}"`:""}/>`; };
const arrow = (x1, y1, x2, y2, c) => { c = c || "#B3261E"; const a = Math.atan2(y2-y1, x2-x1), h = 9; return L(x1,y1,x2,y2,{c,w:3}) + `<path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`; };

/* ---------- hình 2D một mặt tấm ---------- */
const FACES = { "z1":[[1,0,0],[0,1,0]], "z0":[[-1,0,0],[0,1,0]], "x0":[[0,-1,0],[0,0,1]], "x1":[[0,1,0],[0,0,1]], "y0":[[1,0,0],[0,0,1]], "y1":[[-1,0,0],[0,0,1]] };
const FNAME = {z1:"mặt TRÊN", z0:"mặt DƯỚI", x0:"mặt bên TRÁI", x1:"mặt bên PHẢI", y0:"mặt TRƯỚC", y1:"mặt SAU"};
const faceKey = s => AX[s.ax] + (s.d < 0 ? 1 : 0);
const dname = v => { const i = v.findIndex(c => c); return AX[i] + (v[i] > 0 ? "+" : "-"); };
function frame(p, fk){
  let [r, u] = FACES[fk]; const b = box(p);
  const ext = v => { const i = v.findIndex(c => c); return size(p, i); };
  if (ext(r) > ext(u) * 1.25){ [r, u] = [u, r.map(c => -c)]; }           // tấm nằm ngang thì xoay cho vừa màn hình dọc
  const W = ext(r), H = ext(u);
  const coord = (q, v) => { const i = v.findIndex(c => c); return v[i] > 0 ? q[i] - b[2*i] : b[2*i+1] - q[i]; };
  return {r, u, W, H, uv: q => [coord(q, r), coord(q, u)], edge:{right:dname(r), left:dname(r.map(c => -c)), top:dname(u), bottom:dname(u.map(c => -c))}};
}
/* pts: [{pos,t,n}], opt: {sel, targets:[mã], holes, banding, label} */
function faceSvg(p, fk, pts, opt){
  opt = opt || {};
  const f = frame(p, fk), ratio = f.H / f.W;
  const w = 300, h = Math.max(150, Math.min(540, w * ratio));
  const kx = w / f.W, ky = h / f.H, ox = 52, oy = 40;
  const X = a => ox + a * kx, Y = b => oy + h - b * ky;
  let g = P[p].outline ? `<polygon points="${P[p].outline.map(f.uv).map(a => X(a[0]) + "," + Y(a[1])).join(" ")}" fill="#F3E6C8" stroke="#4A3428" stroke-width="2"/>` : R(ox, oy, w, h, {f:"#F3E6C8", w:2});
  (opt.targets || []).forEach(t => {
    const b = box(t), c = [[b[0],b[2],b[4]],[b[1],b[3],b[5]]].map(f.uv);
    const x0 = Math.max(0, Math.min(c[0][0], c[1][0])), x1 = Math.min(f.W, Math.max(c[0][0], c[1][0]));
    const y0 = Math.max(0, Math.min(c[0][1], c[1][1])), y1 = Math.min(f.H, Math.max(c[0][1], c[1][1]));
    if (x1 > x0 && y1 > y0) g += R(X(x0), Y(y1), (x1-x0)*kx, (y1-y0)*ky, {f:"rgba(141,185,240,.35)", s:"#1D5FBF", w:1, d:"4 3"});
  });
  (P[p].holes || []).forEach(hl => {
    const q = hl.poly.map(f.uv);
    g += `<polygon points="${q.map(a => X(a[0]) + "," + Y(a[1])).join(" ")}" fill="#fff" stroke="#4A3428" stroke-width="2"/>`;
    const cx = q.reduce((a, b) => a + b[0], 0) / q.length, cy = q.reduce((a, b) => a + b[1], 0) / q.length;
    if (hl.w > 40) g += T(X(cx), Y(cy), "khoét", {s:12});
  });
  if (opt.banding) P[p].ed.forEach(e => {
    const side = Object.keys(f.edge).find(k => f.edge[k] === e); if (!side) return;
    const c = {left:[ox,oy,ox,oy+h], right:[ox+w,oy,ox+w,oy+h], top:[ox,oy,ox+w,oy], bottom:[ox,oy+h,ox+w,oy+h]}[side];
    g += L(c[0], c[1], c[2], c[3], {c:"#C62F28", w:7});
  });
  g += T(ox + w/2, 16, "mép " + DIRN[f.edge.top], {s:15}) + T(ox + w/2, oy + h + 20, "mép " + DIRN[f.edge.bottom], {s:15})
     + T(16, oy + h/2, "mép " + DIRN[f.edge.left], {s:15, r:-90}) + T(ox + w + 24, oy + h/2, "mép " + DIRN[f.edge.right], {s:15, r:90});
  g += T(ox + w/2, 31, mm(f.W) + " mm", {s:12, c:"#75645A"}) + T(36, oy + h/2, mm(f.H) + " mm", {s:12, c:"#75645A", r:-90});
  const sel = opt.sel;
  if (sel != null && pts[sel]){
    const [a, b] = f.uv(pts[sel].pos), px = X(a), py = Y(b);
    const ex = a <= f.W/2 ? ox : ox + w, ey = b <= f.H/2 ? oy + h : oy;
    g += L(ex, py, px, py, {c:"#B3261E", w:2, d:"5 3"}) + L(px, ey, px, py, {c:"#B3261E", w:2, d:"5 3"});
    g += T((ex+px)/2, py + (py - oy < 40 ? 26 : -14), mm(Math.min(a, f.W - a)) + "", {s:14, c:"#B3261E"}) + T(px + (a <= f.W/2 ? 24 : -24), (ey+py)/2 + 5, mm(Math.min(b, f.H - b)) + "", {s:14, c:"#B3261E"});
  }
  pts.forEach((q, i) => {
    const [a, b] = f.uv(q.pos), on = i === sel;
    g += `<g data-pt="${i}" style="cursor:pointer"><circle cx="${X(a)}" cy="${Y(b)}" r="${on?11:9}" fill="${SC[q.t].c}" stroke="#fff" stroke-width="${on?3:1.5}"/><text x="${X(a)}" y="${Y(b)+3.8}" font-size="11" text-anchor="middle" fill="#fff">${i+1}</text></g>`;
  });
  return svg(`0 0 ${w + ox + 44} ${h + oy + 30}`, g, `Mặt tấm ${p} và các điểm khoan`);
}
function ptText(p, fk, q){
  const f = frame(p, fk), [a, b] = f.uv(q.pos);
  const h = a <= f.W/2 ? [f.edge.left, a] : [f.edge.right, f.W - a];
  const v = b <= f.H/2 ? [f.edge.bottom, b] : [f.edge.top, f.H - b];
  const one = e => e[1] < -.5 ? `ngoài mép ${DIRN[e[0]]} <b>${mm(-e[1])}</b> mm (khoan vào cạnh trước của vách bên)` : `cách mép ${DIRN[e[0]]} <b>${mm(e[1])}</b> mm`;
  return one(h) + " · " + one(v);
}
function ptList(p, fk, pts, key, sel){
  return `<ol class="pts">${pts.map((q, i) => `<li><button data-sel="${key}:${i}" aria-pressed="${i === sel}"><span class="n" style="background:${SC[q.t].c}">${i+1}</span><span class="m">${q.t === "KE" ? ptText(p, fk, q).split(" · ")[0] + " · góc ke sát mặt bục" : ptText(p, fk, q)}</span></button></li>`).join("")}</ol>`;
}

/* ---------- mô hình 3D ---------- */
const STAGE_PARTS = D.stages.map(s => s.parts);
const stageOf = p => STAGE_PARTS.findIndex(a => a.includes(p));
const three = {ok:false};
function init3d(){
  const T3 = window.THREE;
  try{
    const r = new T3.WebGLRenderer({antialias:true, alpha:true});
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    const cam = new T3.PerspectiveCamera(28, 1, 10, 30000); cam.up.set(0, 0, 1);
    const ctr = new T3.OrbitControls(cam, r.domElement);
    ctr.enablePan = true; ctr.zoomSpeed = .8;
    ctr.addEventListener("change", () => draw3d());
    Object.assign(three, {ok:true, r, cam, ctr, scene:null});
  }catch(e){ console.warn(e); }
}
function draw3d(){ if (three.scene) three.r.render(three.scene, three.cam); }
function partGeo(p){
  const T3 = window.THREE, b = box(p);
  if (P[p].solid){
    const sd = P[p].solid, q = sd.poly.map(a => new T3.Vector3(...a)), off = new T3.Vector3(...sd.off);
    const u = q[1].clone().sub(q[0]).normalize(), n = off.clone().normalize(), v = n.clone().cross(u);
    const s = new T3.Shape(); q.forEach((a, k) => { const d = a.clone().sub(q[0]); k ? s.lineTo(d.dot(u), d.dot(v)) : s.moveTo(0, 0); }); s.closePath();
    const g = new T3.ExtrudeGeometry(s, {depth:off.length(), bevelEnabled:false});
    g.applyMatrix4(new T3.Matrix4().makeBasis(u, v, n).setPosition(q[0])); return g;
  }
  const t = thin(p), holes = P[p].holes;
  if (!holes.length && !P[p].outline){ const g = new T3.BoxGeometry(size(p,0), size(p,1), size(p,2)); g.translate((b[0]+b[1])/2, (b[2]+b[3])/2, (b[4]+b[5])/2); return g; }
  const [i, j] = [0,1,2].filter(k => k !== t);
  const s = new T3.Shape(), ol = P[p].outline || [[b[0],b[2],b[4]],[b[1],b[3],b[4]],[b[1],b[3],b[5]],[b[0],b[2],b[5]]].map(a => { const r = a.slice(); if (t === 0) r[0] = b[0]; return r; });
  if (P[p].outline) ol.forEach((a, n) => n ? s.lineTo(a[i], a[j]) : s.moveTo(a[i], a[j])); else { s.moveTo(b[2*i], b[2*j]); s.lineTo(b[2*i+1], b[2*j]); s.lineTo(b[2*i+1], b[2*j+1]); s.lineTo(b[2*i], b[2*j+1]); } s.closePath();
  holes.forEach(h => { const path = new T3.Path(); h.poly.forEach((q, n) => n ? path.lineTo(q[i], q[j]) : path.moveTo(q[i], q[j])); path.closePath(); s.holes.push(path); });
  const g = new T3.ExtrudeGeometry(s, {depth:size(p,t), bevelEnabled:false});
  const e = [[0,0,0],[0,0,0],[0,0,0]]; e[i][0] = 1; e[j][1] = 1; e[t][2] = 1; const o = [0,0,0]; o[t] = b[2*t];
  const m = new T3.Matrix4().set(e[0][0],e[0][1],e[0][2],o[0], e[1][0],e[1][1],e[1][2],o[1], e[2][0],e[2][1],e[2][2],o[2], 0,0,0,1);
  g.applyMatrix4(m); return g;
}
function label(text, color, scale){
  const T3 = window.THREE, c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  const wide = text.length > 2; if (wide) c.width = 256;
  g.fillStyle = color; g.beginPath();
  if (wide){ g.rect(4, 28, 248, 72); } else g.arc(64, 64, 56, 0, 7);
  g.fill(); g.fillStyle = "#fff"; g.font = "900 58px Nunito,system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, c.width/2, 68);
  const sp = new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(c), depthTest:false, sizeAttenuation:true}));
  sp.scale.set(scale * c.width/128, scale, 1); sp.renderOrder = 10; return sp;
}
function disposeScene(s){ s.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); }
/* cfg: {parts:[mã đã lắp], hot:[mã mới], host:mã bắt vít xuyên qua, screws:[], dir:[x,y,z], names:bool} */
function show3d(el, cfg){
  if (!three.ok){ el.innerHTML = `<p class="small muted" style="padding:20px">Máy này không mở được mô hình 3D. Xem hình phẳng bên dưới.</p>`; return; }
  if (three.scene) disposeScene(three.scene);
  const T3 = window.THREE, scene = new T3.Scene();
  scene.add(new T3.HemisphereLight(0xffffff, 0xb9a893, .95));
  const dl = new T3.DirectionalLight(0xffffff, .45); dl.position.set(-1500, -2500, 3000); scene.add(dl);
  const xray = !!cfg.host, hot = cfg.hot || [];
  const bb = new T3.Box3();
  cfg.parts.concat(hot.filter(p => !cfg.parts.includes(p))).forEach(p => {
    const isHot = hot.includes(p), isHost = p === cfg.host;
    const color = cfg.paint ? (p[0] === "R" ? 0x5A4033 : p === "SG" ? 0xF5B69E : 0xF6EEDC) : isHost ? 0x8DB9F0 : isHot ? 0xF09A78 : 0xE3CFA3;
    const op = !xray ? (isHot || !hot.length ? 1 : .92) : isHot ? 1 : isHost ? .3 : .13;
    const g = partGeo(p), mesh = new T3.Mesh(g, new T3.MeshLambertMaterial({color, transparent:op < 1, opacity:op, depthWrite:op > .5, side:T3.DoubleSide}));
    scene.add(mesh);
    const ln = new T3.LineSegments(new T3.EdgesGeometry(g, 30), new T3.LineBasicMaterial({color:0x4A3428, transparent:true, opacity: xray && !isHot && !isHost ? .25 : .75}));
    scene.add(ln);
    g.computeBoundingBox(); if (!xray || isHot || isHost) bb.union(g.boundingBox);
    if (cfg.names && isHot){ const c = g.boundingBox.getCenter(new T3.Vector3()); const s = label(p, "#4A3428", 70); s.position.copy(c); scene.add(s); }
  });
  (cfg.screws || []).forEach((q, n) => {
    const col = new T3.Color(SC[q.t].c), dir = q.dir ? q.dir.slice() : [0,0,0]; if (!q.dir) dir[q.ax] = q.d;
    const v = new T3.Vector3(...dir), p0 = new T3.Vector3(...q.pos);
    const mat = new T3.MeshBasicMaterial({color:col, depthTest:false});
    const shaft = new T3.Mesh(new T3.CylinderGeometry(4, 4, 80, 8), mat);
    shaft.position.copy(p0).addScaledVector(v, -62);
    const tip = new T3.Mesh(new T3.ConeGeometry(11, 26, 10), mat); tip.position.copy(p0).addScaledVector(v, -13);
    [shaft, tip].forEach(m => { m.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0), v); m.renderOrder = 8; scene.add(m); });
    const s = label(String(n+1), SC[q.t].c, 52); s.position.copy(p0).addScaledVector(v, -118); scene.add(s); bb.expandByPoint(s.position);
    q._lbl = s;
  });
  const c = bb.getCenter(new T3.Vector3()), rad = bb.getSize(new T3.Vector3()).length() / 2;
  const dir = new T3.Vector3(...(cfg.dir || [-.55, -1, .45])).normalize();
  const w = el.clientWidth || 360, h = el.clientHeight || 380;
  three.r.setSize(w, h, false); three.cam.aspect = w / h; three.cam.updateProjectionMatrix();
  const dist = rad / Math.sin(three.cam.fov * Math.PI / 360) * (w < h ? h / w : 1) * 1.06;
  const reset = () => { three.cam.position.copy(c).addScaledVector(dir, dist); three.ctr.target.copy(c); three.ctr.update(); draw3d(); };
  three.scene = scene;
  el.innerHTML = ""; el.appendChild(three.r.domElement);
  el.insertAdjacentHTML("beforeend", `<span class="hint">Kéo để xoay · chụm để phóng to</span><button class="btn alt sm rst" type="button">Góc đầu</button>`);
  el.querySelector(".rst").onclick = reset;
  reset();
}
const viewDir = (s) => { if (s.dir) return [-s.dir[0]*1.2 - .2, -.8, -s.dir[2]*1.2]; const n = [0,0,0]; n[s.ax] = -s.d;
  const base = [-.45, -.75, .42]; if (s.ax === 0) base[0] = 0; if (s.ax === 1){ base[1] = 0; base[0] = -.5; } if (s.ax === 2) base[2] = 0;
  return n.map((c, i) => c * 1.25 + base[i]); };

/* ---------- hình cắt ngang mối vít ---------- */
function joint(t, a){
  if (t === "KE"){
    let g = R(40, 20, 40, 190, {f:"#F8C9B5"}) + R(80, 170, 240, 40, {f:"#CFE0F8"}) + `<path d="M84 60 V166 H190" fill="none" stroke="#4B5563" stroke-width="7" stroke-linejoin="round"/>`;
    g += [[84,85],[84,135]].map(([x,y]) => arrow(x + 70, y, x + 4, y, "#4B5563")).join("") + [[120,166],[165,166]].map(([x,y]) => arrow(x, y - 70, x, y - 4, "#4B5563")).join("");
    g += T(46, 14, "vách", {a:"start", s:13}) + T(200, 196, "mặt bục P", {s:13}) + T(200, 70, "4 vít 3,5×16", {a:"start", s:13, c:"#4B5563"});
    return svg("0 0 330 230", g, "Ke góc ở chân vách");
  }
  const k = 4.2, A = a * k, B = (a === 9 ? 17 : 17) * k, sl = SC[t].len * k, cx = 150, top = 52;
  let g = R(30, top, 240, A, {f:"#CFE0F8"}) + R(cx - B/2, top + A, B, sl - A + 30, {f:"#F8C9B5"});
  g += T(36, top + A/2 + 5, `tấm A dày ${a} mm`, {a:"start", s:13}) + T(cx + B/2 + 8, top + A + 40, "cạnh tấm B", {a:"start", s:13});
  const hw = t === "CF" ? 7*k/2 : 4*k/2;
  g += `<path d="M${cx - hw*1.7} ${top} L${cx + hw*1.7} ${top} L${cx + hw*.7} ${top + hw*1.4} L${cx + hw*.7} ${top + sl - 14} L${cx} ${top + sl} L${cx - hw*.7} ${top + sl - 14} L${cx - hw*.7} ${top + hw*1.4}Z" fill="${SC[t].c}"/>`;
  for (let y = top + A + 12; y < top + sl - 16; y += 11) g += L(cx - hw*1.2, y + 4, cx + hw*1.2, y - 2, {c:SC[t].c, w:2.5});
  g += arrow(cx, 8, cx, top - 6) + T(cx + 10, 24, "khoan + vặn THẲNG", {a:"start", s:13, c:"#B3261E"});
  g += L(284, top, 284, top + sl) + L(278, top, 290, top) + L(278, top + sl, 290, top + sl) + T(296, top + sl/2, `sâu ${SC[t].len} mm`, {r:90, s:13});
  return svg(`0 0 320 ${top + sl + 44}`, g, "Mặt cắt mối vít");
}
const HOW = {
  CF:["Quấn băng keo trên mũi khoan bậc làm dấu ở <b>52 mm</b> (hoặc chỉnh vòng chặn).","Khoan thẳng góc qua tấm A vào cạnh tấm B, đến đúng dấu thì dừng, rút ra thổi sạch mùn.","Lắp bit lục giác (đi theo túi vít), vặn chậm. Đầu vít <b>vừa phẳng mặt gỗ là dừng</b>, siết thêm sẽ tuột ren."],
  W40:["Khoan mồi bằng mũi Ø3, sâu khoảng <b>38 mm</b>, thật thẳng vì sát mép ván.","Khoét loe miệng lỗ cho đầu vít chìm.","Vặn vít 4×40 số thấp, đầu vít phẳng mặt thì dừng."],
  W30:["Khoan mồi Ø3 sâu khoảng <b>28 mm</b>.","Khoét loe miệng lỗ.","Vặn vít 4×30, đầu vít phẳng mặt thì dừng."],
  B25:["Khoan mồi Ø2,5 xuyên tấm hậu 9 mm vào mép tấm bên trong.","Khoét loe thật nông (hậu mỏng).","Vặn vít 3,5×25. Đầu vít phẳng mặt là dừng."],
  W50:["Khoan mồi Ø3 <b>vuông góc với mặt mái</b>, sâu khoảng 45 mm. Mũi khoan đi dọc giữa cạnh vách, nhờ người nhìn ở đầu hồi để mũi không lệch ra mặt vách.","Khoét loe miệng lỗ.","Vặn vít 4×50, đầu vít phẳng mặt mái thì dừng."],
  KE:["Đặt ke vào góc giữa vách và mặt bục, áp sát cả 2 mặt, tại điểm đánh dấu.","Chấm bút qua 4 lỗ ke, khoan mồi Ø2,5 sâu khoảng 12 mm (quấn băng keo làm dấu).","Vặn 2 vít vào bục trước, rồi 2 vít vào vách. Đầu vít phải chìm hết trong lỗ ke."],
  BL:["Đặt bản lề lên đúng vị trí, chấm bút qua lỗ để so với điểm đã đo.","Khoan mồi Ø2,5, sâu khoảng 12 mm (quấn băng keo làm dấu).","Vặn vít 3,5×16 bằng tay hoặc máy ở lực nhỏ nhất."]
};
const olist = a => `<ol class="do">${a.map(x => `<li>${x}</li>`).join("")}</ol>`;

/* ---------- bài tập tay ---------- */
const saw = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="0" r="34" fill="#cfd4d8" stroke="#4A3428" stroke-width="1.5"/>${[...Array(16)].map((_, i) => { const a = i*Math.PI/8; return `<path d="M${34*Math.cos(a)} ${34*Math.sin(a)} L${42*Math.cos(a+.12)} ${42*Math.sin(a+.12)} L${34*Math.cos(a+.3)} ${34*Math.sin(a+.3)}Z" fill="#8c949a"/>`; }).join("")}<circle r="6" fill="#4A3428"/></g>`;
const LESSONS = [
 {id:"do", t:"Đo và kẻ vạch", why:"Sai 3 mm ở đây thì cuối cùng cửa không khít.",
  pic:() => svg("0 0 340 200", R(20,70,300,100) + R(20,40,250,22,{f:"#F6D34C"}) + [...Array(25)].map((_,i)=>L(20+i*10,40,20+i*10,i%5?48:54)).join("") + R(12,36,10,34,{f:"#9aa0a6"}) + L(200,70,200,170,{c:"#B3261E",w:2}) + `<path d="M192 78 L200 92 L208 78" fill="none" stroke="#B3261E" stroke-width="2.5"/>` + T(30,28,"móc thước ôm sát mép ván",{a:"start",s:13}) + T(208,132,"vạch cần cưa",{a:"start",c:"#B3261E"}) + T(115,150,"PHẦN GIỮ",{s:14}) + T(260,162,"phần bỏ",{s:13,c:"#75645A"}), "Cách đo"),
  steps:["Móc đầu thước vào mép ván cho khít, kéo thước <b>song song</b> với cạnh bên.","Đánh dấu chữ <b>V</b>, mũi nhọn chỉ đúng số đo. Làm ở <b>2 đầu</b> tấm ván.","Áp thước thẳng qua 2 mũi V, kẻ một đường mảnh.","Gạch chéo phía <b>phần bỏ</b> để lúc cưa không nhầm bên.","Đo lại lần 2. Đúng mới cưa."]},
 {id:"kep", t:"Kê và kẹp ván", why:"Ván xê dịch là cưa lệch và dễ bị giật máy.",
  pic:() => svg("0 0 340 190", [40,120,200,280].map(x=>R(x-12,120,24,30,{f:"#B98A5A"})).join("") + R(14,100,312,20) + R(14,86,312,14,{f:"#c7cdd2"}) + [[22,0],[318,1]].map(([x])=>`<path d="M${x} 70 v62 M${x} 74 h${x<100?26:-26} M${x} 130 h${x<100?26:-26}" fill="none" stroke="#C62F28" stroke-width="6"/>`).join("") + T(170,78,"thước dẫn (thanh nhôm thẳng)",{s:13}) + T(170,172,"3–4 thanh gỗ kê dưới ván",{s:13}) + T(40,56,"kẹp chữ F",{s:13,c:"#C62F28"}), "Kê và kẹp"),
  steps:["Đặt 3–4 thanh gỗ xuống nền phẳng, rồi đặt ván lên. Lưỡi cưa cần khoảng trống bên dưới.","Kê sao cho <b>cả 2 nửa</b> sau khi cưa đều có chỗ đỡ, không nửa nào rơi.","Kẹp thước dẫn ở <b>2 đầu</b>. Lắc thử, thước không được nhúc nhích.","Dây điện vắt ra phía sau lưng, không nằm trên đường cưa."]},
 {id:"cua", t:"Cưa thẳng bằng cưa đĩa", why:"Đây là máy nguy hiểm nhất. Tập trên ván vụn đến khi quen mới cắt ván thật.",
  warn:"Đeo kính và khẩu trang. Không đeo găng vải, không mặc tay áo rộng. Không bao giờ đưa tay xuống dưới ván khi máy chạy. Chưa từng dùng thì nhờ người biết dùng đứng cạnh lần đầu, hoặc chọn cách nhờ xưởng cắt.",
  pic:() => svg("0 0 340 230", R(14,120,312,26) + saw(120,112) + R(70,108,150,12,{f:"#5b6570"}) + `<path d="M92 108 q8 -58 62 -52 l38 6 q16 4 10 20 l-10 26Z" fill="#2f6fb0" stroke="#4A3428"/>` + R(112,40,60,14,{f:"#333",rx:7}) + arrow(236,90,306,90) + T(270,78,"đẩy tới",{c:"#B3261E"}) + L(150,154,178,158) + T(184,162,"lưỡi ló dưới ván 3 mm",{a:"start",s:12}) + T(20,176,"Chỉnh độ sâu: ván 17 mm → lưỡi sâu 20 mm",{a:"start",s:14}) + T(20,198,"ván 9 mm → lưỡi sâu 12 mm",{a:"start",s:14}), "Cưa đĩa nhìn từ bên")
    + svg("0 0 340 190", R(14,30,312,140) + L(14,118,326,118,{c:"#B3261E",w:3}) + R(14,52,312,16,{f:"#c7cdd2"}) + R(130,68,90,70,{f:"rgba(47,111,176,.65)"}) + L(150,118,200,118,{c:"#333",w:6}) + L(240,68,240,118) + L(234,68,246,68) + L(234,118,246,118) + T(250,98,"A",{a:"start",s:20,c:"#B3261E"}) + T(20,24,"nhìn từ trên: thước dẫn cách vạch đúng A",{a:"start",s:13}) + T(20,136,"vạch cưa",{a:"start",c:"#B3261E",s:13}) + T(20,162,"phần bỏ",{a:"start",c:"#75645A",s:13}), "Đặt thước dẫn"),
  steps:["<b>Rút điện.</b> Chỉnh lưỡi ló dưới ván khoảng 3 mm.","<b>Đo số A một lần duy nhất:</b> khoảng cách từ cạnh đế máy (cạnh sẽ tựa vào thước) đến răng cưa phía bên phần bỏ. Ghi số A lên máy.","Kẹp thước dẫn cách vạch đúng A, về phía <b>phần giữ</b>. Như vậy mạch cưa (rộng khoảng 3–4 mm) ăn vào phần bỏ.","Mặt đẹp của ván úp xuống.","Đặt đế lên ván, lưỡi <b>chưa chạm</b> gỗ. Cầm 2 tay, đứng lệch sang một bên, không đứng ngay sau máy.","Bóp cò, chờ lưỡi quay hết tốc độ, đẩy đều, đế luôn áp sát thước. <b>Không kéo giật lùi.</b>","Máy kẹt hoặc kêu lạ: thả cò, đợi lưỡi dừng hẳn mới nhấc.","Cưa xong thả cò, đợi lưỡi dừng, hộp che lưỡi đóng lại mới đặt máy xuống."]},
 {id:"long", t:"Khoét lỗ tròn bằng cưa lọng", why:"Dùng cho cửa vòm, cửa sổ, lỗ chui của mèo.",
  pic:() => svg("0 0 340 230", R(40,20,260,190) + `<circle cx="170" cy="115" r="72" fill="none" stroke="#B3261E" stroke-width="3"/>` + L(170,115,242,115,{d:"5 4"}) + `<circle cx="170" cy="115" r="4" fill="#4A3428"/>` + `<circle cx="170" cy="62" r="11" fill="#fff" stroke="#4A3428" stroke-width="2"/>` + arrow(190,62,222,76) + T(206,106,"bán kính",{s:13}) + T(170,40,"1. khoan lỗ mồi Ø10 TRONG phần bỏ",{s:13}) + T(170,156,"2. đưa lưỡi vào, cưa men vạch",{s:13}), "Khoét lỗ"),
  steps:["Chấm tâm đúng số đo ở tờ của tấm. Cắm đinh ở tâm, buộc dây dài bằng bán kính vào bút chì, quay một vòng.","Khoan 1 lỗ Ø10 nằm <b>bên trong</b> vòng, sát vạch.","Kê ván sao cho dưới đường cưa không có bàn, không có chân.","Luồn lưỡi vào lỗ, áp đế phẳng trên ván, bật máy rồi đi chậm sát <b>phía trong</b> vạch. Đừng ép lưỡi bẻ cua gắt.","Chà nhám 120 cho tròn đều, bo mép để boss không xước."]},
 {id:"tret", t:"Xử lý cạnh MDF trước khi sơn", why:"Cạnh MDF hút sơn như bọt biển. Không xử lý thì cạnh sần, sơn bong, cún gặm dễ tróc.",
  pic:() => svg("0 0 340 170", R(30,60,280,40) + R(30,52,280,8,{f:"#F7B6A0",w:0}) + `<path d="M150 20 h70 l-12 30 h-46Z" fill="#9aa0a6" stroke="#4A3428"/>` + T(60,130,"cạnh ván",{a:"start",s:13}) + T(230,40,"dao trét",{a:"start",s:13}) + T(170,150,"quét mỏng, khô thì chà nhám 240",{s:13}), "Trét cạnh"),
  steps:["Chà nhám 120 cho cạnh phẳng, bo nhẹ các góc sắc.","Pha keo PVA với nước 1:1 (hoặc dùng bột trét gỗ), quét mỏng kín cạnh.","Khô 1–2 giờ rồi chà nhám 240.","Cạnh còn xốp thì làm lần 2.","Quét sơn lót rồi mới sơn màu."]},
 {id:"khoan", t:"Khoan thẳng", why:"Khoan nghiêng thì vít xuyên ra mặt bên của tấm B.",
  pic:() => svg("0 0 340 200", R(30,120,280,40) + L(170,40,170,150,{c:"#333",w:7}) + R(140,14,90,30,{f:"#2f6fb0",rx:8}) + R(190,44,26,38,{f:"#333",rx:6}) + R(160,96,20,9,{f:"#F6D34C",w:1}) + `<path d="M96 120 V50 L130 120Z" fill="#c7cdd2" stroke="#4A3428"/>` + T(60,40,"ke vuông",{s:13}) + T(254,100,"băng keo = độ sâu",{s:13}) + arrow(220,100,184,100) + T(170,184,"nhìn 2 hướng: trước mặt và bên hông",{s:13}), "Khoan vuông góc"),
  steps:["Quấn băng keo trên mũi khoan để đánh dấu độ sâu.","Dựng ke vuông cạnh mũi làm chuẩn. Nhờ một người nhìn từ bên hông.","Bắt đầu chậm cho mũi không trượt khỏi dấu.","Để máy ở chế độ khoan khi khoan, đổi sang bắt vít (lực nhỏ) khi vặn."]},
 {id:"cf", t:"Bắt vít Confirmat", why:"Mối chính của cả chuồng.",
  pic:() => joint("CF", 17), steps:["Kẹp cho 2 tấm vuông góc (kẹp góc 90°), tấm B nằm đúng chỗ đã vạch."].concat(HOW.CF).concat(["Nứt gỗ: bơm keo vào vết nứt, kẹp lại, dời vít 20 mm dọc theo mối."])},
 {id:"vit", t:"Bắt vít mái vào cạnh vách", why:"Mái được giữ bằng vít đi dọc giữa cạnh của 2 vách đầu hồi.",
  pic:() => joint("W50", 17), steps:HOW.W50},
 {id:"ke", t:"Bắt ke góc", why:"Ke giữ chân vách vào mặt bục.", pic:() => joint("KE", 17), steps:HOW.KE},
 {id:"cheo", t:"Kiểm tra vuông góc", why:"Làm sau mỗi lần ghép khung, khi keo còn ướt.",
  pic:() => svg("0 0 340 220", R(70,20,200,160,{f:"none",w:8}) + L(70,20,270,180,{c:"#B3261E",w:2.5}) + L(270,20,70,180,{c:"#1D5FBF",w:2.5}) + T(110,70,"đường 1",{c:"#B3261E"}) + T(230,70,"đường 2",{c:"#1D5FBF"}) + T(170,208,"hai số bằng nhau (lệch ≤ 2 mm) là vuông",{s:13}), "Đo đường chéo"),
  steps:["Đo từ góc này sang góc đối diện, ghi số.","Đo đường chéo còn lại.","Lệch quá 2 mm: bóp nhẹ 2 góc của đường <b>dài hơn</b> lại gần nhau rồi đo lại."]},
 {id:"thu", t:"Bài thi: làm thử 1 góc", why:"Qua bài này mới cắt ván thật.",
  pic:() => svg("0 0 340 180", R(40,40,260,26,{f:"#CFE0F8"}) + R(150,66,26,90,{f:"#F8C9B5"}) + [163].map(x=>`<circle cx="${x}" cy="40" r="7" fill="#C62F28"/>`).join("") + T(170,26,"2 mảnh ván vụn, ghép chữ T",{s:13}), "Mối thử"),
  steps:["Lấy 2 mảnh vụn 17 mm, cưa mỗi mảnh khoảng 30 × 20 cm theo đúng bài cưa.","Đo xem cưa có thẳng và đúng số không (sai ≤ 1 mm).","Ghép chữ T bằng 2 Confirmat, rồi gắn thêm 1 ke góc.","Đạt khi: không nứt, đầu vít phẳng mặt, mũi vít không lòi ra, lắc mạnh không lung lay."]}
];

/* ---------- mua đồ ---------- */
const TOOLS = [["Máy cưa đĩa lưỡi 185 mm, từ 40 răng","1"],["Thanh nhôm thẳng 2,4 m làm thước dẫn","1"],["Máy cưa lọng + lưỡi cắt gỗ mịn","1"],["Máy khoan / bắt vít pin, 2 cục pin","1"],["Mũi khoan bậc Confirmat 5/7 + bit lục giác","1"],["Mũi gỗ Ø2,5, Ø3, Ø4, Ø8, Ø10 và mũi loe đầu vít","1 bộ"],["Mũi khoét lỗ Ø60","1"],["Kẹp chữ F 600 mm","4"],["Kẹp góc 90°","2"],["Ke vuông 300 mm, thước cuộn 5 m, bút chì, thước thủy","1 bộ"],["Dao trét, giẻ ẩm, dao rọc","1 bộ"],["Máy chà nhám, giấy nhám 120 và 240","1"],["Con lăn nhỏ, cọ 2–5 cm, khay sơn","1 bộ"],["Kính bảo hộ","2"],["Khẩu trang chống bụi N95","10"],["3–4 thanh gỗ kê dưới ván","4"],["Ghế thấp vững để lợp mái","1"]];
const STUFF = [["Ván MDF lõi xanh chống ẩm 17 mm, 1220 × 2440 (tự cưa lần đầu: mua thêm 1 tấm dự phòng)","4 tấm"],["Vít Confirmat 7×50 (cần 82)","100 cái"],["Vít gỗ 4×50 đầu chìm (cần 16, cho mái)","25 cái"],["Vít gỗ 4×30 đầu chìm (cần 2, cho biển tên)","10 cái"],["Ke góc thép L 40×40, góc bo (cần 10)","12 cái"],["Vít 3,5×16 đầu bằng (ke góc và mica)","60 cái"],["Nút nhựa che đầu vít Confirmat, màu trắng","100 cái"],["Keo dán gỗ PVA","1 chai 500 g"],["Bột trét gỗ gốc nước","1 hộp"],["Sơn lót gốc nước cho gỗ MDF","1 lít"],["Sơn gốc nước màu kem (thân)","2 lít"],["Sơn gốc nước màu nâu đậm (mái)","1 lít"],["Sơn gốc nước màu đào (viền cửa, biển)","0,5 lít"],["Mica trong 3 mm, cắt sẵn 230 × 290 mm","2 miếng"],["Đèn LED dây 12 V trắng ấm","2 m"],["Máng nhôm cho LED dây, dài 1 m","2 thanh"],["Nguồn 12 V 1 A + công tắc trên dây","1 bộ"],["Nỉ dán chân bàn","12 miếng"],["Đệm nằm cho chó lớn, khoảng 100 × 70 cm, vỏ tháo giặt được","1"],["Giỏ mây hoặc vải, rộng ≤ 320, cao ≤ 300 mm","2"]];

/* ---------- sơ đồ cưa ---------- */
function sheetSvg(sh, ci){
  const k = .24, ox = 34, oy = 30, X = y => ox + y * k, Y = x => oy + x * k;      // cạnh dài của ván đặt dọc
  const cut = ci == null ? null : sh.cuts[ci];
  let g = R(X(0), Y(0), 1220*k, 2440*k, {f:"#F3E6C8", w:2});
  if (cut){ const [x0,y0,x1,y1] = cut.reg; g += R(X(y0), Y(x0), (y1-y0)*k, (x1-x0)*k, {f:"#fff", s:"#1D5FBF", w:2.5}); }
  sh.pcs.forEach(q => {
    const hit = cut && cut.keep.concat(cut.rest).includes(q.id);
    g += R(X(q.y), Y(q.x), q.h*k, q.w*k, {f: hit ? "#F8C9B5" : "#EBD9B4", w:1});
    const small = q.h*k < 30, cx = X(q.y) + q.h*k/2, cy = Y(q.x) + q.w*k/2;
    g += T(cx, cy, q.id, {s: small ? 10 : 15, r: small ? 90 : 0});
    if (!small && q.w*k > 46) g += T(cx, cy + 15, `${P[q.id].L}×${P[q.id].W}`, {s:10, c:"#75645A"});
  });
  if (cut){
    const [x0,y0,x1,y1] = cut.reg;
    if (cut.axis === "x"){ const yy = Y(cut.at); g += L(X(y0)-6, yy, X(y1)+6, yy, {c:"#B3261E", w:3.5}) + arrow(X(y0)+14, Y(x0), X(y0)+14, yy) + T(X(y0)+22, (Y(x0)+yy)/2, cut.dist + " mm", {a:"start", s:16, c:"#B3261E"}); }
    else { const xx = X(cut.at); g += L(xx, Y(x0)-6, xx, Y(x1)+6, {c:"#B3261E", w:3.5}) + arrow(X(y0), Y(x0)+16, xx, Y(x0)+16) + T((X(y0)+xx)/2, Y(x0)+34, cut.dist + " mm", {s:16, c:"#B3261E"}); }
  }
  g += T(ox + 610*k, 18, "đầu TRÊN (rộng 1220)", {s:12}) + T(14, oy + 1220*k, "cạnh dài TRÁI (2440)", {s:12, r:-90});
  return svg(`0 0 ${ox + 1220*k + 20} ${oy + 2440*k + 12}`, g, "Sơ đồ cưa");
}

/* ---------- danh sách màn hình ---------- */
const SCREENS = [], CH = [];
function chapter(id, name, sub){ CH.push({id, name, sub, items:[]}); }
function add(s){ const c = CH[CH.length-1]; s.ch = c; c.items.push(s); SCREENS.push(s); }
const QTOOLS = ["circular saw blade","aluminium straight edge","jigsaw","cordless drill","countersink drill bit","wood drill bit set","hole saw drill bit","F clamp","corner clamp","try square","putty knife","orbital sander","paint roller","safety glasses","N95 respirator","wood spacer block","step ladder"];
const QSTUFF = ["MDF board","Confirmat screw","wood screw countersunk","wood screw","steel L angle bracket","small screws","plastic screw cap","wood glue PVA","wood filler","primer paint can","paint can","paint can","paint can","acrylic sheet","LED strip light warm white","aluminium LED profile","12V power adapter","felt furniture pads","dog bed","wicker basket"];
const imgUrl = q => `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(q)}&title=Special:MediaSearch&type=image`;
const check = (sid, items, qs = []) => items.map((t, i) => { const id = sid + "#" + i; return `<button class="chk" data-tick="${id}" aria-pressed="${done(id)}"><span class="bx">${done(id) ? "✓" : ""}</span><span>${t}</span></button>` + (qs[i] ? `<a class="imgl" href="${imgUrl(qs[i])}" target="_blank" rel="noopener">Xem ảnh mẫu ↗</a>` : ""); }).join("");

const PLACE = {
  AF:"AF là thanh trước của khung, dựng đứng trên cạnh dài (cao 103 mm). Trên <b>mặt trong</b> của AF, kẻ vạch đứng ở 17 mm, 558 và 575 mm, 1117 và 1134 mm, 1483 mm tính từ đầu TRÁI. Đó là chỗ 4 thanh ngang áp vào.",
  AL:"AL lọt vào đầu TRÁI, áp vào mặt trong AF. Mặt ngoài AL phẳng với đầu trái AF, đáy phẳng với đáy AF.",
  AR:"AR lọt vào đầu PHẢI, giống AL.",
  AM1:"AM1 đứng giữa 2 vạch 558–575 mm. Đây là thanh đỡ giữa sàn nhà.",
  AM2:"AM2 đứng giữa 2 vạch 1117–1134 mm. Thanh này đỡ vách phải của nhà.",
  AB:"AB đậy đầu sau của 4 thanh. Kẻ vạch trên mặt trong AB giống hệt AF rồi áp vào.",
  P:"Đặt P lên khung, mặt đẹp hướng lên, 4 mép phẳng với mặt ngoài khung. Lấy bút kẻ lên mặt P đường giữa của 6 thanh bên dưới (8,5 mm từ mép trước, mép sau, mép trái, mép phải; 566,5 mm và 1125,5 mm từ mép trái) để biết chỗ khoan.",
  BW:"Kẻ lên mặt bục: vách sau đứng sát mép SAU. Đặt BW đứng, đỉnh nhọn lên trên, mặt sau phẳng mép sau bục, đầu trái phẳng mép trái bục. Nhờ người giữ.",
  SL:"SL đứng trên mép TRÁI của bục, đầu sau áp vào mặt trong BW. Mặt ngoài phẳng mép trái bục. Đầu trước của SL cách mép trước bục <b>283 mm</b>.",
  SR:"SR đứng song song SL: mặt trái của SR cách mép trái bục <b>1117 mm</b> (nằm ngay trên thanh AM2). Đầu trước cũng cách mép trước bục 283 mm. Đo khoảng giữa SL và SR ở trên và dưới: đều 1100 mm.",
  FW:"FW đậy đầu trước của SL và SR. Mặt trước FW cách mép trước bục <b>266 mm</b>, phần đó là hiên. Đầu trái phẳng mặt ngoài SL, đầu phải phẳng mặt ngoài SR. Chân cửa vòm chạm mặt bục.",
  CR:"CR đứng ở mép PHẢI bục: mặt ngoài phẳng mép phải, cạnh sau phẳng mép sau, cạnh trước cách mép trước bục <b>266 mm</b> (thẳng hàng mặt trước FW).",
  CB:"CB lọt giữa SR và CR ở phía sau, mặt sau phẳng mép sau bục.",
  CS:"Kệ CS nằm ngang, lọt giữa SR và CR, áp vào CB. Mặt dưới kệ cao <b>350 mm</b> tính từ mặt bục. Cạnh trước thẳng hàng cạnh trước CR. Kê 2 khúc gỗ cao 350 mm bên dưới để đỡ lúc bắt vít.",
  CT:"CT đậy lên đầu CR và CB, cạnh trái áp vào mặt ngoài SR, cạnh trước thẳng hàng.",
  SG:"Sơn biển và chữ Ổ Mê xong rồi mới gắn. Biển đặt giữa mặt trước FW: mép trái cách đầu trái FW <b>387 mm</b>, mép dưới cao <b>750 mm</b> tính từ mặt bục (trên đỉnh cửa vòm 50 mm).",
  R1:"R1 nằm lên mép nghiêng TRÁI của FW và BW. Mép sau phẳng mặt sau BW, phía trước nhô khỏi FW <b>100 mm</b>. Mép dưới nhô khỏi vách trái: đo dọc mặt dưới mái từ góc trên của vách SL ra tới mép mái được <b>122 mm</b>. Đầu trên của R1 nằm sát đỉnh nóc.",
  R2:"Trước khi đặt R2: luồn dây đèn qua lỗ Ø8 ở đỉnh FW và BW, cho dây nằm trong góc giữa đầu R1 và đỉnh vách. Đặt R2 lên mép nghiêng PHẢI, đầu trên phủ đè lên đầu R1 ở nóc, mép dưới nhô khỏi vách phải 122 mm (đo dọc mặt dưới mái), phía trước nhô 100 mm."
};
const STAGES = [
  ["Khung bục","Đóng ngay tại chỗ sẽ đặt ổ: lắp xong nặng hơn 100 kg, không khiêng đi được. Làm trên nền phẳng."],
  ["Mặt bục","Mặt đẹp của P hướng lên. Đây cũng là sàn nhà của cún."],
  ["Vách sau và 2 vách bên","Cần 2 người: một người giữ vách đứng, một người khoan."],
  ["Vách trước","FW có cửa vòm nên 2 bên cửa yếu: nhấc bằng 2 tay ở 2 đầu, đừng cầm một bên mà xoay."],
  ["Tủ bên","Đóng tủ trước khi lợp mái để còn thò tay vào trong nhà bắt vít qua SR."],
  ["Biển tên","Gắn biển trước khi lợp mái, vít bắt từ trong nhà ra."],
  ["Mái","Sơn xong bên trong nhà và mặt dưới 2 tấm mái rồi mới lợp. Đứng ghế thấp vững, có người đỡ tấm mái."]
];
const CHECKS = [
  ["Hai đường chéo khung bằng nhau (lệch ≤ 2 mm)","Dán nỉ dưới đáy 6 thanh","Khung không cập kênh trên nền"],
  ["4 mép P phẳng với mặt ngoài khung","Đứng lên bục không kêu, không lún"],
  ["SL, SR thẳng đứng khi áp thước thủy","Giữa SL và SR đúng 1100 mm ở cả trên và dưới"],
  ["2 đường chéo mặt trước bằng nhau","Đáy cửa vòm phẳng mặt bục, không có gờ vấp chân"],
  ["Kệ ngang bằng thước thủy","Cạnh trước tủ thẳng hàng mặt trước nhà"],
  ["Biển ngay ngắn, cách đều 2 bên cửa"],
  ["Mái nhô đều 2 bên và phía trước","Khe nóc đã trét kín","Ấn tay lên mái không lún, không kêu"]
];

function build(){
  CH.length = SCREENS.length = 0;
  chapter("doc", "Đọc trước", "An toàn, cách làm");
  add({id:"doc-antoan", t:"Trước khi đụng vào máy", h:() => `<div class="warn"><b>Bốn điều không được bỏ qua</b><br>Đeo kính và khẩu trang khi cưa, khoan, chà nhám (bụi MDF rất hại phổi). Rút điện khi thay lưỡi, chỉnh máy. Không làm khi mệt hoặc đang vội. Cún và trẻ con ở ngoài khu làm.</div>
    <div class="card"><h3>Ổ sẽ như thế này</h3><p class="small" style="margin:0">Bục 150 × 100 cm, cao 12 cm, có hiên 27 cm. Mái nhô ra nên ngang cả nhà 160 cm, cao 144 cm. Trong nhà rộng 110 × 70 cm, cao 90 cm tới mép mái, đủ cho golden trưởng thành nằm duỗi. Cửa vòm 50 × 70 cm. Bên phải là tủ 2 ngăn đựng đồ của cún.</p></div><div class="v3d" data-model="all"></div>
    <div class="tip"><b>Đóng ngay tại chỗ sẽ đặt.</b> Lắp xong nặng hơn 100 kg. Chọn góc nhà thoáng, không nắng chiếu thẳng, có ổ điện phía sau cho đèn.</div>
    <div class="tip"><b>Bản thiết kế này chưa ai đóng thử.</b> Lắp thử không keo từng cụm trước. Thấy gì không khớp thì dừng lại, chụp ảnh gửi để chỉnh.</div>`});
  add({id:"doc-cach", t:"Chọn: tự cưa hay nhờ xưởng cắt", h:() => `<p>Lần đầu làm, nhờ xưởng cắt sẽ an toàn và vuông hơn. Bạn vẫn tự khoét lỗ, khoan và lắp.</p>
    <div class="seg"><button data-mode="xuong" aria-pressed="${S.st.mode === "xuong"}">Nhờ xưởng cắt</button><button data-mode="tu" aria-pressed="${S.st.mode === "tu"}">Tự cưa</button></div>
    <p class="small muted">Chọn xong, phần "Cắt ván" bên dưới sẽ đổi theo.</p>`});

  chapter("mua", "Chuẩn bị đồ", "Tick khi đã có");
  add({id:"mua-dungcu", t:"Dụng cụ", h:() => check("mua-dungcu", TOOLS.map(a => `${a[0]} <span class="muted">· ${a[1]}</span>`), QTOOLS)});
  add({id:"mua-vatlieu", t:"Vật liệu và phụ kiện", h:() => check("mua-vatlieu", STUFF.map(a => `${a[0]} <span class="muted">· ${a[1]}</span>`), QSTUFF)});

  chapter("tap", "Tập tay", "Tập trên ván vụn trước");
  LESSONS.forEach(l => add({id:"tap-" + l.id, t:l.t, h:() => `<p class="muted">${l.why}</p>${l.warn ? `<div class="warn">${l.warn}</div>` : ""}${fig(l.pic())}${olist(l.steps)}`}));

  chapter("cat", "Cắt ván", S.st.mode === "xuong" ? "Gửi xưởng và nhận hàng" : "Từng nhát cưa");
  if (S.st.mode === "xuong"){
    const list = () => Object.keys(P).map(p => `${p} (${P[p].name}): ${P[p].L} x ${P[p].W} x 17 mm${P[p].outline ? " - cắt hình chữ nhật trước, góc nhọn tự cắt" : ""}`).join("\n");
    add({id:"cat-gui", t:"Gửi bảng cắt cho xưởng", h:() => `<p>Bấm chép rồi dán vào Zalo cho xưởng. 18 tấm, cắt từ 4 tấm MDF lõi xanh 17 mm. Không cần dán nẹp vì cả ổ sẽ sơn.</p><button class="btn" data-copy="cutlist">Chép bảng cắt</button><pre class="card small" id="cutlist" style="white-space:pre-wrap">MDF lõi xanh chống ẩm 17 mm, 4 tấm 1220x2440. Mỗi mã 1 tấm. Đơn vị mm. Không dán nẹp.\n${esc(list())}</pre>`});
    add({id:"cat-nhan", t:"Nhận ván: đo lại từng tấm", h:() => `<p>Đo ngay tại xưởng. Sai quá 1 mm thì nhờ cắt lại. Viết mã lên từng tấm.</p>${check("cat-nhan", Object.keys(P).map(p => `<b>${p}</b> ${P[p].L} × ${P[p].W}`))}`});
  } else {
    D.sheets.forEach((sh, si) => sh.cuts.forEach((c, ci) => add({id:`cat-${si}-${ci}`, t:`Ván ${si+1}/4 · nhát ${ci+1}/${sh.cuts.length}`, h:() => {
      const [x0,y0,x1,y1] = c.reg, across = c.axis === "x";
      const finished = c.keep.length === 1 ? c.keep[0] : null;
      return `${ci === 0 ? `<div class="tip">Lấy tấm ván mới. Cho 1 cạnh dài nằm bên TRÁI bạn như trong hình. Mép nhà máy đã thẳng nên không cần xén.</div>` : ""}
      ${fig(sheetSvg(sh, ci), "Khung xanh là khúc ván đang cầm. Vạch đỏ là chỗ cưa.")}
      ${olist([ci === 0 ? `Đặt cả tấm ván (1220 × 2440) lên thanh kê.` : `Lấy khúc ván trong khung xanh (khoảng ${mm(y1-y0)} × ${mm(x1-x0)} mm).`,
        `Từ mép <b>${across ? "TRÊN" : "TRÁI"}</b> của khúc này, đo <b style="font-size:22px">${c.dist} mm</b>. Chấm ở 2 đầu rồi kẻ ${across ? "ngang" : "dọc"}.`,
        `Phần bỏ mạch cưa nằm ${across ? "phía DƯỚI" : "bên PHẢI"} vạch. Kẹp thước dẫn cách vạch đúng số A.`,
        `Cưa suốt từ mép này sang mép kia.`,
        finished ? `Đo lại: tấm <b>${finished}</b> phải là ${P[finished].L} × ${P[finished].W} mm. Nếu khúc này còn dư thì nhát sau sẽ cắt tiếp. Viết chữ <b>${finished}</b> lên mặt.` : `Đo lại khúc vừa cắt, đúng ${c.dist} mm là được.`])}
      ${finished && c.dist < 12 ? "" : ""}`;
    }})));
  }

  chapter("tam", "Chuẩn bị tấm", "Ghi mã, cắt đầu hồi, khoét lỗ");
  add({id:"tam-ma", t:"Ghi mã và xử lý cạnh", h:() => `<p>Ghi mã bằng bút chì lên mặt sẽ quay vào trong hoặc bị che. Xử lý cạnh theo bài "Xử lý cạnh MDF" ở phần Tập tay.</p>${check("tam-ma", Object.keys(P).map(p => `<b>${p}</b> · ${P[p].name} · ${P[p].L} × ${P[p].W}`))}`});
  ["BW","FW"].forEach(p => add({id:"tam-" + p, t:`Tấm ${p} · ${P[p].name}`, h:() => panelPrep(p)}));
  add({id:"tam-son", t:"Sơn lót trước khi lắp", h:() => `<p>Sơn lót từng tấm lúc còn nằm phẳng thì dễ và đều hơn nhiều so với khi đã đóng thành nhà.</p>${olist(["Chà nhám nhẹ 240 cả 2 mặt, lau sạch bụi bằng giẻ ẩm.","Dán băng keo giấy che những dải sẽ bôi keo (cạnh tiếp xúc và dải 17 mm trên mặt tấm kia). Keo không bám trên lớp sơn.","Lăn 1 lớp sơn lót, khô thì chà 240.","Tấm mái R1, R2: sơn luôn màu nâu mặt trên và màu kem mặt dưới. Trong nhà: sơn màu kem 1 lớp."])}`});

  STAGES.forEach((st, si) => {
    const now = STAGE_PARTS[si], before = STAGE_PARTS.slice(0, si).flat(), roofSt = now.includes("R1");
    chapter("lap" + si, `Lắp ${si+1} · ${st[0]}`, now.join(", "));
    add({id:`lap${si}-chuanbi`, t:"Lấy đồ ra trước", h:() => {
      const cnt = {}; D.S.filter(s => Math.max(stageOf(s.p), stageOf(s.to)) === si).forEach(s => cnt[s.t] = (cnt[s.t] || 0) + 1);
      return `<p>${st[1]}</p><div class="v3d" data-stage="${si}"></div><p class="small muted">Màu cam: tấm lắp trong chặng này.</p>
      ${check(`lap${si}-chuanbi`, now.map(p => `Tấm <b>${p}</b> · ${P[p].name}`).concat(Object.keys(cnt).map(t => t === "KE" ? `${cnt[t]} ke góc L 40×40 và ${cnt[t]*4} vít 3,5×16` : `${cnt[t]} ${SC[t].n} <span class="muted">(${SC[t].bit})</span>`), ["Keo, kẹp, giẻ ẩm, ke vuông"]))}`;
    }});
    if (roofSt){ roofScreens(before); }
    else {
      const here = D.S.filter(s => Math.max(stageOf(s.p), stageOf(s.to)) === si);
      const groups = [];
      here.forEach(s => { const k = s.p + "|" + faceKey(s) + "|" + s.t + "|" + s.to; let g = groups.find(a => a.k === k); if (!g){ g = {k, p:s.p, fk:faceKey(s), t:s.t, to:[], s:[]}; groups.push(g); } if (!g.to.includes(s.to)) g.to.push(s.to); g.s.push(s); });
      const order = si === 0 ? ["AF","AL","AR","AM1","AM2","AB"] : now.slice(), placed = [];
      order.forEach(p => {
        placed.push(p);
        const upto = before.concat(placed);
        add({id:`lap${si}-dat-${p}`, t:`Đặt tấm ${p} vào chỗ`, h:() => `<div class="v3d" data-place="${si}:${p}"></div><div class="card"><h3>${p} · ${P[p].name}</h3><p>${PLACE[p]}</p></div>
          ${olist(["Lắp thử <b>không keo</b>: đặt vào, đo đúng số, lấy bút chì vạch 2 bên làm dấu.","Nhấc ra, bôi một đường keo mỏng lên cạnh tiếp xúc.","Đặt lại đúng dấu, kẹp chữ F hoặc kẹp góc, lau keo trào bằng giẻ ẩm.","Bắt vít ở các màn tiếp theo."])}`});
        groups.filter(g => !g.done && upto.includes(g.p) && upto.includes(g.to[0])).forEach(g => { g.done = 1; screwScreen(si, g, upto.slice()); });
      });
      groups.filter(g => !g.done).forEach(g => screwScreen(si, g, before.concat(now)));
    }
    if (si === 5) add({id:"lap5-sontrong", t:"Sơn bên trong nhà", h:() => `<p>Lúc chưa có mái là lúc duy nhất sơn trong nhà dễ dàng.</p>${olist(["Che mặt bục bằng giấy báo.","Trét bột vào đầu vít bên trong vách SR, khô thì chà phẳng.","Lăn 2 lớp màu kem cho mặt trong 4 vách, mỗi lớp cách nhau theo hướng dẫn trên lon.","Sơn mặt bục trong nhà 2 lớp (đệm sẽ che phần lớn)."])}`});
    add({id:`lap${si}-kiemtra`, t:"Kiểm tra rồi mới đi tiếp", h:() => `<div class="v3d" data-upto="${si}"></div>${check(`lap${si}-kiemtra`, CHECKS[si])}`});
  });

  chapter("xong", "Hoàn thiện", "Trước khi cho cún vào");
  add({id:"xong-son", t:"Sơn ngoài", h:() => `${olist(["Nhấn nút nhựa che đầu vít Confirmat, hoặc trét bột cho phẳng rồi sơn.","Chà nhám 240 những chỗ trét, bo tròn mọi cạnh cún chạm tới, nhất là viền cửa vòm.","Thân nhà và tủ màu kem 2 lớp. Mái nâu đậm. Viền cửa vòm và khung 2 cửa sổ màu đào (dán băng keo giấy để có đường viền gọn, rộng khoảng 30 mm).","Để thoáng 3–5 ngày cho hết mùi sơn rồi mới cho cún vào."])}`});
  add({id:"xong-mica", t:"Gắn mica 2 cửa sổ", h:() => `<p>Mica gắn ở <b>mặt ngoài</b> để cún ở trong không gặm được mép mica, cũng không thò đầu qua cửa sổ.</p>${olist(["Đặt miếng mica 230 × 290 mm che kín cửa sổ, đều 25 mm mỗi bên.","Khoan 4 lỗ Ø4 trên mica, cách góc 12 mm. Kê gỗ dưới mica, khoan chậm, không ép.","Khoan mồi Ø2,5 vào vách qua lỗ mica, sâu 12 mm.","Vặn vít 3,5×16 vừa chặt tay, không siết mạnh kẻo nứt mica.","Bóc lớp giấy bảo vệ mica sau cùng."])}`});
  add({id:"xong-den", t:"Đèn LED viền mái", h:() => `<div class="warn">Chỉ dùng đèn 12 V. Nguồn cắm ổ điện phía sau nhà, ngoài tầm cún. Không để dây chạy ngang sàn hay hiên.</div>${olist(["Cắt LED dây thành 2 đoạn dài bằng mép trước 2 tấm mái (khoảng 80 cm), cắt đúng vạch in trên dây.","Dán máng nhôm dưới phần mái nhô phía trước, cách mép 30 mm, chạy từ mép hiên lên nóc. Đặt LED vào máng, đậy nắp.","Nối 2 đoạn ở nóc, dây chính đi qua lỗ Ø8 ở đỉnh FW, nằm trong khe nóc bên trong, ra lỗ Ø8 ở đỉnh BW.","Kẹp dây dọc mặt sau BW xuống ổ điện. Cắm nguồn, bật thử.","Trám 2 lỗ Ø8 bằng keo silicon."])}`});
  add({id:"xong-do", t:"Đệm, giỏ và đồ của cún", h:() => check("xong-do", ["Đệm khoảng 100 × 70 cm trong nhà, vỏ tháo giặt được","Giỏ ngăn dưới: đồ chơi; giỏ ngăn trên: dây dắt, khăn","Thức ăn để trong hộp kín, không để túi hở trong tủ","Bát ăn, bát nước đặt trên sàn nhà, cạnh hiên"])});
  add({id:"xong-cuoi", t:"Kiểm tra lần cuối", h:() => check("xong-cuoi", ["Không đầu vít nào lộ ra mà chưa che hoặc trét","Không cạnh sắc, viền cửa vòm đã bo tròn","Dây đèn không chạm tới được từ sàn và hiên","Mica chắc, không rung","Hết mùi sơn, sờ bề mặt không dính","Ổ đứng vững, đẩy mạnh không xê dịch","Cho cún làm quen dần: thả đồ ăn vặt vào trong, không ép cún vào, không đóng nhốt"])});
}

function faceView(p, fk, pts, key, targets){
  const sel = view.sel[key] == null ? 0 : view.sel[key];
  return `${fig(faceSvg(p, fk, pts, {sel, targets}), `Tấm <b>${p}</b> nhìn thẳng vào <b>${FNAME[fk]}</b>. Chữ ở 4 cạnh là hướng của mép đó khi đã lắp vào chuồng.${targets.length ? " Vùng xanh nét đứt là chỗ tấm kia nằm phía sau." : ""}`).replace('<figure class="fig">', `<figure class="fig" data-face="${key}">`)}${ptList(p, fk, pts, key, sel)}`;
}
function screwScreen(si, g, upto){
  const key = `${si}:${g.p}:${g.fk}:${g.t}:${g.to.join("+")}`;
  const pts = g.s.slice().sort((a, b) => a.pos[2] - b.pos[2] || a.pos[0] - b.pos[0] || a.pos[1] - b.pos[1]);
  add({id:"lap-v-" + key, t:g.t === "KE" ? `Bắt ${pts.length} ke góc: ${g.p} vào ${g.to.join(", ")}` : `Bắt ${pts.length} vít: qua ${g.p} vào ${g.to.join(", ")}`, h:() => {
    view.screws = pts; view.cfg = {parts:upto, hot:g.to, host:g.p, screws:pts, dir:viewDir(pts[0])};
    return `<p><b style="color:${SC[g.t].c}">${SC[g.t].n}</b>, bắt từ <b>${FNAME[g.fk]}</b> của tấm ${g.p}.${pts.some(s => s.fix) ? " <span class='muted'>(Vị trí đã dời 30 mm so với PDF cũ để không đụng vít phía kia.)</span>" : ""}</p>
    <div class="v3d" data-joint="1"></div><div class="legend"><span><i style="background:#8DB9F0"></i>${g.p}: vít đi xuyên qua</span><span><i style="background:#F09A78"></i>${g.to.join(", ")}: vít ăn vào cạnh</span></div>
    <h2>1. Đo và chấm điểm</h2>${faceView(g.p, g.fk, pts, key, g.to)}
    <h2>2. Khoan và vặn</h2>${g.to.some(t => P[t].T === 9) ? `<div class="warn">Vít ăn vào cạnh tấm lưng chỉ dày 9 mm nên rất dễ tách. Khoan mồi Ø2,5 đúng giữa cạnh, thật thẳng, vặn chậm. Thấy phồng hay nứt thì tháo ra, chỗ đó chỉ dán keo.</div>` : ""}${fig(joint(g.t, P[g.p].T), "Hình cắt ngang một điểm: A là tấm vít xuyên qua, B là tấm nhận vít.")}${olist(HOW[g.t])}`;
  }});
}
function roofScreens(before){
  ["R1","R2"].forEach(p => {
    const upto = before.concat(p === "R2" ? ["R1"] : []);
    add({id:"lap6-dat-" + p, t:`Đặt tấm ${p} lên`, h:() => `<div class="v3d" data-place="6:${p}"></div><div class="card"><h3>${p} · ${P[p].name}</h3><p>${PLACE[p]}</p></div>${olist(["Đặt thử không keo, đo đủ 3 số nhô ra.","Bôi keo lên 2 mép nghiêng của FW và BW.","Đặt lại, nhờ người giữ, bắt vít ở màn tiếp theo."])}`});
    const pts = D.S.filter(s => s.p === p).sort((a, b) => a.uv[0] - b.uv[0] || a.uv[1] - b.uv[1]);
    add({id:"lap6-vit-" + p, t:`Bắt ${pts.length} vít mái ${p}`, h:() => {
      view.cfg = {parts:upto, hot:["FW","BW"], host:p, screws:pts, dir:[p === "R1" ? -.9 : .9, -.9, .9]};
      const Lm = P[p].L, Wm = P[p].W, w = 300, k = w / Lm, h = Wm * k, ox = 20, oy = 30;
      const X = u => ox + u * k, Y = v => oy + h - v * k;
      let g = R(ox, oy, w, h, {f:"#F3E6C8", w:2});
      g += [108.5, Lm - 8.5].map(u => L(X(u), oy, X(u), oy + h, {c:"#1D5FBF", d:"5 4"})).join("");
      pts.forEach((q, i) => g += `<circle cx="${X(q.uv[0])}" cy="${Y(q.uv[1])}" r="9" fill="${SC.W50.c}" stroke="#fff" stroke-width="1.5"/><text x="${X(q.uv[0])}" y="${Y(q.uv[1]) + 3.8}" font-size="11" text-anchor="middle" fill="#fff">${i+1}</text>`);
      g += T(ox + w/2, 20, "mép NÓC", {s:13}) + T(ox + w/2, oy + h + 20, "mép HIÊN (mép thấp)", {s:13}) + T(ox + 4, oy + h + 38, "mép TRƯỚC", {a:"start", s:12}) + T(ox + w - 4, oy + h + 38, "mép SAU", {a:"end", s:12});
      const rows = pts.map((q, i) => { const u = q.uv[0] < Lm/2 ? ["TRƯỚC", q.uv[0]] : ["SAU", Lm - q.uv[0]]; return `<li><button><span class="n" style="background:${SC.W50.c}">${i+1}</span><span class="m">cách mép ${u[0]} <b>${mm(u[1])}</b> mm · cách mép HIÊN <b>${mm(q.uv[1])}</b> mm</span></button></li>`; }).join("");
      return `<p><b style="color:${SC.W50.c}">${SC.W50.n}</b>, bắt từ mặt trên mái, ăn vào mép nghiêng của vách FW (phía trước) và BW (phía sau).</p><div class="v3d" data-joint="1"></div>
      ${fig(svg(`0 0 ${w + 40} ${h + 76}`, g, "Điểm vít trên mái"), "Nhìn từ trên xuống mặt mái. Nét đứt xanh là đường giữa cạnh vách đầu hồi nằm bên dưới.")}<ol class="pts">${rows}</ol>
      <h2>Khoan và vặn</h2>${olist(HOW.W50)}${p === "R2" ? `<div class="tip">Xong R2: trét bột hoặc silicon kín khe ở nóc, sơn nâu đè lên.</div>` : ""}`;
    }});
  });
}
function panelPrep(p){
  const q = P[p], fk = "y0", f = frame(p, fk);
  const holes = q.holes.map((h, i) => {
    const a = h.poly.map(f.uv), us = a.map(v => v[0]), vs = a.map(v => v[1]);
    const l = Math.min(...us), r = f.W - Math.max(...us), b = Math.min(...vs);
    const hz = l <= r ? [f.edge.left, l] : [f.edge.right, r];
    if (h.shape === "tròn" || h.shape === "lỗ luồn dây") return `<div class="card"><b>Lỗ ${i+1}: ${h.shape === "tròn" ? `tròn Ø${h.w} (mũi khoét Ø60)` : `lỗ luồn dây Ø8`}</b><br>Tâm cách mép ${DIRN[hz[0]]} <b>${mm(hz[1] + h.w/2)}</b> mm, cách mép DƯỚI <b>${mm(b + h.w/2)}</b> mm.</div>`;
    const wd = Math.round(Math.max(...us) - l), ht = Math.round(Math.max(...vs) - b);
    return `<div class="card"><b>Lỗ ${i+1}: ${h.shape} rộng ${wd}, cao ${ht} mm</b><br>Mép lỗ cách mép ${DIRN[hz[0]]} <b>${mm(hz[1])}</b> mm, chân lỗ cách mép DƯỚI <b>${mm(b)}</b> mm. Phần trên là nửa vòng tròn bán kính ${wd/2} mm: chấm tâm ở độ cao ${mm(b + ht - wd/2)} mm, quay compa dây.${h.shape === "vòm" ? " Cửa chạm mép dưới nên chỉ cần cưa 2 đường đứng bằng cưa đĩa hoặc cưa lọng, rồi lượn vòm." : ""}</div>`;
  }).join("");
  return `${fig(faceSvg(p, fk, [], {}), `Nhìn vào mặt TRƯỚC của ${p}. Tấm cắt ra là hình chữ nhật ${q.W} × ${q.L}, hai góc trên cắt xiên thành đầu hồi.`)}
  <h2>Cắt 2 góc đầu hồi</h2>${olist(["Đặt tấm nằm, cạnh 1134 mm ở dưới.","Trên 2 cạnh bên, từ mép dưới đo lên <b>900 mm</b>, chấm.","Trên mép trên, chấm điểm giữa: cách mỗi đầu <b>567 mm</b>.","Kẻ 2 đường nối điểm giữa với 2 điểm 900 mm. Góc nghiêng ra 35°.","Kẹp thước dẫn, cưa đĩa theo 2 đường. Giữ 2 miếng tam giác thừa làm ván tập."])}
  <h2>Khoét lỗ</h2>${holes}${check("tam-" + p, ["Cắt xong 2 góc đầu hồi"].concat(q.holes.map((h, i) => `Khoét xong lỗ ${i+1}`)))}`;
}

/* ---------- hiển thị ---------- */
const view = {sel:{}, cfg:null};
const pct = c => { const n = c.items.filter(s => done(s.id)).length; return [n, c.items.length]; };
const next = () => SCREENS.find(s => !done(s.id)) || SCREENS[SCREENS.length-1];
const go = s => "#/b/" + encodeURIComponent(s.id);
function tabs(cur){
  $("#tabs").innerHTML = [["", "Làm"], ["tam", "Từng tấm"], ["hoc", "Học nghề"], ["3d", "Mô hình"]].map(([k, n]) => `<a href="#/${k}" ${k === cur ? 'aria-current="page"' : ""}>${n}</a>`).join("");
}
function home(){
  const total = SCREENS.length, n = SCREENS.filter(s => done(s.id)).length, s = next();
  return `<h1>Ổ Mê cho golden</h1><p class="muted">Nhà mái nhọn một tầng, có hiên và tủ bên. Mỗi màn một việc. Xong thì bấm "Xong" để qua việc kế.</p>
  <p class="small muted" style="margin:0 2px 6px">Đang ở chặng: ${esc(s.ch.name)}</p><a class="btn" href="${go(s)}">${n ? "Làm tiếp" : "Bắt đầu"}: ${esc(s.t)}</a>
  <p class="small muted" style="margin:10px 2px">${n}/${total} việc đã xong</p>
  ${CH.map(c => { const [a, b] = pct(c); return `<a class="chap" href="#/c/${c.id}"><span class="r"><span>${c.name}</span><span class="muted">${a}/${b}</span></span><span class="small muted">${esc(c.sub)}</span><div class="bar"><i style="width:${a/b*100}%"></i></div></a>`; }).join("")}`;
}
let BUILT = null;
function render(keep){
  const h = location.hash.replace(/^#\//, ""), [a, b] = h.split("/").map(decodeURIComponent);
  const y = window.scrollY; view.cfg = null; if (BUILT !== S.st.mode){ build(); BUILT = S.st.mode; }
  let html = "", nav = "", tab = "";
  if (a === "b"){
    const i = SCREENS.findIndex(s => s.id === b), s = SCREENS[i];
    if (!s){ location.hash = "#/"; return; }
    const c = s.ch, k = c.items.indexOf(s);
    html = `<a class="kick" href="#/c/${c.id}">‹ ${c.name} · ${k+1}/${c.items.length}</a><h1>${s.t}</h1>${s.h()}`;
    nav = `<div class="nav2"><div><a class="btn alt" aria-label="Việc trước" href="${i ? go(SCREENS[i-1]) : "#/"}">‹</a><button class="btn" data-done="${i}">${done(s.id) ? "Đã xong · tiếp ›" : "Xong, việc tiếp ›"}</button></div></div>`;
  } else if (a === "c"){
    const c = CH.find(x => x.id === b) || CH[0];
    html = `<a class="kick" href="#/">‹ Tất cả chặng</a><h1>${c.name}</h1><div class="list">${c.items.map(s => { const nx = next(), cls = done(s.id) ? "done" : s === nx ? "next" : ""; return `<a class="${cls}" href="${go(s)}"><span>${s.t}</span><span>${done(s.id) ? "✓" : s === nx ? "làm tiếp ›" : "›"}</span></a>`; }).join("")}</div>`;
  } else if (a === "tam"){
    tab = "tam";
    if (b && P[b]){
      const faces = {}; D.S.filter(s => s.p === b && !s.dir).forEach(s => (faces[faceKey(s)] = faces[faceKey(s)] || []).push(s));
      html = `<a class="kick" href="#/tam">‹ Tất cả tấm</a><h1>${b} · ${P[b].name}</h1><p>${P[b].L} × ${P[b].W} × ${P[b].T} mm · dán nẹp: ${P[b].edge}</p>${P[b].outline ? panelPrep(b) : ""}
        ${Object.keys(faces).map(fk => `<h2>Điểm vít ở ${FNAME[fk]} (${faces[fk].length})</h2>${faceView(b, fk, faces[fk], "ref" + b + fk, [...new Set(faces[fk].map(s => s.to).filter(Boolean))])}`).join("") || (/^R/.test(b) ? `<a class="btn alt" href="#/c/lap6">Điểm vít của mái nằm ở chặng Lắp 7 ›</a>` : `<div class="tip">Tấm này không có điểm vít nào trên mặt: nó được bắt vào tấm khác.</div>`)}`;
    } else { const seen = new Set(); html = `<h1>Từng tấm</h1><p class="muted">Xếp theo thứ tự lắp. Mã nào lắp ở chặng nào thì hiện dưới chặng đó; bấm mã để xem hình và điểm vít.</p>` + STAGES.map((st, si) => { const ps = STAGE_PARTS[si].filter(p => P[p]); ps.forEach(p => seen.add(p)); return ps.length ? `<h2>${si+1}. ${st[0]}</h2><div class="grid">${ps.map(p => `<a href="#/tam/${p}">${p}</a>`).join("")}</div><p class="small"><a href="#/c/lap${si}">Mở các việc của chặng này ›</a></p>` : ""; }).join("") + (Object.keys(P).some(p => !seen.has(p)) ? `<h2>Tấm khác</h2><div class="grid">${Object.keys(P).filter(p => !seen.has(p)).map(p => `<a href="#/tam/${p}">${p}</a>`).join("")}</div>` : ""); }
  } else if (a === "hoc"){
    tab = "hoc"; html = `<h1>Học nghề</h1><div class="list">${CH.find(c => c.id === "tap").items.map(s => `<a class="${done(s.id) ? "done" : ""}" href="${go(s)}"><span>${s.t}</span><span>›</span></a>`).join("")}</div>`;
  } else if (a === "3d"){
    tab = "3d"; const si = b == null ? STAGES.length - 1 : +b;
    html = `<h1>Mô hình</h1><div class="v3d" data-upto="${si}"></div><p class="small muted">Chọn chặng để xem chuồng lắp đến đâu.</p><div class="list">${STAGES.map((s, i) => `<a class="${i === si ? "done" : ""}" href="#/3d/${i}"><span>${i+1}. ${s[0]}</span><span>${i === si ? "đang xem" : "›"}</span></a>`).join("")}</div>`;
  } else html = home();
  $("#app").innerHTML = html; $("#nav2").innerHTML = nav; tabs(tab); document.body.classList.toggle("has-nav", !!nav);
  mount3d();
  window.scrollTo(0, keep ? y : 0);
}
function mount3d(){
  const el = document.querySelector(".v3d"); if (!el){ if (three.scene) disposeScene(three.scene); three.scene = null; return; }
  const all = STAGE_PARTS.flat(), d = el.dataset;
  if (d.joint && view.cfg) show3d(el, view.cfg);
  else if (d.model) show3d(el, {parts:all});
  else if (d.upto != null){ const i = +d.upto; show3d(el, {parts:STAGE_PARTS.slice(0, i+1).flat()}); }
  else if (d.stage != null){ const i = +d.stage; show3d(el, {parts:STAGE_PARTS.slice(0, i).flat(), hot:STAGE_PARTS[i], names:true}); }
  else if (d.place){
    const [si, p] = d.place.split(":"), now = +si === 0 ? ["AF","AL","AR","AM1","AM2","AB"] : STAGE_PARTS[+si].slice();
    const parts = STAGE_PARTS.slice(0, +si).flat().concat(now.slice(0, now.indexOf(p) + 1));
    show3d(el, {parts, hot:[p], names:true, dir: p === "BW" ? [-.6, -1, .7] : null});
  }
}
document.addEventListener("click", e => {
  const t = e.target;
  const tick = t.closest("[data-tick]");
  if (tick){ const id = tick.dataset.tick; if (done(id)) delete S.st.done[id]; else S.st.done[id] = 1; save();
    tick.setAttribute("aria-pressed", done(id)); tick.querySelector(".bx").textContent = done(id) ? "✓" : ""; return; }
  const md = t.closest("[data-mode]");
  if (md){ S.st.mode = md.dataset.mode; save(); render(true); return; }
  const dn = t.closest("[data-done]");
  if (dn){ const i = +dn.dataset.done; S.st.done[SCREENS[i].id] = 1; save(); const nx = SCREENS.slice(i+1).find(x => !done(x.id)) || SCREENS.find(x => !done(x.id)); location.hash = nx ? go(nx) : "#/"; return; }
  const sel = t.closest("[data-sel]"), pt = t.closest("[data-pt]");
  if (sel || pt){
    let key, i;
    if (sel){ const v = sel.dataset.sel, k = v.lastIndexOf(":"); key = v.slice(0, k); i = +v.slice(k+1); }
    else { const f = pt.closest("[data-face]"); if (!f) return; key = f.dataset.face; i = +pt.dataset.pt; }
    view.sel[key] = i;
    // vẽ lại riêng hình phẳng, giữ nguyên góc xoay 3D
    const figEl = document.querySelector(`[data-face="${CSS.escape(key)}"]`);
    const tmp = document.createElement("div"); const cur = view.faces && view.faces[key];
    if (figEl && cur){ tmp.innerHTML = faceSvg(cur.p, cur.fk, cur.pts, {sel:i, targets:cur.targets}); figEl.replaceChild(tmp.firstChild, figEl.querySelector("svg")); }
    document.querySelectorAll("[data-sel]").forEach(b => { if (b.dataset.sel.startsWith(key + ":")) b.setAttribute("aria-pressed", b.dataset.sel === key + ":" + i); });
    return;
  }
  const cp = t.closest("[data-copy]");
  if (cp){ const txt = document.getElementById(cp.dataset.copy).textContent; navigator.clipboard.writeText(txt).then(() => cp.textContent = "Đã chép", () => cp.textContent = "Giữ ngón tay vào chữ để chép"); }
});
const _fv = faceView;
faceView = function(p, fk, pts, key, targets){ (view.faces = view.faces || {})[key] = {p, fk, pts, targets}; return _fv(p, fk, pts, key, targets); };
window.addEventListener("hashchange", () => render(false));
window.NHA = {faceSvg, ptText, frame, sheetSvg, joint, show3d, draw3d, three, STAGES, STAGE_PARTS, PLACE, CHECKS, TOOLS, STUFF, HOW, SC, FNAME, faceKey, stageOf, panelPrep};
if (!window.NHA_NOAPP){ init3d(); render(false); bootDb(); } else init3d();
})();
