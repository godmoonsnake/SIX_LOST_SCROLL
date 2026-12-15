// Read the source from the visible in-game result, not from a device listing.
const {_electron}=require('playwright-core');
const fs=require('fs'),path=require('path'),os=require('os');
const results=path.resolve('i7-check-'+Date.now());
fs.mkdirSync(results);
async function check(mode){
 const row={mode,status:'INCOMPLETE',httpRequests:0,observations:[]};
 let app;
 try{
 app=await _electron.launch({
 executablePath:path.resolve('Nalanda Edition/SixLostScrolls.exe'),
 args:['--user-data-dir='+path.join(os.tmpdir(),'Leathmind-test-'+Date.now())],
 env:{...process.env,SCROLLS_WINDOWED:'1',SCROLLS_DIAGNOSTICS:'log',SCROLLS_PROOF_OFFLINE:'1',SCROLLS_LOCAL_HINTS:mode==='Offline'?'0':'1',SCROLLS_PROOF_DEVICE:['CPU','GPU'].includes(mode)?mode:''}
 });
 const p=await app.firstWindow();
 p.on('request',r=>{if(/^https?:/i.test(r.url()))row.httpRequests++});
 p.setDefaultTimeout(20000);
 const click=a=>p.locator('[data-do='+a+']').first().click();
 await app.evaluate(({BrowserWindow})=>{const w=BrowserWindow.getAllWindows()[0];w.show();w.focus()});
 await p.waitForSelector('body[data-scene=boot],body[data-scene=cold],body[data-scene=title]');
 if(!await p.locator("body[data-scene=title]").count()){
  if(await p.locator('[data-do=resume]').count())await click('resume');
  await p.keyboard.press('Escape');
 }
 await p.waitForSelector('body[data-scene=title]');
 await p.evaluate(()=>localStorage.setItem('scrolls.hampi.preview.1',JSON.stringify({stage:'pillars',version:1,round:3,scroll:false,quiet:false,mute:true,slow:false})));
 await p.reload();await click('demo');await click('demoDebug');await click('back');
 await click('continue');await click('listen');await p.waitForSelector('[data-do=note0]');
 const box=p.locator('#coaching');
 const wait=()=>p.waitForSelector('#coaching[data-source]:not([data-busy]) p');
 for(const seq of ['312','312','142']){
   for(const n of seq)await click('note'+(Number(n)-1));
   await click('pause');await click('coach');await wait();
   if(!row.observations.length)row.firstSource=await box.getAttribute('data-source');
   // Allow a cold compilation to finish before scoring the first request.
   for(let n=0;mode!=='Offline'&&!row.observations.length&&n<6&&await box.getAttribute('data-source')==='Offline hint';n++){
     await p.waitForTimeout(1800);await click('coach');await wait();
   }
   const result=await box.evaluate(b=>({...b.dataset,hint:b.querySelector('p').innerText}));
   row.observations.push(result);
   if(row.observations.length===2)await p.screenshot({path:path.join(results,mode+'.png')});
   await box.getByText("Run fixed",{exact:true}).click();await wait();
   result.fixed=await box.locator('p').innerText();
   await click('resume');
 }
 const info=await p.evaluate(async()=>{const s=await window.canvasDiagnostics.status();return {renderer:s.gpu,canvas:s.canvas,onBattery:s.battery,driver:s.active?.driverVersion}});
 Object.assign(row,info);
 const a=row.observations;
 row.detection=a.map(v=>v.observation).join()==='order,order,glyph';
 row.changedAdvice=a[0].variant!==a[1].variant;
 row.sourceMatches=a.every(r=>mode==='Offline'?r.source==='Offline hint':r.source.includes("OpenVINO")&&(mode==='Auto'||r.source.includes(mode)));
 row.status=!row.sourceMatches?'DEVICE UNVERIFIED':row.detection&&row.changedAdvice&&!row.httpRequests?'PASS':'REVIEW';
 }catch(err){if(mode==="GPU"&&row.firstSource==="Offline hint")row.status="DEVICE UNVERIFIED";row.error=String(err.message).split('\n')[0].replaceAll(os.homedir(),'<home>')}
 finally{if(app)await app.close().catch(()=>{})}
 return row;
}
(async()=>{
 const report={cpu:os.cpus()[0].model,windows:os.release(),runs:[]};
 for(const mode of ['Auto','CPU','GPU','Offline']){
   console.log('Running',mode);
   const r=await check(mode);report.runs.push(r);
   console.log(r.status,r.error||r.observations.map(o=>o.source+' '+o.ms+' ms').join(', '));
   fs.writeFileSync(path.join(results,'results.json'),JSON.stringify(report,null,2));
 }
 console.log('Results in',path.basename(results));
 if(report.runs.some(r=>r.status!=='PASS'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
