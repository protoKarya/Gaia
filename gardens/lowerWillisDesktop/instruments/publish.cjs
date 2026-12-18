// SPDX-License-Identifier: AGPL-3.0-or-later
// Public ledger has no uniqueness constraint. Reserve a trial before sending.
// Never retry a missing acknowledgement automatically, even after window rollover.
const {fs,path,dir,local,assets,hash,digest,check,labs,catalog,trial,coreFor,catalogs}=api;
const send=command==="publish"||command==="publish-one";
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const sha=/^[a-f0-9]{64}$/;
const route="/api/experiments/runs";
const key=r=>"upper-"+r.id+".json";
const valid=entries.filter(r=>r.outcome!=="failed"&&uuid.test(r.id.slice(6))&&r.id.startsWith("lower-"));
function payload(r){
 const params={schema:1,at:r.at,batch:r.batch,mode:r.mode,node:r.node,instrument:r.instrument,version:r.version,
   solver_sha256:r.solver,engine_sha256:r.engine,driver_sha256:r.driver,inputs_sha256:r.inputs,params_sha256:r.params_hash,
   reference_sha256:r.reference,band:r.band,settings:Object.fromEntries(Object.entries(r.params).filter(([k])=>k!=="seat")),seed:r.seed};
 const result={outcome:r.outcome,reason:r.reason,metric:r.metric,observed:{[r.metric]:r.value},result_sha256:r.result_hash,chain_sha256:r.chain};
 return {id:r.id,lab:r.lab,source:"lower-willis",kind:"instrument-trial",interaction:"operator",seed:String(r.seed??""),seconds:r.seconds,params,result};
}
async function verify(r){
 const core=coreFor(r.lab);
 check(uuid.test(r.batch)&&new Date(r.at).toISOString()===r.at&&r.node===process.version&&
  [r.result_hash,r.driver,r.chain,r.inputs,r.params_hash].every(x=>sha.test(x))&&Number.isFinite(r.seconds)&&r.seconds>=0&&
  r.reference_match&&r.solver===hash(assets.solver)&&r.instrument===(core||catalogs[r.lab])&&
  r.engine===hash(assets[core||"solver"])&&(!core||r.engine_match)&&
  ["inside-band","above-band","below-band"].includes(r.reason)&&Number.isFinite(r.value),"unverified-source");
 check([hash(assets.driver),"4a4248baa1850ca612134db4ebc3019de1c744d598a22ddb527e9e279e27db6a",
 "cd15f608283d76ac2f0ea009c08f2985acf2af290c3c07fcbb9f5f0c4c06e4b2","7b8b955ecd58e51773d69955021c0654d51703a37000794612b0617dec289ca2",
 "ae27bdf2085e0597959ab648305715e5ad0d8d5427074670cea3b771df73841c"].includes(r.driver),"unknown-driver");
 let control=null;
 if(r.mode==="anderson-sweep"&&r.lab==="anderson-lab"){
  const i=(r.seed-1000)/17;
  check(Number.isInteger(i)&&i>=0&&i<20,"sweep-index");
  control={dim:3,L:6,W:+(1+29*i/19).toFixed(4),reals:8,seed:1000+i*17};
 }else if(r.mode==="gonzales-sweep"&&r.lab==="gonzales"){
  check(Number.isInteger(r.seed)&&r.seed>=20000&&r.seed<20032,"sweep-index");
  control={dim:3,L:6,W:16,reals:8,seed:r.seed};
 }else check(r.mode==="hud-solver","unknown-mode");
 check(digest(control)===digest(r.control),"control");
 const replay={};
 await trial(r.lab,control,replay);
 check(replay.inputs?.inputs_sha256===r.inputs&&replay.inputs.version===r.version&&replay.inputs.reference_sha256===r.reference&&
   digest(replay.inputs.band)===digest(r.band)&&replay.attempt.seed===r.seed&&replay.observed?.params_sha256===r.params_hash&&
   replay.observed.value===r.value&&replay.decision.outcome===r.outcome&&replay.decision.reason===r.reason,"replay-mismatch");
}
function same(a,b){
 if(a===b)return true;
 if(typeof a==="number"&&typeof b==="number")return Math.abs(a-b)<=Number.EPSILON*Math.max(1,Math.abs(a));
 return !!a&&!!b&&typeof a==="object"&&typeof b==="object"&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>same(a[k],b[k]));
}
async function fetchRows(lab){
 const feed=JSON.parse(await catalog(route+"/"+lab+"/500"));
 check(feed.ok===true&&feed.lab===lab&&feed.gate==="Willis"&&Number.isSafeInteger(feed.n)&&feed.n>=0&&
  Array.isArray(feed.runs)&&feed.runs.length===Math.min(500,feed.n)&&
  feed.runs.every(x=>x?.lab===lab),"invalid-feed");
 return feed.runs;
}
function compare(r,rows){
 const matches=rows.filter(x=>x.id===r.id);
 if(!matches.length)return false;
 const x=matches[0],p=payload(r);
 if(matches.length!==1||!Number.isSafeInteger(x.ts)||x.ts<=0||!Object.keys(p).every(k=>same(p[k],x[k]))){
  // A stale confirmation must never conceal conflicting evidence.
  delete r.confirmed;
  r.identity="Upper identity conflict";
  save(key(r),{conflict:true});
  throw Error("identity-conflict");
 }
 const proof={payload:digest(p),ts:x.ts,at:new Date().toISOString()};
 save(key(r),proof);
 r.confirmed=proof.at;
 r.identity="Upper verified";
 return true;
}
for(const r of valid){
 if(fs.existsSync(path.join(dir,key(r)))){
  r.identity="pending verification";
  const proof=JSON.parse(local("data/gut/lower-trials/"+key(r)));
  if(proof.conflict)r.identity="Upper identity conflict";
  if(!command&&(proof.pending||proof.conflict))view.unavailable=true;
  if(proof.at&&proof.payload===digest(payload(r))){r.confirmed=proof.at;r.identity="Upper verified earlier"}
 }
}
let sent=0;
if(command&&!view.unavailable){
 for(const lab of Object.keys(labs)){
  const group=valid.filter(r=>r.lab===lab);
  if(!group.length)continue;
  try{
   let rows=await fetchRows(lab);
   const posted=[];
   for(const r of group){
    if(compare(r,rows)||r.confirmed)continue;
    if(fs.existsSync(path.join(dir,key(r)))){view.unavailable=true;continue}
    if(!send||view.invalid)continue;
    if(command==="publish-one"&&(sent||r.outcome!=="rejected"))continue;
    try{await verify(r)}catch(e){r.identity="held · "+e.message;console.error(lab,r.identity);view.unavailable=true;continue}
    const {params,result,...meta}=payload(r);
    fs.writeFileSync(path.join(dir,key(r)),JSON.stringify({pending:true}),{flag:"wx",flush:true});
    const ack=JSON.parse(await catalog(route,JSON.stringify({...meta,params_json:JSON.stringify(params),result_json:JSON.stringify(result)})));
    check(ack.ok&&ack.heard&&ack.id===r.id&&ack.lab===r.lab,"acknowledgement");
    posted.push(r);sent++;
   }
   if(posted.length){
    rows=await fetchRows(lab);
    for(const r of posted)check(compare(r,rows),"readback-missing");
   }
   console.log(lab,group.filter(r=>r.identity==="Upper verified").length,"verified",posted.length,"posted");
  }catch(e){view.unavailable=true;console.error(lab,e.message);if(send)break}
 }
}
for(const r of valid)if(r.confirmed)view.labs[r.lab].verified++;

