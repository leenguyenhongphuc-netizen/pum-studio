"""Ổ Mê cho golden: sinh ../../nha-data.js (tấm, lỗ, vít, sơ đồ cắt) và tự kiểm.
Trục: X trái→phải (0..1500), Y trước(0)→sau(1000), Z dưới→trên. Đơn vị mm. MDF 17 mm."""
import json, math, os, itertools, collections
os.chdir(os.path.dirname(os.path.abspath(__file__)))
T=17; A=math.radians(35); TN=math.tan(A); SN=math.sin(A); CS_=math.cos(A)
HW=1134; HD0=266; ZB=120; ZE=ZB+900; HALF=HW/2; ZP=ZE+HALF*TN   # đỉnh nóc
OVF=100; OVS=100                                                   # mái nhô trước / 2 bên
r1=lambda v: round(v,1)

P={}
def box(id,name,b,L,W,stage,note=''):
    P[id]=dict(name=name,box=[r1(v) for v in b],L=round(L),W=round(W),T=T,stage=stage,holes=[],note=note,ed=[],edge='trét bột cạnh lộ')
# 1 khung bục
box('AF','Thanh bục trước',(0,1500,0,17,0,103),1500,103,1)
box('AB','Thanh bục sau',(0,1500,983,1000,0,103),1500,103,1)
box('AL','Thanh bục trái',(0,17,17,983,0,103),966,103,1)
box('AR','Thanh bục phải',(1483,1500,17,983,0,103),966,103,1)
box('AM1','Thanh đỡ giữa',(558,575,17,983,0,103),966,103,1)
box('AM2','Thanh đỡ dưới vách phải',(1117,1134,17,983,0,103),966,103,1)
# 2 mặt bục
box('P','Mặt bục (sàn)',(0,1500,0,1000,103,120),1500,1000,2)
# 3-4 vách
def gable(id,name,y0,stage):
    box(id,name,(0,HW,y0,y0+T,ZB,ZP),ZP-ZB,HW,stage)
    P[id]['outline']=[[0,y0,ZB],[HW,y0,ZB],[HW,y0,ZE],[HALF,y0,r1(ZP)],[0,y0,ZE]]
gable('BW','Vách sau (đầu hồi)',983,3)
box('SL','Vách trái',(0,17,283,983,ZB,ZE),900,700,3)
box('SR','Vách phải (chung với tủ)',(1117,1134,283,983,ZB,ZE),900,700,3)
gable('FW','Vách trước (cửa vòm)',266,4)
# 5 tủ bên
box('CR','Vách phải của tủ',(1483,1500,266,1000,ZB,820),734,700,5)
box('CB','Lưng tủ',(1134,1483,983,1000,ZB,820),700,349,5)
box('CS','Kệ giữa tủ',(1134,1483,266,983,470,487),717,349,5)
box('CT','Mặt tủ',(1134,1500,266,1000,820,837),734,366,5)
# 6 biển tên
box('SG','Biển tên Ổ Mê',(387,747,249,266,870,980),360,110,6)
# 7 mái (tấm nghiêng)
xb=HALF+T*(SN*TN-CS_)/(2*TN)           # mép trên của R1 (đáy)
zl=lambda x: ZE+x*TN; zr=lambda x: ZP+(HALF-x)*TN
yf=HD0-OVF
def roof(id,name,xa,za,xc,zc,off):
    bot=[[xa,yf,za],[xa,1000,za],[xc,1000,zc],[xc,yf,zc]]
    pts=bot+[[p[0]+off[0],p[1],p[2]+off[2]] for p in bot]
    b=[min(p[i] for p in pts) for i in range(3)],[max(p[i] for p in pts) for i in range(3)]
    L=1000-yf; W=math.hypot(xc-xa,zc-za)
    box(id,name,(b[0][0],b[1][0],b[0][1],b[1][1],b[0][2],b[1][2]),max(L,W),min(L,W),7)
    P[id].update(L=round(L),W=round(W),solid=dict(poly=[[r1(v) for v in p] for p in bot],off=[r1(v) for v in off]),edge='trét bột 4 cạnh')
x2=xb-T*SN
roof('R1','Mái trái',-OVS,zl(-OVS),xb,zl(xb),(-T*SN,0,T*CS_))
roof('R2','Mái phải',HW+OVS,zr(HW+OVS),x2,zr(x2),(T*SN,0,T*CS_))

