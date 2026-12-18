// SPDX-License-Identifier: AGPL-3.0-or-later
// Isolated read-back and crash tests. No network or real ledger.
const {test}=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const {createHash,randomUUID}=require("node:crypto");
const hash=x=>createHash("sha256").update(x).digest("hex"),digest=x=>hash(JSON.stringify(x));
const sync=new (async()=>{}).constructor("api","view","entries","save","command",fs.readFileSync(path.join(__dirname,"publish.cjs"),"utf8"));
function setup(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"lower-test-"));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const assets={driver:"driver",solver:"solve",core:"core"};
 const row={id:"lower-"+randomUUID(),batch:randomUUID(),at:new Date().toISOString(),node:process.version,lab:"gonzales",mode:"hud-solver",
  control:null,instrument:"core",metric:"mean_ratio",seed:2026,seconds:1,params:{seed:2026},params_hash:digest({seed:2026}),
  inputs:digest({}),reference:hash("ref"),band:{lo:0.49,hi:0.55},version:"v1",value:0.6,reason:"above-band",outcome:"rejected",
  result_hash:hash("result"),chain:hash("chain"),driver:hash(assets.driver),solver:hash(assets.solver),engine:hash(assets.core),
  reference_match:true,engine_match:true};
 const feed={ok:true,gate:"Willis",lab:row.lab,runs:[],get n(){return this.runs.length}};
 const api={fs,path,dir,hash,digest,assets,coreFor:()=>"core",labs:{gonzales:"mean_ratio"},check:(ok,msg)=>{if(!ok)throw Error(msg)},
  local:n=>fs.readFileSync(path.join(dir,path.basename(n))),
  trial:async(l,c,r)=>Object.assign(r,{inputs:{inputs_sha256:row.inputs,version:"v1",reference_sha256:row.reference,band:row.band},
   attempt:{seed:2026},observed:{params_sha256:row.params_hash,value:0.6},decision:{reason:"above-band",outcome:"rejected"}}),
  catalog:async(url,body)=>{
   if(!body)return JSON.stringify(feed);
   const {params_json,result_json,...m}=JSON.parse(body);
   feed.runs.push({...m,params:JSON.parse(params_json),result:JSON.parse(result_json),ts:123});
   return JSON.stringify({ok:true,heard:true,id:m.id,lab:m.lab});
  }};
 const run=async()=>{
  const view={labs:{gonzales:{verified:0}}};
  await sync(api,view,[{...row}],(k,v)=>fs.writeFileSync(path.join(dir,k),JSON.stringify(v)),"publish");
  return view;
 };
 return {api,row,feed,run};
}
test("rejection survives readback, second send and window rollover",async t=>{
 const {run,feed}=setup(t);
 assert.equal((await run()).labs.gonzales.verified,1);
 await run();assert.equal(feed.runs.length,1);
 assert.equal(feed.runs[0].result.reason,"above-band");
 feed.runs=[];await run();assert.equal(feed.runs.length,0);
});
test("failed and unreproducible observations stay local",async t=>{
 const {run,feed,row}=setup(t);
 row.outcome="failed";await run();row.outcome="rejected";row.value=0.7;
 assert.equal((await run()).unavailable,true);assert.equal(feed.runs.length,0);
});
test("lost acknowledgement does not trigger a second POST",async t=>{
 const {run,api}=setup(t);
 const get=api.catalog;let posts=0;
 api.catalog=async(u,b)=>{if(b){posts++;throw Error("lost")}return get(u)};
 await run();await run();assert.equal(posts,1);
});
test("matching ID with a different decision is a conflict",async t=>{
 const {run,feed}=setup(t);await run();feed.runs[0].result.reason="inside-band";
 const conflict=await run();
 assert.equal(conflict.unavailable,true);assert.equal(conflict.labs.gonzales.verified,0);
 assert.equal(feed.runs.length,1);
 feed.runs=[];
 const missing=await run();
 assert.equal(missing.labs.gonzales.verified,0);
 assert.equal(missing.unavailable,true);assert.equal(feed.runs.length,0);
});

test("a repeated ID in one window must not count as a second observation",async t=>{
 const {run,feed}=setup(t);await run();
 feed.runs.push({...feed.runs[0]});
 const duplicated=await run();
 assert.equal(duplicated.unavailable,true);
 assert.equal(duplicated.labs.gonzales.verified,0);
 feed.runs.pop();
 assert.equal((await run()).labs.gonzales.verified,1);
 assert.equal(feed.runs.length,1);
});

test("a partial or misrouted feed never authorizes a write",async t=>{
 const {api,run,feed}=setup(t);
 const previous=api.catalog;
 let posts=0;
 for(const bad of [{n:1},{gate:"other"},{n:1,runs:[{lab:"elsewhere"}]}]){
  api.catalog=async(u,b)=>{
   if(b){posts++;return previous(u,b)}
   return JSON.stringify({...feed,...bad});
  };
  assert.equal((await run()).unavailable,true);
 }
 assert.equal(posts,0);
});
test("a missing ingestion time cannot validate a receipt",async t=>{
 const {run,feed}=setup(t);
 await run();
 delete feed.runs[0].ts;
 const result=await run();
 assert.equal(result.unavailable,true);
 assert.equal(result.labs.gonzales.verified,0);
 assert.equal(feed.runs.length,1);
});
