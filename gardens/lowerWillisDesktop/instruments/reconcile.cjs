// SPDX-License-Identifier: AGPL-3.0-or-later
// Derive a bounded view from the original journals. Publication requires an explicit command.
const {dir,fs,path,local,hash,digest,check,labs,catalog,randomUUID,assets}=api;
const save=(file,value)=>{
 const tmp=path.join(dir,randomUUID()+".pending");
 fs.writeFileSync(tmp,JSON.stringify(value),{flag:"wx",flush:true});
 fs.renameSync(tmp,path.join(dir,file));
};
function readTrial(file){
 const lines=local("data/gut/lower-trials/"+file).toString().trimEnd().split("\n");
 let prev=null,head,inputs,observation,last;
 for(let i=0;i<lines.length;i++){
  const e=JSON.parse(lines[i]);
  if(!i)head=e;
  check(e.previous===prev&&e.seq===i+1&&e.id===head.id&&e.lab===head.lab&&e.batch===head.batch&&
    e.metric===labs[e.lab]&&Object.hasOwn(labs,e.lab)&&e.schema===1,"event-integrity");
  prev=hash(lines[i]);
  if(e.type==="inputs")inputs=e;
  if(e.type==="observed")observation=e;
  last=e;
 }
 check(head.type==="attempt"&&last.type==="decision"&&file.endsWith("-"+head.id+".jsonl"),"incomplete");
 if(inputs)check(inputs.inputs_sha256===digest(inputs.inputs),"input-hash");
 const value=observation?.value;
 if(last.outcome!=="failed"){
  check(lines.length===4&&inputs?.seq===2&&observation?.seq===3&&digest(observation.params)===observation.params_sha256,"bad-order");
  const r=observation.result;
  check(digest(value)===digest(r[head.metric]),"bad-observation");
  const reason=r.error?"instrument-error":r.ok===false?"checks-failed":!Number.isFinite(value)?"invalid-metric":
    value<inputs.band.lo?"below-band":value>inputs.band.hi?"above-band":"inside-band";
  check(last.reason===reason&&last.outcome===(reason==="inside-band"?"retained":"rejected"),"bad-decision");
 }
 return {id:head.id,lab:head.lab,at:head.at,batch:head.batch,metric:head.metric,mode:head.mode,
   node:head.node,control:head.control,result_hash:observation?.result_sha256,instrument:head.instrument,seed:head.seed,version:inputs?.version||null,engine:head.instrument_sha256,
   solver:head.solver_sha256,driver:head.driver_sha256,inputs:inputs?.inputs_sha256,reference:inputs?.reference_sha256,
   params:observation?.params,params_hash:observation?.params_sha256,band:inputs?.band,seconds:last.seconds,
   outcome:last.outcome,reason:last.reason,value:Number.isFinite(value)?value:null,chain:prev};
}
async function project(refresh,command){
 let upper=null,unavailable=false;
 if(refresh){
  try{
   const bytes=await catalog("/static/experiments/recovery/index.json");
   const source=JSON.parse(bytes);
   check(source.schema===1&&Object.keys(labs).every(l=>source.labs[l]?.metric===labs[l]),"wrong-index");
   upper={at:new Date().toISOString(),transport:"SongBird",received_sha256:hash(bytes),source};
   save("upper.json",upper);
  }catch{unavailable=true}
 }
 if(!upper)try{upper=JSON.parse(local("data/gut/lower-trials/upper.json"))}catch{}
 let mirror={},report=null;
 try{
  mirror=JSON.parse(local("data/gut/hud-instruments.json"));
  report=JSON.parse(local("data/gut/hud-check.json"));
 }catch{}
 const files=fs.readdirSync(dir).filter(n=>/^\d+-lower-[0-9a-f-]+\.jsonl$/.test(n)).sort().reverse();
 const view={schema:1,at:new Date().toISOString(),upper:upper?.at,unavailable,mirror:report?.imported,invalid:0,labs:{}};
 for(const lab of Object.keys(labs)){
  const ref=upper?.source.labs[lab];
  view.labs[lab]={metric:labs[lab],historical:ref?.excluded,evidence:ref?.selection,upper_version:ref?.currentVersion,
   historical_version:ref?.recordedVersion,upper_engine:ref?.currentHash,rows:[],retained:0,rejected:0,failed:0,verified:0};
 }
 const seen=new Set(),entries=[];
 for(const file of files){
  let r;
  try{r=readTrial(file);check(!seen.has(r.id),"duplicate");seen.add(r.id)}
  catch{view.invalid++;continue}
  const lab=view.labs[r.lab];
  lab[r.outcome]++;

  const upperRow=mirror[r.id];
  r.identity=upperRow?"ID present · verify payload":"local only";
  r.reference_match=r.reference&&upper?upper.source.files["suite-wide.json"]===r.reference:null;
  r.engine_match=lab.upper_engine?lab.upper_engine===r.engine:null;
  r.same_metric=r.value===null?0:Object.values(mirror).filter(x=>x.lab===r.lab&&Number.isFinite(x.result?.[r.metric])&&
      Math.abs(x.result[r.metric]-r.value)<=1e-12*Math.max(1,Math.abs(r.value))).length;
  if(lab.rows.length<32)lab.rows.push(r);
  entries.push(r);
 }
 const sync=api.require("node:vm").runInThisContext("(async function(api,view,entries,save,command){"+assets.publish.toString()+"\n})");
 try{await sync(api,view,entries,save,command)}catch(e){view.unavailable=true;console.error("Upper check failed",e.message.slice(0,60))}
 unavailable=view.unavailable;
 save("summary.json",view);
 console.log("Checked",seen.size,"attempts;",view.invalid,"incomplete or invalid;",upper?.at||"no Upper index");
 if(unavailable||view.invalid)process.exitCode=2;
}
return project;
