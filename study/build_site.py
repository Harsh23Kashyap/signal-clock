import json
from pathlib import Path
import numpy as np

root=Path(__file__).resolve().parent.parent
cases=json.loads((root/'inputs/cases.json').read_text())
records=json.loads((root/'results/first/records.json').read_text())
trust=np.load(root/'inputs/trust.npz');runs=np.load(root/'results/first/trajectories.npz')
frames=list(range(0,1201,10));catalog=[]
for case,record in zip(cases,records):
    ident=case['id'];alpha=trust[f'alpha_{ident}'];fresh=trust[f'fresh_{ident}'];full=runs[f'states_{ident}'];lambdas=runs[f'lambda_{ident}'];errors=runs[f'errors_{ident}']
    beta_repeat=np.cumsum(alpha-.5,axis=0)
    beta_unique=np.cumsum((alpha-.5)*fresh[:,None],axis=0)
    snapshots=[min(t,1199) for t in frames]
    detail={**case,'steps':frames,'fresh_flags':fresh.tolist(),'fresh_counts':np.cumsum(fresh)[snapshots].tolist(),'beta_repeated':beta_repeat[snapshots].tolist(),'beta_unique':beta_unique[snapshots].tolist(),'arms':[]}
    for k,arm in enumerate(record['arms']):
        detail['arms'].append({**arm,'states':full[k,frames].tolist(),'next_states':[full[k,t+1].tolist() if t<1200 else None for t in frames],'lambda':[float(lambdas[k,t]) if t<1200 else None for t in frames],'errors':errors[k,snapshots].tolist()})
    (root/f'website/cases/{ident}.json').write_text(json.dumps(detail,separators=(',',':'),allow_nan=False)+'\n')
    catalog.append({**record,'file':f'cases/{ident}.json'})
index={'paper':'https://arxiv.org/abs/2506.08807v2','protocol_commit':'fa581e4','summary':json.loads((root/'results/first/summary.json').read_text()),'conditions':json.loads((root/'results/condition-summary.json').read_text()),'cases':catalog,'initial_example':2,'assumptions':['Authored simulations of printed equations, not original author code or hardware.','Common trusted freshness timestamps are experimental metadata, not an implemented decentralized service.','Repeated tags depart from the main independent-observation model.','Agreement times are restricted to the saved1200-step horizon.']}
(root/'website/index.json').write_text(json.dumps(index,separators=(',',':'))+'\n')
print('Projected192cases/121frames/5arms; total runtime JSON',sum(p.stat().st_size for p in (root/'website').rglob('*.json')),'bytes')
