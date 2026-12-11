// Locally read slide text. Only ppt/slides/slide*.xml is decoded; no external relationships or macros are opened.
(function(g){
const english=/^[A-Za-z][A-Za-z'’ -]{0,39}$/,han=/[\u3400-\u9fff]/;
function pair(s){s=s.trim().replace(/^[-•·\s]+/,'');let m=s.match(/^([A-Za-z][A-Za-z'’ -]{0,39}?)\s*(?:[|｜\t,，:：;；]|\s+[—–-]\s+|\s+(?=[\u3400-\u9fff]))\s*(.+)$/);if(!m||!english.test(m[1])||!han.test(m[2])||m[2].length>40||/[<>\r\n]/.test(m[2]))return null;return [m[1].trim().replace(/ +/g,' '),m[2].trim()]}
function parse(s){let ok=[],bad=[],dupes=0,seen=new Set;for(const [k,row] of s.split(/\r?\n/).entries()){if(!row.trim())continue;let p=pair(row);if(!p){bad.push(k+1);continue}let id=p[0].toLowerCase();if(seen.has(id)){dupes++;continue}seen.add(id);ok.push(p)}return {ok,bad,dupes}}
function suggest(lines){let result=[];for(let i=0;i<lines.length;i++){let line=lines[i].trim();let p=pair(line);if(!p&&english.test(line)&&i+1<lines.length&&lines[i+1].length<=40&&/^[\u3400-\u9fff]/.test(lines[i+1]))p=[line,lines[++i].trim()];if(p)result.push(p.join(' | '))}return result.join('\n')}
async function unzipText(file){if(file.size>12*1024*1024)throw Error('文件超过 12 MB。请选取较小的课件，或直接粘贴词表。');const buf=new Uint8Array(await file.arrayBuffer()),v=new DataView(buf.buffer);let e=-1;
for(let i=buf.length-22;i>=Math.max(0,buf.length-65557);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw Error('未找到 PPTX 文档目录。请用 PowerPoint 另存为 .pptx。');
const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);let n=u16(e+10),o=u32(e+16),slides=[],total=0;const decode=x=>new TextDecoder('utf-8').decode(x);
for(let i=0;i<n;i++){if(o+46>buf.length||u32(o)!==0x02014b50)throw Error('课件目录损坏。');let name=decode(buf.slice(o+46,o+46+u16(o+28))),m=name.match(/^ppt\/slides\/slide(\d+)\.xml$/);
if(m){let size=u32(o+24);total+=size;if(size>2097152||total>10485760||slides.length>=200)throw Error('课件文字量较大，请拆分后导入。');slides.push({i:Number(m[1]),size,len:u32(o+20),offset:u32(o+42),method:u16(o+10)})}o+=46+u16(o+28)+u16(o+30)+u16(o+32)}
if(!slides.length)throw Error('没有找到可读取的幻灯片。');slides.sort((a,b)=>a.i-b.i);let output=[];
for(let s of slides){let q=s.offset;if(q+30>buf.length||u32(q)!==0x04034b50)throw Error('幻灯片损坏。');let begin=q+30+u16(q+26)+u16(q+28);if(begin+s.len>buf.length)throw Error('幻灯片数据不完整。');let data=buf.subarray(begin,begin+s.len),str;
if(s.method===0){if(data.length!==s.size)throw Error('幻灯片大小不匹配。');str=decode(data)}else if(s.method===8&&typeof DecompressionStream==='function'){
let reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),chunks=[],count=0;for(;;){let item=await reader.read();if(item.done)break;count+=item.value.length;if(count>s.size){await reader.cancel();throw Error('幻灯片数据异常。')}chunks.push(item.value)}if(count!==s.size)throw Error('幻灯片文字不完整。');str=await new Blob(chunks).text()}else throw Error('此浏览器不支持该压缩格式。请粘贴课件中的英文和中文。');
let doc=new DOMParser().parseFromString(str,'application/xml');if(doc.querySelector('parsererror'))throw Error('有一页幻灯片的文字结构异常。');
let lines=[];for(let a of doc.getElementsByTagNameNS('*','p')){let t=Array.from(a.getElementsByTagNameNS('*','t'),b=>b.textContent).join('').trim();if(t)lines.push(t)}output.push({page:s.i,lines})}return output}
g.WordImport={pair,parse,suggest,unzipText};
})(window);
