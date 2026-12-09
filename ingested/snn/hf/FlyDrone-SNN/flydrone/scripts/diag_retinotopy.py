"""Diagnostic: is FlyWire pos_xyz retinotopic w.r.t. connectome? (partner-similarity vs uv distance)"""
import numpy as np, pandas as pd, scipy.sparse as sp
from scipy.spatial import cKDTree
D='fly-brain/data/'
comp=pd.read_csv(D+'2025_Completeness_783.csv',index_col=0)
ann=pd.read_csv('data_ext/flywire_neuron_annotations.tsv',sep='\t',low_memory=False,
 usecols=['root_id','pos_x','pos_y','pos_z','super_class','cell_class','cell_sub_class','cell_type','side'])
ann=ann.drop_duplicates('root_id').set_index('root_id').reindex(comp.index)
con=pd.read_parquet(D+'2025_Connectivity_783.parquet',columns=['Presynaptic_Index','Postsynaptic_Index','Connectivity'])
n=len(comp)
A=sp.csr_matrix((con.Connectivity.values.astype(np.float32),(con.Presynaptic_Index.values,con.Postsynaptic_Index.values)),shape=(n,n))
xyz=ann[['pos_x','pos_y','pos_z']].to_numpy(np.float64)*np.array([4,4,40])/1000.  # um
sc=ann.super_class.fillna('').values; cc=ann.cell_class.fillna('').values
csc=ann.cell_sub_class.fillna('').values; ct=ann.cell_type.fillna('').values; side=ann.side.fillna('').values
vis=(sc=='sensory')&(cc=='visual')&~np.isin(csc,['ocellar','DRA'])
opt=(sc=='optic')&(cc=='LA>ME')
rng=np.random.default_rng(0)

def uv(P, scaled=True):
    P=P if scaled else P/np.array([1,1,10.])*np.array([1,1,1])  # unscaled: z ~ voxel units
    c=P-P.mean(0); u,s,vt=np.linalg.svd(c,full_matrices=False)
    t=c@vt[:2].T
    lo,hi=np.percentile(t,1,0),np.percentile(t,99,0)
    return np.clip((t-lo)/(hi-lo),0,1),(s**2/np.sum(s**2))[:3]

def score(idx,UV,name,k=5,m=1500):
    B=A[idx]; B.data[:]=1
    B=sp.csr_matrix(B); cols=np.asarray(B.sum(0)).ravel()>0; B=B[:,cols]
    deg=np.asarray(B.sum(1)).ravel()
    ok=np.where(deg>0)[0]
    if len(ok)<50: print(f'{name:28s} n={len(idx)} (few partners)'); return
    sel=rng.choice(ok,min(m,len(ok)),replace=False)
    tree=cKDTree(UV[ok]); _,nn=tree.query(UV[sel],k=k+1)
    def jac(i,j):
        inter=np.asarray(B[i].multiply(B[j]).sum(1)).ravel(); un=deg[i]+deg[j]-inter
        return np.mean(inter/np.maximum(un,1))
    near=np.mean([jac(sel,ok[nn[:,q]]) for q in range(1,k+1)])
    rnd=jac(sel,rng.choice(ok,len(sel)))
    far=jac(sel,ok[tree.query(UV[sel],k=len(ok))[1][:,-1]]) if len(ok)<4000 else float('nan')
    print(f'{name:28s} n={len(idx):5d} nbrJ={near:.3f} randJ={rnd:.3f} ratio={near/max(rnd,1e-9):.1f}x')

for sd in ['left','right']:
    print('=====',sd)
    groups={'R1-6 (lamina)':vis&(ct=='R1-6'),'R7+R8 (medulla)':vis&np.isin(ct,['R7','R8']),
            'L1-L5 (lamina)':opt&np.isin(ct,['L1','L2','L3','L4','L5']),'ALL vis (plan pool)':vis}
    for g,mk in groups.items():
        idx=np.where(mk&(side==sd))[0]
        for sc_ in (True,False):
            UV,ev=uv(xyz[idx] if sc_ else xyz[idx]*np.array([1,1,.1]),sc_)
            score(idx,UV,f'{g} {"nm" if sc_ else "unscaled"}')
        print(f'    PCA var (scaled) {np.round(ev,2)}')
