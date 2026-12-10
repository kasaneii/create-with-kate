const {chromium,save,slug,settle,reveal,snapshot,OUT}=require('./audit-common.cjs');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{
const discovery=JSON.parse(fs.readFileSync(path.join(OUT,'evidence/discovery.json')));
const widths=[1920,1440,1280,1024,768,430,390,375,320];
const browser=await chromium.launch({headless:true});
const manifest={browser:'Chromium '+browser.version(),playwright:'1.65.2',dpr:1,locale:'en-US',timezone:'Asia/Manila',motion:'no-preference',routes:discovery.routes.length,widths,states:['initial-above-fold','settled-above-fold','revealed-full-page'],expected:discovery.routes.length*widths.length*3,captures:[],failures:[],conditions:'Fresh context per viewport; fresh navigation per route; initial capture after DOMContentLoaded; settled captures after fonts/assets, downward reveal sweep, reset to top. Animations/videos not frozen; dynamic states require masks.'};
for(const width of widths){
 const height=width<=768?900:1000;
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'en-US',timezoneId:'Asia/Manila',reducedMotion:'no-preference'});
 for(const record of discovery.routes){
 const route=record.route,id=slug(route),dir='screenshots/'+id+'/'+width+'x'+height;fs.mkdirSync(path.join(OUT,dir),{recursive:true});
 const page=await context.newPage();page.setDefaultTimeout(20000);
 async function shot(state,fullPage){const file=dir+'/'+state+'.png',started=Date.now();await page.screenshot({path:path.join(OUT,file),fullPage,timeout:60000});const buffer=fs.readFileSync(path.join(OUT,file));manifest.captures.push({sourceUrl:page.url(),route,width,height,dpr:1,browser:manifest.browser,capturedAt:new Date().toISOString(),state,file,bytes:buffer.length,sha256:crypto.createHash('sha256').update(buffer).digest('hex'),durationMs:Date.now()-started});}
 try{
  const r=await page.goto('https://katepearzel.framer.website'+route,{waitUntil:'domcontentloaded',timeout:60000});
  await shot('initial-above-fold',false);
  await settle(page);
  if(await page.evaluate(()=>document.documentElement.scrollHeight>innerHeight+10)){await reveal(page);await page.evaluate(async()=>{await Promise.race([Promise.all([...document.images].filter(i=>i.loading!=='lazy'||i.complete).map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,6000))]);});}
  await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(1500);
  await shot('settled-above-fold',false);await shot('revealed-full-page',true);
  const d=await snapshot(page); if(width===1920){d.route=route;d.httpStatus=r?.status();save('evidence/pages-wide/'+id+'.json',d);}
  save('evidence/viewports/'+id+'/'+width+'.json',{route,status:r?.status(),url:d.url,timestamp:d.timestamp,scroll:d.scroll,headings:d.headings,nodes:d.nodes,typography:d.typography,scrollables:d.scrollables,images:d.images.map(i=>({src:i.src,currentSrc:i.currentSrc,srcset:i.srcset,alt:i.alt,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight,complete:i.complete,rect:i.rect,visible:i.visible})),videos:d.videos,performance:d.performance});
  const missing=d.images.filter(i=>i.visible&&(!i.complete||!i.naturalWidth));if(missing.length)manifest.failures.push({route,width,type:'incomplete-visible-images',count:missing.length,urls:missing.map(i=>i.currentSrc||i.src)});
  console.log(JSON.stringify({route,width,status:r?.status(),height:d.scroll.height,captured:3,incompleteImages:missing.length}));
 }catch(e){manifest.failures.push({route,width,type:'capture-error',error:e.message});console.log(JSON.stringify({route,width,error:e.message}));}
 await page.close();save('screenshot-manifest.json',manifest);
 }
 await context.close();
}
await browser.close();manifest.finishedAt=new Date().toISOString();save('screenshot-manifest.json',manifest);console.log(JSON.stringify({complete:true,expected:manifest.expected,captured:manifest.captures.length,failures:manifest.failures.length}));
})().catch(e=>{console.error(e);process.exitCode=1});
