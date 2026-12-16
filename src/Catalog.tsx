import {storage} from './storage'
import {useState,useEffect} from 'react'
import {ArrowRight,ChevronRight,Sprout,ChartNoAxesColumn,Mountain,BookOpenCheck} from 'lucide-react'
import {courses} from './content'
import {empty,type Progress} from './advanced/Record'
import {skills,models,sequence} from './advanced/data'
import type {State} from './course'
import './catalog.css'

export type Basic={course:string; steps:Record<string,string>; work:Record<string,State>}
const stages=[
 {title:'打好基础',short:'基础',icon:Sprout,tip:'先看懂符号和图像，再试着自己算。'},
 {title:'进阶 · 稳步冲 100',short:'冲 100',icon:ChartNoAxesColumn,tip:'把图像和算式连起来，练会常规步骤。'},
 {title:'挑战 · 冲 120',short:'冲 120',icon:Mountain,tip:'选学。换个条件，试试能否独立解题。'}
]
const parts=[
 ['diag','换元前的小检查','四个问题，找出想补的地方',0,0],
 ['prep','指数与二次函数补练','指数运算、最值、单调性和不等式',0,1],
 ['graphs','换元 · 双图探究','拖动两幅图，理解为什么要换元',1,2],
 ['main','换元 · 分步例题','从列不等式到写出完整区间',1,3],
 ['practice','换元 · 同类变式','换一组数字，自己找两段解集',2,3],
 ['paper','换元 · 纸笔独练','先在纸上算，再输入区间',2,4],
 ['transfer','换元 · 迁移解答','改变底数，独立完成新题',2,4],
 ['recall','换元 · 隔日复习','两道独练都提交后，隔 24 小时重测',2,5],
] as const
export function selectPart(p:Progress):Progress{
 const id=new URLSearchParams(location.search).get('part')
 const item=parts.find(x=>x[0]===id)
 if(!item)return p
 return {...p,page:item[4],back:undefined,...(item[4]===3?{model:Number(id==='practice')}:item[4]===4?{exam:Number(id==='transfer')}:{})}
}
export function currentPart(p:Progress){
 return parts.filter(x=>x[4]===p.page)[p.page===3?p.model:p.page===4?p.exam:0]||parts[0]
}
export function remember(id:string){
 const path=parts.some(x=>x[0]===id)?'/?unit=exp&part='+id:'/?unit='+id
 if(location.search!==path.slice(1))history.replaceState(null,'',path)
 try{storage.setItem('math-last',id)}catch{}
}
export function Catalog({basic,exp,Mark}:{basic:Basic,exp:Progress,Mark:()=>React.JSX.Element}){
 const [filter,change]=useState(-1)
 useEffect(()=>{
 const back=(e:PageTransitionEvent)=>{if(e.persisted)location.reload()}
 window.addEventListener('pageshow',back)
 return ()=>window.removeEventListener('pageshow',back)
 },[])
 const list=courses.map((c,i)=>{
 const count=c.steps.filter(s=>basic.work[c.id+'/'+s.id]?.done).length
 const step=c.steps.find(s=>s.id===basic.steps[c.id])||c.steps[0]
 return {id:c.id,title:c.title,tip:['把数字放进两个圈，分清共同和全部','从读坐标开始，观察抛物线怎么变','从坡度出发，学会写切线方程'][i],stage:i===2?1:0,url:'/?unit='+c.id,status:count===c.steps.length?'已完成':count+' / '+c.steps.length+' 步',detail:step.title}
 })
 const score=(n:number,m:number)=>n===m?'已完成':n+' / '+m+' 题'
 const status=[score(exp.diag.length,4),score(skills.filter(s=>exp.basics[s.id]?.result==='right').length,4),exp.compared?'已对照':exp.view.moved?'已探索':'动手试',
 ...models.slice(0,2).map(m=>score(sequence(m).filter(q=>exp.entries[m.id+'.'+q.id]?.result==='right').length,6)),
 ...models.slice(2).map(m=>exp.entries[m.id]?.result==='right'?'已答对':exp.entries[m.id]?.attempts?.length?'已提交':'待练习')]
 if(!exp.entries.recall?.attempts?.length)status[7]=!exp.due?'待解锁':exp.due>Date.now()?'等待中':'已开放'
 parts.forEach(([id,title,tip,stage],i)=>list.push({id,title,tip,stage,status:status[i],detail:tip,url:'/?unit=exp&part='+id}))
 let last=''
 try{last=storage.getItem('math-last')||''}catch{}
 const recent=list.find(x=>x.id===last)
 const start=recent||list.find(x=>x.status!=='已完成')||list[0]
 return <div className="catalog">
 <header><div className="wrap top"><div className="brand"><Mark/>拾阶数学</div><small>2027 安徽高考</small></div></header>
 <main className="wrap">
 <div className="catalog-lead"><div><small><BookOpenCheck size={18}/>{recent?'上次学到':'建议从这里开始'} · {stages[start.stage].short}</small>
 <h1>{start.title}</h1><div>{start.detail}</div></div>
 <a href={start.url}>{recent?'继续学习':'开始学习'}<ArrowRight size={17}/></a></div>
 <div className="catalog-head"><h2>课程目录</h2><div>{['全部',...stages.map(s=>s.short)].map((item,i)=><button key={item} aria-pressed={filter===i-1} onClick={()=>change(i-1)}>{item}</button>)}</div></div>
 <div className={'paths '+(filter===-1?'':'filtered')}>
 {stages.map(({title,tip,icon:Icon},i)=>(filter===-1||filter===i)&&<section key={title} data-stage={i}>
 <h3><Icon size={21}/>{title}</h3><p>{tip}</p>
 {list.filter(x=>x.stage===i).map(x=><a key={x.id} href={x.url} data-item={x.id} className={x.id==='diag'?'exp-link':''}>
 <div><strong>{x.title}</strong><span>{x.tip}</span><small>{x.status}</small></div><ChevronRight size={18}/></a>)}
 </section>)}
 </div>
 <p className="catalog-note">各阶段都能直接进入。分数是学习目标，当前四课只覆盖部分考点。进度保存在本机浏览器。</p>
 </main></div>
}