# lỗ khoét (đa giác toạ độ thật)
def arch(x0,x1,z0,z1,y,n=24):
    r=(x1-x0)/2; cx=x0+r; zc=z1-r
    pts=[[x0,y,z0],[x1,y,z0],[x1,y,zc]]+[[cx+r*math.cos(math.pi*k/n),y,zc+r*math.sin(math.pi*k/n)] for k in range(1,n)]+[[x0,y,zc]]
    return [[r1(v) for v in p] for p in pts]
def circ(cx,cz,d,y,n=28): return [[r1(cx+d/2*math.cos(2*math.pi*k/n)),y,r1(cz+d/2*math.sin(2*math.pi*k/n))] for k in range(n)]
for y in (266,283):
    pass
P['FW']['holes']=[dict(poly=arch(317,817,ZB,820,266),w=500,h=700,shape='vòm',c=[567,ZB]),
                  dict(poly=arch(50,230,420,660,266),w=180,h=240,shape='cửa sổ vòm',c=[140,420]),
                  dict(poly=arch(904,1084,420,660,266),w=180,h=240,shape='cửa sổ vòm',c=[994,420]),
                  dict(poly=circ(567,1370,8,266,12),w=8,h=8,shape='lỗ luồn dây',c=[567,1370])]
P['BW']['holes']=[dict(poly=circ(467,1250,60,983),w=60,h=60,shape='tròn',c=[467,1250]),
                  dict(poly=circ(667,1250,60,983),w=60,h=60,shape='tròn',c=[667,1250]),
                  dict(poly=circ(567,1370,8,983,12),w=8,h=8,shape='lỗ luồn dây',c=[567,1370])]

# vít: p=tấm khoan xuyên qua, to=tấm nhận, pos=điểm vào trên mặt p, ax/d hướng; hoặc dir cho vít xiên
S=[]
def sc(p,to,t,pos,ax,d): S.append(dict(p=p,to=to,t=t,pos=[r1(v) for v in pos],ax=ax,d=d))
rails={'AL':8.5,'AM1':566.5,'AM2':1125.5,'AR':1491.5}
for k,x in rails.items():
    for z in (30,73): sc('AF',k,'CF',(x,0,z),1,1); sc('AB',k,'CF',(x,1000,z),1,-1)
def spread(a,b,n,avoid=(),gap=45):
    out=[]
    for i in range(n):
        v=a+(b-a)*i/(n-1)
        for w in avoid:
            if abs(v-w)<gap: v=w+gap if v>=w else w-gap
        out.append(round(v))
    return out
for x in spread(70,1430,6,rails.values()):
    sc('P','AF','CF',(x,8.5,120),2,-1); sc('P','AB','CF',(x,991.5,120),2,-1)
for k,x in rails.items():
    for y in (120,380,620,880): sc('P',k,'CF',(x,y,120),2,-1)
for z in (180,390,600,810,980):
    sc('BW','SL','CF',(8.5,1000,z),1,-1); sc('BW','SR','CF',(1125.5,1000,z),1,-1)
    sc('FW','SL','CF',(8.5,266,z),1,1);  sc('FW','SR','CF',(1125.5,266,z),1,1)
