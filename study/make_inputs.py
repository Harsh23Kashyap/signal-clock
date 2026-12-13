import hashlib,json,random
from pathlib import Path
import numpy as np

cases=[];arrays={}
for seed in range(32):
 for B in [1,8,32]:
  for topology in ['ring','path']:
   ident=len(cases)
   links=[]
   for i in range(6):
    legit=[(i-1)%6] if topology=='ring' else [j for j in [i-1,i+1] if 0<=j<6]
    links.extend([[i,j] for j in legit]);links.append([i,6+i%2])
   rng=random.Random(int.from_bytes(hashlib.sha256(f'fresh-trust-v1/{seed}/{B}/{topology}'.encode()).digest()[:8],'big'))
   fresh=np.array([True]+[rng.random()<1/B for _ in range(1199)],dtype=np.bool_)
   values=np.zeros((1200,len(links)),dtype=np.float64)
   for t in range(1200):
    if fresh[t]:values[t]=[rng.betavariate(1.5 if j<6 else .75,1) for i,j in links]
    else:values[t]=values[t-1]
   arrays[f'alpha_{ident}']=values;arrays[f'fresh_{ident}']=fresh
   cases.append({'id':ident,'seed':seed,'B':B,'topology':topology,'links':links,'initial':[8,8,8,2,2,2],'attack':[40,40],'perron':[1/6]*6 if topology=='ring' else [x/16 for x in [2,3,3,3,3,2]],'nominal':5,'horizon':1200})
Path('inputs/cases.json').write_text(json.dumps(cases,indent=2)+'\n')
np.savez_compressed('inputs/trust.npz',**arrays)
print(len(cases),'authored inputs frozen; no outcome simulation run.')
