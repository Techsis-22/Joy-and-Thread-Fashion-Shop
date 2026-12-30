// Small Chrome driver, no packages needed.
import {spawn} from 'node:child_process'; import {mkdtempSync} from 'node:fs'; import {tmpdir} from 'node:os'; import {join} from 'node:path'; import {pathToFileURL} from 'node:url';
export const root=join(process.cwd(),'site');
export async function open(){
  const dir=mkdtempSync(join(tmpdir(),'np-'));
  const c=spawn(process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--hide-scrollbars','--allow-file-access-from-files','about:blank']);
  const url=await new Promise((r,j)=>{let b='';c.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);m&&r(m[0])});setTimeout(()=>j('chrome start'),15000)});
  const ws=new WebSocket(url); await new Promise(r=>ws.onopen=r); let n=0; const wait=new Map(), errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id){const w=wait.get(m.id);wait.delete(m.id);m.error?w[1](new Error(m.error.message)):w[0](m.result)} else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text); else if(m.method==='Network.loadingFailed'&&!m.params.canceled)errors.push('load failed '+m.params.errorText)};
  const send=(method,params={},sessionId)=>new Promise((r,j)=>{wait.set(++n,[r,j]);ws.send(JSON.stringify({id:n,method,params,sessionId}))});
  const page=async(w=1440,h=900)=>{const {browserContextId}=await send('Target.createBrowserContext');const {targetId}=await send('Target.createTarget',{url:'about:blank',browserContextId}); const {sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true}); const S=(m,p)=>send(m,p,s); await S('Page.enable');await S('Runtime.enable');await S('Network.enable'); await S('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<700});
    const ev=async x=>{const r=await S('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||x); return r.result.value};
    const ready=`(async()=>{while(document.readyState!=='complete')await new Promise(r=>setTimeout(r,30));await document.fonts.ready;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));await new Promise(r=>setTimeout(r,150))})()`;
    const go=async p=>{await S('Page.navigate',{url:pathToFileURL(join(root,p.split('?')[0])).href+(p.includes('?')?'?'+p.split('?')[1]:'')});await new Promise(r=>setTimeout(r,250));await ev(ready)};
    const shot=async(f,full)=>{const o={format:f.endsWith('jpg')?'jpeg':'png',quality:f.endsWith('jpg')?85:undefined}; if(full){const h=await ev('document.documentElement.scrollHeight');o.captureBeyondViewport=true;o.clip={x:0,y:0,width:w,height:h,scale:1}} const {writeFileSync}=await import('node:fs');writeFileSync(f,Buffer.from((await S('Page.captureScreenshot',o)).data,'base64'))};
    return {S,ev,go,shot,ready}};
  return {page,errors,close:async()=>{try{await send('Browser.close')}catch{} ws.close()}};
}
