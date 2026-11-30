const fs = require('node:fs');
const {X509Certificate, createHash} = require('node:crypto');
const {chromium} = require('/home/alex/projects/LibreChat/node_modules/playwright');
const root='/home/alex/projects/metactic-ai';
const privateRoot=root+'/.local/lc-casdoor';
const credentials=JSON.parse(fs.readFileSync(privateRoot+'/credentials.json','utf8'));
const cert=new X509Certificate(fs.readFileSync(root+'/.local/domains/server.crt'));
const spki=createHash('sha256').update(cert.publicKey.export({type:'spki',format:'der'})).digest('base64');
(async()=>{
 const browser=await chromium.launch({headless:true,
  executablePath:'/home/alex/.cache/metactic-playwright/chromium-1234/chrome-linux64/chrome',
  args:['--no-sandbox','--ignore-certificate-errors-spki-list='+spki]});
 try {
  const page=await browser.newPage({viewport:{width:1700,height:1000},locale:'en-US'});
  await page.addInitScript(()=>{localStorage.setItem('isTourVisible','false');localStorage.setItem('language','en');});
  let writes=0;
  page.on('request',request=>{if(request.url().includes('/api/upload-'))writes++;});
  await page.goto('https://acc.metactic.ai:18443/',{waitUntil:'domcontentloaded'});
  const ok=await page.evaluate(async credentials=>{
    const response=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({type:'login',signinMethod:'Password',organization:'built-in',application:'app-built-in',
        username:credentials.admin_username,password:credentials.admin_password})});
    return (await response.json()).status==='ok';
  },credentials);
  if(!ok)throw new Error('Admin login failed');
  for(const [url,file,count,expected] of [
   ['/groups','groups.xlsx',22,'Research and Development'],
   ['/users','users.xlsx',290,'Ken J Sánchez']]){
    await page.goto('https://acc.metactic.ai:18443'+url,{waitUntil:'domcontentloaded'});
    await page.locator('#upload-button').waitFor({state:'visible'});
    await page.locator('input[type=file][accept=".xlsx"]').setInputFiles('/home/alex/projects/metactic-ai-demo/deliverables/directory-v1/'+file);
    const dialog=page.getByRole('dialog');await dialog.waitFor();
    await dialog.locator('tbody tr').first().waitFor();
    const rows=await dialog.locator('tbody tr').count();
    const text=await dialog.innerText();
    if(rows!==count||!text.includes('adventureworks-demo')||!text.includes(expected)){
      throw new Error('Preview did not show real data: '+file+' rows='+rows);
    }
    await page.screenshot({path:'/mnt/d/wdata/local_AI/work/reset-data/'+file.replace('.xlsx','-preview.png'),fullPage:true});
    await dialog.getByRole('button',{name:/取消|Cancel/}).click();
    await dialog.waitFor({state:'hidden'});
    console.log('PASS deployed preview '+file+' rows='+rows+' original English data visible; cancel without upload');
  }
  if(writes!==0)throw new Error('Unexpected upload request');
  await page.evaluate(()=>fetch('/api/logout'));
  console.log('PASS no upload API request; no groups/users imported');
 } finally {await browser.close();}
})().catch(error=>{console.error(error.message);process.exit(1);});
