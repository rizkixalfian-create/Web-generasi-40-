import struct, lzma, zlib, sys, os
data=open(sys.argv[1],'rb').read(); out=sys.argv[2]
class R:
    def __init__(s,b): s.b=b; s.p=0
    def byte(s): v=s.b[s.p]; s.p+=1; return v
    def num(s):
        f=s.byte(); m=0x80; v=0
        for i in range(8):
            if f&m==0:
                hi=f&(m-1); return v|(hi<<(8*i))
            v|=s.byte()<<(8*i); m>>=1
        return v
    def raw(s,n): v=s.b[s.p:s.p+n]; s.p+=n; return v
def bits(r,n):
    allv=r.byte()
    if allv: return [True]*n
    res=[];cur=0;m=0
    for i in range(n):
        if m==0: cur=r.byte(); m=0x80
        res.append(bool(cur&m)); m>>=1
    return res
def streams(r):
    info={'pack':[], 'folders':[], 'sub':None}
    while True:
        t=r.byte()
        if t==0: break
        if t==6:
            pos=r.num(); n=r.num(); sizes=[]
            while True:
                t2=r.byte()
                if t2==0: break
                if t2==9: sizes=[r.num() for _ in range(n)]
                elif t2==10:
                    d=bits(r,n); [r.raw(4) for x in d if x]
            info['packpos']=pos; info['pack']=sizes
        elif t==7:
            assert r.byte()==0x0B
            nf=r.num(); assert r.byte()==0
            for _ in range(nf):
                nc=r.num(); coders=[]; tin=0;tout=0
                for _ in range(nc):
                    fl=r.byte(); idl=fl&15; cid=bytes(r.raw(idl))
                    if fl&0x10: ni=r.num(); no=r.num()
                    else: ni=no=1
                    props=r.raw(r.num()) if fl&0x20 else b''
                    coders.append((cid,props,ni,no)); tin+=ni; tout+=no
                npk=tin-(tout-1)
                bp=[ (r.num(),r.num()) for _ in range(tout-1)]
                if npk>1: pk=[r.num() for _ in range(npk)]
                info['folders'].append({'coders':coders,'bp':bp,'tout':tout})
            assert r.byte()==0x0C
            for f in info['folders']: f['sizes']=[r.num() for _ in range(f['tout'])]
            while True:
                t2=r.byte()
                if t2==0: break
                if t2==0x0A:
                    d=bits(r,nf)
                    for i,x in enumerate(d):
                        if x: info['folders'][i]['crc']=struct.unpack('<I',r.raw(4))[0]
        elif t==8:
            nums=[1]*len(info['folders']); sizes=[]
            t2=r.byte()
            if t2==0x0D:
                nums=[r.num() for _ in info['folders']]; t2=r.byte()
            if t2==9:
                for f,n in zip(info['folders'],nums):
                    tot=f['sizes'][-1]
                    for _ in range(n-1): s=r.num(); sizes.append(s); tot-=s
                    if n>0: sizes.append(tot)
                t2=r.byte()
            else:
                for f,n in zip(info['folders'],nums):
                    if n==1: sizes.append(f['sizes'][-1])
            while t2!=0:
                if t2==0x0A:
                    # digests for files with unknown crc
                    cnt=sum(n for n in nums)  # approx: all undefined crcs
                    d=bits(r,cnt); [r.raw(4) for x in d if x]
                t2=r.byte()
            info['sub']=(nums,sizes)
    return info
def filt(coders):
    ids={b'\x21':lzma.FILTER_LZMA2,b'\x03\x01\x01':lzma.FILTER_LZMA1}
    return ids
def unpack(info,f_i,off):
    f=info['folders'][f_i]
    cid,props,_,_=f['coders'][0]
    size=f['sizes'][0] if len(f['coders'])==1 else f['sizes'][-1]
    # find pack idx
    pidx=f_i  # assume one pack stream per folder
    start=32+info['packpos']+sum(info['pack'][:pidx])
    chunk=data[start:start+info['pack'][pidx]]
    if len(f['coders'])>1: print('multi coder',[c[0].hex() for c in f['coders']])
    c=f['coders']
    if cid==b'\x21':
        d=props[0]; ds=(2|(d&1))<<(d//2+11)
        flt=[{'id':lzma.FILTER_LZMA2,'dict_size':ds}]
    elif cid==b'\x03\x01\x01':
        lc=props[0]%9;r_=props[0]//9;lp=r_%5;pb=r_//5
        flt=[{'id':lzma.FILTER_LZMA1,'lc':lc,'lp':lp,'pb':pb,'dict_size':struct.unpack('<I',props[1:5])[0]}]
    elif cid==b'\x00': return chunk
    else: raise Exception('codec '+cid.hex())
    dec=lzma.LZMADecompressor(format=lzma.FORMAT_RAW,filters=flt)
    return dec.decompress(chunk,max_length=size)
nho,nhs=struct.unpack('<QQ',data[12:28])
hdr=data[32+nho:32+nho+nhs]
r=R(hdr); t=r.byte()
if t==0x17:
    info=streams(r); hdr=unpack(info,0,0); r=R(hdr); t=r.byte()
assert t==1,t
main=None;names=[];es=None;ef=None
while True:
    t=r.byte()
    if t==0: break
    if t==4: main=streams(r)
    elif t==5:
        n=r.num()
        while True:
            t2=r.byte()
            if t2==0: break
            sz=r.num(); end=r.p+sz
            sub=R(r.b[r.p:end])
            if t2==0x11: sub.byte(); names=sub.raw(sz-1).decode('utf-16le').split('\0')[:n]
            elif t2==0x0E:
                m=0;cur=0;es=[]
                for k in range(n):
                    if m==0: cur=sub.byte(); m=0x80
                    es.append(bool(cur&m)); m>>=1
            r.p=end
es=es or [False]*len(names)
nonempty=[nm for nm,e in zip(names,es) if not e]
print([c[0].hex() for f in main['folders'] for c in f['coders']][:5], main['sub'][0][:5], len(nonempty), sum(es))
nums,sizes=main['sub']
fi=0;si=0;idx=0
for f_i,n in enumerate(nums):
    blob=unpack(main,f_i,0); off=0
    for _ in range(n):
        sz=sizes[si];si+=1
        nm=nonempty[idx];idx+=1
        p=os.path.join(out,nm); os.makedirs(os.path.dirname(p) or out,exist_ok=True)
        open(p,'wb').write(blob[off:off+sz]); off+=sz
print('done')