# ke góc thép L (mỗi ke 4 vít 3,5×16): pos = góc ke trên mặt trong của vách
for y in (430,830): sc('SL','P','KE',(17,y,ZB),0,-1); sc('SR','P','KE',(1117,y,ZB),0,1)
for x in (250,880): sc('BW','P','KE',(x,983,ZB),1,1)
for x in (160,974): sc('FW','P','KE',(x,283,ZB),1,-1)
for y in (400,850): sc('CR','P','KE',(1483,y,ZB),0,1)
# tủ
for y in (330,630,930): sc('SR','CT','CF',(1117,y,828.5),0,1); sc('CT','CR','CF',(1491.5,y if y<900 else 900,837),2,-1)
for y in (350,620,880): sc('SR','CS','CF',(1117,y,478.5),0,1); sc('CR','CS','CF',(1500,y,478.5),0,-1)
for z in (230,700): sc('CR','CB','CF',(1500,991.5,z),0,-1)
for x in (1250,1390): sc('CT','CB','CF',(x,991.5,837),2,-1); sc('CB','CS','CF',(x,1000,478.5),1,-1)
# biển tên: vít từ trong vách trước ra
for x in (487,647): sc('FW','SG','W30',(x,283,925),1,-1)
# mái: vít 4×50 vuông góc mặt mái, ăn vào mép nghiêng của 2 vách đầu hồi
for y,w in ((274.5,'FW'),(991.5,'BW')):
    for x in (60,210,360,500):
        B=(x,y,zl(x)); Tp=(x-T*SN,y,zl(x)+T*CS_)
        S.append(dict(p='R1',to=w,t='W50',pos=[r1(v) for v in Tp],dir=[r1(SN*1e3)/1e3,0,-r1(CS_*1e3)/1e3],uv=[r1(y-yf),r1((x+OVS)/CS_)]))
        x2_=HW-x; B=(x2_,y,zr(x2_)); Tp=(x2_+T*SN,y,zr(x2_)+T*CS_)
        S.append(dict(p='R2',to=w,t='W50',pos=[r1(v) for v in Tp],dir=[-r1(SN*1e3)/1e3,0,-r1(CS_*1e3)/1e3],uv=[r1(y-yf),r1((HW+OVS-x2_)/CS_)]))
LEN={'CF':50,'W30':30,'W50':50,'KE':16}

# ---------- tự kiểm ----------
def inside(p,q,tol=0.6):
    b=P[p]['box']
    if not all(b[2*i]-tol<=q[i]<=b[2*i+1]+tol for i in range(3)): return False
    if 'outline' in P[p]:      # ngũ giác: dưới 2 mái
        x,z=q[0],q[2]; top=min(zl(x),zr(x)) if x<=HW else ZE
        if z>max(ZE,top)+tol: return False
        for h in P[p]['holes']:
            xs=[a[0] for a in h['poly']]; zs=[a[2] for a in h['poly']]
            if min(xs)<x<max(xs) and min(zs)<z<max(zs): return False
    return True
def dvec(s):
    if 'dir' in s: return s['dir']
    v=[0,0,0]; v[s['ax']]=s['d']; return v
bad=[]
for s in S:
    if s['t']=='KE': continue
    v=dvec(s); L=LEN[s['t']]
    if s['p'] in ('R1','R2'):
        mid=[s['pos'][i]+v[i]*8.5 for i in range(3)]; tip=[s['pos'][i]+v[i]*(L-1) for i in range(3)]
        if not inside(s['to'],tip,2) or not inside(s['to'],[s['pos'][i]+v[i]*20 for i in range(3)],2): bad.append(('mái',s))
        continue
    mid=[s['pos'][i]+v[i]*T/2 for i in range(3)]; tip=[s['pos'][i]+v[i]*(L-1) for i in range(3)]; enter=[s['pos'][i]+v[i]*(T+3) for i in range(3)]
    if not inside(s['p'],mid): bad.append(('không qua tấm',s))
    if not inside(s['to'],tip) or not inside(s['to'],enter): bad.append(('trượt tấm đích',s))
assert not bad,bad[:3]
def segd(p1,q1,p2,q2):
    import numpy as np
    p1,q1,p2,q2=map(np.array,(p1,q1,p2,q2)); d1=q1-p1; d2=q2-p2; r=p1-p2
    a=d1@d1; e=d2@d2; f=d2@r; c=d1@r; b=d1@d2; den=a*e-b*b
    s=np.clip((b*f-c*e)/den,0,1) if den>1e-9 else 0
    t=np.clip((b*s+f)/e,0,1); s=np.clip((b*t-c)/a,0,1)
    return float(np.linalg.norm(p1+d1*s-(p2+d2*t)))
segs=[(s,s['pos'],[s['pos'][i]+dvec(s)[i]*LEN[s['t']] for i in range(3)]) for s in S if s['t']!='KE']
clash=[(a[0]['p'],a[0]['to'],b[0]['p'],b[0]['to'],round(segd(a[1],a[2],b[1],b[2]),1)) for a,b in itertools.combinations(segs,2) if segd(a[1],a[2],b[1],b[2])<10]
assert not clash,clash
# vít không chạm lỗ khoét: kiểm trong inside()
# ---------- sơ đồ cắt (ván 1220×2440, không xén mép, mạch cưa 4) ----------
K=4
LAY=[[('FW',0,0,1297,1134),('R1',1301,0,808,834),('SG',1301,838,360,110)],
     [('BW',0,0,1297,1134),('SL',1301,0,900,700),('CB',1301,704,700,349),('AL',2205,0,103,966),('AR',2312,0,103,966)],
     [('P',0,0,1500,1000),('AF',0,1004,1500,103),('AB',0,1111,1500,103),('SR',1504,0,900,700),('CS',1504,704,717,349)],
     [('AM1',0,0,966,103),('AM2',0,107,966,103),('R2',0,214,832,834),('CR',970,0,734,700),('CT',1708,0,366,734)]]
