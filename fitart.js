"use strict";
/* Hình minh hoạ vẽ bằng SVG: tư thế bài tập (2 nhịp), khung quay, cách đo số đo */
(function(){
const INK = "#392630", ROSE = "#E85C91", BLUSH = "#FADCE8", LINE = "#EFDDE3", MUTED = "#806C75";
const P = o => o;
/* điểm: h đầu, n cổ/vai, e khuỷu, w cổ tay, p hông, k gối, a cổ chân, f mũi chân; k2 a2 chân sau; e2 w2 tay sau */
const POSE = {
  stand:      P({h:[60,16],n:[60,29],e:[60,46],w:[60,62],p:[60,64],k:[60,86],a:[60,108],f:[68,108]}),
  goblet1:    P({h:[60,16],n:[60,29],e:[52,44],w:[62,38],p:[60,64],k:[60,86],a:[60,108],f:[68,108],db:"w"}),
  goblet2:    P({h:[66,42],n:[62,53],e:[64,66],w:[72,58],p:[44,80],k:[70,84],a:[62,108],f:[72,108],db:"w"}),
  hinge1:     P({h:[60,16],n:[60,29],e:[60,46],w:[60,62],p:[60,64],k:[62,86],a:[60,108],f:[68,108],db:"w"}),
  hinge2:     P({h:[88,50],n:[78,52],e:[78,68],w:[78,84],p:[50,60],k:[56,84],a:[56,108],f:[64,108],db:"w"}),
  lunge1:     P({h:[60,16],n:[60,29],e:[60,46],w:[60,62],p:[60,64],k:[64,86],a:[62,108],f:[70,108],k2:[54,86],a2:[50,108]}),
  lunge2:     P({h:[60,34],n:[60,46],e:[60,62],w:[60,76],p:[60,78],k:[82,90],a:[82,108],f:[90,108],k2:[48,104],a2:[34,104]}),
  bridge1:    P({h:[14,100],n:[26,100],e:[38,104],w:[52,106],p:[64,100],k:[82,82],a:[92,106],f:[98,106],mat:1}),
  bridge2:    P({h:[14,100],n:[28,96],e:[38,104],w:[52,106],p:[64,78],k:[86,80],a:[92,106],f:[98,106],mat:1}),
  thrust1:    P({h:[18,72],n:[30,76],e:[40,90],w:[52,96],p:[58,98],k:[82,84],a:[90,108],f:[98,108],bench:[4,78,36,108],db:"p"}),
  thrust2:    P({h:[18,72],n:[30,76],e:[40,82],w:[52,80],p:[62,76],k:[86,78],a:[90,108],f:[98,108],bench:[4,78,36,108],db:"p"}),
  plank1:     P({h:[20,72],n:[30,76],e:[30,98],w:[42,98],p:[66,84],k:[84,90],a:[102,98],f:[106,102],mat:1}),
  plank2:     P({h:[20,72],n:[30,76],e:[30,98],w:[42,98],p:[66,82],k:[84,88],a:[102,98],f:[106,102],mat:1,hold:1}),
  side1:      P({h:[18,70],n:[28,76],e:[28,98],w:[40,98],p:[66,96],k:[84,100],a:[102,104],f:[106,104],mat:1}),
  side2:      P({h:[18,66],n:[28,72],e:[28,98],w:[40,98],p:[66,80],k:[84,90],a:[102,102],f:[106,102],mat:1,e2:[24,56],w2:[22,40]}),
  dead1:      P({h:[14,98],n:[24,96],e:[26,80],w:[28,64],p:[60,96],k:[62,76],a:[80,76],f:[84,72],mat:1}),
  dead2:      P({h:[14,98],n:[24,96],e:[12,88],w:[4,82],p:[60,96],k:[80,92],a:[102,96],f:[106,92],mat:1,k2:[62,76],a2:[80,76],e2:[26,80],w2:[28,64]}),
  bird1:      P({h:[22,60],n:[32,64],e:[32,82],w:[32,98],p:[74,64],k:[74,98],a:[94,98],f:[96,96],mat:1}),
  bird2:      P({h:[22,58],n:[32,64],e:[18,60],w:[4,56],p:[74,64],k:[92,62],a:[112,58],f:[114,54],mat:1,k2:[74,98],a2:[94,98],e2:[32,82],w2:[32,98]}),
  push1:      P({h:[20,60],n:[32,64],e:[32,82],w:[32,98],p:[70,82],k:[90,98],a:[104,90],f:[108,86],mat:1}),
  push2:      P({h:[20,84],n:[32,88],e:[46,82],w:[32,98],p:[70,92],k:[90,98],a:[104,90],f:[108,86],mat:1}),
  incl1:      P({h:[30,40],n:[40,48],e:[36,60],w:[32,70],p:[72,74],k:[88,90],a:[104,108],f:[110,108],bench:[18,70,44,108]}),
  incl2:      P({h:[28,56],n:[38,62],e:[50,60],w:[32,70],p:[72,82],k:[88,94],a:[104,108],f:[110,108],bench:[18,70,44,108]}),
  pull1:      P({h:[60,42],n:[60,54],e:[50,34],w:[46,16],p:[60,84],k:[82,84],a:[82,108],f:[90,108],bar:[30,16,90,16],seat:[44,84,76,90]}),
  pull2:      P({h:[60,42],n:[60,54],e:[44,62],w:[48,46],p:[60,84],k:[82,84],a:[82,108],f:[90,108],bar:[30,46,90,46],seat:[44,84,76,90]}),
  row1:       P({h:[44,46],n:[46,58],e:[64,68],w:[84,70],p:[46,92],k:[70,80],a:[94,94],f:[96,88],cable:[84,70,112,70],seat:[30,92,62,98]}),
  row2:       P({h:[42,46],n:[44,58],e:[34,72],w:[54,72],p:[46,92],k:[70,80],a:[94,94],f:[96,88],cable:[54,72,112,70],seat:[30,92,62,98]}),
  press1:     P({h:[60,30],n:[60,42],e:[46,46],w:[46,30],p:[60,78],k:[82,80],a:[82,108],f:[90,108],seat:[46,78,76,84],db:"w",e2:[74,46],w2:[74,30]}),
  press2:     P({h:[60,30],n:[60,42],e:[50,22],w:[50,6],p:[60,78],k:[82,80],a:[82,108],f:[90,108],seat:[46,78,76,84],db:"w",e2:[70,22],w2:[70,6]}),
  curl1:      P({h:[60,16],n:[60,29],e:[60,46],w:[60,62],p:[60,64],k:[60,86],a:[60,108],f:[68,108],db:"w"}),
  curl2:      P({h:[60,16],n:[60,29],e:[60,46],w:[70,32],p:[60,64],k:[60,86],a:[60,108],f:[68,108],db:"w"}),
  row_db1:    P({h:[86,46],n:[76,50],e:[76,66],w:[76,82],p:[50,58],k:[56,84],a:[56,108],f:[64,108],db:"w"}),
  row_db2:    P({h:[86,46],n:[76,50],e:[64,44],w:[66,58],p:[50,58],k:[56,84],a:[56,108],f:[64,108],db:"w"}),
  sq_db1:     P({h:[60,16],n:[60,29],e:[56,46],w:[54,62],p:[60,64],k:[60,86],a:[60,108],f:[68,108],db:"w"}),
  sq_db2:     P({h:[66,42],n:[62,53],e:[60,70],w:[58,84],p:[44,80],k:[70,84],a:[62,108],f:[72,108],db:"w"}),
  run1:       P({h:[64,16],n:[62,28],e:[52,40],w:[60,50],p:[58,62],k:[74,76],a:[68,94],f:[76,96],k2:[50,84],a2:[38,98],e2:[70,40],w2:[78,30]}),
  run2:       P({h:[64,16],n:[62,28],e:[70,40],w:[78,32],p:[58,62],k:[52,84],a:[42,100],f:[50,104],k2:[74,76],a2:[68,94],e2:[52,40],w2:[60,50]}),
  walk1:      P({h:[60,16],n:[60,28],e:[54,44],w:[56,58],p:[60,64],k:[66,86],a:[70,108],f:[78,108],k2:[56,86],a2:[50,108],e2:[66,44],w2:[70,56]}),
  walk2:      P({h:[60,16],n:[60,28],e:[66,44],w:[70,56],p:[60,64],k:[56,86],a:[50,108],f:[58,108],k2:[66,86],a2:[70,108],e2:[54,44],w2:[56,58]}),
  hoop1:      P({h:[58,16],n:[58,29],e:[48,40],w:[46,28],p:[62,64],k:[60,86],a:[60,108],f:[68,108],hoop:[62,60],e2:[70,40],w2:[72,28]}),
  hoop2:      P({h:[62,16],n:[62,29],e:[52,40],w:[50,28],p:[56,64],k:[60,86],a:[60,108],f:[68,108],hoop:[56,60],e2:[74,40],w2:[76,28]}),
  stretch1:   P({h:[60,16],n:[60,29],e:[60,46],w:[60,62],p:[60,64],k:[60,86],a:[60,108],f:[68,108]}),
  stretch2:   P({h:[84,60],n:[76,54],e:[82,72],w:[86,88],p:[52,62],k:[70,84],a:[88,104],f:[96,98],k2:[50,86],a2:[46,108]}),
  warm1:      P({h:[60,16],n:[60,29],e:[48,24],w:[40,12],p:[60,64],k:[52,86],a:[46,108],f:[40,108],e2:[72,24],w2:[80,12],k2:[68,86],a2:[74,108]}),
  warm2:      P({h:[60,16],n:[60,29],e:[56,46],w:[54,62],p:[60,64],k:[58,86],a:[58,108],f:[66,108],e2:[64,46],w2:[66,62]}),
  abd1:       P({h:[54,40],n:[54,52],e:[48,66],w:[50,78],p:[54,84],k:[78,82],a:[80,106],f:[88,106],seat:[40,84,70,90],k2:[76,86],a2:[78,106]}),
  abd2:       P({h:[54,40],n:[54,52],e:[48,66],w:[50,78],p:[54,84],k:[84,72],a:[86,104],f:[94,104],seat:[40,84,70,90],k2:[74,96],a2:[76,108]}),
  incw1:      P({h:[60,14],n:[60,26],e:[54,42],w:[56,56],p:[60,62],k:[68,82],a:[70,100],f:[78,98],k2:[56,84],a2:[50,104],slope:1}),
  incw2:      P({h:[60,14],n:[60,26],e:[66,42],w:[70,54],p:[60,62],k:[54,82],a:[50,104],f:[58,102],k2:[68,82],a2:[70,100],slope:1})
};
const EXPOSE = {goblet:["goblet1","goblet2"], rdl:["hinge1","hinge2"], hipthrust:["thrust1","thrust2"], lunge:["lunge1","lunge2"], abduct:["abd1","abd2"],
  deadbug:["dead1","dead2"], plank:["plank1","plank2"], sideplank:["side1","side2"], incline:["incw1","incw2"], pulldown:["pull1","pull2"], row:["row1","row2"],
  ohp:["press1","press2"], pushup_in:["incl1","incl2"], pushup_k:["push1","push2"], curl_push:["curl1","curl2"], birddog:["bird1","bird2"],
  sq_bw:["stand","goblet2"], sq_db:["sq_db1","sq_db2"], bridge:["bridge1","bridge2"], band_row:["row_db1","row_db2"], hoop:["hoop1","hoop2"],
  stretch:["stretch1","stretch2"], walkrun:["walk1","run1"], run:["run1","run2"], walk:["walk1","walk2"], warm_gen:["warm1","warm2"]};
const L = (a, b, c, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function fig(q, dx){
  const g = []; const T = (x) => [x[0] + dx, x[1]];
  if (q.mat) g.push(`<rect x="${dx+2}" y="108" width="116" height="4" rx="2" fill="${BLUSH}"/>`);
  if (q.slope) g.push(`<path d="M${dx+8} 110 L${dx+112} 96" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`);
  if (q.bench) g.push(`<rect x="${q.bench[0]+dx}" y="${q.bench[1]}" width="${q.bench[2]-q.bench[0]}" height="${q.bench[3]-q.bench[1]}" rx="3" fill="${LINE}"/>`);
  if (q.seat) g.push(`<rect x="${q.seat[0]+dx}" y="${q.seat[1]}" width="${q.seat[2]-q.seat[0]}" height="${q.seat[3]-q.seat[1]+18}" rx="3" fill="${LINE}"/>`);
  if (q.bar) g.push(L(T([q.bar[0],q.bar[1]]), T([q.bar[2],q.bar[3]]), MUTED, 3), L(T([60,0]), T([60,q.bar[1]]), LINE, 2));
  if (q.cable) g.push(L(T([q.cable[0],q.cable[1]]), T([q.cable[2],q.cable[3]]), MUTED, 2));
  const back = "#C9AEB9";
  if (q.k2) g.push(L(T(q.p), T(q.k2), back, 7), L(T(q.k2), T(q.a2), back, 7));
  if (q.e2) g.push(L(T(q.n), T(q.e2), back, 6), L(T(q.e2), T(q.w2), back, 6));
  g.push(L(T(q.n), T(q.p), INK, 9), L(T(q.p), T(q.k), INK, 8), L(T(q.k), T(q.a), INK, 7));
  if (q.f) g.push(L(T(q.a), T(q.f), INK, 5));
  g.push(L(T(q.n), T(q.e), ROSE, 6), L(T(q.e), T(q.w), ROSE, 6));
  g.push(`<circle cx="${q.h[0]+dx}" cy="${q.h[1]}" r="8.5" fill="${INK}"/>`);
  if (q.db){ const c = T(q.db === "p" ? q.p : q.w); g.push(`<rect x="${c[0]-7}" y="${c[1]-3}" width="14" height="6" rx="2" fill="${MUTED}"/><rect x="${c[0]-9}" y="${c[1]-5}" width="4" height="10" rx="1.5" fill="${INK}"/><rect x="${c[0]+5}" y="${c[1]-5}" width="4" height="10" rx="1.5" fill="${INK}"/>`); }
  if (q.hoop) g.push(`<ellipse cx="${q.hoop[0]+dx}" cy="${q.hoop[1]}" rx="22" ry="6" fill="none" stroke="${ROSE}" stroke-width="3"/>`);
  return g.join("");
}
window.PUMART = {
  ex(key){
    const pr = EXPOSE[key]; if (!pr) return "";
    const a = POSE[pr[0]], b = POSE[pr[1]];
    return `<svg class="f-pose" viewBox="0 0 260 122" role="img" aria-label="Hình minh hoạ 2 nhịp của bài tập">
      <rect x="0" y="0" width="120" height="122" rx="12" fill="#FFF8F5"/><rect x="140" y="0" width="120" height="122" rx="12" fill="#FFF8F5"/>
      ${fig(a, 0)}${fig(b, 140)}
      <path d="M124 61 l10 0 m-4 -4 l4 4 l-4 4" stroke="${ROSE}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <text x="8" y="14" font-size="11" font-weight="800" fill="${MUTED}">1</text><text x="148" y="14" font-size="11" font-weight="800" fill="${MUTED}">2</text></svg>`;
  },
  measure(){
    return `<svg class="f-pic" viewBox="0 0 240 200" role="img" aria-label="Chỗ đo eo, hông, đùi">
      <rect width="240" height="200" rx="14" fill="#FFF8F5"/>
      <circle cx="80" cy="28" r="14" fill="${INK}"/>
      <path d="M62 46 Q80 40 98 46 L104 92 Q80 100 56 92 Z" fill="${BLUSH}" stroke="${INK}" stroke-width="2"/>
      <path d="M56 92 Q80 100 104 92 L110 122 Q80 132 50 122 Z" fill="#F6C9DA" stroke="${INK}" stroke-width="2"/>
      <path d="M52 122 L60 186 M76 128 L72 186 M84 128 L88 186 M108 122 L100 186" stroke="${INK}" stroke-width="2"/>
      <line x1="50" y1="86" x2="110" y2="86" stroke="${ROSE}" stroke-width="4" stroke-dasharray="5 3"/>
      <line x1="46" y1="116" x2="114" y2="116" stroke="${ROSE}" stroke-width="4" stroke-dasharray="5 3"/>
      <line x1="84" y1="150" x2="106" y2="150" stroke="${ROSE}" stroke-width="4" stroke-dasharray="5 3"/>
      <g font-size="13" font-weight="800" fill="${INK}"><text x="124" y="90">Eo: ngang rốn</text><text x="124" y="120">Hông: chỗ mông to nhất</text><text x="124" y="154">Đùi: giữa đùi phải</text></g>
      <g font-size="11" fill="${MUTED}" font-weight="700"><text x="124" y="34">Thước sát da,</text><text x="124" y="48">không siết, thở ra</text><text x="124" y="62">bình thường</text></g></svg>`;
  },
  shot(k){
    const frame = (inner, label) => `<svg class="f-shot" viewBox="0 0 200 128" role="img" aria-label="${label}"><rect width="200" height="128" rx="12" fill="#FFF8F5"/>${inner}</svg>`;
    const person = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="7" fill="${INK}"/><path d="M0 -26 L0 4 M0 4 L-8 30 M0 4 L8 30 M0 -20 L-10 -4 M0 -20 L10 -4" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
    const phone = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r||0})"><rect x="-9" y="-15" width="18" height="30" rx="3" fill="${ROSE}"/><circle cx="0" cy="-10" r="2" fill="#fff"/></g>`;
    const tripod = (x, y) => `<path d="M${x} ${y} L${x-10} ${y+30} M${x} ${y} L${x+10} ${y+30} M${x} ${y} L${x} ${y+30}" stroke="${MUTED}" stroke-width="2.5"/>`;
    const S = {
      fixed: frame(`${person(140, 76, 1.2)}${tripod(46, 74)}${phone(46, 64, 0)}<path d="M58 62 L118 54 M58 66 L118 100" stroke="${ROSE}" stroke-width="1.5" stroke-dasharray="4 3"/><text x="18" y="120" font-size="11" font-weight="800" fill="${INK}">Chân máy · chéo 45° · cách 2–3 m</text>`, "Máy trên chân, góc chéo"),
      top: frame(`<ellipse cx="100" cy="74" rx="44" ry="30" fill="${LINE}"/><circle cx="100" cy="74" r="20" fill="#fff" stroke="${MUTED}" stroke-width="2"/><path d="M56 104 q10 -14 22 -16 M144 104 q-10 -14 -22 -16" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/>${phone(100, 16, 90)}<path d="M100 26 L100 44" stroke="${ROSE}" stroke-width="2" stroke-dasharray="3 3"/><text x="10" y="122" font-size="11" font-weight="800" fill="${INK}">Máy chĩa từ trên xuống bàn</text>`, "Quay từ trên xuống"),
      selfie: frame(`<rect x="70" y="10" width="60" height="104" rx="8" fill="#fff" stroke="${ROSE}" stroke-width="3"/><circle cx="100" cy="52" r="18" fill="${INK}"/><path d="M76 112 q24 -40 48 0" fill="${INK}"/><text x="136" y="40" font-size="11" font-weight="800" fill="${INK}">Mặt ở 1/3</text><text x="136" y="54" font-size="11" font-weight="800" fill="${INK}">trên khung</text><text x="6" y="122" font-size="11" font-weight="800" fill="${INK}">Cầm ngang mặt, 1 sải tay</text>`, "Selfie nói vào máy"),
      walk: frame(`${person(92, 78, 1.2)}<path d="M118 70 l10 0 M120 80 l12 0 M118 90 l10 0" stroke="${ROSE}" stroke-width="2.5" stroke-linecap="round"/>${phone(66, 46, -15)}<text x="10" y="122" font-size="11" font-weight="800" fill="${INK}">Máy cao hơn mắt, đi chậm khi nói</text>`, "Vừa đi vừa nói"),
      close: frame(`<rect x="62" y="24" width="76" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="100" y="68" font-size="22" font-weight="900" fill="${INK}" text-anchor="middle">__,_</text><path d="M52 14 h14 M52 14 v14 M148 14 h-14 M148 14 v14 M52 104 h14 M52 104 v-14 M148 104 h-14 M148 104 v-14" stroke="${ROSE}" stroke-width="3"/><text x="10" y="122" font-size="11" font-weight="800" fill="${INK}">Cận vật, giữ yên 3 giây</text>`, "Cận cảnh"),
      pov: frame(`<path d="M10 104 L80 54 L120 54 L190 104" stroke="${LINE}" stroke-width="4" fill="none"/><rect x="88" y="30" width="24" height="24" fill="${BLUSH}"/><rect x="30" y="40" width="30" height="40" fill="${LINE}"/><rect x="140" y="36" width="34" height="44" fill="${LINE}"/><circle cx="174" cy="22" r="10" fill="${INK}"/><rect x="160" y="8" width="28" height="30" rx="5" fill="none" stroke="${ROSE}" stroke-width="2"/><text x="10" y="122" font-size="11" font-weight="800" fill="${INK}">Quay cảnh trước, rồi quay lại mặt Pum</text>`, "Góc nhìn của Pum")
    };
    return S[k] || "";
  }
};
})();
