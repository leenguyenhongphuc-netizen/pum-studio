#!/usr/bin/env python3
"""Sinh ../../lam-data.js từ toạ độ vít (raw.json) và sơ đồ cắt (sheets.json) trích từ PDF hướng dẫn OME-2612-004.
Có sửa lỗi của PDF (xem FIX) và tự kiểm: vít trúng tấm đích, không đâm nhau, đường cưa ra đúng kích thước."""
import json,itertools,collections,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=json.load(open('raw.json')); SH=json.load(open('sheets.json'))

# mã: (tên, dài, rộng, dày, hộp x0,x1,y0,y1,z0,z1, dán nẹp (chữ), hướng cạnh dán)
E4={'C':'4 cạnh'}
P={
'C1':('Chân trước',1363,80,17,(18,1381,18,35,0,80),'cạnh trên',['z+']),
'C2':('Chân sau',1363,80,17,(18,1381,556,573,0,80),'không',[]),
'C3':('Chân trái',521,80,17,(18,35,35,556,0,80),'không',[]),
'C4':('Chân phải',521,80,17,(1364,1381,35,556,0,80),'không',[]),
'S1':('Sàn tầng chó',1399,600,17,(0,1399,0,600,80,97),'4 cạnh',['x-','x+','y-','y+']),
'V1':('Vách trái (cửa sổ tròn)',1597,591,17,(0,17,0,591,97,1694),'cạnh trước',['y-']),
'V2':('Vách phải (cửa sổ kính)',1597,591,17,(1382,1399,0,591,97,1694),'cạnh trước',['y-']),
'V3':('Vách giữa 2 ô chó',574,400,17,(691,708,17,591,97,497),'cạnh trước',['y-']),
'S2':('Sàn khu mèo',1365,591,17,(17,1382,0,591,497,514),'cạnh trước',['y-']),
'PA':('Vách tháp ụ trái',754,574,17,(400,417,17,591,514,1268),'cạnh trước + mép lỗ',['y-']),
'PC':('Vách tháp ụ phải',754,574,17,(982,999,17,591,514,1268),'cạnh trước + mép lỗ',['y-']),
'UA1':('Đáy ụ trên, bên trái',574,383,17,(17,400,17,591,874,891),'cạnh trước',['y-']),
'UC1':('Đáy ụ trên, bên phải',574,383,17,(999,1382,17,591,874,891),'cạnh trước',['y-']),
'UFA1':('Mặt trước ụ dưới, trái',383,360,17,(17,400,17,34,514,874),'4 cạnh',['x-','x+','z-','z+']),
'UFC1':('Mặt trước ụ dưới, phải',383,360,17,(999,1382,17,34,514,874),'4 cạnh',['x-','x+','z-','z+']),
'UA2':('Đỉnh tháp trái (chỗ nằm ngắm)',574,383,17,(17,400,17,591,1251,1268),'cạnh trước + 1 bên',['y-','x+']),
'UC2':('Đỉnh tháp phải (chỗ nằm ngắm)',574,383,17,(999,1382,17,591,1251,1268),'cạnh trước + 1 bên',['y-','x-']),
'UFA2':('Mặt trước ụ trên, trái',383,360,17,(17,400,17,34,891,1251),'4 cạnh',['x-','x+','z-','z+']),
'UFC2':('Mặt trước ụ trên, phải',383,360,17,(999,1382,17,34,891,1251),'4 cạnh',['x-','x+','z-','z+']),
'ST1':('Bậc leo 1',400,260,17,(417,677,34,434,754,771),'3 cạnh lộ',['x+','y-','y+']),
'ST2':('Bậc leo 2',400,260,17,(722,982,34,434,994,1011),'3 cạnh lộ',['x-','y-','y+']),
'ST3':('Bậc leo 3',400,260,17,(417,677,34,434,1214,1231),'3 cạnh lộ',['x+','y-','y+']),
'N1':('Nóc',1399,600,17,(0,1399,0,600,1694,1711),'cạnh trước + 2 bên',['y-','x-','x+']),
'H1A':('Hậu trái',1597,700,9,(0,699.5,591,600,97,1694),'không',[]),
'H1B':('Hậu phải',1597,700,9,(699.5,1399,591,600,97,1694),'không',[]),
'M1':('Mặt trước tầng chó (2 cửa vòm)',1365,400,17,(17,1382,0,17,97,497),'4 cạnh',['x-','x+','z-','z+']),
'M2':('Khung mặt trước khu mèo',1365,1180,17,(17,1382,0,17,514,1694),'4 cạnh + mép lỗ',['x-','x+','z-','z+']),
'DH1':('Đầu hồi trái (tam giác)',600,42,17,(0,17,0,600,1711,1753),'không',[]),
'DH2':('Đầu hồi phải (tam giác)',600,42,17,(1382,1399,0,600,1711,1753),'không',[]),
'R1':('Mái trước',1459,333,17,(-30,1429,-30,300,1711,1770),'4 cạnh',[]),
'R2':('Mái sau',1459,303,17,(-30,1429,300,600,1711,1770),'4 cạnh',[]),
}
# khung đo của bảng vít trên mỗi tấm: (trục ngang, chiều, trục cao, chiều)
FR={'C1':('x',1,'z',1),'C2':('x',1,'z',1),'S1':('x',1,'y',-1),'S2':('x',1,'y',-1),'N1':('x',1,'y',-1),
'H1A':('z',1,'x',1),'H1B':('z',1,'x',1),'V1':('z',1,'y',-1),'V2':('z',1,'y',-1),'M1':('x',1,'z',1),'M2':('x',1,'z',1),
'PA':('z',1,'y',-1),'PC':('z',1,'y',-1),'UA1':('y',-1,'x',1),'UA2':('y',-1,'x',1),'UC1':('y',-1,'x',1),'UC2':('y',-1,'x',1),
'UFA1':('x',1,'z',1),'UFA2':('x',1,'z',1),'UFC1':('x',1,'z',1),'UFC2':('x',1,'z',1)}
AX={'x':0,'y':1,'z':2}
FACE={'trên':('z',1),'dưới':('z',0),'trái':('x',0),'phải':('x',1),'trước':('y',0),'sau':('y',1)}
TY={'Confirmat':'CF','vít 4×40':'W40','vít 4×30':'W30','vít 3,5×25':'B25','bản lề':'BL'}
LEN={'CF':50,'W40':40,'W30':30,'B25':25}

