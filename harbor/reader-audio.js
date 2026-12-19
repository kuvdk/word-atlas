/* Fog Harbor: optional demonstration speech. All standard text and morphology
   are in the bundled audio index. Never send text or the learner's input to a
   host or a remote TTS service. Only a static same-origin MP3 can be requested.
   Each MP3 contains frame-aligned, independent clips with real silence guards. */
(function(g,d){
'use strict';
const manifest=g.HARBOR_VOICE||{clips:{},files:[]},base=new URL('.',d.currentScript?.src||d.baseURI),local=base.protocol==='file:';
const normalize=s=>String(s??'').normalize('NFKC').replace(/[‘’]/g,"'").replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').trim().toLowerCase();
const source=(s,scene=-1)=>{
 let key=normalize(s);
 const idx=typeof scene==='string'&&/^s?\d+$/.test(scene)?Number(scene.replace(/^s/,'')):scene;
 if((Number.isInteger(idx)&&idx>=0&&idx<48&&key==='a')||(idx===4&&key==='used')||(idx===39&&key==='update'))key='@scene:'+key;
 if(!Object.prototype.hasOwnProperty.call(manifest.clips,key))return null;
 const [id,l,r]=manifest.clips[key],start=l*manifest.frameSeconds,end=r*manifest.frameSeconds;
 return {url:new URL('voice/'+manifest.files[id],base).href,start,end,offset:l*manifest.frameBytes,limit:r*manifest.frameBytes,key};
};
let current=null,element=null;
const recent=new Map(),canRange=!local&&typeof fetch==='function'&&typeof URL.createObjectURL==='function';
const mobileApple=/iP(ad|hone|od)/.test(g.navigator?.userAgent||'')||(/Mac/.test(g.navigator?.platform||'')&&g.navigator.maxTouchPoints>1);
function pathFor(s,scene){const c=source(s,scene);return c?c.url+'#t='+c.start.toFixed(3)+','+c.end.toFixed(3):null}
function safe(fn,val){if(typeof fn==='function')try{fn(val)}catch{}}
function complete(job,why){
 if(job!==current)return;current=null;
 clearInterval(job.poll);clearTimeout(job.expiry);job.abort?.abort();
 if(element){element.onended=element.onpause=element.onloadedmetadata=element.onplaying=element.ontimeupdate=element.onseeked=element.onerror=null;element.pause()}
 if(job.blobUrl)URL.revokeObjectURL(job.blobUrl);
 if(job.utterance){job.utterance.onstart=job.utterance.onend=job.utterance.onerror=null;try{g.speechSynthesis.cancel()}catch{}}
 if(why==='ended')safe(job.opts.onend);else if(why!=='stopped')safe(job.opts.onerror,why);
 job.resolve(why==='ended');
}
function stop(){if(current)complete(current,'stopped')}
function started(job){if(current!==job||job.started)return;job.started=true;safe(job.opts.onstart)}
function speech(job,reason){
 if(current!==job||job.fallback)return;job.fallback=true;
 clearInterval(job.poll);clearTimeout(job.expiry);
 if(element){element.onended=element.onpause=element.onloadedmetadata=element.onplaying=element.ontimeupdate=element.onseeked=element.onerror=null;element.pause()}
 try{
  const voice=g.speechSynthesis?.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
  if(!voice||!g.SpeechSynthesisUtterance){complete(job,reason);return}
  const text=job.text.replace(/_{2,}/g,' blank ').replace(/\s*\/\s*/g,' ').replace(/\b(\d+\.\d+)\s*m\b/ig,'$1 meters');
  const u=new g.SpeechSynthesisUtterance(text);job.utterance=u;u.voice=voice;u.lang=voice.lang;u.rate=job.rate*.92;
  u.onstart=()=>started(job);u.onend=()=>complete(job,'ended');u.onerror=()=>complete(job,'voice-unavailable');
  job.expiry=setTimeout(()=>complete(job,'timeout'),45000);g.speechSynthesis.speak(u);
 }catch{complete(job,reason)}
}
async function readBytes(job,c){
 const saved=recent.get(c.key);if(saved)return saved;
 if(g.AbortController)job.abort=new g.AbortController();
 const response=await g.fetch(c.url,{headers:{Range:'bytes='+c.offset+'-'+(c.limit-1)},signal:job.abort?.signal,credentials:'same-origin'});
 if(!response.ok)throw Error('media '+response.status);
 let data=await response.arrayBuffer();
 if(response.status===200)data=data.slice(c.offset,c.limit);
 if(data.byteLength!==c.limit-c.offset)throw Error('media length');
 const bytes=new Uint8Array(data);if(bytes[0]!==255||bytes[1]!==243)throw Error('media format');
 const blob=new Blob([data],{type:'audio/mpeg'});
 if(recent.size>=20)recent.delete(recent.keys().next().value);recent.set(c.key,blob);return blob;
}
function begin(job,c,blob){
 if(current!==job)return;
 if(!element){element=new Audio();element.preload='auto';element.setAttribute('playsinline','')}
 const media=element,beg=blob?0:c.start,end=blob?c.end-c.start:c.end;
 let seeking=false;
 const valid=()=>current===job&&!job.fallback;
 const check=()=>{
  if(!valid())return;
  const time=media.currentTime;
  if(time>=end-.018){complete(job,'ended');return}
  if(!media.seeking&&!media.paused&&time>=beg-.03){media.muted=false;started(job)}
 };
 const fail=err=>{if(!valid())return;if(err?.name==='NotAllowedError'){complete(job,'tap-to-play');return}speech(job,'audio-unavailable')};
 try{
  media.onloadedmetadata=()=>{
   if(!valid())return;
   media.playbackRate=job.rate;
   if(!blob&&beg>0&&Math.abs(media.currentTime-beg)>.04){seeking=true;try{media.currentTime=beg}catch(err){fail(err)}}
  };
  media.onseeked=()=>{if(valid()){seeking=false;check()}};
  media.onplaying=()=>{if(!valid())return;if(!blob&&!seeking&&media.currentTime<beg-.05){try{seeking=true;media.currentTime=beg}catch(err){fail(err)}}else check()};
  media.onpause=()=>{if(valid()&&job.started&&media.paused&&media.currentTime>=end-.12)complete(job,'ended')};
  media.ontimeupdate=check;
  media.onended=()=>{if(valid())complete(job,'ended')};
  media.onerror=fail;
  media.muted=!blob&&beg>0;
  if(blob)job.blobUrl=URL.createObjectURL(blob);
  media.src=job.blobUrl||pathFor(job.text,job.opts.scene);
  media.defaultPlaybackRate=media.playbackRate=job.rate;
  media.preservesPitch=true;
  if(!blob)job.poll=setInterval(check,35);
  const playing=media.play();if(playing?.catch)playing.catch(fail);
 }catch(err){fail(err)}
}
function play(s,opts={}){
 stop();
 const text=String(s??'').trim(),r=Number(opts?.rate),rate=Number.isFinite(r)&&r>0?Math.min(1.5,Math.max(.58,r)):1;
 return new Promise(resolve=>{
  const job={text,opts:opts||{},resolve,started:false,rate};current=job;
  job.expiry=setTimeout(()=>complete(job,'timeout'),45000);
  if(!text){complete(job,'empty');return}
  const c=source(text,job.opts.scene);
  if(!c){speech(job,'not-recorded');return}
  // Local files have no fetch access. iOS requires a media play() on this tap.
  // For both, use native media fragments plus a seek guard and precise stop.
  if(canRange&&!mobileApple)readBytes(job,c).then(blob=>begin(job,c,blob),()=>{if(current===job)begin(job,c,null)});
  else begin(job,c,null);
 });
}
g.addEventListener('pagehide',stop);d.addEventListener('visibilitychange',()=>{if(d.hidden)stop()});
g.HarborAudio=Object.freeze({play,stop,isPlaying:()=>!!current,knows:(t,scene)=>!!source(t,scene),pathFor});
})(window,document);
