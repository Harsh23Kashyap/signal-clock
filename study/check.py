import json,math,random,sys
from pathlib import Path
import numpy as np


def close(a,b,tol=2e-10):
    assert abs(a-b)<tol,(a,b)


cases=json.loads(Path('inputs/cases.json').read_text());trust=np.load('inputs/trust.npz');out=Path(sys.argv[1]);saved=np.load(out/'trajectories.npz');records=json.loads((out/'records.json').read_text());summary=json.loads((out/'summary.json').read_text())
assert len(cases)==len(records)==192
steps=0;bias_checks=0
for case,record in zip(cases,records):
    ident=case['id'];alpha=trust[f'alpha_{ident}'];fresh=trust[f'fresh_{ident}'];trajectory=saved[f'states_{ident}'];lambdas=saved[f'lambda_{ident}'];errors=saved[f'errors_{ident}']
    assert fresh[0] and alpha.shape==(1200,len(case['links']))
    assert np.all((alpha>=0)&(alpha<=1))
    for t in range(1,1200):
        if not fresh[t]:assert np.array_equal(alpha[t],alpha[t-1])
    neighbors=[[j for i,j in case['links'] if i==r and j<6] for r in range(6)]
    v=case['perron']
    for j in range(6):close(sum(v[i]/(1+len(neighbors[i])) for i in range(6) if i==j or j in neighbors[i]),v[j],1e-14)
    close(sum(v[i]*case['initial'][i] for i in range(6)),5,1e-14)
    for arm in range(5):
        beta=[0.]*len(case['links']);x=list(case['initial']);clock=-1;error_count=0
        close(max(abs(a-b) for a,b in zip(x,trajectory[arm,0])),0)
        for t in range(1200):
            if fresh[t]:clock+=1
            if arm<3 or fresh[t]:
                for k in range(len(beta)):beta[k]+=float(alpha[t,k])-.5
            number=t if arm==0 else (t/case['B'] if arm in [1,3] else clock)
            lam=.9*math.exp(-.015*number);close(lam,float(lambdas[arm,t]),1e-14)
            trusted=[b>=0 for b in beta]
            err=sum(keep!=(j<6) for keep,(i,j) in zip(trusted,case['links']));assert err==int(errors[arm,t]);error_count+=err
            next_x=[]
            for i in range(6):
                send=[x[j] if j<6 else 40. for keep,(r,j) in zip(trusted,case['links']) if keep and r==i]
                value=lam*case['initial'][i]+(1-lam)*math.fsum([x[i],*send])/(1+len(send));next_x.append(value)
                close(value,float(trajectory[arm,t+1,i]));assert 2-1e-10<=value<=40+1e-10;steps+=1
            x=next_x
        values=trajectory[arm];r=record['arms'][arm]
        close(max(abs(float(z)-5) for z in values[-1]),r['final_deviation'])
        close(max(values[-1])-min(values[-1]),r['final_range'])
        close(math.fsum(abs(float(z)-5) for z in values[1:].flat)/7200,r['trajectory_mean_absolute_error'])
        times=[t for t in range(1201) if max(values[t])-min(values[t])>.1]
        agreement=max(times)+1 if times else 0
        agreement=agreement if agreement<=1200 else None
        assert agreement==r['agreement_time']
        assert r['target_failure']==(r['final_deviation']>.1)
        assert error_count==r['misclassified_link_rounds']
        bad=np.flatnonzero(errors[arm]>0);cutoff=int(bad[-1]+1) if len(bad) else 0
        assert cutoff==r['observed_clean_suffix_start']
        for t in range(cutoff,1200):
            old=math.fsum(v[i]*float(values[t,i]) for i in range(6))-5
            new=math.fsum(v[i]*float(values[t+1,i]) for i in range(6))-5
            close(new,(1-float(lambdas[arm,t]))*old);bias_checks+=1
    if case['B']==1:
        assert all(np.array_equal(trajectory[0],trajectory[k]) for k in range(1,5))
clusters=[];deltas=[]
for seed in range(32):
    ds=[r['arms'][4]['final_deviation']-r['arms'][3]['final_deviation'] for r in records if r['seed']==seed and r['B']>1]
    assert len(ds)==4;clusters.append(math.fsum(ds)/4);deltas.extend(ds)
close(math.fsum(clusters)/32,summary['primary_fresh_minus_rate_unique_deviation'],1e-12)
rng=random.Random(8173);bb=sorted(math.fsum(rng.choices(clusters,k=32))/32 for _ in range(10000))
for q,target in zip([.025,.975],summary['primary_seed_cluster_interval']):
    at=q*(len(bb)-1);lo=math.floor(at);hi=math.ceil(at);close(bb[lo]+(at-lo)*(bb[hi]-bb[lo]),target,1e-12)
assert summary['primary_better']==sum(d < -1e-10 for d in deltas)
assert summary['primary_worse']==sum(d > 1e-10 for d in deltas)
assert summary['primary_ties']==sum(abs(d)<=1e-10 for d in deltas)
assert steps==summary['state_updates']
print(f'PASS: independent scalar reconstruction of {steps} state updates; {bias_checks} retrospective paper-identity checks; all 64 i.i.d. negative-control cases have five identical arms; primary cluster interval verified.')
