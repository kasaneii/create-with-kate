const {chromium,save,slug,settle,reveal,snapshot,OUT}=require('./audit-common.cjs');
const fs=require('fs'),path=require('path');
(async()=>{
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,locale:'en-US',timezoneId:'Asia/Manila',reducedMotion:'no-preference'});
await context.addInitScript(()=>{window.__auditMetrics={cls:0,lcp:[],longTasks:[]};for(const type of ['layout-shift','largest-contentful-paint','longtask'])try{new PerformanceObserver(list=>{for(const e of list.getEntries()){if(type==='layout-shift'&&!e.hadRecentInput)window.__auditMetrics.cls+=e.value;if(type==='largest-contentful-paint')window.__auditMetrics.lcp.push({startTime:e.startTime,size:e.size,url:e.url});if(type==='longtask')window.__auditMetrics.longTasks.push({startTime:e.startTime,duration:e.duration});}}).observe({type,buffered:true});}catch{}});
const origin='https://katepearzel.framer.website',alias='https://special-purpose-162660.framer.app';
const discoveries={browser:browser.version(),playwright:'1.65.2',startedAt:new Date().toISOString(),viewport:{width:1440,height:1000},dpr:1,resources:{},routes:[],errors:[]};
for(const name of ['robots.txt','sitemap.xml']){const r=await context.request.get(origin+'/'+name);discoveries.resources[name]={url:r.url(),status:r.status(),body:await r.text()};}
const queue=[...new Set(['/',...[...discoveries.resources['sitemap.xml'].body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)])];const done=new Set();
for(let i=0;i<queue.length;i++){
const route=queue[i];if(done.has(route))continue;done.add(route);
const page=await context.newPage();const network=[],errors=[];
page.on('response',r=>network.push({url:r.url(),status:r.status(),type:r.request().resourceType(),contentType:r.headers()['content-type'],contentLength:r.headers()['content-length']||null}));
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));
try{
 const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:60000});await settle(page);
 const initial=await snapshot(page);await reveal(page);const data=await snapshot(page);
 data.route=route;data.httpStatus=response?.status();data.initialMetrics=initial.performance;data.initialNodes=initial.nodes.filter(n=>n.rect.y<1200);data.network=network;data.errors=errors;
 save('evidence/pages/'+slug(route)+'.json',data);
 discoveries.routes.push({route,url:page.url(),status:response?.status(),title:data.title,canonical:data.canonical,file:'evidence/pages/'+slug(route)+'.json',headings:data.headings.filter(h=>h.visible).map(h=>h.text),imageCount:data.images.length,height:data.scroll.height});
 for(const l of data.links){try{const u=new URL(l.href);if([origin,alias].includes(u.origin)&&!/\.[a-z0-9]{2,5}$/i.test(u.pathname)&&!done.has(u.pathname)&&!queue.includes(u.pathname))queue.push(u.pathname);}catch{}}
 if(route==='/'){await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(600);fs.mkdirSync(path.join(OUT,'evidence/previews'),{recursive:true});await page.screenshot({path:path.join(OUT,'evidence/previews/home-1440.png')});}
 console.log(JSON.stringify({route,status:data.httpStatus,title:data.title,height:data.scroll.height,links:data.links.length,images:data.images.length,errors:errors.length}));
}catch(e){discoveries.errors.push({route,error:e.message});console.log(JSON.stringify({route,error:e.message}));}
await page.close();save('evidence/discovery.json',discoveries);
}
for(const url of [alias+'/',origin+'/__migration-audit-missing-route__']){try{const r=await context.request.get(url);discoveries.resources[url]={url:r.url(),status:r.status(),contentType:r.headers()['content-type']};}catch(e){discoveries.resources[url]={error:e.message};}}
discoveries.finishedAt=new Date().toISOString();save('evidence/discovery.json',discoveries);
await browser.close();console.log('Discovery complete: '+discoveries.routes.length+' pages; '+discoveries.errors.length+' failures');
})().catch(e=>{console.error(e);process.exitCode=1});
