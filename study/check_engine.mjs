import fs from 'node:fs';
import assert from 'node:assert/strict';
import {betaAt,updateNode,frameStats} from '../website/engine.mjs';
const root=new URL('../website/',import.meta.url),index=JSON.parse(fs.readFileSync(new URL('index.json',root)));
let sourceSteps=0,customSteps=0;
for(const entry of index.cases){
 const run=JSON.parse(fs.readFileSync(new URL(entry.file,root)));
 for(let arm=0;arm<5;arm++)for(let frame=0;frame<121;frame++){
  const stats=frameStats(run,arm,frame),states=run.arms[arm].states[frame];
  assert.ok(Math.abs(stats.spread-(Math.max(...states)-Math.min(...states)))<1e-12);
  assert.ok(Math.abs(stats.deviation-Math.max(...states.map(x=>Math.abs(x-5))))<1e-12);
  if(frame===120)continue;
  for(let node=0;node<6;node++){
   const actual=updateNode(run,arm,frame,node,run.arms[arm].lambda[frame]);
   assert.ok(Math.abs(actual.next-run.arms[arm].next_states[frame][node])<1e-11);sourceSteps++;
   const beta=betaAt(run,arm,frame),incoming=run.links.map(([i,j],k)=>({i,j,k})).filter(({i,k})=>i===node&&beta[k]>=0);
   const mean=[states[node],...incoming.map(({j})=>j<6?states[j]:40)].reduce((a,b)=>a+b,0)/(incoming.length+1);
   for(const weight of [0,.25,.5,1]){
    const test=updateNode(run,arm,frame,node,weight);
    assert.ok(Math.abs(test.next-(weight*run.initial[node]+(1-weight)*mean))<1e-12);customSteps++;
   }
  }
 }
}
const first=JSON.parse(fs.readFileSync(new URL(index.cases[0].file,root)));
assert.throws(()=>updateNode(first,0,0,0,NaN));assert.throws(()=>updateNode(first,0,120,0,.5));assert.throws(()=>updateNode(first,0,0,6,.5));assert.throws(()=>updateNode(first,0,0,0,1.1));
console.log(`PASS: ${sourceSteps} source next-step calculations and ${customSteps} custom anchor checks across all192cases/5arms/121frames.`);
