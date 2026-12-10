const {chromium,save,OUT}=require('./audit-common.cjs');const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{
const browser=await chromium.launch({headless:true});const ctx=await browser.newContext();const decoder=await ctx.newPage();
const candidates=new Map(),streams=new Map(),inline=new Map(),declaredFonts=new Map();
function add(raw,route,usage,dimensions){if(!raw||!/^https?:/.test(raw)||raw.includes('[redacted]'))return;let u;try{u=new URL(raw)}catch{return}if(!['framerusercontent.com','fonts.gstatic.com','image.mux.com'].includes(u.hostname))return;if(!/\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp4)$/i.test(u.pathname))return;const original=u.hostname==='framerusercontent.com'?u.origin+u.pathname:raw;if(!candidates.has(original))candidates.set(original,{url:original,variants:[],usage:[],dimensions:dimensions||null});const a=candidates.get(original);if(!a.variants.includes(raw))a.variants.push(raw);if(!a.usage.some(x=>x.route===route&&x.kind===usage))a.usage.push({route,kind:usage});}
for(const dir of ['evidence/pages','evidence/pages-wide']){
if(!fs.existsSync(path.join(OUT,dir)))continue;
for(const file of fs.readdirSync(path.join(OUT,dir)).filter(f=>f.endsWith('.json'))){
const d=JSON.parse(fs.readFileSync(path.join(OUT,dir,file))),route=d.route||d.url;
for(const i of d.images||[]){add(i.src,route,'image',{width:i.naturalWidth,height:i.naturalHeight});add(i.currentSrc,route,'responsive-image');for(const part of (i.srcset||'').split(','))add(part.trim().split(' ')[0],route,'srcset');}
for(const b of d.backgrounds||[])for(const m of b.backgroundImage.matchAll(/url\(["']?(.*?)["']?\)/g))add(m[1],route,'background');
for(const v of d.videos||[]){add(v.src,route,'video');add(v.currentSrc,route,'video');add(v.poster,route,'poster');}
for(const i of d.icons||[])add(i.href,route,i.rel);
for(const m of d.metadata||[])if(/image/.test(m.name))add(m.content,route,'social-image');
for(const r of [...(d.network||[]),...(d.resources||[])]){if(r.type==='font'||r.type==='image')add(r.url,route,'observed-'+r.type);if(r.url?.startsWith('https://stream.mux.com/')&&/\.m3u8/.test(r.url)){const u=new URL(r.url);streams.set(u.origin+u.pathname,{url:u.origin+u.pathname,route,status:'stream-backed; original export not identified'});}}
for(const face of d.css?.fonts||[]){const family=face.match(/font-family:\s*([^;]+)/)?.[1];const url=face.match(/url\(["']?([^"')]+)/)?.[1];if(url){declaredFonts.set(url,{family,rule:face,usedFamily:(d.typography||[]).some(t=>t.style.fontFamily.includes(family?.replaceAll('"','')))})}}
for(const svg of d.svg||[]){if(!svg.visible)continue;const hash=crypto.createHash('sha256').update(svg.markup).digest('hex');if(!inline.has(hash))inline.set(hash,{hash,markup:svg.markup,usage:[route],dimensions:svg.rect});else if(!inline.get(hash).usage.includes(route))inline.get(hash).usage.push(route);}
}
}
const manifest={startedAt:new Date().toISOString(),assets:[],streams:[...streams.values()],declaredFonts:[...declaredFonts.values()],inlineSvg:[],notes:['Original URL downloads preserve bytes; Framer image resize queries removed to request originals.','No JS/runtime downloaded. Public-source preservation does not establish production licensing.','Transient signed media URLs omitted. Streaming originals require separate verification.']};
let index=0;const hashes=new Map();
for(const c of candidates.values()){
const a={id:'asset-'+String(++index).padStart(3,'0'),sourceUrl:c.url,usage:c.usage,variants:c.variants,dimensions:c.dimensions,license:/fonts.gstatic.com/.test(c.url)?'font license needs production verification':c.usage.some(u=>/font/.test(u.kind))?'third-party font license needs production verification':'owner-published reference; confirm rights for third-party logos/client work'};
try{
const r=await ctx.request.get(c.url,{timeout:60000});a.httpStatus=r.status();a.contentType=r.headers()['content-type'];if(!r.ok())throw Error('HTTP '+r.status());
const b=await r.body();if(!b.length||/^text\/html/.test(a.contentType||''))throw Error('Empty or HTML response');
a.bytes=b.length;a.sha256=crypto.createHash('sha256').update(b).digest('hex');
let ext=path.extname(new URL(c.url).pathname).toLowerCase();
if(/font|woff|octet/.test(a.contentType||'')&&/woff/.test(ext)){if(!['wOF2','wOFF'].includes(b.toString('ascii',0,4)))throw Error('Invalid font signature');a.validated='font signature';}
else if(ext==='.mp4'){if(b.toString('ascii',4,8)!=='ftyp')throw Error('Invalid MP4 signature');a.validated='MP4 container signature';}
else if(ext!=='.ico'){a.dimensions=await decoder.evaluate(async({data,type})=>{const image=new Image();image.src='data:'+type+';base64,'+data;await image.decode();return{width:image.naturalWidth,height:image.naturalHeight};},{data:b.toString('base64'),type:a.contentType||'image/'+ext.slice(1)});a.validated='browser image decode';}
else a.validated='nonempty icon response';
if(hashes.has(a.sha256)){a.localPath=hashes.get(a.sha256);a.duplicate=true;}else{const category=/woff|ttf|otf/.test(ext)?'fonts':ext==='.mp4'?'videos':ext==='.svg'?'icons':'images';a.localPath='references/assets/'+category+'/'+a.sha256.slice(0,16)+ext;fs.mkdirSync(path.dirname(path.join(OUT,a.localPath)),{recursive:true});fs.writeFileSync(path.join(OUT,a.localPath),b);hashes.set(a.sha256,a.localPath);a.duplicate=false;}
a.status='downloaded';
}catch(e){a.status='failed';a.error=e.message;}
manifest.assets.push(a);save('asset-manifest.json',manifest);if(index%20===0||a.status==='failed')console.log(JSON.stringify({processed:index,status:a.status,url:a.status==='failed'?a.sourceUrl:undefined,error:a.error}));
}
for(const s of inline.values()){const file='references/assets/inline-svg/'+s.hash.slice(0,16)+'.svg';fs.mkdirSync(path.dirname(path.join(OUT,file)),{recursive:true});fs.writeFileSync(path.join(OUT,file),s.markup);manifest.inlineSvg.push({id:'inline-'+s.hash.slice(0,12),sha256:s.hash,localPath:file,bytes:Buffer.byteLength(s.markup),usage:s.usage,dimensions:s.dimensions,license:'source vector reference; confirm production reuse',status:'preserved'});}
manifest.finishedAt=new Date().toISOString();save('asset-manifest.json',manifest);console.log(JSON.stringify({assets:manifest.assets.length,downloaded:manifest.assets.filter(a=>a.status==='downloaded').length,failed:manifest.assets.filter(a=>a.status==='failed').length,streams:manifest.streams.length,inlineSvg:manifest.inlineSvg.length}));
await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});
