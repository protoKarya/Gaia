"""Extra diagnostics: (a) chiasm / orientation (Procrustes vs downstream partner positions),
(b) PC-axis vs raw-axis sign rules per eye, (c) alternative coords (soma) & per-type scores."""
import numpy as np, pandas as pd, scipy.sparse as sp
from scipy.spatial import cKDTree
D='fly-brain/data/'
comp=pd.read_csv(D+'2025_Completeness_783.csv',index_col=0)
cols=['root_id','pos_x','pos_y','pos_z','soma_x','soma_y','soma_z','super_class','cell_class','cell_sub_class','cell_type','side']
ann=pd.read_csv('data_ext/flywire_neuron_annotations.tsv',sep='\t',low_memory=False,usecols=cols)
ann=ann.drop_duplicates('root_id').set_index('root_id').reindex(comp.index)
con=pd.read_parquet(D+'2025_Connectivity_783.parquet',columns=['Presynaptic_Index','Postsynaptic_Index','Connectivity'])
n=len(comp)
A=sp.csr_matrix((con.Connectivity.values.astype(np.float32),(con.Presynaptic_Index.values,con.Postsynaptic_Index.values)),shape=(n,n))
S=np.array([4,4,40])/1000.
xyz=ann[['pos_x','pos_y','pos_z']].to_numpy(float)*S
soma=ann[['soma_x','soma_y','soma_z']].to_numpy(float)*np.array([4,4,40])/1000.
sc=ann.super_class.fillna('').values; cc=ann.cell_class.fillna('').values; csc=ann.cell_sub_class.fillna('').values
ct=ann.cell_type.fillna('').values; side=ann.side.fillna('').values
vis=(sc=='sensory')&(cc=='visual')&~np.isin(csc,['ocellar','DRA']); opt=(sc=='optic')
rng=np.random.default_rng(0)
print('soma coverage:',{t:round(float(np.isfinite(soma[(ct==t)&vis|(ct==t)&opt]).all(1).mean()),2) for t in ['R1-6','R7','R8','L1','L2','L3','L4','L5']})

def pca(P):
    m=P.mean(0); c=P-m; _,s,vt=np.linalg.svd(c,full_matrices=False)
    return c@vt[:2].T, vt[:2], m
def norm01(t):
    lo,hi=np.percentile(t,1,0),np.percentile(t,99,0); return np.clip((t-lo)/(hi-lo),0,1)

def partner_mean(idx, tgt_mask, P):
    B=A[idx].tocsc()[:,np.where(tgt_mask)[0]].tocsr()
    w=np.asarray(B.sum(1)).ravel(); ok=w>=3
    M=(B@P[tgt_mask])/np.maximum(w,1)[:,None]
    return M,ok

def procrustes(X,Y):
    X=X-X.mean(0);Y=Y-Y.mean(0)
    U,s,Vt=np.linalg.svd(X.T@Y); R=U@Vt
    det=np.sign(np.linalg.det(R))
    Z=X@R; r=[np.corrcoef(Z[:,i],Y[:,i])[0,1] for i in range(2)]
    return det,r,R

print('\n(a) ORIENTATION: source PCA(2D) vs partner mean position PCA(2D), Procrustes  det=+1 same handedness, -1 mirror')
for sd in ['left','right']:
    for name,smask,tmask in [('R1-6 -> optic partners',vis&(ct=='R1-6'),opt),
                             ('R7/R8 -> optic partners',vis&np.isin(ct,['R7','R8']),opt),
                             ('L1-3 -> optic partners',opt&np.isin(ct,['L1','L2','L3']),opt),
                             ('R1-6 -> L1-3 only',vis&(ct=='R1-6'),np.isin(ct,['L1','L2','L3'])),
                             ('R7 -> R8-contacting?(Dm8 etc)',vis&(ct=='R7'),opt&np.isin(ct,['Dm8','yDm8','Tm5c','Mi1','Mt11'])),]:
        idx=np.where(smask&(side==sd))[0]
        tm=tmask&(side==sd)&np.isfinite(xyz).all(1)
        if tm.sum()==0 or len(idx)<50: print(f'{sd:5s} {name:32s} skipped'); continue
        M,ok=partner_mean(idx,tm,np.nan_to_num(xyz))
        idx2=idx[ok]; M=M[ok]
        if len(idx2)<50: print(f'{sd:5s} {name:32s} few'); continue
        s2,_,_=pca(xyz[idx2]); t2,_,_=pca(M)
        # allow axis swap: try both orderings, pick best
        best=None
        for perm in [(0,1),(1,0)]:
            d,r,_=procrustes(s2[:,list(perm)],t2) if True else None
            sc_=np.mean(np.abs(r))
            if best is None or sc_>best[0]: best=(sc_,perm,d,r)
        print(f'{sd:5s} {name:32s} n={len(idx2):5d} axis_perm={best[1]} det={int(best[2]):+d} corr={np.round(best[3],2)}')

print('\n(b) SIGN RULES: corr of each eye-group PC with raw axes (um)')
for sd in ['left','right']:
    for g,mk in [('R1-6',vis&(ct=='R1-6')),('R7+R8',vis&np.isin(ct,['R7','R8'])),('L1-5',opt&np.isin(ct,['L1','L2','L3','L4','L5']))]:
        idx=np.where(mk&(side==sd))[0]; t,vt,_=pca(xyz[idx])
        cx=[np.corrcoef(t[:,i],xyz[idx,a])[0,1] for i in range(2) for a in range(3)]
        print(f'{sd:5s} {g:6s} PC1 vs(x,y,z)={np.round(cx[:3],2)}  PC2 vs(x,y,z)={np.round(cx[3:],2)}')

print('\n(c) PER-TYPE neighbour-partner score (pos vs soma), ratio near/rand')
def score(idx,UV,k=5,m=1200):
    B=A[idx].copy(); B.data[:]=1; B=sp.csr_matrix(B); B=B[:,np.asarray(B.sum(0)).ravel()>0]
    deg=np.asarray(B.sum(1)).ravel(); ok=np.where(deg>0)[0]
    if len(ok)<50: return float('nan')
    sel=rng.choice(ok,min(m,len(ok)),replace=False); tree=cKDTree(UV[ok]); _,nn=tree.query(UV[sel],k=k+1)
    def jac(i,j):
        it=np.asarray(B[i].multiply(B[j]).sum(1)).ravel(); return np.mean(it/np.maximum(deg[i]+deg[j]-it,1))
    near=np.mean([jac(sel,ok[nn[:,q]]) for q in range(1,k+1)]); rnd=jac(sel,rng.choice(ok,len(sel)))
    return near/max(rnd,1e-9)
for sd in ['left','right']:
    for t in ['R1-6','R7','R8','L1','L2','L3','L4','L5']:
        mk=((vis|opt)&(ct==t)&(side==sd)); idx=np.where(mk)[0]
        r_pos=score(idx,pca(xyz[idx])[0])
        fin=np.isfinite(soma[idx]).all(1)
        r_soma=score(idx[fin],pca(soma[idx[fin]])[0]) if fin.sum()>100 else float('nan')
        r_3d=score(idx,xyz[idx])  # raw 3D
        print(f'{sd:5s} {t:5s} n={len(idx):5d} pos-PCA2D={r_pos:6.1f}x  pos-3D={r_3d:6.1f}x  soma-PCA2D={r_soma:6.1f}x (n_soma={fin.sum()})')