def split(reg,pcs,cuts):
    x0,y0,x1,y1=reg
    if not pcs: return
    if len(pcs)==1:
        q=pcs[0]
        if abs(x0-q['x'])<=1 and abs(y0-q['y'])<=1 and abs(x1-q['x']-q['w'])<=1 and abs(y1-q['y']-q['h'])<=1: return
    cands=[]
    for axis in ('y','x'):
        a,s=('x','w') if axis=='x' else ('y','h'); lo,hi=(x0,x1) if axis=='x' else (y0,y1)
        for e in {q[a]+q[s] for q in pcs}|{q[a]-K for q in pcs}:
            if not (lo+1<e<hi-1): continue
            if any(q[a]<e-1 and q[a]+q[s]>e+1 for q in pcs): continue
            Aa=[q for q in pcs if q[a]+q[s]<=e+1]; Bb=[q for q in pcs if q not in Aa]
            cands.append((not Bb,-((y1-y0) if axis=='x' else (x1-x0)),axis=='x',e,axis,Aa,Bb))
    assert cands,(reg,[q['id'] for q in pcs])
    cands.sort(key=lambda c:c[:4]); _,_,_,e,axis,Aa,Bb=cands[0]
    lo=x0 if axis=='x' else y0
    cuts.append(dict(reg=[x0,y0,x1,y1],axis=axis,at=e,dist=e-lo,keep=[q['id'] for q in Aa],rest=[q['id'] for q in Bb]))
    split((x0,y0,e,y1) if axis=='x' else (x0,y0,x1,e),Aa,cuts)
    split((e+K,y0,x1,y1) if axis=='x' else (x0,e+K,x1,y1),Bb,cuts)
sheets=[]; seen=[]
for lay in LAY:
    pcs=[dict(id=i,x=x,y=y,w=w,h=h) for i,x,y,w,h in lay]
    for q in pcs:
        assert sorted((q['w'],q['h']))==sorted((P[q['id']]['L'],P[q['id']]['W'])),(q,P[q['id']]['L'],P[q['id']]['W'])
        assert q['x']+q['w']<=2440 and q['y']+q['h']<=1220
        seen.append(q['id'])
    for a,b in itertools.combinations(pcs,2):
        assert a['x']+a['w']+K<=b['x'] or b['x']+b['w']+K<=a['x'] or a['y']+a['h']+K<=b['y'] or b['y']+b['h']+K<=a['y'],(a,b)
    cuts=[]; split((0,0,2440,1220),pcs,cuts)
    sheets.append(dict(t=17,pcs=pcs,cuts=cuts))
assert sorted(seen)==sorted(P),set(P)^set(seen)

STAGES=[dict(n='Khung bục',parts=['AF','AB','AL','AR','AM1','AM2']),dict(n='Mặt bục',parts=['P']),
        dict(n='Vách sau và 2 vách bên',parts=['BW','SL','SR']),dict(n='Vách trước',parts=['FW']),
        dict(n='Tủ bên',parts=['CR','CB','CS','CT']),dict(n='Biển tên',parts=['SG']),dict(n='Mái',parts=['R1','R2'])]
data=dict(P=P,S=S,sheets=sheets,stages=STAGES,dims=dict(W=1500,D=1000,H=round(ZP+T/CS_+1),zp=round(ZP),ze=ZE,zb=ZB,yf=yf,ang=35))
open('../../nha-data.js','w').write('window.LAM='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
cnt=collections.Counter(s['t'] for s in S)
print('tấm',len(P),'vít',dict(cnt),'cao tổng',data['dims']['H'])
print('mái R1',P['R1']['L'],P['R1']['W'],'R2',P['R2']['L'],P['R2']['W'],'xb',round(xb,1),'đỉnh',round(ZP))
print('nhát cưa',[len(s['cuts']) for s in sheets])
