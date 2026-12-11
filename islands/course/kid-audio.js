/* Offline-first speech guide. A single reusable media element keeps a child's
   first touch as the media unlock on mobile; nothing is requested or recorded
   from the microphone. stop() invalidates the whole playback sequence. */
(function(g,d){
'use strict';
var script=d.currentScript;
var base=new URL('.',script&&script.src?script.src:new URL('course/kid-audio.js',d.baseURI));
var sequence=0, el=null, utterance=null, settle=null, speaking=false, sys=null;
try{sys=g.speechSynthesis||null}catch(ignore){}
var normalized=function(s){return String(s==null?'':s).normalize('NFKC').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim()};
function pathFor(s){
 var k=normalized(s), map=g.KID_AUDIO_PATHS||{};
 if(Object.prototype.hasOwnProperty.call(map,k))return map[k];
 var old=g.ATLAS_AUDIO||{};
 return Object.prototype.hasOwnProperty.call(old,s)?'voice/'+old[s]+'.mp3':null;
}
function notify(kind,detail){
 try{d.dispatchEvent(new CustomEvent('kidvoice',{detail:Object.assign({state:kind},detail||{})}))}catch(ignore){}
}
function stop(){
 sequence++;
 if(el){el.onended=null;el.onerror=null;try{el.pause()}catch(ignore){}}
 if(utterance){utterance.onend=utterance.onerror=null;try{sys.cancel()}catch(ignore){}utterance=null}
 if(settle){var s=settle;settle=null;s(false)}
 if(speaking)notify('stopped');speaking=false;
}
function flatten(t){
 var result=[];
 (function visit(x){if(Array.isArray(x))x.forEach(visit);else if(typeof x==='string'&&x.trim()){
    var one=x.trim();
    // A postcard is a freely reordered collection of recorded sentence strips.
    // Reuse those exact recordings even when the child made a new combination.
    var pieces=one.match(/[^.!?。！？]+[.!?。！？]+(?:["”’])?|[^.!?。！？]+$/g)||[];
    pieces=pieces.map(function(v){return v.trim()}).filter(Boolean);
    if(!pathFor(one)&&pieces.length>1&&pieces.every(function(v){return !!pathFor(v)}))result.push.apply(result,pieces);
    else result.push(one);
   }})(t);
 return result;
}
function say(value,options){
 options=options||{};stop();var id=sequence,q=flatten(value),i=0,idx=-1;
 if(!q.length)return Promise.resolve(false);
 return new Promise(function(resolve){
  settle=resolve; speaking=true;
  function finish(ok,why){
   if(id!==sequence)return;
   var item=q[idx]||''; settle=null;speaking=false;
   if(el){el.onended=null;el.onerror=null}
   notify(ok?'ended':'unavailable',{reason:why||'',index:idx,text:item});
   resolve(ok);
   try{if(ok&&options.onend)options.onend();else if(!ok&&options.onerror)options.onerror(why,item)}catch(ignore){}
  }
  // In the rare case of a missing or undecodable clip use only a matching
  // installed voice; never send a child's text to a cloud synthesis service.
  function localSpeech(t,segment){
   if(!sys||!g.SpeechSynthesisUtterance){finish(false,'voice-unavailable');return}
   var zh=/[\u3400-\u9fff]/.test(t),voices=[];
   try{voices=sys.getVoices()}catch(ignore){}
   var want=zh?/^zh([-_]|$)/i:/^en([-_]|$)/i;
   var v=voices.find(function(x){return x.localService&&want.test(x.lang)});
   if(!v){finish(false,'voice-unavailable');return}
   try{
    var u=new g.SpeechSynthesisUtterance(t);utterance=u;u.voice=v;u.lang=v.lang;u.rate=zh?.9:.84;
    u.onend=function(){if(id!==sequence||idx!==segment)return;utterance=null;next()};
    u.onerror=function(){if(id!==sequence||idx!==segment)return;utterance=null;finish(false,'speech-error')};sys.speak(u);
   }catch(ignore){utterance=null;finish(false,'speech-error')}
  }
  function next(){
   if(id!==sequence)return;if(i>=q.length){finish(true);return}
   idx=i++;var part=idx,t=q[part],src=pathFor(t),fallbackStarted=false;
   notify('line',{index:part,total:q.length,text:t});
   try{if(options.online)options.online(t,part)}catch(ignore){}
   if(!src){localSpeech(t,part);return}
   function fail(err){
    if(id!==sequence||part!==idx||fallbackStarted)return;fallbackStarted=true;
    if(el){el.onerror=el.onended=null} // same failure may fire twice
    if(err&&err.name==='NotAllowedError'){finish(false,'tap-to-play');return}
    localSpeech(t,part);
   }
   try{
    if(!el){el=new g.Audio();el.preload='auto';el.setAttribute('playsinline','')}
    el.onerror=el.onended=null;el.src=new URL(src,base).href;
    el.onended=function(){if(id===sequence&&part===idx&&!fallbackStarted)next()};el.onerror=fail;
    var started=el.play();if(started&&started.catch)started.catch(fail);
   }catch(err){fail(err)}
  }
  next();
 });
}
g.KidAudio={say:say,stop:stop,knows:function(t){var a=flatten(t);return !!a.length&&a.every(function(s){return !!pathFor(s)})},pathFor:pathFor,isSpeaking:function(){return speaking}};
g.addEventListener('pagehide',stop);
d.addEventListener('visibilitychange',function(){if(d.hidden)stop()});
})(window,document);