def wpt(p,u,v):
    b=P[p][4]; ua,ud,va,vd=FR[p]; Q=[None,None,None]
    for a,d,val in ((ua,ud,u),(va,vd,v)):
        i=AX[a]; Q[i]=b[2*i]+val if d>0 else b[2*i+1]-val
    return Q

screws=[]
for s in R['screws']:
    Q=wpt(s['p'],s['u'],s['v']); a,side=FACE[s['face']]; i=AX[a]; Q[i]=P[s['p']][4][2*i+side]
    screws.append(dict(p=s['p'],n=s['n'],to=s['to'],t=TY[s['type']],f=s['face'],pos=Q,ax=i,d=-1 if side else 1))

# FIX lỗi của PDF
moved=0; dropped=[]
for s in screws:
    # S2: vít xuống M1 và vít lên M2 trùng chỗ -> dời nhóm lên M2 sang phải 30 mm
    if s['p']=='S2' and s['to']=='M2' and any(o['p']=='S2' and o['to']=='M1' and abs(o['pos'][0]-s['pos'][0])<8 and abs(o['pos'][1]-s['pos'][1])<8 for o in screws):
        s['pos'][0]+=30; s['fix']=1; moved+=1
    # đáy ụ: vít xuống UF1 và vít lên UF2 trùng chỗ -> dời nhóm lên UF2 30 mm
    if s['p'] in('UA1','UC1') and s['to'].endswith('2') and s['to'].startswith('UF'):
        s['pos'][0]+=30; s['fix']=1; moved+=1
