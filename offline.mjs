import {build} from 'vite'
import fs from 'node:fs'
const first=process.argv.includes('--first')
const layered=first||process.argv.includes('--bands')
const trial=layered||process.argv.includes('--trial')
const output=first?'delivery/拾阶数学·2027安徽完整版.html':layered?'delivery/拾阶数学·分阶学习.html':trial?'delivery/拾阶数学·互动试读.html':'delivery/拾阶数学.html'
const res=await build({
 configFile:false,publicDir:false,logLevel:'error',
 plugins:[{name:'portable',enforce:'pre',transform(code,id){
 if(!id.includes('/src/')||!id.endsWith('tsx'))return
 if(trial&&id.endsWith('/Catalog.tsx')){
   code="import {Trial} from './Trial'\n"+code.slice(0,code.indexOf(' let last='))+" return <Trial list={list} Mark={Mark}/>\n}"
 }
 if(id.endsWith('/Input.tsx'))return code.replace("fontsDirectory = '/fonts'","fontsDirectory = null")
 if(id.endsWith('/Catalog.tsx'))return code.replaceAll('location.search','location.hash.slice(1)').replaceAll("'/?unit=","'#?unit=").replace("history.replaceState(null,'',path)","location.replace(path)").replace("进度保存在本机浏览器。","离线版 · 请在同一浏览器打开同一个文件，部分手机可能只在本次打开期间保存进度。")
 code=code.replaceAll('href="/"','href="#home"')
 if(!id.endsWith('/main.tsx'))return code
 code=code.replace('const db = openDB', 'const persistent = Promise.resolve().then(()=>openDB').replace('const read =',`
 )
 const memory=new Map()
 const db=persistent.catch(()=>{document.getElementById('notice').hidden=false;return {
 get:(_,key)=>memory.get(key),put:(_,value,key)=>memory.set(key,value)
 }})
 const read =`).replace('const unit=new URLSearchParams(location.search)',`
 async function route(){
 const unit=new URLSearchParams(location.hash.slice(1))`).replace('const Advanced = lazy(() => import(\'./advanced/Advanced\'))','')
 return code+`
 }
 const Advanced=lazy(()=>import('./advanced/Advanced'))
 let prev=''
 function load(){
 const u=new URLSearchParams(location.hash.slice(1)).get('unit')
 const next=u==='exp'?'exp':u?'basic':'catalog'
 if(next!==prev){prev=next;route();window.scrollTo(0,0)}
 }
 window.addEventListener('hashchange',load)
 load()
 `
 }}],
 build:{write:false,cssCodeSplit:false,assetsInlineLimit:10000000,modulePreload:false,
 rollupOptions:{input:'src/main.tsx',output:{format:'iife',codeSplitting:false}}}
})
const files=res.output
const js=files.find(x=>x.type==='chunk').code.replace(/<\/script/gi,'<\\/script')
const css=files.find(x=>x.fileName.endsWith('.css')).source
if(files.filter(x=>x.type==='chunk').length!==1||css.includes('url(/assets'))throw Error('not inline')
const html=fs.readFileSync('index.html','utf8')
.replace('<head>', '<head><meta name="version" content="'+JSON.parse(fs.readFileSync('package.json','utf8')).version+'">')
.replace('</head>',()=>'<style>'+css+'</style></head>')
.replace('<div id="root"></div>','<div hidden id="notice" style="padding:10px;background:#fff0c4">当前浏览器只能临时保存进度，关闭文件后将丢失。</div><div id="root">正在打开离线课程… 若一直停在这里，请下载文件并用系统浏览器打开。</div>')
.replace('</body>',()=>'<template>'+(fs.existsSync('public/THIRD_PARTY.txt')?fs.readFileSync('public/THIRD_PARTY.txt','utf8'):fs.readFileSync('THIRD_PARTY_NOTICES.md','utf8')).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')
.replace(/<script.*<\/script>/,()=>'<script>'+js+'\n//# sourceURL=shijie-offline.js\n</script>')
fs.mkdirSync('delivery',{recursive:true})
fs.writeFileSync(output,html)
if(first){
 fs.mkdirSync('web',{recursive:true})
 fs.copyFileSync(output,'web/index.html')
}
console.log(output,fs.statSync(output).size)
