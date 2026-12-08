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

/* hình động: một người que chuyển động qua lại giữa 2 nhịp, có khớp xương */
function anim(a, b, dur){
  const pt = (q, k, fb) => q[k] || q[fb] || q.p;
  const FB = {k2:"k", a2:"a", e2:"e", w2:"w", f:"a"};
  const kt = 'keyTimes="0;0.45;0.55;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1"';
  const av = (k, i) => { const A = pt(a, k, FB[k]), B = pt(b, k, FB[k]); return `${A[i]};${B[i]};${B[i]};${A[i]}`; };
  const line = (k1, k2, c, w) => { const A1 = pt(a,k1,FB[k1]), A2 = pt(a,k2,FB[k2]);
    return `<line x1="${A1[0]}" y1="${A1[1]}" x2="${A2[0]}" y2="${A2[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round">
      <animate attributeName="x1" values="${av(k1,0)}" dur="${dur}s" repeatCount="indefinite" ${kt}/><animate attributeName="y1" values="${av(k1,1)}" dur="${dur}s" repeatCount="indefinite" ${kt}/>
      <animate attributeName="x2" values="${av(k2,0)}" dur="${dur}s" repeatCount="indefinite" ${kt}/><animate attributeName="y2" values="${av(k2,1)}" dur="${dur}s" repeatCount="indefinite" ${kt}/></line>`; };
  const dot = (k, r, c) => { const A = pt(a,k,FB[k]);
    return `<circle cx="${A[0]}" cy="${A[1]}" r="${r}" fill="${c}"><animate attributeName="cx" values="${av(k,0)}" dur="${dur}s" repeatCount="indefinite" ${kt}/><animate attributeName="cy" values="${av(k,1)}" dur="${dur}s" repeatCount="indefinite" ${kt}/></circle>`; };
  const g = [];
  if (a.mat) g.push(`<rect x="2" y="108" width="116" height="4" rx="2" fill="${BLUSH}"/>`);
  if (a.slope) g.push(`<path d="M8 110 L112 96" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`);
  if (a.bench) g.push(`<rect x="${a.bench[0]}" y="${a.bench[1]}" width="${a.bench[2]-a.bench[0]}" height="${a.bench[3]-a.bench[1]}" rx="3" fill="${LINE}"/>`);
  if (a.seat) g.push(`<rect x="${a.seat[0]}" y="${a.seat[1]}" width="${a.seat[2]-a.seat[0]}" height="${a.seat[3]-a.seat[1]+18}" rx="3" fill="${LINE}"/>`);
  if (a.bar){ const A = a.bar, B = b.bar || a.bar;
    g.push(`<line x1="${A[0]}" y1="${A[1]}" x2="${A[2]}" y2="${A[3]}" stroke="${MUTED}" stroke-width="3"><animate attributeName="y1" values="${A[1]};${B[1]};${B[1]};${A[1]}" dur="${dur}s" repeatCount="indefinite" ${kt}/><animate attributeName="y2" values="${A[3]};${B[3]};${B[3]};${A[3]}" dur="${dur}s" repeatCount="indefinite" ${kt}/></line>`); }
  if (a.cable){ const A = a.cable, B = b.cable || a.cable;
    g.push(`<line x1="${A[0]}" y1="${A[1]}" x2="${A[2]}" y2="${A[3]}" stroke="${MUTED}" stroke-width="2"><animate attributeName="x1" values="${A[0]};${B[0]};${B[0]};${A[0]}" dur="${dur}s" repeatCount="indefinite" ${kt}/></line>`); }
  const back = "#C9AEB9";
  if (a.k2 || b.k2){ g.push(line("p","k2",back,7), line("k2","a2",back,7)); }
  if (a.e2 || b.e2){ g.push(line("n","e2",back,6), line("e2","w2",back,6)); }
  g.push(line("n","p",INK,9), line("p","k",INK,8), line("k","a",INK,7), line("a","f",INK,5), line("n","e",ROSE,6), line("e","w",ROSE,6));
  ["n","e","w","p","k","a"].forEach(k => g.push(dot(k, 3.2, "#fff")));
  if (a.hoop){ const A = a.hoop, B = b.hoop || a.hoop; g.push(`<ellipse cx="${A[0]}" cy="${A[1]}" rx="22" ry="6" fill="none" stroke="${ROSE}" stroke-width="3"><animate attributeName="cx" values="${A[0]};${B[0]};${B[0]};${A[0]}" dur="${dur}s" repeatCount="indefinite" ${kt}/></ellipse>`); }
  g.push(dot("h", 8.5, INK));
  if (a.db){ const k = a.db === "p" ? "p" : "w"; const A = pt(a,k), B = pt(b,k);
    g.push(`<g><rect x="-7" y="-3" width="14" height="6" rx="2" fill="${MUTED}"/><rect x="-9" y="-5" width="4" height="10" rx="1.5" fill="${INK}"/><rect x="5" y="-5" width="4" height="10" rx="1.5" fill="${INK}"/>
      <animateTransform attributeName="transform" type="translate" values="${A[0]} ${A[1]};${B[0]} ${B[1]};${B[0]} ${B[1]};${A[0]} ${A[1]}" dur="${dur}s" repeatCount="indefinite" ${kt}/></g>`); }
  return g.join("");
}
const TEMPO = {plank:"Giữ yên, thở đều", sideplank:"Giữ yên, thở đều", walkrun:"Chạy chậm xen đi bộ", run:"Nhịp chạy đều", walk:"Bước nhanh, vung tay", incline:"Đi dốc đều chân", hoop:"Lắc hông trước sau", warm_gen:"Nhẹ nhàng làm nóng người", stretch:"Giữ mỗi tư thế 30 giây"};
const DUR = {run:1.1, walkrun:1.6, walk:1.6, incline:1.8, hoop:1.2, warm_gen:1.6, plank:3.2, sideplank:3.2};

