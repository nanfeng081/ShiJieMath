import type {ReactNode} from 'react'
import {Text} from './ui'
import hakimiFull from './assets/mascot/hakimi-full.webp'
import hakimiChibi from './assets/mascot/hakimi-chibi.webp'
import hakimiHappy from './assets/mascot/hakimi-chibi-happy.webp'
import hakimiSad from './assets/mascot/hakimi-chibi-sad.webp'
import hakimiThink from './assets/mascot/hakimi-chibi-think.webp'
import fishFull from './assets/mascot/fish-full.webp'
import fishChibi from './assets/mascot/fish-chibi.webp'
import fishHappy from './assets/mascot/fish-chibi-happy.webp'
import fishSad from './assets/mascot/fish-chibi-sad.webp'
import fishThink from './assets/mascot/fish-chibi-think.webp'
import claudeFull from './assets/mascot/claude-full.webp'
import claudeChibi from './assets/mascot/claude-chibi.webp'
import claudeHappy from './assets/mascot/claude-chibi-happy.webp'
import claudeSad from './assets/mascot/claude-chibi-sad.webp'
import claudeThink from './assets/mascot/claude-chibi-think.webp'
import dragonFull from './assets/mascot/dragon-full.webp'
import dragonChibi from './assets/mascot/dragon-chibi.webp'
import dragonHappy from './assets/mascot/dragon-chibi-happy.webp'
import dragonSad from './assets/mascot/dragon-chibi-sad.webp'
import dragonThink from './assets/mascot/dragon-chibi-think.webp'

export type PersonaId='hakimi'|'fish'|'claude'|'gpt'
export type Mood='idle'|'happy'|'sad'|'think'

type PersonaInfo={
 name:string
 full:string
 faces:Record<Mood,string>
 hintLead:string
}

export const personas:Record<PersonaId,PersonaInfo>={
 hakimi:{
  name:'哈基米',
  full:hakimiFull,
  faces:{idle:hakimiChibi,happy:hakimiHappy,sad:hakimiSad,think:hakimiThink},
  hintLead:'看这里呀：'
 },
 fish:{
  name:'大肥鱼',
  full:fishFull,
  faces:{idle:fishChibi,happy:fishHappy,sad:fishSad,think:fishThink},
  hintLead:'提示来啦：'
 },
 claude:{
  name:'Claude',
  full:claudeFull,
  faces:{idle:claudeChibi,happy:claudeHappy,sad:claudeSad,think:claudeThink},
  hintLead:'关键一步：'
 },
 gpt:{
  name:'GPT',
  full:dragonFull,
  faces:{idle:dragonChibi,happy:dragonHappy,sad:dragonSad,think:dragonThink},
  hintLead:'抓核心：'
 }
}

const byLesson:Record<string,PersonaId>={
 dataTable:'hakimi',classicProb:'hakimi',logicUse:'hakimi',median:'hakimi',sets:'hakimi',complement:'hakimi',subset:'hakimi',
 negative:'hakimi',fraction:'hakimi',common:'hakimi',root:'hakimi',expand:'hakimi',
 balance:'hakimi',factor:'hakimi',coordinates:'hakimi',basis:'hakimi',input:'hakimi',
 sequence:'hakimi',power:'hakimi',radian:'hakimi',midpoint:'hakimi',axes:'hakimi',
 chance:'fish',stop:'fish',complex:'fish',mirror:'fish',squareI:'fish',divideI:'fish',
 wind:'fish',vector:'fish',ratio:'fish',cancel:'fish',sumDiff:'fish',seqSum:'fish',special:'fish',
 trig:'fish',quad:'fish',quadIneq:'fish',period:'fish',line:'fish',rate:'fish',reverse:'fish',derivMono:'fish',
 natural:'fish',log:'fish',parabola:'fish',ellipse:'fish',focus26:'fish',lineConic:'fish',
 point24:'fish',corner25:'fish',hyper:'fish',standard:'fish',cone:'fish',
 parallel:'claude',normal:'claude',pyramid:'claude',vecCoord:'claude',rec:'claude',hinge:'claude',
 domain:'claude',expMono:'claude',logOps:'claude',expectVal:'claude',chiSquare:'claude',derivExt:'claude',amgm:'claude',normalDist:'claude',counting:'claude',doubleAngle:'claude',wave:'claude',tancenter:'claude',
 cosine:'claude',twice:'claude',slope:'claude',diff:'claude',tangent:'claude',
 circle:'claude',addition:'claude',area:'claude',even:'claude',tail:'claude',
 rise:'claude',sign:'claude',
 expBridge:'gpt',piece:'gpt',turn:'gpt',distance:'gpt',vecNormal:'gpt',vietaChord:'gpt',compFunc:'gpt',commonTan:'gpt',order:'gpt',
 expCross:'gpt',seqSplit:'gpt',seqShift:'gpt',derivParam:'gpt',conicFixed:'gpt',funcZero:'gpt',circumSphere:'gpt',speed:'gpt',extend:'gpt',conditional:'gpt',angle:'gpt',
 graphs:'gpt',main:'gpt',practice:'gpt',paper:'gpt',transfer:'gpt',recall:'gpt'
}

export function pickPersona(id?:string,stage?:number):PersonaId{
 if(id&&byLesson[id])return byLesson[id]
 if(stage===0)return 'hakimi'
 if(stage===1)return 'fish'
 if(stage===2)return 'claude'
 return 'gpt'
}

const moodIcon:Record<Mood,string>={idle:'',think:'',happy:'✨',sad:'💧'}

export function MascotCard({
 id,
 stage,
 persona,
 size='chibi',
 mood='idle',
 prefix,
 text,
 richText,
 asStatus=false,
 children
}:{
 id?:string
 stage?:number
 persona?:PersonaId
 size?:'large'|'chibi'
 mood?:Mood
 prefix?:string
 text?:string
 richText?:string
 asStatus?:boolean
 children?:ReactNode
}){
 const pid=persona||pickPersona(id,stage)
 const info=personas[pid]
 const src=size==='large'?info.full:info.faces[mood]
 const icon=moodIcon[mood]
 const cls=`mascot mascot-${pid==='gpt'?'dragon':pid} mascot-${size} mood-${mood}`
 return <div className={cls} role={asStatus?'status':undefined}>
  <div className="mascot-art">
   <img src={src} alt={info.name} decoding="async"/>
   {icon&&<span className="mascot-fx" aria-hidden="true">{icon}</span>}
  </div>
  <div className="mascot-say">
   <div className="mascot-meta"><b>{info.name}</b></div>
   {children?children:<p>{prefix&&<b>{prefix}</b>}{richText?<Text text={richText}/>:text}</p>}
  </div>
 </div>
}
