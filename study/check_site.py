import hashlib,json,math
from pathlib import Path
import numpy as np

root=Path(__file__).resolve().parent.parent
for name,digest in json.loads((root/'EVIDENCE_SEAL.json').read_text()).items():assert hashlib.sha256((root/name).read_bytes()).hexdigest()==digest,name
cases=json.loads((root/'inputs/cases.json').read_text());records=json.loads((root/'results/first/records.json').read_text());arrays=np.load(root/'results/first/trajectories.npz');trust=np.load(root/'inputs/trust.npz');catalog=json.loads((root/'website/index.json').read_text())
assert catalog['summary']==json.loads((root/'results/first/summary.json').read_text())
assert catalog['conditions']==json.loads((root/'results/condition-summary.json').read_text())
assert len(catalog['cases'])==192
values=0;next_values=0
for case,record,entry in zip(cases,records,catalog['cases']):
    ident=case['id'];public=json.loads((root/'website'/entry['file']).read_text());frames=public['steps'];snap=[min(t,1199) for t in frames]
    assert frames==list(range(0,1201,10));assert all(public[k]==v for k,v in case.items())
    assert {k:v for k,v in entry.items() if k!='file'}==record
    alpha=trust[f'alpha_{ident}'];fresh=trust[f'fresh_{ident}']
    assert public['fresh_flags']==fresh.tolist()
    assert public['fresh_counts']==np.cumsum(fresh)[snap].tolist()
    repeat=np.zeros(alpha.shape[1]);unique=np.zeros(alpha.shape[1]);position=0
    for t in range(1200):
        repeat+=alpha[t]-.5
        if fresh[t]:unique+=alpha[t]-.5
        if t%10==0:
            assert public['beta_repeated'][position]==repeat.tolist()
            assert public['beta_unique'][position]==unique.tolist();position+=1
    assert public['beta_repeated'][-1]==repeat.tolist();assert public['beta_unique'][-1]==unique.tolist()
    full=arrays[f'states_{ident}']; saved_lambdas=arrays[f'lambda_{ident}']; saved_errors=arrays[f'errors_{ident}']
    for k,arm in enumerate(public['arms']):
        assert {key:v for key,v in arm.items() if key not in ['states','next_states','lambda','errors']}==record['arms'][k]
        assert arm['states']==full[k,frames].tolist();values+=121*6
        assert arm['errors']==saved_errors[k,snap].tolist()
        assert arm['lambda']==[float(saved_lambdas[k,t]) if t<1200 else None for t in frames]
        assert arm['next_states']==[full[k,t+1].tolist() if t<1200 else None for t in frames];next_values+=120*6
assert values==696960 and next_values==691200
assert len(list((root/'website/cases').glob('*.json')))==192
print(f'PASS: {values} displayed states, {next_values} actual next-step values, all beta/clock/metric projections,192case files and13science seals.')