for s in list(screws):
    # N1: vít 3,5×25 ghi trùng đúng chỗ vít 4×30 -> bỏ
    if s['p']=='N1' and s['t']=='B25' and any(o['p']=='N1' and o['t']=='W30' and o['pos']==s['pos'] for o in screws):
        screws.remove(s); dropped.append(s)

def inside(s):
    T=P[s['to']][4]; i=s['ax']; Q=s['pos']
    far=P[s['p']][4][2*i+1] if s['d']>0 else P[s['p']][4][2*i]
    near=T[2*i] if s['d']>0 else T[2*i+1]
    return abs(far-near)<=1 and all(T[2*j]-.6<=Q[j]<=T[2*j+1]+.6 for j in range(3) if j!=i)
bad=[s for s in screws if s['t']!='BL' and not inside(s)]
assert not bad,bad[:5]
seg=[]
for s in screws:
    if s['t'] in LEN:
        e=list(s['pos']); e[s['ax']]+=s['d']*LEN[s['t']]; seg.append((s,s['pos'],e))
clash=[]
for (s,a,b),(t,c,d) in itertools.combinations(seg,2):
    if sum((a[i]-c[i])**2 for i in range(3))>120**2: continue
    for k in range(51):
        p=[a[i]+(b[i]-a[i])*k/50 for i in range(3)]
        v=[d[i]-c[i] for i in range(3)]; w=[p[i]-c[i] for i in range(3)]
        q=max(0,min(1,sum(x*y for x,y in zip(v,w))/sum(x*x for x in v)))
        if sum((w[i]-q*v[i])**2 for i in range(3))<25: clash.append((s['p'],s['n'],t['p'],t['n'])); break
assert not clash,clash

# lỗ khoét: đổi từ hình trong PDF sang toạ độ thật
holes={}
L={k:v[1] for k,v in P.items()}
for v in R['views']:
    p=v['p']
    if p in holes or not v['cuts']: continue
    ua=FR[p][0]; ul=P[p][4][2*AX[ua]+1]-P[p][4][2*AX[ua]]
    mirror = p in ('V1',) or (p in('PA','PC') and v is not [w for w in R['views'] if w['p']==p][0])
    sx=ul/v['w']; va=FR[p][2]; vl=P[p][4][2*AX[va]+1]-P[p][4][2*AX[va]]; sy=vl/v['h']
    out=[]
    for c in v['cuts']:
        pts=c['pts'] or [(c['x0'],c['y0']),(c['x1'],c['y0']),(c['x1'],c['y1']),(c['x0'],c['y1'])]
        w=round((c['x1']-c['x0'])*sx); h=round((c['y1']-c['y0'])*sy)
        poly=[]
        for x,y in pts:
            u=x*sx; u=ul-u if mirror else u
            Q=wpt(p,u,y*sy)
            Q=[round(P[p][4][2*i]+0 if Q[i] is None else Q[i]) for i in range(3)]
            poly.append(Q)
        shape='tròn' if len(pts)>8 and abs(w-h)<4 else ('vòm' if p=='M1' else 'chữ nhật bo góc')
        out.append(dict(poly=poly,w=w,h=h,shape=shape))
    holes[p]=out