/* món ăn vẽ phẳng: đĩa hoặc tô, mỗi nguyên liệu một hình */
const FOOD = {
  gao:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="17" ry="12" fill="#fff" stroke="#E8DCCF" stroke-width="1.5"/><circle cx="-6" cy="-2" r="2" fill="#F2EBE2"/><circle cx="4" cy="1" r="2" fill="#F2EBE2"/><circle cx="-1" cy="6" r="2" fill="#F2EBE2"/></g>`,
  gaolut:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="15" ry="10" fill="#D9B98F"/><circle cx="-5" cy="0" r="2" fill="#C29B6B"/><circle cx="4" cy="4" r="2" fill="#C29B6B"/></g>`,
  ga:(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-17" y="-9" width="34" height="18" rx="8" fill="#E8B77A"/><path d="M-10 -6 l6 12 M-2 -6 l6 12 M6 -6 l6 12" stroke="#B9824A" stroke-width="2"/></g>`,
  ca:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-18 0 q14 -13 28 0 q-14 13 -28 0z" fill="#F2D4B8" stroke="#D8A97F" stroke-width="1.5"/><path d="M10 0 l9 -7 v14z" fill="#F2D4B8" stroke="#D8A97F" stroke-width="1.5"/><path d="M-6 -4 v8 M0 -5 v10" stroke="#9BC48A" stroke-width="2"/></g>`,
  tom:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-12 4 a7 7 0 1 1 9 -9" stroke="#F08A5D" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3 6 a7 7 0 1 1 9 -9" stroke="#F08A5D" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
  trung:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="-7" cy="0" rx="8" ry="10" fill="#fff" stroke="#E8DCCF"/><circle cx="-7" cy="1" r="4.5" fill="#F7C548"/><ellipse cx="8" cy="0" rx="8" ry="10" fill="#fff" stroke="#E8DCCF"/><circle cx="8" cy="1" r="4.5" fill="#F7C548"/></g>`,
  rau:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-14 6 q4 -18 14 -14 q-2 12 -14 14z" fill="#6DB36A"/><path d="M0 8 q6 -18 16 -12 q-4 12 -16 12z" fill="#8FCB7B"/><path d="M-6 10 q2 -14 10 -12" stroke="#4E8E4C" stroke-width="1.5" fill="none"/></g>`,
  bongcai:(x,y)=>`<g transform="translate(${x} ${y})"><circle cx="-6" cy="-3" r="6" fill="#4E9A4B"/><circle cx="4" cy="-5" r="6" fill="#5DAA57"/><circle cx="0" cy="2" r="6" fill="#4E9A4B"/><rect x="-2" y="4" width="4" height="8" fill="#9CC98A"/></g>`,
  khoai:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="15" ry="8" fill="#8E5A8A" transform="rotate(-15)"/><ellipse cx="2" cy="-1" rx="9" ry="4.5" fill="#F4B26B" transform="rotate(-15)"/></g>`,
  chuoi:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-14 -4 q14 18 28 0 q-14 10 -28 0z" fill="#F7D560" stroke="#D9B23E" stroke-width="1.5"/></g>`,
  oat:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="18" ry="11" fill="#EFE1C8"/>${[[-8,-2],[-2,3],[5,-3],[9,3],[0,-5],[-6,5]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="2.6" ry="1.6" fill="#D2B98C"/>`).join("")}</g>`,
  banhmi:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-14 10 v-14 q0 -8 7 -8 q4 -4 7 0 q7 0 7 8 v14z" fill="#9A6B43"/><path d="M-10 8 v-11 q0 -5 5 -5 q3 -3 5 0 q5 0 5 5 v11z" fill="#C79B6A"/></g>`,
  bo_tr:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 -13 q12 4 12 14 a12 12 0 0 1 -24 0 q0 -10 12 -14z" fill="#5E8F3E"/><path d="M0 -9 q8 3 8 11 a8 8 0 0 1 -16 0 q0 -8 8 -11z" fill="#C9DE7A"/><circle cx="0" cy="3" r="4" fill="#8A5A2B"/></g>`,
  suachua:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-10 -10 h20 l-3 20 h-14z" fill="#fff" stroke="#E2D6E8" stroke-width="1.5"/><ellipse cx="0" cy="-10" rx="10" ry="3" fill="#F7EFF8"/><circle cx="-3" cy="-11" r="2" fill="#E85C91"/><circle cx="3" cy="-11" r="2" fill="#F08A5D"/></g>`,
  dualeo:(x,y)=>`<g transform="translate(${x} ${y})"><circle cx="-7" cy="0" r="6" fill="#9CCB6F" stroke="#5E8F3E" stroke-width="2"/><circle cx="6" cy="2" r="6" fill="#E8563F"/><circle cx="6" cy="2" r="2.5" fill="#F7A08C"/></g>`,
  bo:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-16 -4 q8 -6 16 0 q8 -6 16 0 l-2 8 q-6 4 -14 0 q-8 4 -14 0z" fill="#8E3B2E"/><path d="M-10 0 h6 M4 0 h6" stroke="#C46A55" stroke-width="2"/></g>`,
  heo:(x,y)=>`<g transform="translate(${x} ${y})">${[[-6,-2],[2,-4],[8,2],[-2,4],[-9,4]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.5" fill="#B5754E"/>`).join("")}</g>`,
  dauhu:(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-14" y="-8" width="12" height="12" rx="2" fill="#F6EBCB" stroke="#E2CF9C"/><rect x="0" y="-4" width="12" height="12" rx="2" fill="#F6EBCB" stroke="#E2CF9C"/></g>`,
  bi:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-10 -6 q10 -6 20 0 q4 12 -10 14 q-14 -2 -10 -14z" fill="#F29A3B"/></g>`,
  bun:(x,y)=>`<g transform="translate(${x} ${y})">${[-8,-3,2,7].map(a=>`<path d="M${a-6} -6 q6 6 0 12 q-6 6 0 10" stroke="#fff" stroke-width="2.5" fill="none" transform="translate(${a/2} 0)"/>`).join("")}<ellipse cx="0" cy="0" rx="16" ry="11" fill="none" stroke="#E8DCCF"/></g>`,
  mien:(x,y)=>`<g transform="translate(${x} ${y})">${[-6,0,6].map(a=>`<path d="M${a} -9 q-6 6 0 10 q6 4 0 9" stroke="#D8CDB8" stroke-width="2" fill="none"/>`).join("")}</g>`,
  traicay:(x,y)=>`<g transform="translate(${x} ${y})"><circle cx="-5" cy="0" r="8" fill="#F5A33A"/><path d="M-5 -8 q2 -4 6 -4" stroke="#5E8F3E" stroke-width="2" fill="none"/><circle cx="8" cy="3" r="6" fill="#B7D86B"/></g>`,
  suadn:(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="-12" width="16" height="22" rx="2" fill="#F3EAD3" stroke="#D9C9A0"/><rect x="-8" y="-4" width="16" height="6" fill="#9CCB6F"/></g>`,
  sua:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-8 -12 h16 l-2 22 h-12z" fill="#fff" stroke="#D8D2DE" stroke-width="1.5"/><path d="M-7 -6 h14" stroke="#EFEAF2" stroke-width="4"/></g>`,
  hat:(x,y)=>`<g transform="translate(${x} ${y})">${[[-6,-2],[0,-5],[6,-1],[-2,4],[5,5]].map(([a,b],i)=>`<ellipse cx="${a}" cy="${b}" rx="4" ry="3" fill="${i%2?"#B98552":"#D7A46A"}"/>`).join("")}</g>`,
  whey:(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="-12" width="16" height="24" rx="4" fill="#E85C91"/><rect x="-8" y="-12" width="16" height="6" rx="2" fill="#392630"/></g>`,
  chia:()=>"", dau:()=>"", gia_vi:()=>""
};
const EAT = {
  e_banhuot:["bun","ga","rau","dualeo"], e_pho:["bun","ga","rau"], e_bundo:["bun","tom","rau","bo"], e_chay:["dauhu","rau","bongcai","gao"],
  e_bunrieu:["bun","dauhu","tom","rau"], e_comga:["gao","ga","rau","dualeo"], e_free:["bo","khoai","dualeo","rau"], e_tiec:["ga","tom","rau","gao"], e_tatnien:["ga","bo","rau","gao"]
};
const SOUP = {d_canh:"#F7D9A8", l_mien:"#F3E6C8", e_pho:"#F3E6C8", e_bundo:"#E8563F", e_bunrieu:"#F08A5D", b_oat:"#F3E6C8"};
function dish(code, ings){
  const keys = (EAT[code] || ings.map(i => i[0])).filter(k => FOOD[k] && !["chia","dau","gia_vi"].includes(k)).slice(0, 4);
  const pos = [[100,54],[66,76],[134,76],[100,96]];
  const soup = SOUP[code];
  const base = soup
    ? `<ellipse cx="100" cy="74" rx="66" ry="44" fill="#fff" stroke="#E8DCE3" stroke-width="3"/><ellipse cx="100" cy="70" rx="56" ry="34" fill="${soup}"/>`
    : `<ellipse cx="100" cy="76" rx="74" ry="44" fill="#fff" stroke="#E8DCE3" stroke-width="3"/><ellipse cx="100" cy="76" rx="58" ry="32" fill="#FBF6F2"/>`;
  return `<svg class="f-dish" viewBox="0 0 200 128" role="img" aria-label="Hình minh hoạ món ăn"><rect width="200" height="128" rx="14" fill="#FFF0F5"/>
    <path d="M14 116 h172" stroke="#F3DCE6" stroke-width="6" stroke-linecap="round"/>${base}${keys.map((k, i) => `<g transform="translate(${pos[i][0]} ${pos[i][1]}) scale(${keys.length > 2 ? 1.35 : 1.7})">${FOOD[k](0, 0)}</g>`).join("")}
    <path d="M178 30 v60 M172 30 v14 q6 6 12 0 v-14" stroke="#C9AEB9" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}

/* cảnh minh hoạ cho từng hoạt động */
function scene(k){
  const W = (inner, label) => `<svg class="f-scene" viewBox="0 0 200 120" role="img" aria-label="${label}"><rect width="200" height="120" rx="14" fill="#FFF0F5"/>${inner}</svg>`;
  const pum = (x, y, s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-30" r="7" fill="${INK}"/><path d="M-6 -36 q6 -8 12 0" fill="${ROSE}"/><path d="M0 -22 L0 4 M0 4 L-7 26 M0 4 L7 26" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M0 -18 L-9 -4 M0 -18 L9 -4" stroke="${ROSE}" stroke-width="5" stroke-linecap="round"/></g>`;
  const S = {
    market: W(`<rect x="10" y="40" width="56" height="10" fill="${ROSE}"/><rect x="72" y="40" width="56" height="10" fill="#9CCB6F"/><rect x="134" y="40" width="56" height="10" fill="#F5A33A"/>
      <rect x="14" y="50" width="48" height="30" fill="#FBE3EC"/><rect x="76" y="50" width="48" height="30" fill="#E8F3DD"/><rect x="138" y="50" width="48" height="30" fill="#FDEBD3"/>
      ${FOOD.rau(38,66)}${FOOD.ca(100,66)}${FOOD.traicay(162,66)}${pum(100,108,0.7)}`, "Đi chợ"),
    super: W(`${[20,60,100,140].map(x=>`<rect x="${x}" y="18" width="34" height="70" fill="#fff" stroke="${LINE}" stroke-width="2"/>${[30,50,70].map(y=>`<path d="M${x} ${y} h34" stroke="${LINE}" stroke-width="2"/><rect x="${x+4}" y="${y-8}" width="8" height="8" fill="#F7C548"/><rect x="${x+14}" y="${y-8}" width="8" height="8" fill="#9CCB6F"/><rect x="${x+24}" y="${y-8}" width="6" height="8" fill="${ROSE}"/>`).join("")}`).join("")}
      <path d="M118 92 h40 l-6 14 h-28z" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="128" cy="110" r="3" fill="${INK}"/><circle cx="150" cy="110" r="3" fill="${INK}"/>${pum(92,108,0.7)}`, "Siêu thị"),
    gym: W(`<rect x="0" y="92" width="200" height="28" fill="#F3DCE6"/><path d="M30 30 v62 M80 30 v62 M30 30 h50" stroke="${MUTED}" stroke-width="4"/><path d="M40 60 h30" stroke="${INK}" stroke-width="4"/><rect x="34" y="54" width="6" height="12" fill="${INK}"/><rect x="70" y="54" width="6" height="12" fill="${INK}"/>
      <rect x="120" y="70" width="60" height="8" rx="4" fill="${LINE}"/>${[126,138,150,162,174].map(x=>`<rect x="${x-3}" y="62" width="6" height="8" fill="${MUTED}"/>`).join("")}${pum(100,96,0.8)}`, "Phòng gym"),
    yoga: W(`<rect x="30" y="96" width="140" height="8" rx="4" fill="${ROSE}"/><circle cx="100" cy="44" r="8" fill="${INK}"/><path d="M100 52 L100 78 L76 96 M100 78 L124 96 M100 58 L74 40 M100 58 L126 40" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M150 30 q10 -10 20 0 q-10 10 -20 0" fill="#9CCB6F"/><rect x="156" y="30" width="8" height="20" fill="#C79B6A"/>`, "Lớp yoga"),
    run: W(`<path d="M0 100 q60 -20 100 -6 t100 -10 v36 h-200z" fill="#E8F3DD"/><circle cx="160" cy="26" r="12" fill="#F7C548"/>${[24,52,176].map(x=>`<rect x="${x-2}" y="58" width="4" height="22" fill="#9A6B43"/><circle cx="${x}" cy="52" r="12" fill="#8FCB7B"/>`).join("")}${pum(100,88,0.8)}<path d="M80 70 h-12 M82 78 h-16" stroke="${ROSE}" stroke-width="2.5" stroke-linecap="round"/>`, "Chạy bộ ngoài trời"),
    home: W(`<rect x="0" y="94" width="200" height="26" fill="#F3DCE6"/><rect x="24" y="24" width="44" height="34" fill="#fff" stroke="${LINE}" stroke-width="3"/><path d="M46 24 v34 M24 41 h44" stroke="${LINE}" stroke-width="2"/><rect x="60" y="94" width="90" height="6" rx="3" fill="${ROSE}"/>${pum(104,92,0.8)}<rect x="150" y="60" width="30" height="34" fill="#E9D5C4"/>`, "Tập tại nhà"),
    shop: W(`<rect x="20" y="26" width="160" height="66" fill="#fff" stroke="${LINE}" stroke-width="3"/><path d="M20 26 h160 l-10 -14 h-140z" fill="${ROSE}"/>${[40,72,104,136].map(x=>`<path d="M${x} 70 q8 -12 22 -6 v8 h-22z" fill="${x%64?INK:MUTED}"/>`).join("")}<path d="M28 76 h144" stroke="${LINE}" stroke-width="3"/>${pum(100,112,0.55)}`, "Cửa hàng"),
    unbox: W(`<rect x="62" y="50" width="76" height="52" fill="#E9C79B" stroke="#B98552" stroke-width="2"/><path d="M62 50 l-14 -16 h56 l-4 16 M138 50 l14 -16 h-48" fill="#F3DBB5" stroke="#B98552" stroke-width="2"/><path d="M100 30 v-14 M90 22 l10 -8 10 8" stroke="${ROSE}" stroke-width="3" fill="none" stroke-linecap="round"/><text x="100" y="82" font-size="13" font-weight="900" text-anchor="middle" fill="#8A5A2B">PUM THỬ</text>`, "Mở hộp"),
    scale: W(`<rect x="66" y="40" width="68" height="62" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="80" y="50" width="40" height="18" rx="4" fill="#F3EAF0"/><text x="100" y="64" font-size="13" font-weight="900" text-anchor="middle" fill="${INK}">__,_ kg</text><path d="M40 70 q-12 0 -12 12 M160 70 q12 0 12 12" stroke="${ROSE}" stroke-width="3" fill="none" stroke-dasharray="4 4"/>`, "Cân và đo"),
    church: W(`<rect x="0" y="0" width="200" height="120" rx="14" fill="#2E2340"/><path d="M40 100 v-40 l60 -30 60 30 v40z" fill="#8A5A2B"/><path d="M40 60 l60 -30 60 30" stroke="#C79B6A" stroke-width="6" fill="none"/><path d="M100 10 v20 M92 18 h16" stroke="#F7C548" stroke-width="3"/>${[30,60,90,120,150,180].map((x,i)=>`<circle cx="${x}" cy="${104 - (i%2)*4}" r="3" fill="${i%2?"#F7C548":"#E85C91"}"/>`).join("")}<path d="M10 104 L190 100" stroke="#F7C548" stroke-width="1" stroke-dasharray="2 6"/><polygon points="168,50 176,80 160,80" fill="#5E8F3E"/><circle cx="168" cy="48" r="3" fill="#F7C548"/>`, "Đêm Noel ở nhà thờ"),
    square: W(`<rect x="0" y="0" width="200" height="120" rx="14" fill="#2E2340"/>${[[40,30],[100,20],[160,34]].map(([x,y])=>`<g stroke="${ROSE}" stroke-width="2">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${x}" y1="${y}" x2="${x+14*Math.cos(a*Math.PI/180)}" y2="${y+14*Math.sin(a*Math.PI/180)}"/>`).join("")}</g>`).join("")}<rect x="50" y="70" width="100" height="16" fill="#E85C91"/><rect x="40" y="86" width="120" height="20" fill="#5A3E52"/>${[50,70,90,110,130,150].map(x=>`<circle cx="${x}" cy="112" r="5" fill="#C9AEB9"/>`).join("")}`, "Quảng trường đêm"),
    flower: W(`${[20,50,80,110,140,170].map((x,i)=>`<rect x="${x-10}" y="78" width="20" height="18" fill="#C46A55"/><circle cx="${x}" cy="66" r="13" fill="${i%2?"#F7C548":"#F5A33A"}"/>${[0,72,144,216,288].map(a=>`<circle cx="${x+7*Math.cos(a*Math.PI/180)}" cy="${66+7*Math.sin(a*Math.PI/180)}" r="3" fill="#fff" opacity=".6"/>`).join("")}`).join("")}${pum(100,112,0.5)}`, "Chợ hoa Tết"),
    clean: W(`<rect x="0" y="94" width="200" height="26" fill="#F3DCE6"/><rect x="120" y="20" width="56" height="44" fill="#DDF0FA" stroke="${LINE}" stroke-width="3"/><path d="M130 30 l10 10 M150 26 l14 14" stroke="#fff" stroke-width="3"/>${pum(80,92,0.8)}<path d="M94 74 L112 46" stroke="#9A6B43" stroke-width="4"/><path d="M106 42 h16 l-4 10 h-8z" fill="${ROSE}"/>`, "Dọn nhà Tết"),
    banhchung: W(`<rect x="62" y="34" width="60" height="60" fill="#6DB36A" stroke="#3E7A3C" stroke-width="3"/><path d="M62 54 h60 M62 74 h60 M82 34 v60 M102 34 v60" stroke="#E8DCCF" stroke-width="3"/><rect x="132" y="54" width="40" height="40" fill="#F6EBCB" stroke="#E2CF9C"/><path d="M132 74 h40 M152 54 v40" stroke="#9CCB6F" stroke-width="2"/><text x="40" y="22" font-size="12" font-weight="900" fill="${INK}">1 khoanh = ?</text>`, "Bánh chưng"),
    altar: W(`<rect x="30" y="70" width="140" height="10" fill="#9A6B43"/><rect x="40" y="80" width="10" height="26" fill="#9A6B43"/><rect x="150" y="80" width="10" height="26" fill="#9A6B43"/><path d="M60 70 q10 -20 24 0z" fill="#F5A33A"/><path d="M96 70 q12 -24 28 0z" fill="#E8563F"/><rect x="132" y="50" width="20" height="20" fill="#F7C548"/><path d="M100 40 q10 -8 18 2 q-8 8 -18 -2z" fill="#F08A5D"/>`, "Ông Công ông Táo"),
    party: W(`<ellipse cx="100" cy="84" rx="84" ry="24" fill="#fff" stroke="${LINE}" stroke-width="3"/>${FOOD.ga(64,80)}${FOOD.tom(100,74)}${FOOD.rau(136,82)}${FOOD.gao(100,94)}<path d="M20 20 l8 8 M40 14 l2 10 M160 14 l-2 10 M180 20 l-8 8" stroke="${ROSE}" stroke-width="3" stroke-linecap="round"/>`, "Bữa tiệc"),
    live: W(`<rect x="40" y="20" width="120" height="70" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="50" r="12" fill="${INK}"/><path d="M80 82 q20 -24 40 0" fill="${INK}"/><rect x="48" y="28" width="30" height="12" rx="3" fill="#E8563F"/><text x="63" y="37" font-size="8" font-weight="900" text-anchor="middle" fill="#fff">LIVE</text><rect x="168" y="56" width="14" height="30" rx="4" fill="#9FD0E8"/><text x="175" y="104" font-size="9" font-weight="800" text-anchor="middle" fill="${INK}">1 lít</text>`, "Live"),
    phone: W(`<rect x="70" y="10" width="60" height="100" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>${[24,40,56,72].map(y=>`<rect x="78" y="${y}" width="16" height="12" rx="2" fill="${LINE}"/><rect x="98" y="${y+2}" width="24" height="4" rx="2" fill="${MUTED}"/><rect x="98" y="${y+8}" width="14" height="3" rx="1.5" fill="${ROSE}"/>`).join("")}<text x="150" y="40" font-size="12" font-weight="900" fill="${ROSE}">SALE</text>`, "Săn sale online"),
    story: W(`${pum(70,92,0.9)}<rect x="96" y="20" width="90" height="40" rx="14" fill="#fff" stroke="${LINE}" stroke-width="2"/><path d="M104 58 l-10 12 l18 -10" fill="#fff" stroke="${LINE}" stroke-width="2"/><path d="M108 34 h66 M108 44 h46" stroke="${MUTED}" stroke-width="3" stroke-linecap="round"/>`, "Pum kể chuyện"),
    cook: W(`<rect x="20" y="70" width="160" height="40" fill="#E9D5C4"/><ellipse cx="80" cy="66" rx="36" ry="10" fill="#4A4A4A"/><rect x="114" y="62" width="40" height="5" rx="2" fill="#4A4A4A"/>${FOOD.ga(80,60)}<path d="M70 44 q4 -8 0 -14 M82 42 q4 -8 0 -14 M94 44 q4 -8 0 -14" stroke="#C9AEB9" stroke-width="2.5" fill="none"/>${FOOD.rau(156,86)}`, "Nấu ăn")
  };
  return S[k] || "";
}
window.PUMART = {
  dish, scene,
  ex(key){
    const pr = EXPOSE[key]; if (!pr) return "";
    const a = POSE[pr[0]], b = POSE[pr[1]], dur = DUR[key] || 2.6;
    return `<figure class="f-anim"><svg class="f-pose" viewBox="0 0 120 120" role="img" aria-label="Hình động bài tập"><rect width="120" height="120" rx="14" fill="#FFF8F5"/>${anim(a, b, dur)}</svg>
      <figcaption>${TEMPO[key] || "Xuống chậm 2 giây · lên 1 giây"}</figcaption></figure>`;
  },
  ex2(key){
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
