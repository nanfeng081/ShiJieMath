import {useEffect,useState,useRef} from 'react'
import {ChevronRight,ArrowLeft,BookOpen} from 'lucide-react'
import {Normal} from './Normal'
import {sample} from './sample'
import ellipse from '../research/reuse/gaoshu/dist/m01-ellipse.html?raw'
import slope from '../research/reuse/gaoshu/dist/m04-derivative.html?raw'
import angle from '../research/reuse/gaoshu/dist/m16-dihedral.html?raw'
import wave from '../research/reuse/math-viz-demos/k12/math-cases/高中/C-G02-sinx/index.html?raw'
import apache from '../research/reuse/gaoshu/LICENSE?raw'
import mit from '../research/reuse/math-viz-demos/LICENSE?raw'
import three from '../node_modules/three/LICENSE?raw'
import './trial.css'

import {Focus,bands as titles} from './Focus'
import {units} from './units'
import law from '../research/reuse/gaoshu/dist/m18-sinelaw.html?raw'
import {ReadPrompt} from './ReadPrompt'
import {PaperCheck} from './PaperCheck'
import {Foundation,badge,due,title} from './Foundation'
import {foundations} from './foundations'
import {ExamWalkthrough} from './ExamWalkthrough'
import {MascotCard} from './Mascot'
const aliases:Record<string,string>={
 line:'一次函数 直线 斜率 截距 点斜式',quad:'二次函数 抛物线 顶点 开口',rise:'二次函数 函数 单调性 递增 递减 顶点',
 piece:'分段函数 二次函数 函数 单调性 2024第6题',input:'函数 代入 区间',period:'函数 周期 偶函数 2025第5题',
 domain:'函数 定义域 对数 2024第18题',power:'指数 幂 等比数列 2025第13题',natural:'自然对数 ln e 指数',
 log:'指数 对数 互化 2025第8题',expMono:'指数函数 对数函数 函数 单调性 底数',logOps:'对数 运算律 乘法 加法 2025第8题',
 expBridge:'指数 对数 比大小 分界线 2025第8题',order:'指数 对数 三量比较 2025第8题',expCross:'指数 对数 临界点 2025第8题',
 sequence:'数列 等差 等比 通项',sumDiff:'数列 前n项和 Sn an 通项',cancel:'数列 去分母 递推 2025第16题',
 rec:'数列 递推 等差 2025第16题',ratio:'数列 等比 公比 2025第13题',parallel:'立体几何 线面平行 中位线 2026第15题',
 normal:'立体几何 线面垂直 面面垂直 2025第17题',pyramid:'立体几何 四棱锥 2024第17题',distance:'立体几何 空间距离 2026第15题',
 ellipse:'椭圆 焦点 标准方程',focus26:'椭圆 焦点 离心率 2026第18题',point24:'椭圆 代点 2024第16题',
 corner25:'椭圆 顶点距离 2025第18题',parabola:'抛物线 焦点 准线 2026第5题',hyper:'双曲线 离心率 2025第3题',
 cosine:'余弦定理 解三角形 2024第15题',twice:'余弦定理 解三角形 2026第16题',area:'正弦定理 面积 2024第15题',
 rate:'导数 切线 斜率 一次函数 2026第4题',reverse:'导数 切线 反推 2025第12题',tangent:'导数 切线方程 2026第4题',
 turn:'导数 函数 极值 单调性 2024第10题',dataTable:'统计 概率 读表 条件概率 2025第15题',
 chance:'概率 投篮 2026第17题',stop:'概率 分布列 投篮 2026第17题',
 classicProb:'概率 古典概型 枚举 2025第14题',seqSum:'数列 等差求和 等比求和 公式 2025第13题',
 vecCoord:'立体几何 空间向量 建系 坐标 2025第17题',derivMono:'导数 函数 单调性 递增 递减 2024第10题',
 lineConic:'圆锥曲线 椭圆 直线联立 判别式 2026第18题',
 expectVal:'概率 期望 E(X) 均值 分布列 2026第17题 2025第14题',
 chiSquare:'统计 概率 独立性检验 卡方 χ² 2025第15题',
 derivExt:'导数 极值 最值 闭区间 2024第10题',
 vecNormal:'立体几何 空间向量 法向量 二面角 点面距 2024第17题 2026第15题',
 vietaChord:'圆锥曲线 椭圆 韦达定理 弦长 面积 2024第16题 2025第18题',
 compFunc:'函数 复合函数 同增异减 单调性 定义域 2024第10题',
 seqSplit:'数列 裂项相消 求和 压轴',
 seqShift:'数列 错位相减 等差乘等比 求和 2025第16题',
 derivParam:'导数 参变分离 恒成立 参数范围 2024第18题',
 conicFixed:'圆锥曲线 椭圆 定点 定值 最值 2025第18题 2026第18题',
 funcZero:'函数 导数 零点 含参讨论 交点个数',
 logicUse:'逻辑 充分条件 必要条件 充要条件 量词 全称 存在 否定',
 quadIneq:'二次不等式 一元二次不等式 二次函数 值域 闭区间',
 amgm:'基本不等式 均值不等式 最值 2024第18题 2026第18题',
 normalDist:'概率 统计 正态分布 钟形曲线 2024第9题',
 counting:'排列 组合 计数原理 二项式定理 2024第14题 2025第14题',
 doubleAngle:'三角函数 二倍角 同角关系 2025第11题',
 commonTan:'导数 公切线 切线 2024第13题',
 circumSphere:'立体几何 外接球 球心 2025第17题'
}
const hotKeys=['函数','二次函数','一次函数','指数对数','数列','椭圆','立体几何','导数']
const firstQuestions=['dataTable','midpoint','chance','rec','cancel','parallel','stop','hinge','focus26','point24','corner25','twice','cosine','normal','pyramid','special','domain']
const groups=[
 [['集合',['sets','complement','subset','logicUse']],['统计与读表',['median','dataTable','classicProb']],['计算基础',['negative','fraction','common','root']],['代数起步',['expand','balance','factor']],['复数',['complex','mirror']],['坐标与向量',['coordinates','basis']],['函数与数列',['input','rise','sign','sequence','power','natural']],['角度与弧度',['radian']],['几何起步',['midpoint','axes']]],
 [['立体几何',['parallel','normal','pyramid','cone','vecCoord']],['概率统计',['chance','stop']],['数列',['ratio','cancel','rec','sumDiff','seqSum']],['三角函数与解三角形',['special','trig','hinge']],['函数图像',['quad','period','line']],['导数起步',['rate','reverse','derivMono']],['指数与不等式',['quadIneq','log','domain','diag','prep']],['复数',['squareI','divideI']],['平面向量',['wind','vector']],['椭圆首问',['ellipse','focus26','point24','corner25','lineConic']],['双曲线与抛物线',['hyper','standard','parabola']]],
 [['指数与对数',['expMono','logOps']],['不等式',['amgm']],['概率统计',['counting','expectVal','normalDist','chiSquare']],['三角函数与解三角形',['wave','doubleAngle','tancenter','cosine','twice']],['导数',['slope','diff','tangent','derivExt']],['解析几何',['circle']]],
 [['指数与对数',['expBridge']],['立体几何',['vecNormal','distance']],['解析几何',['vietaChord']],['三角函数与解三角形',['addition','area','even']],['概率统计',['tail']],['函数与导数',['compFunc','commonTan','piece','turn']],['换元法',['graphs','main']]],
 [['指数与对数',['order','expCross']],['数列压轴',['seqSplit','seqShift']],['导数与函数压轴',['derivParam','funcZero']],['圆锥曲线压轴',['conicFixed']],['三角函数与向量',['speed','extend']],['概率统计',['conditional']],['空间角与外接球',['angle','circumSphere']],['换元迁移',['practice','paper','transfer','recall']]]
] satisfies [string,string[]][][]
type Route=[string,string,string[]]
const paths:Route[][]=[
 [
 ['从读懂题意开始','先把“从谁里面选”说清楚，再找中间数和剩下的数。',['dataTable','median','complement']],
 ['练集合的两种问法','交集找同时满足，补集找没有入选，再用小范围推大范围判充要。',['subset','complement','logicUse']],
 ['把符号变成图','先把坐标读成方向，再看复数怎样旋转和翻折。',['coordinates','complex','mirror']],
 ['遇到括号和负号','先看负号管到哪里，再练展开括号和解方程。',['negative','expand','balance']],
 ['给大题准备计算','把除法、根号、平方这些常用步骤算稳。',['fraction','common','root','factor']],
 ['准备数列首问','从第几项出发，认出加法和乘法两种变化。',['input','sequence','power']],
 ['看懂函数限制','先判断输入能否代入，再问图像在哪里上升。',['input','rise','sign','natural']],
 ['先认识图上的点','在平面图上找到中点、焦点和角的终点。',['midpoint','axes','radian']],
 ['指数与对数 · 0～40 入门','先分清连乘、零次幂和负指数，再认识 e 与 ln 1＝0。',['power','natural']]
 ],
 [
 ['从中点到空间证明','2026 看中位线，2025 看两条相交线，最后尝试 2024 的组合。',['parallel','normal','pyramid']],
 ['先拿下投篮首问','先算连续两次，再把所有结束方式写成一张表。',['chance','stop']],
 ['数列的两种入口','遇到分母先去分母，遇到两组和找整体倍数，再分清前 n 项和与第 n 项。',['cancel','rec','ratio','sumDiff']],
 ['椭圆三年首问','由短到长，先从焦点读数，再尝试代点和顶点距离。',['focus26','point24','corner25']],
 ['三角函数和解三角形','先学特殊角，再用一条高拆出直角三角形。',['special','trig','hinge']],
 ['切线题的两个方向','给切点求斜率，给斜率找切点。',['line','rate','reverse']],
 ['先算向量和复数','用坐标合位移，再用分配律处理复数乘除。',['wind','vector','squareI','divideI']],
 ['双曲线和抛物线','先看离心率，再辨认抛物线的开口。',['hyper','standard','parabola']],
 ['指数与对数 · 40～60 起步','先练指对互化，再卡准对数的定义域限制。',['log','domain']]
 ],
 [
 ['指数与对数 · 60～80 核心性质','掌握底数决定的单调性与对数运算律，衔接 2024 第 6 题与 2025 第 8 题。',['expMono','logOps']],
 ['三角与解三角形 · 60～80','从单位圆正弦曲线、正切对称中心到两次余弦定理。',['wave','tancenter','cosine','twice']],
 ['切线与圆 · 60～80','从割线趋近切线算稳斜率，再用点线距离判交点数。',['slope','tangent','derivExt','circle']],
 ['概率期望与检验 · 60～80','排列组合计数、分布列期望、正态分布与 χ² 独立性检验全覆盖。',['counting','expectVal','normalDist','chiSquare']],
 ['基本不等式与二倍角 · 60～80','掌握一正二定三相等与二倍角降幂，补齐大题常用工具。',['amgm','doubleAngle']]
 ],
 [
 ['指数与对数 · 80～100 综合比较','先用 0 和 1 给不同底的数分组，再拿下含指对的分段单调性。',['expBridge','piece']],
 ['三角进阶 · 80～100','和差角符号、面积定边长与对称性筛相位。',['addition','area','even']],
 ['空间距离与概率 · 80～100','用空间法向量与几何法双通道算距离，把逐次枚举升级为“还没停”。',['vecNormal','distance','tail']],
 ['解析几何与复合函数 · 80～100','掌握设而不求的韦达弦长、公切线与复合函数同增异减。',['vietaChord','compFunc','commonTan','turn']]
 ],
 [
 ['指数与对数 · 100～120 化直与排除','设参 t 同取 ln 化为直线，用交点临界区间严格排掉不可能顺序。',['order','expCross']],
 ['数列压轴求和 · 100～120','掌握裂项相消与错位相减两大高频压轴求和方法。',['seqSplit','seqShift']],
 ['导数零点与解析几何压轴 · 100～120','参变分离判恒成立、水平截线数零点、消参数找定点定值。',['derivParam','funcZero','conicFixed']],
 ['三角、向量与空间压轴 · 100～120','参数范围、延长线坐标、二面角与外接球球心定位。',['speed','extend','angle','circumSphere']]
 ]
]
const mods:Record<string,[string,string,string,string,string]>={
 wave:['单位圆怎样画出正弦曲线','转一圈，跟着同一条水平线看两个点','必修一 · 第 5 章','试试“转一圈”。圆上红点的高度就是正弦值，右边把转过的角放在横轴、把同一个高度记在纵轴。先猜半圈时点会停在哪条线上。','2026 第 3 题（整题 5 分）要把特殊角换成数。转过半圈再走 30°，点在横轴下方，高度是 −1/2。这就读出了 sin(7π/6)，还需算余弦、正切并取交集。'],
 slope:['从两条割线找切线','把步长缩小，看左右斜率怎样靠近','选择性必修二 · 第 5 章','图中 y=x²/4。x₀ 是选定的位置，h 是向左、向右各走的距离。先选 x₀=2，把 h 从 0.80 调到 0.02。两条虚线会靠向同一条线吗？','两边的平均斜率为 x₀/2−h/4 和 x₀/2+h/4。距离越小，两者越靠近 x₀/2，这就是这一点的导数。2026 第 4 题（5 分）换成 5x+8 ln x，在 x=1 斜率是 13，还需让直线经过 (1,5)，得到 y=13x−8。'],
 ellipse:['椭圆为什么有两个焦点','移动笔尖，找出不变的总长度','选择性必修一 · 第 3 章','把两个焦点想成图钉。拉紧的绳子绕过笔尖 P，绳长是 2a，两钉相距 2c。先拖动 P，再试 c=a。绳子刚好够长时，笔还能绕出一个圈吗？','只有 0<c<a 时才形成教材中的椭圆。2026 第 18 题首问（3 分）中，左焦点为 (−1,0)，所以 c=1。离心率 c/a=1/2 得 a=2。最高点到每个焦点的距离都是 a，勾股定理给出 b²=a²−c²=3，于是 x²/4+y²/3=1。'],
 angle:['二面角 · 为什么要作两条垂线','旋转模型，对比正确作图和随意连线','必修二 · 8.6.3','想象一本摊开的书，书脊是两个面的交线，叫棱。选定书脊上一点 O，沿两页各画一条垂直于书脊的射线。先旋转视角，再移动 O，观察哪个角保持不变。','两页上各自垂直于棱的射线，沿棱平移后方向不变，所以角度不变。2024 第 17 题第二问（整题 15 分）需要利用二面角反求长度。找到正确的角是第一步，还需把已知角写成边长关系。']
}
const style='<style>.nav,.phead,.tools,.walk,.layers,footer,h1,.sub,#btnCopy{display:none!important}body{background:white!important;margin:0}.wrap{padding:4px!important}.grid,.layout{gap:8px!important}.panel{padding:10px!important}.stage{max-height:315px}.stage-card{padding:3px}button{touch-action:manipulation}.panel button{min-height:44px}input[type=range]{min-height:35px}#scene{max-height:305px}#scene text{font-size:26px!important}html{overflow:hidden}</style>'
function embed(html:string,id:string){
 const hook='<script>let lastTap=null; document.addEventListener("pointerup",e=>{const b=e.target.closest("button");if(b&&e.pointerType==="touch"&&!b.disabled){lastTap=[b,performance.now()];b.click()}}); document.addEventListener("click",e=>{if(e.isTrusted&&e.detail&&lastTap&&e.target.closest("button")===lastTap[0]&&performance.now()-lastTap[1]<650){e.preventDefault();e.stopImmediatePropagation()}},true);new ResizeObserver(()=>parent.postMessage({name:"mathHeight",h:document.body.scrollHeight},"*")).observe(document.body)</script>'
 return html.replace('</head>',style+'</head>').replace('</body>',hook+'</body>')
 .replace('只有垂直于棱的那两条射线，才量得出二面角。','按定义作两条垂直于棱的射线，就能稳定地量出二面角。')
 .replace('两条焦半径此消彼长','两段长度随动点改变')
 .replace('if (trace.length > 1){','if (th > 0){trace=Array.from({length:121},(_,j)=>({t:j*th/120,y:Math.sin(j*th/120)}));')
 .replace('S.seg(P, f1,', "if(g.state==='none'){S.dot(f1,4.5,'#D93B4A');S.dot(f2,4.5,'#D93B4A');return} S.seg(P, f1,")
 .replace("verdict: function (st, v) {",id==='ellipse'?"verdict: function (st, v) {document.getElementById('meter').hidden=st.c>st.a;if(st.c===0)return {html:'焦点重合时，每段距离都为 a，轨迹是圆。'};":"verdict: function (st, v) {")
 .replace('椭圆没消失，只是退化了。','这时不满足教材中椭圆的定义。')


 .replace('data-invariant="1"','data-invariant="1" data-book="'+id+'"')
}
const pages:Record<string,string>={area:embed(law.replace('A: 52, B: 63, R: 2.0','A: 75, B: 60, R: 1.5').replace('if (m.onInput) m.onInput(st, c.key);','if (m.onInput) m.onInput(st, c.key);syncControls();'),'area'),angle:embed(angle,'angle'),slope:embed(slope,'slope'),ellipse:embed(ellipse,'ellipse'),wave:embed(wave,'wave')}
function Live({id}:{id:string}){
 const ref=useRef<HTMLIFrameElement>(null)
 const [h,size]=useState(900)
 useEffect(()=>{
 const fn=(e:MessageEvent)=>{if(e.source===ref.current?.contentWindow&&e.data?.name==='mathHeight'&&Number.isFinite(e.data.h))size(Math.min(3000,e.data.h+8))}
 window.addEventListener('message',fn);return ()=>window.removeEventListener('message',fn)
 },[])
 return <iframe ref={ref} title={mods[id]?.[0]||units[id].name} sandbox="allow-scripts" style={{height:h}} srcDoc={pages[id]}/>
}
function Chapter({link}:{link:(id:string)=>void}){
 const [i,go]=useState(()=>{try{return Math.min(10,Math.max(0,Number(localStorage.getItem('normal-step'))||0))}catch{return 0}})
 const step=sample.steps[i]
 const move=(k:number)=>{go(k);try{localStorage.setItem('normal-step',String(k))}catch{}window.scrollTo(0,0)}
 return <><div className="pathway">{['旗杆','反例','折纸','判定','找线','辅助线','真题','推理','证明','迁移','独立写'].map((s,j)=><button key={s} aria-pressed={j===i} onClick={()=>move(j)}>{s}</button>)}</div>
 <div className="leaf" key={i}><small>{i===6?sample.exam:sample.book} · {i+1}/11</small><h2>{step?.[0]||'不看图试想 · 可视化核对'}</h2><p>{step?.[1]||sample.ask}</p>
 {step?<Normal i={i}/>:<ExamWalkthrough id="normal" exam={sample.exam} ask={sample.ask} steps={['① PA⊥底面 ABCD，AB 在底面内 ⇒ PA⊥AB。','② 已知 AD⊥AB，且 PA 与 AD 在平面 PAD 内交于点 A ⇒ AB⊥平面 PAD。','③ AB 在平面 PAB 内 ⇒ 平面 PAB⊥平面 PAD。']} result={sample.answer} visual={<Normal i={6}/>} summaryText="核对证明的三个环节（含可视化原题图解）"/>}
 {i===10&&<ReadPrompt id="normal"/>}{i===10&&<PaperCheck id="normal" link={link}/>}
 {i===0&&<details><summary>为什么也能说它垂直于不过杆脚的线？</summary><p>在地面上过 B 画一条与那条线平行的直线。平移没有改变方向，比较方向时仍然是直角。线面垂直说的是平面内所有方向。</p></details>}
 {i===3&&<details><summary>为什么两个方向足够？</summary><p>把两条相交线看成地面上的两条坐标轴，可以斜着交。地面上任意位移都能分成沿这两条轴走的两段。每一段沿杆方向的投影都是零，加在一起仍为零。如果两轴平行，就不能拼出另一个方向。</p></details>}
 {i===9&&<details><summary>核对迁移思路</summary><p>BD 在平面 A₁BD 内，而前面已证明 BD⊥平面 ACC₁A₁，所以两面垂直。</p></details>}
 </div><div className="turns"><button onClick={()=>move(Math.max(0,i-1))} disabled={!i}>上一步</button><button onClick={()=>move(i===10?0:i+1)}>{i===10?'重新观察':'下一步'}</button></div></>
}
type Link={id:string;title:string;tip:string;status:string;url:string}
export function Trial({list,Mark}:{list:Link[];Mark:()=>React.JSX.Element}){
 const [at,select]=useState(()=>{try{const n=Number(localStorage.getItem('trial-stage'))||0;return Math.min(Math.max(0,n),groups.length-1)}catch{return 0}})
 const [active,open]=useState('')
 const [query,setQuery]=useState('')
 const [filter,apply]=useState(0)
 const [pathIndex,setPath]=useState(()=>{try{return Number(localStorage.getItem('lesson-path-'+at)??-1)}catch{return -1}})
 useEffect(()=>{try{localStorage.setItem('lesson-path-'+at,String(pathIndex))}catch{}},[at,pathIndex])
 const path=paths[at]?.[pathIndex]
 const shown:[string,string[]][]=path?[[path[0],path[2]]]:groups[at]
 const submenu=path?.[2].indexOf(active)??-1
 const [last,remember]=useState(()=>{try{return localStorage.getItem('foundation-last')||''}catch{return ''}})
 const current=groups[at].flatMap(([,ids])=>ids)
 const pick=path?(path[2].includes(last)?last:path[2][0]):current.includes(last)?last:['dataTable','parallel','cosine','area','speed'][at]
 const matches=(id:string)=>!filter||(filter===1?firstQuestions.includes(id):due(id))
 const count=current.filter(due).length
 const choose=(n:number,id='')=>{if(at!==n){apply(0);setPath(-1)}
 select(n);open(id);if(id)remember(id);try{if(id)localStorage.setItem('foundation-last',id);localStorage.setItem('trial-stage',String(n))}catch{}window.scrollTo(0,0)}
 const m=mods[active]
 const link=(id:string)=>{
 const n=groups.findIndex(g=>g.some(([,ids])=>ids.includes(id)))
 if(n<0)return
 const old=list.find(l=>l.id===id)
 if(old){choose(n);location.href=old.url}else choose(n,id)
 }
 const qClean=query.trim().toLowerCase()
 const hits=qClean?groups.flatMap((secList,stage)=>secList.flatMap(([sec,ids])=>ids.map(id=>{
  const old=list.find(l=>l.id===id),t=mods[id],u=foundations[id]||units[id]
  const name=t?.[0]||old?.title||u?.name||sample.name
  const sub=t?.[1]||old?.tip||u?.aim||sample.exam
  const hay=[name,sub,sec,u?.exam||'',u?.book||'',aliases[id]||''].join(' ').toLowerCase()
  const ok=qClean.split(/\s+/).every(tok=>tok==='指数对数'?(hay.includes('指数')||hay.includes('对数')):hay.includes(tok))
  return ok?{id,stage,name,sub}:null
 }).filter(Boolean) as {id:string;stage:number;name:string;sub:string}[])):[]
 return <div className="trial"><header><div className="top wrap"><div className="brand"><Mark/>拾阶数学</div>{active?<button onClick={()=>choose(at)}><ArrowLeft size={16}/>课程目录</button>:<small>安徽 · 2027</small>}</div></header>
 <main>{foundations[active]?<Foundation key={active} id={active} link={link} exit={()=>choose(at)}/>:active==='normal'?<Chapter link={link}/>:units[active]&&!m?<Focus key={active} id={active} link={link} lab={active==='area'?<Live id="area"/>:null}/>:m?<article className="leaf"><small>{m[2]}</small><h1>{m[0]}</h1><p>{m[3]}</p><Live id={active}/><ExamWalkthrough id={active} exam={m[2]} ask={m[3]} steps={[m[4]]} result="可结合上方互动图重新拖动验证每一步条件。" summaryText="回到高考 · 可视化原题讲解"/>{active==='ellipse'&&<button className="jump" onClick={()=>link('focus26')}>2026 首问 · 自己写方程 →</button>}{active==='wave'&&<button className="jump" onClick={()=>link('trig')}>← 回看特殊角</button>}{active==='wave'&&<button className="jump" onClick={()=>link('even')}>进阶 · 根据对称性找相位 →</button>}<button onClick={()=>choose(at)}>返回目录</button></article>:<>
 <div className="searchbox" role="search">
  <div className="s-row">
   <span aria-hidden="true">🔍</span>
   <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索知识点或真题，如：函数、二次函数、一次函数、2025第15题" aria-label="搜索知识点"/>
   {query&&<button type="button" className="s-clear" aria-label="清空搜索" onClick={()=>setQuery('')}>×</button>}
  </div>
  <div className="s-chips">{hotKeys.map(k=><button key={k} type="button" onClick={()=>setQuery(k)}>{k}</button>)}</div>
  {qClean&&<div className="s-list">{hits.length?hits.slice(0,12).map(h=><button key={h.id} type="button" className="s-hit" onClick={()=>{setQuery('');link(h.id)}}>
   <div><b>{h.name}</b><small>{h.sub}</small></div><span className="s-band">{titles[h.stage]} 分</span>
  </button>):<div className="s-empty">没找到匹配项，试试“函数”“二次函数”“一次函数”“数列”或年份题号</div>}</div>}
 </div>
 <button className="cover" onClick={()=>link(pick)}><small><BookOpen size={18}/>　{titles[at]} 分 · {pick===last?'继续上次阅读':path?'本组第一课':'建议起点'}</small><strong>{mods[pick]?.[0]||list.find(v=>v.id===pick)?.title||title(pick)}</strong><span>{pick===last?'回到这一课':path?'从这里开始':at===0?'2025 第 15 题首问 · 点表格找分母':'开始学习'} →</span></button>
 <h2>选择学习阶段</h2><div className="bands">{titles.map((s,i)=><button key={s} aria-pressed={at===i} onClick={()=>choose(i)}>{s}</button>)}</div>
 <MascotCard stage={at} size="large" text={['从读数、辨符号和一步计算起步，先点开图试着动一动手～','把两三个步骤连起来，稳稳拿下常见大题的第一问。','这一段聚焦单调性、对数运算、余弦定理与切线，把每步依据理顺。','跨步骤综合推理：盯紧题目给的衔接条件，把前后两问串起来。','高阶参数、临界点与压轴拆解，抓住不变量和边界条件。'][at]}/>
 <p className="note">{['先做读数、辨符号和一步计算。','把两三个步骤连起来，试着独立写出大题首问。','先学余弦定理，用它解决解三角形的第一问。','把角度、面积和边长联系起来，学习跨步骤推理。','再加入参数分类、向量与条件概率。'][at]} 区间用于安排学习顺序，可以跳读。</p>
 {paths[at]?.length>0&&<div className="routebox"><select aria-label="按目标选小组" value={pathIndex} onChange={e=>{setPath(+e.target.value);apply(0)}}>
 <option value="-1">按目标选课 · 每组 2～4 节</option>
 {paths[at].map(([s],j)=><option key={j} value={j}>{s}</option>)}</select>
 {path&&<p className="note">{path[1]}</p>}</div>}
 {at<4&&<div className="tools filters">{['本段全部','大题首问',...(at<2?['到期复习 '+count]:[])].map((s,i)=><button key={s} aria-pressed={!path&&filter===i} onClick={()=>{apply(i);setPath(-1)}}>{s}</button>)}</div>}
 {filter===2&&!count&&<p className="note">本段暂无到期自测。新课自测首次作答后，隔一天再来复习。</p>}
 {filter===1&&<p className="note">包含首问的准备步骤。进入同一道题的不同课时，分数只算一次。</p>}
 {shown.map(([name,all])=>{const ids=all.filter(matches);return ids.length>0&&<section key={name}><h3>{name}</h3>{ids.map(id=>{
 const old=list.find(l=>l.id===id),t=mods[id]
 const u=foundations[id]||units[id];const body=<><div><b>{t?.[0]||old?.title||u?.name||sample.name}</b><small>{t?.[1]||old?.tip||u?.aim||'2025 年第 17 题首问 · 整题 15 分，首问未单列'}</small>{u&&<small className="examtag">{u.exam}</small>}{badge(id)&&<small className="saved">{badge(id)}</small>}</div><ChevronRight size={17}/></>
 return old?<a key={id} data-item={id} href={old.url}>{body}</a>:<button key={id} data-item={id} onClick={()=>choose(at,id)}>{body}</button>})}</section>})}
 <p className="note">选用 2024—2026 年真题。整题分值仅供参考，同一道题的分数不重复计算。阅读进度不代表掌握。建议始终用同一浏览器打开同一份文件。</p>
 <details><summary>模型来源与开源许可</summary><p>正弦定理、椭圆、割线和二面角取自 qzp001 的不变量动态模型实验室（gitcode.com/qzp001/gaoshu，8acf7a1，代码 Apache 2.0，文档 CC BY 4.0，creativecommons.org/licenses/by/4.0/）。正弦曲线来自一知未来 math-viz-demos（2c3a88d）。已调整手机排版、导航、说明和拖动轨迹。立体几何样章用 Three.js 投影。教学文字与教材例图对应，非教材原文。</p><pre>{apache+'\n'+mit+'\n'+three}</pre></details></>}
 {active&&path&&submenu>=0&&<div className="routebox routed"><small>{path[0]} · 第 {submenu+1} / {path[2].length} 节</small>
 {path[2][submenu+1]?<button className="jump" onClick={()=>link(path[2][submenu+1])}>本组下一节 · {mods[path[2][submenu+1]]?.[0]||title(path[2][submenu+1])} →</button>:<button className="jump" onClick={()=>choose(at)}>回到本组目录</button>}</div>}</main></div>
}
