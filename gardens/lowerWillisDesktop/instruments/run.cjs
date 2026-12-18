// SPDX-License-Identifier: AGPL-3.0-or-later
// Executed by the native helper with build-time assets. Only publish sends verified receipts.
"use strict";
const fs=require("node:fs"),path=require("node:path"),net=require("node:net"),vm=require("node:vm");
const {randomUUID,createHash}=require("node:crypto");
const hash=b=>createHash("sha256").update(b).digest("hex");
const digest=v=>hash(JSON.stringify(v));
const labs={
 "anderson-lab":"mean_ratio",gonzales:"mean_ratio",ltee:"fitness",
 "gps-molsearch":"score","gps-zenodo":"ks_top","gps-rcl":"snr_consistent",gps4drug:"log2fc",
 "lithium-bioinformatics":"files","lithium-suite":"packages","lithium-thesis":"chapters","lithium-pages":"pages",
 tideglass:"score","tideglass-human":"score","tideglass-dog":"score","tideglass-cat":"score"
};
const catalogs={"lithium-suite":"/api/lithium","lithium-pages":"/api/lithium/pages","lithium-thesis":"/api/lithium/thesis"};
const choice=process.argv[2], batch=randomUUID(), root=fs.realpathSync(".");
const check=(yes,reason)=>{if(!yes)throw Error(reason)};
check(choice==="publish-one"||choice==="publish"||choice==="gonzales-sweep"||choice==="all"||choice==="reconcile"||choice==="anderson-sweep"||Object.hasOwn(labs,choice),"unknown-lab");
function local(name){
 const file=fs.realpathSync(path.join(root,name));
 const rel=path.relative(root,file);
 check(!rel.startsWith("..")&&!path.isAbsolute(rel)&&fs.statSync(file).size<=8*1024*1024,"input-bound");
 return fs.readFileSync(file);
}
function catalog(route,body){
 return new Promise((resolve,reject)=>{
  const s=net.createConnection({host:"127.0.0.1",port:9901});
  let buf="";
  const timer=setTimeout(()=>s.destroy(Error("timeout")),18000);
  s.setEncoding("utf8");
  s.on("connect",()=>s.write(JSON.stringify({jsonrpc:"2.0",id:1,method:body?"http.post":"http.get",params:{url:"https://hud.primals.eco"+route,...(body?{body,content_type:"application/json"}:{})}})+"\n"));
  s.on("data",part=>{
   buf+=part;if(buf.length>4*1024*1024)return s.destroy(Error("size"));
   if(!buf.includes("\n"))return;
   try{
    const r=JSON.parse(buf.split("\n")[0]);
    check(r.id===1&&r.result?.status_code===200&&typeof r.result.body==="string","catalog-unavailable");
    resolve(Buffer.from(r.result.body));
   }catch{reject(Error("catalog-unavailable"))}
   s.destroy();
  });
  s.on("error",()=>reject(Error("catalog-unavailable")));
  s.on("close",()=>{clearTimeout(timer);reject(Error("catalog-unavailable"))});
 });
}
const dir=path.join(root,"data","gut","lower-trials");
check(fs.realpathSync(path.dirname(dir))===path.dirname(dir),"unexpected-ledger-directory");
fs.mkdirSync(dir,{recursive:true});
check(fs.realpathSync(dir)===dir,"unexpected-trial-directory");
const coreFor=lab=>catalogs[lab]?null:lab==="ltee"?"ltee-core.js":
 lab==="gps-molsearch"?"molsearch-core.js":lab==="lithium-bioinformatics"?"fastq-core.js":
 ["anderson-lab","gonzales"].includes(lab)?"anderson-core.js":"gps-core.js";
