/* Original Bubble the harbour otter and touch pictograms. No remote assets. */
(function(w){'use strict';
const ink='#163e43', teal='#27877d', mint='#a7dfbb', sun='#ffd16f', coral='#f38b65', blue='#63b7da', plum='#876ca2', milk='#fff9de', bark='#a76f4e', fur='#c7885a', blush='#efac89';
const p=(d,f='none',s=ink,n=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+n+'" stroke-linecap="round" stroke-linejoin="round"/>';
const c=(x,y,r,f,s=ink,n=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+n+'"/>';
const e=(x,y,rx,ry,f,s=ink,n=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+n+'"/>';
const box=(x,y,wi,h,r,f,s=ink,n=3)=>'<rect x="'+x+'" y="'+y+'" width="'+wi+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+n+'"/>';
const g=(s,tr='',cl='')=>'<g'+(tr?' transform="'+tr+'"':'')+(cl?' class="'+cl+'"':'')+'>'+s+'</g>';
const at=(s,x=0,y=0,z=1)=>g(s,'translate('+x+' '+y+') scale('+z+')');
const dot=(x,y,r=2)=>c(x,y,r,ink,'none');
const star=(x,y,k=1,col=sun)=>at(p('M0 -11 3 -4 11 -3 5 3 6 11 0 7 -6 11 -5 3 -11 -3 -3 -4Z',col,ink,2.5),x,y,k);
const base=(cl,view,s,ex='')=>'<svg class="ka-svg '+cl+'" xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" aria-hidden="true" focusable="false" '+ex+'>'+s+'</svg>';
const shapes=Object.create(null), F=(k,f)=>{shapes[k]=f}, glyph=(k,...a)=>shapes[k]?shapes[k](...a):shapes.sound();
F('play',()=>p('M19 10Q16 9 16 14v36q0 6 6 3l34-20q3-2 0-4z',teal));
F('sound',()=>p('M8 25h10L33 13v38L18 39H8z',sun)+p('M40 23q10 9 0 18m8-27q18 18 0 36','none',ink,4));
F('ear',()=>p('M14 25C10 4 42 0 50 17c8 17-9 22-13 31-3 9-7 13-16 9-5-3-5-8-3-12',blush)+p('M22 26c-2-11 12-16 18-6 4 8-6 11-9 17m-6-5q6-6 11-2'));
F('mute',()=>p('M7 25h10l15-12v38L17 39H7z',sun)+p('m41 23 14 16m0-16L41 39','none',ink,4));
F('next',()=>p('M10 25h25V12l20 20-20 20V39H10z',mint));F('back',()=>g(glyph('next'),'translate(64 0) scale(-1 1)'));
F('up',()=>g(glyph('next'),'rotate(-90 32 32)'));F('down',()=>g(glyph('next'),'rotate(90 32 32)'));F('left',()=>glyph('back'));F('right',()=>glyph('next'));
F('home',()=>p('M9 31 32 10l23 21-5 1v21H15V32z',sun)+box(28,37,11,16,1,coral));
F('help',()=>c(32,32,24,milk)+p('M24 23q0-12 13-9c10 3 8 12 0 16q-6 2-6 9','none',ink,4)+dot(31,46,2.5));
F('check',()=>p('M9 34 24 50 56 16l-6-5-26 28-9-10z',teal)); F('close',()=>p('m15 15 34 34m0-34L15 49','none',ink,7));
F('retry',()=>p('M17 22a19 19 0 1 1-3 18','none',teal,7)+p('m8 13 3 18 16-7z',sun));F('undo',()=>p('M25 13 8 28l17 14V32q20-5 29 16-2-29-29-24z',sun));
F('eye',()=>p('M4 32q26-39 56 0-30 36-56 0Z',milk)+c(32,31,10,blue)+dot(32,31,4)+c(34,28,2,'white','none'));
F('hand',()=>p('M17 34q-7-8-10-3-1 2 3 9l9 15q3 4 9 4h12q8-3 11-12l5-14q1-6-4-7-4-1-5 5 1-9-4-9-5 0-6 7 1-10-4-10-4 0-5 7V9q0-6-5-6-5 0-5 6v29z',blush));
F('map',()=>p('m5 17 18-7 19 6 17-7v39l-17 8-19-7-18 7z',mint)+p('M23 13v34m19-29v35','none','#527c67',2)+p('m10 39 6-9 10 3 7-9 9 8 10-11','none','#8b6034',3)+star(52,20,.47,sun));
F('book',()=>p('M4 14q15-6 28 4 14-9 28-4v36q-15-5-28 3-13-8-28-3z',milk)+p('M32 19v33m-22-29q10-2 16 3m11 1q7-5 16-5m-43 9q10-2 16 3m11 1q7-5 16-5','none','#59847e',2.3));
F('closedbook',()=>box(12,8,40,47,5,coral)+p('M19 9v38m-5 2h36v6H17q-6-1-4-6z',milk)+p('M25 19h17','none',milk,4));
F('puzzle',()=>p('M9 16h13q-4-11 5-11 8 0 5 11h12v13q11-4 11 5 0 8-11 5v13H31q4-11-5-11-8 0-5 11H9z',sun));
F('mail',()=>box(5,15,54,35,5,milk)+p('m7 18 25 17 25-17m-50 29 16-15m34 15L41 32','none',ink,2.7)+box(45,18,9,9,1,coral,ink,1.7));
F('stamp',()=>p('M12 8h40q-3 4 1 7-4 3 0 7-4 4 0 7-4 4 0 8-4 4 0 8-4 3 0 9H12q4-5 0-9 4-4 0-8 4-4 0-8 4-4 0-8 4-3 0-7 4-3 0-6z',milk)+box(18,14,29,34,2,mint,teal,2)+star(32,30,.84,coral));
F('pencil',()=>p('m9 53 4-16 30-30q4-3 9 3 5 4 2 8L24 48z',sun)+p('m13 37 11 11m14-36 11 11M9 53l8-2-6-6z',ink)+p('m18 39 24-24','none','#f7a552',2.5));F('draw',()=>glyph('pencil'));
F('star',()=>star(32,32,2.2));F('speak',()=>p('M6 28C6 11 24 7 39 11c25 6 24 37-1 37H23l-11 8 3-13Q6 38 6 28z',milk)+p('m20 27 3 4 3-11 5 17 4-19 4 13 3-6','none',teal,3.5));
F('pause',()=>box(11,10,16,44,4,sun)+box(37,10,16,44,4,sun));
F('location',()=>p('M32 59S13 39 13 23a19 19 0 0 1 38 0c0 16-19 36-19 36z',coral)+c(32,23,7,milk));
F('boat',(col=teal)=>p('M4 40h56L48 54H16z',col)+p('M31 9v30h-21z',milk)+p('M36 14v22h16z',sun)+p('M6 57q5 5 11 0 5 5 11 0 5 5 11 0 5 5 12 0','none','#54999e',2.7));
F('palette',()=>p('M56 29C52-3 8 3 6 31c-2 17 19 29 35 24 7-2-1-10 3-14s16-3 12-12z',milk)+c(17,28,4,teal)+c(26,17,4,coral)+c(39,18,4,blue)+c(47,29,4,sun)+c(29,42,4,'white'));
F('cargo',()=>p('m6 20 26-10 26 10v27L32 57 6 47z',sun)+p('m7 21 25 10 25-10M32 32v23m-12-39 26 11v10','none',ink,2.5));
F('heart',()=>p('M32 54 11 33C-4 12 22 3 32 19 43 3 68 12 53 33z',coral));
F('bell',()=>p('M11 44q6-6 7-15 0-13 14-15 14 1 15 15 0 8 6 15z',sun)+c(32,49,5,coral)+p('M29 12q2-8 6 0'));
F('sheet',()=>box(12,6,40,52,4,milk)+p('M20 20h22M20 29h22M20 38h15','none',teal));
F('lens',()=>c(27,26,17,blue)+c(27,26,12,'#e0f5eb','none')+p('m40 39 14 15','none',ink,8)+p('m43 42 11 11','none',sun,4)+p('m20 23 6-5','none','white',3));
F('mailbox',()=>p('M12 24q1-15 16-15h11q14 1 14 15v25H12z',teal)+p('M12 24h41m-35 5h28','none',milk,4)+box(28,49,8,12,0,bark)+p('M45 20V6h10v7h-10',coral));
F('sun',(col=sun)=>c(32,32,14,col)+p('M32 5v6m0 42v6M5 32h6m42 0h6M13 13l4 4m30 30 4 4m0-38-4 4m-30 30-4 4','none',ink,3.2));
F('moon',()=>p('M49 43q-22 12-34-8Q8 17 26 8c-2 23 7 33 23 35z',sun)+star(47,16,.65));
F('morning',()=>p('M5 46q25-8 54 0v9H5z',blue)+p('M16 43a16 16 0 0 1 32 0',sun)+p('M32 11v8m-19 6 6 5m32-5-6 5M9 51h15m12 0h13'));
F('bag',()=>box(10,18,44,39,9,coral)+p('M22 18v-3q2-13 11-13 11 0 11 16')+box(17,36,30,15,4,sun)+p('M15 27h33','none',ink,2));
F('bottle',(col=blue)=>p('M25 12h14v8q9 6 9 13v18q0 6-6 6H22q-6 0-6-6V33q0-8 9-13z',col)+box(23,7,18,9,2,sun)+p('M17 36h30v11H17z',milk,ink,2));
F('cap',()=>p('M7 39q0-25 22-25 18 0 23 21L35 46z',sun)+p('M27 38q20-8 34 0-8 9-27 9L9 40z',teal)+p('M26 16q-6 7-6 19','none',ink,2));
F('house',()=>glyph('home'));
F('tree',()=>box(27,34,9,23,1,bark)+p('M13 38Q1 33 11 22q-2-10 10-11Q32-3 41 12q14-1 13 14 10 15-6 15z',mint));
F('leaf',()=>p('M8 52Q8 15 53 10q6 37-38 41z',mint)+p('M8 56q16-17 36-32m-20 16 1-11m5 5 11-1','none',teal,3));
F('hill',()=>p('M2 52q8-33 18-30 8 0 12 12 10-32 17-22l13 40z',mint)+p('M21 51q18-11 21-24','none','#b88c53',3));
F('lake',()=>p('M4 41q-3-6 10-11-4-7 6-13 14-7 21 1 5 5 12 6 16 5 5 15 4 7-9 10-32 9-45-8z',blue)+p('M14 34q5 3 11 0m6 5q6 3 13-1m-26 7q3 2 7 0','none',milk,2.5));
F('flower',()=>p('M32 36v24m-1-6q-13 1-14-11 10 1 14 11m2-6q10-2 13-12-10 0-13 12',mint)+g([0,72,144,216,288].map(a=>g(e(32,14,7,10,coral),'rotate('+a+' 32 25)')).join(''))+c(32,25,7,sun));
F('rice',()=>p('M10 34q-3-9 5-12 0-8 10-8 8-7 15 1 11-2 12 9 7 3 3 11z',milk)+p('M7 32h50q-4 19-23 21-20-1-27-21z',blue)+p('m18 27 3-3m7 0 3-3m9 5 3-3','none','#aa955e',2));
F('noodles',()=>p('M6 33h51q-3 20-25 21Q10 53 6 33z',coral)+p('m31 23 23-18m-16 20L59 8','none',bark,3)+p('M13 32q2-9 7-6 6-13 13-7 7-11 11-4 2 5-5 13m-20 4q1-8 6-5 5-8 10-5m-8 11q1-7 10-6','none','#9c7029',3));
F('tomato',()=>p('M30 18q-19-11-23 8-4 18 15 26 11 7 24-1 18-8 13-26-5-15-22-7z',coral)+p('m24 12 7 4 4-10 2 11 10-2-8 7-10-2-8 3z',mint));
F('banana',()=>p('M6 25q19 21 36 3 8-7 10-19l6 2q0 41-31 43Q7 52 6 25z',sun)+p('M16 43q22 11 37-18','none','#bf842d',2));
F('fish',()=>p('M5 32q16-27 38-9l14-11v38L43 39Q21 56 5 32z',blue)+dot(20,28,2.5)+p('M27 21q8 11 0 23','none',teal,2));
F('cat',()=>p('M10 27 8 9l15 8q10-4 18 0L56 8l-1 21q7 28-23 29Q4 56 10 27z',sun)+dot(21,32)+dot(41,32)+p('m28 39 4 4 4-4zm-14 1L4 36m16 9L4 47m39-7 16-5m-15 10 16 2',ink));
F('rabbit',()=>e(24,19,7,17,milk)+e(40,19,7,17,milk)+e(32,41,21,16,milk)+p('M24 9v14m16-14v14','none',blush,3)+dot(24,38)+dot(40,38)+p('m29 45 3 3 3-3',coral));
F('bird',()=>p('M8 26q9 8 16 7 7-23 21-15 9 4 7 14-5 20-25 18Q11 48 8 26z',sun)+p('m51 23 10 5-10 4z',coral)+dot(44,23)+p('m18 35 17 0q-7 10-17 0m13 14v7m9-9v8','none',ink,2));
F('dog',()=>e(32,34,21,22,fur)+p('M14 15q-13 2-9 25 8 6 16-19zm35 0q12 5 10 22-7 8-17-17z',bark)+dot(23,32)+dot(40,32)+e(32,43,10,7,milk)+p('m28 40 4 4 4-4z',ink));
F('ball',(col=blue)=>c(32,32,24,col)+p('M11 20q25 10 37 29M14 47q11-17 36-27M30 8q14 20-2 47','none',ink,2.3));
F('car',(col=coral)=>p('M5 34l7-3 7-13h21l9 12 9 4v12H5z',col)+p('m19 30 5-9h12l6 9z','#d8eef0')+c(17,45,7,ink)+c(47,45,7,ink)+c(17,45,2,milk,'none')+c(47,45,2,milk,'none'));
F('doll',(col=sun)=>c(32,18,12,blush)+p('M22 12q2-13 14-9l8 9-13-4z',bark)+p('m24 30-14 9 4 6 10-5-5 13h27l-6-13 9 5 4-6-15-9z',col)+p('m26 53-2 6m14-6 2 6')+dot(27,18,1.4)+dot(37,18,1.4));
F('coat',(kind='coat')=>p(kind==='shirt'?'M22 11 6 20l4 12 9-3v25h27V29l8 4 5-13-18-9q-9 7-19 0z':'M23 9 11 16 4 42l9 5 8-18-3 26h28l-3-26 8 18 9-5-8-26-12-7q-9 6-17 0z',kind==='sweater'?plum:kind==='shirt'?sun:teal)+ (kind==='coat'?p('m24 10 8 13 8-13m-8 13v32m-10-12 5-2m10 0 5 2','none',milk,2.4):kind==='sweater'?p('m19 34 7 5 6-5 6 5 6-5','none',milk,3):''));
F('broom',()=>p('m18 39 25-34 4 3-25 34z',bark)+p('m14 34 15 11-12 14L3 49z',sun)+p('m9 46 5 4m1-9 7 5','none',bark,2));
F('table',()=>p('M7 20h50v9H7zm5 10h5v24h-5zm35 0h5v24h-5z',bark));
F('foot',()=>p('M23 6h16v24q3 6 12 10 10 6 5 13-5 5-16 1l-11-6-10-7q-5-6 0-14z',blush));
F('arm',()=>p('m11 40 10-17 6-14q3-7 7-3l3 11-3 9-5 11 20-3q9-1 10 10 2 9-9 12l-24 1q-21-2-15-17z',blush)+p('M26 39q4 5 10 4'));
F('wave',()=>p('M6 32q9 5 15 0 9 5 16 0 10 5 20 0M7 42q9 5 16 0 8 5 15 0 10 5 17 0','none',teal,3));
F('plane',()=>p('m4 32 55-22-12 43-15-15-9 12-2-16z',blue)+p('m22 34 32-21-23 25','none',ink,2));
F('fence',()=>[13,30,47].map(x=>p('M'+x+' 12l5-6 5 6v43h-10z',sun)).join('')+box(6,23,52,6,1,bark)+box(6,36,52,6,1,bark));
F('mouth',()=>p('M6 32q12-6 21-12 6-1 9 3 6-6 14 0l9 9q-19 32-43 11z',coral)+p('M8 32q24 10 48 0','none',ink,3));
F('tooth',()=>p('M9 17q0-14 18-10l6 3q13-8 21-1 8 10-2 25l-7 19q-6 11-9-2-2-14-5-15-4 2-6 15-3 11-8 1l-5-19q-4-9-3-16z',milk));
F('drop',()=>p('M32 5Q9 33 13 44q3 14 19 14 17-1 19-16Q50 30 32 5z',blue)+p('M20 40q1 8 8 9','none',milk,3));
F('brush',()=>p('m6 51 34-31 8 7-35 31z',mint)+p('m35 19 14-12 8 8-14 13z',milk)+p('m40 19 9 8m-4-13 9 8','none',teal,2));
F('note',()=>p('M24 42V14l25-5v26m-25-12 25-5','none',ink,5)+e(18,45,9,6,coral)+e(43,39,9,6,coral));
F('badge',()=>box(6,14,52,35,5,milk)+p('m25 14 7 7 7-7','none',teal,3)+c(20,29,5,fur)+p('M12 39q8-11 16 0z',teal)+p('M34 28h14m-14 8h10','none',bark,2));
F('flag',()=>p('M18 6v52','none',ink,5)+p('M19 8q10-8 18 0 7 6 17 0v22q-10 8-18 1-8-8-17 1z',coral));
F('board',()=>box(5,9,54,37,3,teal)+p('m16 28 7 4 15-13m-20 28-4 11m31-11 4 11','none',milk,3));
F('crate',()=>glyph('cargo'));F('mic',()=>box(23,4,18,34,9,sun)+p('M15 28q0 19 17 19 17 0 17-19m-17 19v10m-11 0h22','none',ink,4));
function face(mood='happy'){return c(32,32,24,sun)+(mood==='tired'?p('m17 28 8 1m12 0 8-1m-16 14q3-6 7 0','none',ink,3):dot(22,28,2.8)+dot(41,28,2.8)+p(mood==='sad'?'M22 46q9-15 21 0':'M20 38q12 14 24-1','none',ink,3))+(mood==='sad'?p('M44 33q-7 10 0 10 6-1 0-10',blue):'')}
function pair(a,b){return at(a,-2,7,.58)+at(b,26,19,.60)}
function badge(a,b){return at(a,0,0,.89)+c(49,47,12,milk,ink,2)+at(b,39,37,.31)}
function person(pose='stand',shirt=teal){
 const head=c(29,12,7,blush); let body,arms,legs;
 if(pose==='run'||pose==='jump'){body=p('m23 23 12-3 5 15-13 4z',shirt);arms=p('m23 24-9 7-7-3m28-8 8 3 8-9');legs=p('m27 38-7 10-14-3m29-9 10 5 6 11','none',ink,4.8)}
 else if(pose==='sit'){body=p('m22 23 13-3 1 18H22z',shirt);arms=p('m23 25 10 7 10-1');legs=p('m24 39 18 2v13m-11-15 15 2 3 13','none',ink,4.4)+p('M9 31v13h25m-23 0v12','none',bark,3.5)}
 else if(pose==='push'){body=p('m22 23 11-3-2 18-12 1z',shirt);arms=p('m25 25 10 3 16-6m-25 8 10 1 15-5');legs=p('m21 38-12 17m18-17 8 15','none',ink,4.5)}
 else {body=p('m23 22 13 0 5 18H19z',shirt);arms=p(pose==='wave'?'m23 24-8 8-6-11m26 3 9-7 4-9':'m23 24-10 10m23-10 10 9');legs=p('m24 41-3 15m14-15 4 15','none',ink,4.5)}
 return head+arms+body+legs
}
const arr=(x,y,rot=0)=>g(p('M-7 0H7m-4-4 4 4-4 4','none',ink,2.8),'translate('+x+' '+y+') rotate('+rot+')');
const bar=(s)=>at(s,2,2,.92)+p('M8 54 55 9','none',milk,8)+p('M8 54 55 9','none','#ae503a',4);
const digitPaths={'0':'M3 3q5-4 9 0 2 7 0 15-4 5-9 0-2-7 0-15','1':'M3 5 8 1v19','2':'M2 5q4-8 10-2 4 5-10 16h12','3':'M2 3q11-6 12 2 1 4-7 5 9 0 8 6-2 6-14 2','4':'M12 19V1L1 13h15','5':'M14 2H3l-1 8q12-5 12 4 0 8-12 3','6':'M13 2Q1-3 2 14q0 9 10 5 6-8-2-10-5-2-8 5','7':'M1 2h13L5 20','8':'M7 10q-9-4-4-8 8-6 11 1 3 6-7 7-10 4-4 9 9 4 12-2 0-5-8-7','9':'M13 10Q6 16 2 8 0 0 8 1q9-1 6 15-3 7-11 3','A':'M0 20 7 1h2l7 19M4 13h9','B':'M2 1v19h7q10-1 6-7l-5-3q8-2 4-7Q11 0 2 1','D':'M2 1v19q14 2 14-10Q15 0 2 1','?':'M1 5q3-9 12-3 5 5-4 11l-1 2m0 5v.1'};
function ticket(str){if(!/^[0-9ABD?]{1,2}$/.test(str))return glyph('badge');let scale=str.length===1?1.75:1.3;return box(5,12,54,40,8,milk)+g([...str].map((v,i)=>g(p(digitPaths[v],'none',ink,2.7),'translate('+(i*19)+' 0)')).join(''),'translate('+(str.length===1?18:10)+' '+(str.length===1?14:19)+') scale('+scale+')')}
const curlicue=p('M7 30q-3-7 3-13m2 10q-1-3 2-6','none',teal,2.5), who=ticket('?');
const keyify=s=>typeof s==='string'?s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.?!,，。！？]/g,'').replace(/\s+/g,' ').trim():'';
const known=new Map();function set(words,fn){words.split('|').forEach(k=>known.set(keyify(k),fn))}
function register(k,words,...args){set(words,()=>glyph(k,...args))}
function swatch(col,pattern){return box(9,9,46,46,9,col)+({dots:dot(25,25,2.5)+dot(39,39,2.5),stripes:p('m16 37 20-20m-9 30 20-20','none',milk,3),leaf:p('M22 39q0-15 20-20 0 22-18 22z','none',ink,2.5),sun:star(32,33,.78,milk)})[pattern]}
set('hello|hello!|hi|你好|开口问好|say hello|见面|打招呼|hi mo|hello mo',()=>at(person('wave'),-4,2,.83)+at(person('wave',coral),28,6,.71)+p('m21 10 3 2m1-6 2 3','none',teal,2));set('goodbye|bye|再见|道别|bye qiao|bye nono|bye ms lin',()=>at(person('wave'),-5,9,.76)+at(glyph('boat'),27,23,.57)+arr(48,18));
register('morning','good morning|早晨问候|morning|早晨|good morning noNo');register('moon','good night|晚安|night|月亮');
register('badge',"name|名字|自报姓名|this is mo");
register('book','open your book|open your book please|he opens a book|打开书|open|打开|book|书|a book|my book|this is my book|请别人递来一本书');
register('closedbook','close your book please|he closes a book|合上书');
set('stand up|stand up please|he stands up|站起来|起立',()=>person()+arr(51,33,-90));set('sit down|sit down please|坐下来|坐下',()=>person('sit')+arr(53,26,90));
register('eye','look|看|用眼睛看');register('ear','listen|听|用耳朵听');register('mouth','say|说');register('book','learn|学习');
set('look at the light',()=>pair(glyph('eye'),glyph('sun')));set('look at the bell',()=>pair(glyph('eye'),glyph('bell')));set('listen to the bell',()=>pair(glyph('ear'),glyph('bell')));set('draw a bell',()=>pair(glyph('pencil'),glyph('bell')));
register('cat',"meow|cat|a cat|the cat|猫|一只猫|it's a cat");register('bird',"tweet|tweet tweet|bird|birds|鸟|it's a bird");register('dog','woof|dog|狗');register('rabbit','rabbit|a rabbit|the rabbit|一只兔子|兔子');register('fish','fish|a fish|the fish|鱼|一条鱼');
register('bag','bag|书包|my bag');register('pencil','a pencil|pencil|铅笔|一支铅笔|向别人借一支铅笔');register('bottle','a bottle|bottle|水瓶|一个水瓶|this is my bottle|my bottle|this is my blue bottle');register('cap','a cap|cap|帽子|一顶帽子|this is my cap|my cap|介绍自己的帽子');
set('my teacher|a teacher|teacher|我的老师|老师|this is my teacher',()=>at(glyph('board'),1,0,.79)+at(person(),23,19,.73));
set('my friend|a friend|friend|我的朋友|朋友|this is my friend',()=>at(person('wave',coral),-2,13,.72)+at(person('wave'),27,12,.73)+star(33,9,.6));
set('my sister|a sister|sister|我的姐妹|姐妹|this is my sister',()=>at(glyph('home'),3,-4,.9)+at(person('stand'),9,20,.58)+at(person('stand',sun),29,23,.55));
set("i'm sorry|sorry|我很抱歉|抱歉",()=>at(face('sad'),2,2,.9)+p('m45 49 13-3 1 8-12 3z',milk,ink,2));
register('heart','thank you|thank you jo|thanks|谢谢你|谢谢');set('excuse me|打扰一下|please|请',()=>at(person('wave'),0,3,.9)+at(glyph('speak'),30,1,.47));
set("you're welcome|welcome|受欢迎的|不客气",()=>at(person('wave'),-1,5,.9)+at(face('happy'),33,8,.42));
set('wash your hands|i wash my hands|washes hands|洗手',()=>at(glyph('hand'),4,17,.66)+at(glyph('drop'),30,1,.45)+c(46,48,5,'#d8f1e9',teal,1.8));
set('wash your face|i wash my face|washes face|洗脸',()=>at(face('happy'),-2,8,.83)+at(glyph('drop'),32,0,.48));
set('i wash my feet|洗脚',()=>at(glyph('foot'),0,12,.77)+at(glyph('drop'),32,1,.48));
set('brush your teeth|i brush my teeth|brushes teeth|刷牙',()=>at(glyph('tooth'),-2,0,.85)+at(glyph('brush'),22,20,.72));
register('tooth','teeth|牙齿');register('drop','wash|洗');register('brush','brush|刷');set('face|脸',()=>face('happy'));
register('rice','rice|米饭');register('noodles','noodles|面条');register('tomato','tomatoes|tomato|番茄');register('banana','bananas|banana|香蕉');
set('rice and noodles',()=>pair(glyph('rice'),glyph('noodles')));set('i like rice and tomatoes',()=>badge(pair(glyph('rice'),glyph('tomato')),glyph('heart')));
set("i don't like rice",()=>badge(glyph('rice'),bar(glyph('heart'))));set("i don't like tomatoes",()=>badge(glyph('tomato'),bar(glyph('heart'))));
set('do you like birds',()=>badge(glyph('bird'),who));set('i like birds',()=>badge(glyph('bird'),glyph('heart')));set("yes i do|yes i can|can|会",()=>face('happy')+at(glyph('check'),36,36,.43));
set("no i don't|no i can't",()=>at(glyph('hand'),7,0,.95)+p('M5 20q4-4 9-4m32 0 9 4','none',ink,2.5));
set('i can run|run|跑',()=>person('run')+p('M7 29h6M4 35h7','none',teal,2.5));set("i can't run",()=>bar(person('run')));set('can you run',()=>badge(person('run'),who));
set('swim|游泳|i can swim',()=>at(glyph('wave'),0,14,1)+c(40,25,6,blush)+p('m9 36 16-14 9 5 5 8','none',ink,4));set('fly|飞|i can fly',()=>glyph('bird')+p('m2 19 13 3-9-9m2 32 10 2','none',teal,3));register('note','the singer|sing|唱歌');
for(const [n,ws] of [['3','three|three!|三|i see a three'],['2','two|二'],['4','four|四|i see a four'],['11','eleven|十一'],['12','twelve|十二'],['13','thirteen|十三'],['B','i see a b|a b'],['D','i see a d|a d'],['B3','b3|b 区 3 号'],['A2','a2|a 区 2 号'],['B2','b2|b 区 2 号']])set(ws,()=>ticket(n))
set('letter|字母',()=>ticket('A'));set('number|数字',()=>ticket('3'));set('i see four boats',()=>at(glyph('boat'),0,1,.46)+at(glyph('boat'),31,1,.46)+at(glyph('boat'),1,31,.46)+at(glyph('boat'),31,31,.46));
for(const [n,ws,co,pat] of [['blue',"blue|蓝色|it's blue",blue,'stripes'],['red','red|红色',coral,'dots'],['green','green|绿色',mint,'leaf'],['yellow','yellow|黄色',sun,'sun']])set(ws,()=>swatch(co,pat));
register('boat',"a blue boat|一条蓝船|it's a boat|on a boat",blue);register('sun','a red sun|一个红太阳',coral);register('leaf','a green leaf|一片绿叶|the leaf is green');set("let's draw a green leaf",()=>pair(glyph('pencil'),glyph('leaf')));set('i see a green leaf',()=>pair(glyph('eye'),glyph('leaf')));register('pencil',"let's draw|画|draw");
register('broom','sweep the floor|i can sweep the floor|扫地|sweep|扫');set('clean the table|擦桌子',()=>glyph('table')+p('m19 18 14-11 13 7-15 11z',blue)+p('M12 8h7m-9 5h5','none',teal,2));
set('feed the dog|i feed the dog|i can feed the dog|喂狗',()=>at(glyph('dog'),0,0,.78)+at(glyph('rice'),28,29,.56));set('can you feed the dog',()=>badge(at(glyph('dog'),0,0,.78)+at(glyph('rice'),28,29,.56),who));
set('i can wash the cups',()=>p('M14 19h31v21q-2 12-15 12-13-1-16-10zm31 5h6q11 8-6 14',milk)+at(glyph('drop'),31,0,.38));register('table','table|桌子');
for(const [name,ws] of [['happy',"i'm happy|she's happy|happy|我很开心|高兴的"],['sad',"i'm sad|sad|我很难过|难过的"],['tired',"i'm tired|tired|我累了|累的"]])set(ws,()=>face(name));set('are you happy',()=>badge(face('happy'),who));
register('car','a red car|一辆红色小汽车|car|小汽车|my car|the red car',coral);register('car','the blue car',blue);register('ball','a blue ball|一个蓝球|the blue ball|ball|a ball|球');register('ball','the red ball',coral);register('doll','a yellow doll|一个黄色玩偶|doll|a doll|玩偶',sun);register('cargo','a box|box|盒子');
set('i put away my doll',()=>pair(glyph('doll'),glyph('cargo'))+arr(35,15,35));set('i play with my doll',()=>pair(person('wave'),glyph('doll')));set('i draw a doll',()=>pair(glyph('pencil'),glyph('doll')));
for(const [kind,en,cn] of [['coat','coat','外套'],['sweater','sweater','毛衣'],['shirt','t-shirt','T 恤']]){
 set([en,cn].join('|'),()=>glyph('coat',kind));
 set(['put on your '+en,'i put on my '+en,'穿上'+cn].join('|'),()=>badge(glyph('coat',kind),glyph('down')));
 set(['take off your '+en,'i take off my '+en,'脱下'+cn].join('|'),()=>badge(glyph('coat',kind),glyph('up')));}
register('home','at home|house|the house|房子|time to go home');register('lake',"by the lake|湖|a lake|the lake|一个湖|lake|it's a lake");register('tree',"tree|a tree|the tree|一棵树|树|it's a tree");register('hill',"hill|a hill|the hill|小山|一座小山|it's a hill");register('flower','flower|花');
const push=()=>at(person('push'),-6,8,.9)+at(person('stand',coral),27,11,.75);
const climb=()=>at(glyph('fence'),15,4,.8)+at(person('jump'),-3,9,.77);
const shout=()=>at(glyph('mouth'),-1,11,.78)+p('M44 27l12-7m-10 15h13m-14 7 11 6','none',teal,3);
set("don't push|不要推挤",()=>bar(push()));set("don't climb|don't climb the fence|不要攀爬",()=>bar(climb()));set("don't shout|不要大喊",()=>bar(shout()));set("don't open your book",()=>bar(glyph('book')));set("don't jump",()=>bar(person('jump')));
set('he pushes in|push|推',push);set('he climbs over the gate|climb|爬',climb);set('shout|大声喊',shout);set('jump|跳',()=>person('jump'));set('he waits and walks in',()=>pair(person(),glyph('fence'))+arr(34,16));register('retry','try again');set('put the ball away',()=>pair(glyph('ball'),glyph('cargo'))+arr(35,15,35));set('how many',()=>badge(ticket('3'),who));set('what colour|what colour is it',()=>badge(glyph('palette'),who));set("what's this",()=>badge(glyph('cargo'),who));
const hands=()=>at(glyph('hand'),-1,10,.68)+at(glyph('hand'),26,7,.7);const feet=()=>at(glyph('foot'),-2,1,.78)+at(glyph('foot'),22,10,.78);
set('use your hands|with our hands|hands|双手|用手',hands);set('use your feet|with our feet|用脚|you can use your feet',feet);set("you can't use your feet",()=>bar(feet()));set('can i use my feet',()=>badge(feet(),who));register('foot','with one foot|leg|腿');register('hand','hold it in one hand|hand|手');register('arm','use your arms|用胳膊|arm|胳膊');
set('put on|穿上',()=>glyph('down'));set('take off|脱下',()=>glyph('up'));set('bounce a ball|拍球',()=>at(glyph('hand'),0,-4,.7)+at(glyph('ball'),26,26,.60)+arr(17,48,-90));set('jump rope|跳绳',()=>person('jump')+p('M8 24Q-4 68 31 58 66 60 54 20','none',teal,2.8));
set('pet|宠物',()=>pair(glyph('cat'),glyph('dog')));set('toy|玩具',()=>pair(glyph('doll'),glyph('ball')));set('put away|收好',()=>glyph('cargo')+at(glyph('down'),20,0,.5));
/* For names and ambiguous sentence fragments an honest listening tile beats an arbitrary picture.
   Never use choice order as a correctness signal. Dots are optional, positional markers only. */
function card(text,hint){const k=keyify(text),h=keyify(hint);const fn=known.get(k)||known.get(h);
 let pic=fn?fn():glyph('sound');const n=typeof hint==='number'&&hint>=1&&hint<=6?Math.floor(hint):0;
 if(!fn&&n)pic=at(pic,8,-1,.76)+Array.from({length:n},(_,i)=>c(32+(i-(n-1)/2)*6,54,1.8,ink,'none')).join('');
 return base('ka-cardpic','0 0 64 64',pic,'data-ka-card="'+(fn?'picture':'sound')+'"')}
const aliases={listen:'ear',hearing:'ear',choice:'hand',confirm:'check',done:'check',read:'book',build:'puzzle',post:'mailbox',yes:'check',no:'close',replay:'retry',forward:'next',prev:'back',exit:'home',finish:'stamp',tap:'hand',helpme:'help',audio:'sound',voice:'sound',collect:'cargo',letter:'mail',paint:'palette',volume:'sound',volumeOn:'sound',volumeOff:'mute',send:'mail',ship:'boat',start:'play',route:'map',redo:'retry',again:'retry',tiles:'puzzle',listenagain:'sound',picture:'palette',checkmark:'check',postcard:'mail'};
function icon(name){return base('ka-icon','0 0 64 64',glyph(aliases[name]||name))}
function mascot(pose='wave'){if(!['wave','listen','point','cheer','think','mail'].includes(pose))pose='wave';
 const tail=p('M73 91q21 8 34-11 8-11 11-7 3 17-13 29-18 14-36 7z',bark);
 const ears=c(30,40,11,fur)+c(89,40,11,fur)+c(30,41,5,blush,'none')+c(89,41,5,blush,'none');
 const head=p('M24 55q-1-28 37-29 36 0 36 30 5 23-21 32-15 8-34-1-22-8-18-32z',fur);
 const muzzle=e(60,66,26,13,'#ffe4b9',ink,2.2)+p('M54 60q6-4 12 0-2 7-6 7-5-1-6-7z',ink,ink,1.6)+p('M60 66v3q-4 5-9 1m9-1q5 5 10 0','none',ink,2.2);
 const eyes=pose==='cheer'?p('M38 53q5-7 10-1m24 0q5-6 10 0','none',ink,3):dot(44,52,3.1)+dot(77,52,3.1)+c(45,51,.8,'white','none')+c(78,51,.8,'white','none');
 const whisk=p('M22 60l15 4m-16 5 16-1m46-4 15-5m-15 9 16 2','none',ink,2.1);
 const hat=p('M29 33q-4-7 2-13 2-13 14-12 11-10 25 0 12 0 15 12 5 6 1 11z','#fff8de')+p('M27 31q25-8 59-3l-1 9q-32-4-56 4z',teal)+p('M39 19q11-5 23-3','none','#c4c8ac',2)+at(p('M2 7h18l-4 5H6z',coral,ink,1.6)+p('M11 0v7H5z',milk,ink,1.4),52,13,.9);
 const jacket=p('M28 111q-2-23 15-33l21-5 17 5q15 14 13 33z',teal)+p('M43 80q15 8 32-1l-8 18-9-6-9 7z',sun)+p('m59 91 7-1 7 18-12 2z',coral)+box(77,95,9,9,2,milk,ink,1.6);
 const paw=(x,y,s=1)=>at(p('M-6 6q-7-2-5-8 1-3 4-2-1-7 3-7 3-1 4 5 0-8 4-7 5 1 3 9 4-4 6-1 2 4-3 8-8 6-16 3z',fur,ink,2.6)+p('m-4-2 1 3m4-4v3','none','#966247',1.4),x,y,s);
 let arms='';
 if(pose==='wave'||pose==='cheer'){arms+=g(p('M82 88q13-5 15-22l9 3q1 25-15 32z',fur)+paw(102,66),'','ka-paw-wave')+p('m106 45 4-4m-1 11 6-2','none',teal,2.6);arms+=pose==='cheer'?p('M35 87q-13-8-15-23l-8 4q-1 20 17 32z',fur)+paw(16,65,.85):p('M34 87q-10 0-14 11-2 9 7 9l10-8z',fur)}
 if(pose==='point'){arms=p('M82 85q12-3 18-6l9-6q5-2 5 2 1 2-3 5l-5 4q8-1 8 3-2 6-12 8l-16 8z',fur)+paw(29,99,.9)+p('m112 65 3-3m1 8 4-1','none',teal,2.5)}
 if(pose==='listen'){arms=p('M82 90q13-15 16-37l8 2q4 25-9 43z',fur)+paw(100,54,.9)+paw(30,100,.86)+g(p('M106 35q7 5 6 14m0-19q10 7 9 20','none',teal,2.5),'','ka-listen-wave')}
 if(pose==='think'){arms=p('M37 89q0-12 13-14l5 7-7 17z',fur)+paw(52,78,.68)+paw(84,99,.83)+c(99,29,3.5,milk)+c(106,20,5,milk)}
 if(pose==='mail'){arms=at(glyph('mail'),33,76,.85)+paw(35,99,.78)+paw(87,97,.78)}
 return base('ka-mascot ka-mascot-'+pose,'0 0 124 116',tail+jacket+ears+head+eyes+e(36,62,5,2.9,blush,'none')+e(83,62,5,2.9,blush,'none')+muzzle+whisk+hat+arms)
}
/* Each film keeps the complete 3-panel storyboard visible. Animation is an enhancement:
   touch, movement and resulting state are not conveyed by colour alone. */
const tile=(x,y,shapeId,fill=mint)=>box(x,y,23,21,4,fill,ink,1.6)+at(glyph(shapeId),x+3,y+2,.26);
const fingertip=(x,y)=>g(at(glyph('hand'),x,y,.36),'','ka-finger');
const rings=(x,y)=>g(c(x,y,8,'none',coral,2)+p('m-2 0h.1','none',coral,1),'','ka-ripple');
const waves=(x,y)=>g(at(p('M0 5q8-6 0-13m5 15q11-9 0-18','none',teal,2.6),x,y,.9),'','ka-soundwave');
const tinyArrow=(x,y)=>at(glyph('next'),x,y,.26);
const deliverEnvelope=at(glyph('mail'),12,12,.57);
const playKey=(x,y)=>box(x,y,32,25,6,mint,ink,2)+at(glyph('play'),x+8,y+4,.27);
const tick=(x,y)=>c(x,y,9,milk,ink,1.8)+at(glyph('check'),x-7,y-7,.22);
const flake=(x,y)=>star(x,y,.63,coral);
F('plus',()=>c(32,32,24,mint)+p('M32 18v28m-14-14h28','none',ink,5));
const demoFrames={
 start:()=>[at(glyph('boat'),5,5,.63)+playKey(32,24),playKey(16,15)+rings(34,27)+fingertip(25,25),p('M5 42q9 4 18 0 10 4 19 0 10 4 19 0','none',teal,2)+g(at(glyph('boat'),14,1,.75),'','ka-sail')+star(56,10,.45)],
 listen:()=>[at(glyph('ear'),10,1,.72)+at(glyph('sound'),39,15,.41),tile(15,12,'sound',sun)+rings(28,22)+fingertip(19,21),at(glyph('ear'),31,1,.66)+at(glyph('sound'),2,14,.45)+waves(30,29)],
 choose:()=>[tile(15,11,'sound',sun)+at(glyph('ear'),34,19,.45),tile(11,13,'star')+rings(26,23)+fingertip(17,22),box(8,15,22,19,3,mint,ink,1.8)+star(19,24,.51)+at(glyph('check'),37,10,.41)+fingertip(39,28)],
 pack:()=>[tile(13,12,'sound',sun)+at(glyph('ear'),35,16,.44),tile(12,12,'star')+rings(26,22)+fingertip(17,21),at(glyph('cargo'),11,10,.58)+g(star(33,14,.59),'','ka-sticker')+fingertip(37,27)],
 dock:()=>[at(glyph('boat'),4,17,.48)+at(glyph('cargo'),33,4,.40),at(glyph('home'),14,5,.65)+rings(35,25)+fingertip(27,24),at(glyph('home'),26,7,.61)+g(at(glyph('boat'),-2,21,.42),'','ka-cross')],
 move:()=>[box(5,17,52,22,5,milk,ink,1.8)+at(glyph('boat'),6,13,.38)+at(glyph('cargo'),38,16,.30),p('M9 31h43','none','#7e9a78',2.2)+g(at(glyph('boat'),11,7,.42),'','ka-cross')+at(glyph('cargo'),40,17,.32)+tinyArrow(24,30),at(glyph('cargo'),16,6,.64)+tick(48,33)],
 read:()=>[at(glyph('book'),4,5,.65)+at(glyph('sound'),39,14,.39),tile(11,11,'sheet',sun)+rings(25,22)+fingertip(17,21)+waves(42,23),tile(3,15,'sheet',sun)+at(glyph('next'),35,11,.47)+fingertip(40,27)],
 build:()=>[tile(6,9,'star',sun)+tile(33,9,'sun',mint)+fingertip(11,22),box(9,28,23,15,2,'none',ink,1.6)+g(tile(9,5,'star',sun),'','ka-drop')+at(glyph('plus'),37,5,.36)+fingertip(40,23),tile(2,22,'star',sun)+tile(26,22,'sun',mint)+at(glyph('plane'),33,0,.44)],
 post:()=>[box(7,12,45,18,4,milk,ink,1.8)+at(glyph('sound'),10,14,.20)+p('M27 19h16m-16 5h10','none',teal,1.8)+fingertip(24,20),deliverEnvelope+g(at(glyph('stamp'),35,4,.23),'','ka-sticker')+at(glyph('plus'),42,20,.31)+fingertip(43,29),at(glyph('mailbox'),21,1,.77)+g(at(glyph('mail'),7,9,.40),'','ka-mail-in')+star(55,9,.48)],
 next:()=>[box(8,13,40,27,5,milk,ink,1.8)+at(glyph('sheet'),12,16,.28)+at(glyph('next'),31,16,.27),at(glyph('next'),12,5,.68)+rings(38,26)+fingertip(30,25),at(glyph('flag'),14,0,.77)+star(44,26,.72)],
 retry:()=>[at(glyph('puzzle'),8,7,.55)+at(glyph('retry'),35,16,.41),at(glyph('ear'),15,2,.76)+waves(47,22),tile(22,11,'sound',sun)+rings(35,23)+fingertip(25,20)]
};
const demoAlias={touch:'start',tap:'start',audio:'listen',story:'listen',theater:'listen',decision:'choose',choice:'choose',select:'choose',handle:'move',cargo:'pack',map:'move',action:'move',reading:'read',evidence:'read',express:'build',compose:'build',order:'build',write:'post',stamp:'post',mail:'post',finish:'post',result:'next',repeat:'retry'};
function demo(action='start'){const k=demoFrames[action]?action:demoAlias[action]||'start',frames=demoFrames[k]();
 const rows=frames.map((art,i)=>{const dots=Array.from({length:i+1},(_,j)=>c(35+(j-i/2)*5.8,57.5,1.6,ink,'none')).join('');
 return g(box(1,2,70,61,8,['#fff7de','#ecf4e5','#e4f2ef'][i],'#618078',1.5)+g(art,'translate(4 6)')+dots,'translate('+(i*85+2)+' 0)','ka-frame ka-frame-'+i)}).join('');
 return base('ka-demo ka-demo-'+k,'0 0 248 66',rows+arr(80.5,33)+arr(165.5,33),'data-ka-seq="'+k+'"')}
/* Aliases shared by the compact upper-grade guide and the junior player. */
w.KidArt=Object.freeze({icon,mascot,demo,card,hasPicture(text,hint){return known.has(keyify(text))||known.has(keyify(hint))}});
})(window);