# trình tự cưa suốt cho từng tấm ván
K=4
def split(reg,pcs,cuts,depth):
    x0,y0,x1,y1=reg
    if not pcs: return
    if len(pcs)==1:
        q=pcs[0]
        done=abs(x0-q['x'])<=5 and abs(y0-q['y'])<=5 and x1-q['x']-q['w']<=5 and y1-q['y']-q['h']<=5
        if done: return
    cands=[]
    for axis in ('y','x'):
        a,s=('x','w') if axis=='x' else ('y','h'); lo,hi=(x0,x1) if axis=='x' else (y0,y1)
        edges=set()
        for q in pcs: edges.add(round(q[a]+q[s],1)); edges.add(round(q[a]-K,1))
        for e in edges:
            if not (lo+3<e<hi-3): continue
            if any(q[a]<e-1.5 and q[a]+q[s]>e+1.5 for q in pcs): continue
            A=[q for q in pcs if q[a]+q[s]<=e+1.5]; B=[q for q in pcs if q not in A]
            length=(y1-y0) if axis=='x' else (x1-x0)
            trim=not A or not B
            cands.append((trim,-length,axis=='x',e,axis,A,B))
    assert cands,('không cưa suốt được',reg,[q['id'] for q in pcs])
    cands.sort(key=lambda c:c[:4])
    _,nl,_,e,axis,A,B=cands[0]
    lo=x0 if axis=='x' else y0
    cuts.append(dict(reg=[round(v) for v in reg],axis=axis,at=round(e),dist=round(e-lo),keep=[q['id'] for q in A],rest=[q['id'] for q in B]))
    ra=(x0,y0,e,y1) if axis=='x' else (x0,y0,x1,e)
    rb=(e+K,y0,x1,y1) if axis=='x' else (x0,e+K,x1,y1)
    split(ra,A,cuts,depth+1); split(rb,B,cuts,depth+1)
sheets=[]
seen=[]
for sh in SH:
    pcs=[dict(id=q['id'],x=round(q['x']),y=round(q['y']),w=round(q['w']),h=round(q['h'])) for q in sh['pcs']]
    for q in pcs:
        L_,W_=P[q['id']][1],P[q['id']][2]
        assert sorted([round(q['w']),round(q['h'])])==sorted([L_,W_]) or abs(max(q['w'],q['h'])-L_)<=1 and abs(min(q['w'],q['h'])-W_)<=1,(q,L_,W_)
        seen.append(q['id'])
    cuts=[]
    split((10,10,2430,1210),pcs,cuts,0)
    sheets.append(dict(t=sh['t'],pcs=pcs,cuts=cuts))
assert sorted(seen)==sorted(P),set(P)^set(seen)

# số đọc từ hình bị lệch 1 mm do làm tròn: ép đúng kích thước tấm
for sh in sheets:
    for q in sh['pcs']:
        for k in ('w','h'):
            q[k]=min((P[q['id']][1],P[q['id']][2]),key=lambda d:abs(d-q[k]))
    for c in sh['cuts']:
        k='w' if c['axis']=='x' else 'h'
        for q in sh['pcs']:
            if q['id'] in c['keep'] and abs(q[k]-c['dist'])<=1: c['dist']=q[k]
# mép nhà máy không xén nên thanh đầu hồi vẫn dư: thêm nhát cắt về đúng 42 mm
for sh in sheets:
    for i,c in enumerate(sh['cuts']):
        if c['keep']==['DH1'] and c['axis']=='x':
            x0,y0,x1,y1=c['reg']
            sh['cuts'].insert(i+1,dict(reg=[x0,y0,c['at'],y1],axis='y',at=y0+42,dist=42,keep=['DH1'],rest=[]))
            break

data=dict(P={k:dict(name=v[0],L=v[1],W=v[2],T=v[3],box=v[4],edge=v[5],ed=v[6],holes=holes.get(k,[])) for k,v in P.items()},
          S=screws,sheets=sheets)
open('../../lam-data.js','w').write('window.LAM='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('vít',collections.Counter(s['t'] for s in screws),'đã dời',moved,'bỏ trùng',len(dropped))
print('nhát cưa',[len(s['cuts']) for s in sheets])
for k,v in holes.items(): print(k,[(h['shape'],h['w'],h['h'],[min(p[i] for p in h['poly']) for i in range(3)]) for h in v])