async function trial(lab,control,replay){
 const id="lower-"+randomUUID(),metric=labs[lab],core=coreFor(lab);
 const file=path.join(dir,Date.now()+"-"+id+".jsonl"),fd=replay?null:fs.openSync(file,"wx",0o600);
 let seq=0,previous=null;
 function emit(type,fields){
  if(replay){replay[type]=fields;return}
  const line=JSON.stringify({schema:1,id,batch,lab,metric,seq:++seq,previous,type,at:new Date().toISOString(),...fields},
   (_,v)=>typeof v==="number"&&!Number.isFinite(v)?{nonfinite:String(v)}:v);
  fs.writeFileSync(fd,line+"\n");fs.fsyncSync(fd);previous=hash(line);
 }
 const time=performance.now();
 let outcome="failed",reason="instrument-error",value=null;
 try{
  const inputs={},files=new Map();
  const seed=control?.seed??(["anderson-lab","gonzales","gps-molsearch"].includes(lab)?2026:null);
  emit("attempt",{source:"lower-willis",mode:control?choice:"hud-solver",seed,control:control??null,
   node:process.version,platform:process.platform,arch:process.arch,driver_sha256:hash(assets.driver),
   solver_sha256:hash(assets.solver),instrument:core||catalogs[lab],instrument_sha256:hash(core?assets[core]:assets.solver)});
  const add=(url,bytes)=>{inputs[url]=hash(bytes);files.set(url,bytes)};
  const read=url=>add(url,local(url.slice(1)));
  const ref=local("static/experiments/suite-wide.json");
  const spec=JSON.parse(ref).labs[lab];
  check(spec.metric===metric&&spec.values.length===1000&&Number.isFinite(spec.lo)&&Number.isFinite(spec.hi)&&spec.lo<=spec.hi,"invalid-reference");
  const fixed=spec.lo===spec.hi;
  if(fixed)check(spec.values.every(x=>x===spec.values[0]),"invalid-reference");
  const band={lo:fixed?spec.values[0]:spec.lo,hi:fixed?spec.values[0]:spec.hi};
  if(lab==="ltee")read("/static/ltee-data/Concatenated.LTEE.data.all.csv");
  if(lab==="lithium-bioinformatics"){
   read("/static/fastq/pack.json");read("/static/fastq/ncbi-head.json");
   const pack=JSON.parse(files.get("/static/fastq/pack.json"));
   check(files.get("/static/fastq/pack.json").equals(assets["fastq/pack.json"]),"unexpected-fixture");
   for(const item of pack.files){
    check(/^\/static\/fastq\/[a-z0-9_.-]+$/i.test(item.url)&&item.url==="/static/fastq/"+item.name,"unexpected-fixture");
    read(item.url);
   }
  }
  if(catalogs[lab])add(catalogs[lab],await catalog(catalogs[lab]));
  const context=vm.createContext({TextDecoder,TextEncoder,Uint8Array,ArrayBuffer,Blob,Response,DecompressionStream,performance,
    console:{log(){},warn(){}},fetch:async url=>{check(files.has(url),"unexpected-input");return new Response(files.get(url))},
    loadScript:async url=>check(core&&url==="/static/"+core,"unexpected-instrument")});
  context.window=context;context.self=context;
  const api=core?vm.runInContext(assets[core].toString()+"\n;Object.values(this).find(x=>x&&x.VERSION)",context,{timeout:3000}):null;
  const version=api?.VERSION??context.GpsCore?.version??null;
  emit("inputs",{version,inputs,inputs_sha256:digest(inputs),reference_sha256:hash(ref),band,rule:fixed?"fixed-value":"published-inclusive-band"});
  let solved;
  if(control){
   const m=vm.runInContext("AndersonCore.measure("+JSON.stringify(control)+")",context,{timeout:25000});
   solved={params:control,result:{mean_ratio:m.r,err:m.err,ms:m.ms}};
  }else{
   solved=await vm.runInContext("("+assets.solver.toString()+")("+JSON.stringify(lab)+")",context,{timeout:25000});
  }
  check(solved?.result&&solved.params,"missing-result");
  const {params,result}=solved;
  value=result[metric];
  // Store compact observations. Omit source sequences and per-file text.
  const summary=Object.fromEntries(Object.entries(result).filter(([,x])=>["number","boolean","string"].includes(typeof x)));
  emit("observed",{params,params_sha256:digest(params),result:summary,result_sha256:digest(result),value});
  reason=result.error?"instrument-error":result.ok===false?"checks-failed":!Number.isFinite(value)?"invalid-metric":
   value<band.lo?"below-band":value>band.hi?"above-band":"inside-band";
  outcome=reason==="inside-band"?"retained":"rejected";
 }catch(e){
  reason=["catalog-unavailable","invalid-reference","unexpected-fixture","input-bound","missing-result","unexpected-input","unexpected-instrument"].includes(e.message)?e.message:
   e.code==="ENOENT"?"input-missing":"instrument-error";
 }
 try{emit("decision",{outcome,reason,seconds:(performance.now()-time)/1000})}finally{if(!replay)fs.closeSync(fd)}
 if(replay)return outcome;
 console.log(lab,outcome,reason,Number.isFinite(value)?value:"unavailable");
 return outcome;
}
(async()=>{
 const project=vm.runInThisContext("(function(api){"+assets.reconcile.toString()+"\n})")({dir,fs,path,local,hash,digest,check,labs,catalog,randomUUID,assets,catalogs,coreFor,trial,require});
 if(["reconcile","publish","publish-one"].includes(choice))return project(true,choice);
 const tasks=choice==="gonzales-sweep"?Array.from({length:32},(_,i)=>["gonzales",{dim:3,L:6,W:16,reals:8,seed:20000+i}]):choice==="all"?Object.keys(labs).map(l=>[l]):choice==="anderson-sweep"?
  Array.from({length:20},(_,i)=>["anderson-lab",{dim:3,L:6,W:+(1+29*i/19).toFixed(4),reals:8,seed:1000+i*17}]):[[choice]];
 let failed=0;
 for(const t of tasks)if(await trial(...t)==="failed")failed++;
 await project(choice==="all");
 if(failed)process.exitCode=2;
})().catch(()=>{console.error("Trial journal unavailable");process.exitCode=1});

