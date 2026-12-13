import json,math,random,sys
from pathlib import Path
import numpy as np

ARMS=['wall_repeated','rate_repeated','fresh_repeated','rate_unique','fresh_unique']


def metrics(states):
    post=states[1:]
    ranges=np.ptp(states,axis=1)
    suffix=np.maximum.accumulate(ranges[::-1])[::-1]
    possible=np.flatnonzero(suffix<=.1)
    return {'final_deviation':float(np.max(np.abs(states[-1]-5))),'final_range':float(ranges[-1]),'trajectory_mean_absolute_error':float(np.mean(np.abs(post-5))),'agreement_time':int(possible[0]) if len(possible) else None,'target_failure':bool(np.max(np.abs(states[-1]-5))>.1)}


def simulate(case,alpha,fresh):
    T=case['horizon'];n=np.cumsum(fresh)-1
    lambdas=np.array([.9*np.exp(-.015*np.arange(T)),.9*np.exp(-.015*np.arange(T)/case['B']),.9*np.exp(-.015*n),.9*np.exp(-.015*np.arange(T)/case['B']),.9*np.exp(-.015*n)])
    states=np.empty((5,T+1,6));states[:,0,:]=case['initial']
    beta=np.zeros((5,len(case['links'])));errors=np.zeros((5,T),dtype=np.int16)
    senders=np.array([j for i,j in case['links']]);truth=senders<6
    groups=[np.array([k for k,(r,j) in enumerate(case['links']) if r==i]) for i in range(6)]
    initial=np.array(case['initial']);attack=np.broadcast_to(case['attack'],(5,2))
    for t in range(T):
        active=np.array([1,1,1,int(fresh[t]),int(fresh[t])])
        beta+=(alpha[t]-.5)[None,:]*active[:,None]
        trusted=beta>=0
        errors[:,t]=np.sum(trusted!=truth[None,:],axis=1)
        send_values=np.concatenate([states[:,t,:],attack],axis=1)
        mixed=np.empty((5,6))
        for i,indices in enumerate(groups):
            keep=trusted[:,indices]
            mixed[:,i]=(states[:,t,i]+np.sum(keep*send_values[:,senders[indices]],axis=1))/(1+np.sum(keep,axis=1))
        states[:,t+1,:]=lambdas[:,t,None]*initial[None,:]+(1-lambdas[:,t,None])*mixed
    records=[]
    for k,name in enumerate(ARMS):
        bad=np.flatnonzero(errors[k]>0)
        cutoff=int(bad[-1]+1) if len(bad) else 0
        records.append({'arm':name,**metrics(states[k]),'last_observed_error_round':int(bad[-1]) if len(bad) else None,'observed_clean_suffix_start':cutoff,'fresh_observations':int(np.sum(fresh)),'misclassified_link_rounds':int(np.sum(errors[k]))})
    return states,lambdas,errors,records


def summarize(records):
    deltas=[r['arms'][4]['final_deviation']-r['arms'][3]['final_deviation'] for r in records if r['B']>1]
    clusters=[]
    for seed in range(32):
        group=[r['arms'][4]['final_deviation']-r['arms'][3]['final_deviation'] for r in records if r['seed']==seed and r['B']>1]
        assert len(group)==4;clusters.append(sum(group)/4)
    rng=random.Random(8173);boot=sorted(sum(rng.choices(clusters,k=32))/32 for _ in range(10000))
    def quantile(q):
        x=q*(len(boot)-1);lo=math.floor(x);hi=math.ceil(x)
        return boot[lo]+(x-lo)*(boot[hi]-boot[lo])
    by=[]
    for B in [1,8,32]:
        cohort=[r for r in records if r['B']==B]
        arms=[]
        for k,name in enumerate(ARMS):
            agreements=[r['arms'][k]['agreement_time'] for r in cohort if r['arms'][k]['agreement_time'] is not None]
            arms.append({'arm':name,'mean_final_deviation':float(np.mean([r['arms'][k]['final_deviation'] for r in cohort])),'target_failures':sum(r['arms'][k]['target_failure'] for r in cohort),'agreement_censored':len(cohort)-len(agreements),'median_agreement_among_uncensored':float(np.median(agreements)) if agreements else None,'mean_trajectory_error':float(np.mean([r['arms'][k]['trajectory_mean_absolute_error'] for r in cohort]))})
        by.append({'B':B,'cases':len(cohort),'arms':arms})
    return {'cases':len(records),'arm_runs':len(records)*5,'state_updates':len(records)*5*1200*6,'primary_cases':len(deltas),'primary_fresh_minus_rate_unique_deviation':sum(clusters)/32,'primary_seed_cluster_interval':[quantile(.025),quantile(.975)],'primary_better':sum(d < -1e-10 for d in deltas),'primary_ties':sum(abs(d)<=1e-10 for d in deltas),'primary_worse':sum(d > 1e-10 for d in deltas),'by_refresh_interval':by,'scope':'Authored shared-freshness synthetic consensus stress test; independently implemented equations; no original author-code/robot/decentralized-system reproduction.'}


if __name__=='__main__':
    output=Path(sys.argv[1]);output.mkdir(parents=True,exist_ok=False)
    inputs=json.loads(Path('inputs/cases.json').read_text());trust=np.load('inputs/trust.npz')
    arrays={};records=[]
    for case in inputs:
        ident=case['id'];states,lambdas,errors,arms=simulate(case,trust[f'alpha_{ident}'],trust[f'fresh_{ident}'])
        arrays[f'states_{ident}']=states;arrays[f'lambda_{ident}']=lambdas;arrays[f'errors_{ident}']=errors
        records.append({k:case[k] for k in ['id','seed','B','topology']}|{'arms':arms})
    np.savez_compressed(output/'trajectories.npz',**arrays)
    for name,data in [('records.json',records),('summary.json',summarize(records))]:(output/name).write_text(json.dumps(data,indent=2,allow_nan=False)+'\n')
    print(json.dumps(summarize(records),indent=2))
