import {chromium} from '@playwright/test'
import {foundations} from '../src/foundations.ts'
import {numeric,recall} from '../src/recallData.ts'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
for(let t=0;t<5;t++){
 const n=2+t,m=4+t
 const answers={negative:(-n)*(-n)*(-n),common:n-(2*n+3)/2,expand:-n*(0-3),balance:(3*m+2-2)/3,dataTable:(n*2)/40,fraction:(1-1/n)/2,subset:[-2,-1,0,1,2,3].filter(x=>x**3>-8&&x**3<[8,9,1,0,28][t]).length,complement:n+8-1-4,coordinates:Math.hypot(0,3+m),basis:n+2,wind:-(n+3)+n,mirror:Math.hypot(3*n,4*n),squareI:n*2+2*n,divideI:n,input:20-n*2,period:n+6-2*2.5,sequence:7+(m-1)*3,sumDiff:2*m-1+n,cancel:n*(n+1)/n,chance:(1-1/n)**2,radian:(n+5)*180/6,special:Math.sin(Math.PI/6)*2*n,power:2**n,rise:-n,sign:-n,line:n+(3-1)*m,pyramid:Math.acos((9+16-25)/(2*3*4))*180/Math.PI,parabola:n*4/4,natural:Math.exp(0)+n,domain:m-1,expMono:n,logOps:m-n,expBridge:1,expCross:0,rate:n+2*n/2,reverse:n-Math.exp(0),root:(n*Math.sqrt(3))**2,hinge:Math.hypot(4*n-n,4*n),midpoint:m/.5,cone:n*2,axes:2*Math.sqrt((5*n)**2-(4*n)**2),focus26:(n/.5)**2-n**2,point24:(3*n)**2/(1-1/4),corner25:5*n/(1+1/4),hyper:Math.hypot(1,n)**2,standard:(1/m)/(1/n),classicProb:1/m,seqSum:m*(m+1),vecCoord:n*n+m*m,derivMono:n,lineConic:2,expectVal:n,chiSquare:1,derivExt:n**3-3*n,vecNormal:0.5,vietaChord:m*m-4*n,compFunc:0,seqSplit:m/(m+1),seqShift:(n-1)*(2**(n+1))+2,derivParam:0,conicFixed:-n/m,funcZero:1,logicUse:1,quadIneq:4,amgm:2*n,normalDist:0.84,counting:m*(m-1)/2,doubleAngle:2/(n*n)-1,commonTan:n+1,circumSphere:6*n*n}
 for (const [id,f] of Object.entries(foundations)){
 const [prompt,x,why]=recall(id,t)
 assert(Math.abs(answers[id]-x)<1e-8,id)
 assert(!/undefined|NaN/.test(prompt+why))
 assert(f.options.length===3&&f.feedback.length===3&&f.options[f.correct])
 }
}
for(let [x,v] of [[' １／４ ',.25],['−2',-2],['20%',.2],['0.5',.5],[' 3 / 4 ',.75]])assert.equal(numeric(x),v)
for(let x of ['1/0','1//2','2 3','3e1','  ','3+1'])assert(!Number.isFinite(numeric(x)))
console.log('Recall PASS',Object.keys(foundations).length*5)
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({isMobile:true,hasTouch:true,offline:true,viewport:{width:360,height:800}})
p.setDefaultTimeout(3400)
const q=s=>p.locator(s)
const shot=async s=>p.screenshot({path:'research/foundation/'+s+'.png'})
await p.goto(pathToFileURL('delivery/拾阶数学·2027安徽完整版.html').href)
let all=[],routes=0
for(let stage=0;stage<5;stage++){
 await q('.bands button').nth(stage).tap()
 const inBand=await q('section [data-item]').evaluateAll(xs=>xs.map(x=>x.dataset.item))
 console.log('band',stage,inBand.length)
 all.push(...inBand)
 if(await q('.routebox option').count()<=1)continue
 for(let i=0;i<await q('.routebox option').count()-1;i++){
 routes++
 await q('select').selectOption(String(i))
 const ids=await q('section [data-item]').evaluateAll(xs=>xs.map(x=>x.dataset.item))
 assert(ids.length>=2&&ids.length<=4&&ids.every(id=>inBand.includes(id)))
 assert(!/undefined/.test(await q('main').innerText()))
 if(i===0)await shot('route'+stage)
 assert(!ids.includes('sets'))
 await q('section [data-item]').first().tap()
 for(let k=0;k<ids.length;k++){
 if(await q('iframe').count())await p.waitForTimeout(350)
 assert.match(await q('.routed.routebox').innerText(),new RegExp('第 '+(k+1)+' /'))
 await q('.routed.routebox button').scrollIntoViewIfNeeded()
 await q('.routed.routebox button').tap()
 }
 await q('.cover').waitFor()
 }
 if(await q('.filters button').count())await q('.filters button').first().tap()
}
assert.equal(all.length,new Set(all).size)
for(const [id,f] of Object.entries(foundations)){
 assert(all.includes(id),id)
 assert(!f.back||all.includes(f.back),id+' prev')
 assert(all.includes(f.next),id+' next')
}
console.log('routes PASS',routes,all.length)
await q('.bands button').nth(1).tap()
for(const [id,action] of [['cone','展开侧面'],['parabola','向上开口'],['rate','End'],['reverse','4'],['wind','连起终点']]){
 await q('[data-item='+id+']').tap()
 if(action==='End')await q('input').press('End')
 else if(action==='4'){for(let j=0;j<3;j++)await q('input').press('ArrowRight')}
 else await p.getByRole('button',{name:action,exact:true}).tap()
 await p.waitForTimeout(220)
 await shot('check'+id)
 await q('header button').tap()
}
}finally{await b.close()}
