const FLEET=[{"cat":"雨帽小满","ship":"小满号","name":"晴日出航"},{"cat":"莓果邮差","ship":"红笺快艇","name":"莓果邮差"},{"cat":"潜水行家","ship":"铜铃潜艇","name":"深海探潜"},{"cat":"雪原领航","ship":"逆冰虎鲸","name":"雪原领航"},{"cat":"珊瑚歌者","ship":"珍珠贝舟","name":"珊瑚之歌"},{"cat":"星海船长","ship":"弦月追星","name":"星海远征"}];function size(){const e=document.documentElement,s=document.getElementById("scroll"),v=getComputedStyle(s);const w=parseFloat(v.getPropertyValue("--vw"))||1600,r=String(s.clientWidth/w);if(e.style.getPropertyValue("--r")!==r)e.style.setProperty("--r",r)}size();addEventListener("resize",size);if(window.ResizeObserver)new ResizeObserver(size).observe(document.getElementById("scroll"));
;
(() => {
 'use strict'
 const $=(s,n=document)=>n.querySelector(s),$$=(s,n=document)=>Array.from(n.querySelectorAll(s))
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const isLit=()=>!reduce.matches&&!document.body.classList.contains('print')
 const jump=(el,steps,duration=370,delay=0)=>{
  if(!el||!el.animate||!isLit())return
  if(el.respond)el.respond.cancel()
  el.respond=el.animate(steps,{duration,delay,easing:'cubic-bezier(.19,.62,.25,1)',fill:'none'})
 }
 const press=(el,p)=>el.setAttribute('aria-pressed',String(p))
 const skins=$$('[data-slot]'),boats=$$('[data-set]')
 document.addEventListener("folio-dress", e=>{if(!boats[e.detail].classList.contains("active"))fit(e.detail)})
 function fit(i){
  const same=boats[i].classList.contains('active')
  skins.forEach((pic,j)=>{pic.classList.toggle('picked',i===j);press(pic,i===j)})
  boats.forEach((object,j)=>{object.classList.toggle('active',i===j);object.setAttribute('aria-hidden',String(i!==j))})
  $('#catName').textContent=FLEET[i].cat
  $('#shipName').textContent=FLEET[i].ship
  jump(boats[i],[{translate:'0 14px',scale:.996},{translate:'0 -15px',scale:1.012,offset:.43},{translate:'0 3px',offset:.81},{translate:'0 0',scale:1}],520)
  if(!same){VoyageUI.suit(i);
   jump($('.suitName'),[{opacity:.36,translate:'0 5px'},{opacity:1,translate:'0 0'}],240)
   jump($('.figure',boats[i]),[{scale:.95,opacity:.82},{scale:1}],250)
  }
 }
 skins.forEach((key,i)=>{
  key.addEventListener('click',()=>fit(i))
  key.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();const move=(i+(e.key==='ArrowLeft'?-1:1)+skins.length)%skins.length
   skins[move].focus({preventScroll:true});fit(move)
  })
 })
 const reefs=$$('.reef')
 const flip=(i,n)=>{
  const section=reefs[i],base=$('.badboy',section)
  section.dataset.active=String(n)
  $$('[data-show]',section).forEach((el,j)=>el.classList.toggle('visible',n===j))
  $$('.pickPose',section).forEach(el=>press(el,+el.dataset.pose===n))
  const x=i===1?1:-1
  const moves=[
   [{translate:'0 8px',scale:.969},{translate:'0 -12px',scale:1.035},{translate:'0 0',scale:1}],
   [{translate:'0 0',rotate:'0deg'},{translate:(x*22)+'px -6px',rotate:'-3deg',offset:.23},{translate:(-x*17)+'px -19px',rotate:'2.8deg',offset:.51},{translate:'0 0',rotate:'0deg'}],
   [{translate:'0 0',rotate:'0deg'},{translate:(x*26)+'px -18px',rotate:(x*5)+'deg',offset:.22},{translate:(-x*7)+'px 4px',rotate:'0deg',offset:.72},{translate:'0 0',rotate:'0deg'}],
   [{translate:'0 0',scale:.97},{translate:'0 -26px',scale:1.035,offset:.35},{translate:'0 0',scale:1}]
  ]
  jump(base,moves[n],n===2?390:480)
  jump($('.surfUnder',section),[{scale:1,opacity:1},{scale:1.07,opacity:.96,translate:'0 -13px'},{scale:1,translate:'0 0'}],650)
 }
 reefs.forEach((section,i)=>{
  section.dataset.active='0'
  $('[data-main]',section).addEventListener('click',()=>flip(i,(Number(section.dataset.active)+1)%4))
  $$('.pickPose',section).forEach(el=>el.addEventListener('click',()=>flip(i,Number(section.dataset.active)===+el.dataset.pose?0:+el.dataset.pose)))
 })
 const stage=$('#painting')
 const drift=$$('[data-shift]').map(el=>({el,y:Number(el.style.top.slice(0,-2))+parseFloat(el.style.height)/2,amount:+el.dataset.shift}))
 const clamp=(x,a,b)=>Math.min(b,Math.max(x,a))
 let waiting=false
 function onFlow(){
  waiting=false
  if(!isLit()||document.hidden)return
  const sc=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--r'))||1
  const base=-document.getElementById("scroll").getBoundingClientRect().top/sc,view=window.innerHeight/sc,small=window.matchMedia('(max-aspect-ratio: 3/4), (max-width:760px) and (orientation:portrait)').matches
  for(const {el,y,amount} of drift){
   const isCarrier=el.id==='carrier'
   const dy=small?({gold0:1563,gold2:3928,carrier:2224,gull:326}[el.id]||y):y+(el.id==='gold0'?875:el.id==='gold2'?2690:0)
   let progress=clamp((base+view*.5-dy)/Math.max(655,view*.65),-1,1)
   if(el.id==='gull')progress=clamp(base/773,0,1)
   const top=progress*amount*(small?.65:1)
   el.style.setProperty('--dy',top.toFixed(1)+'px')
   if(isCarrier)el.style.setProperty('--dx',(progress*(small?-49:-86)).toFixed(1)+'px')
  }
 }
 function request(){if(!waiting){waiting=true;requestAnimationFrame(onFlow)}}
 addEventListener('resize',request)
 addEventListener('scroll',request,{passive:true})
 document.addEventListener('visibilitychange',request)
 if('IntersectionObserver' in window){
  const scope=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('hideflow',!e.isIntersecting)),{rootMargin:'40% 0px 40% 0px'})
  $$('.shore,.reef,.mist,.heroPlate,.bigWave,.underwater').forEach(el=>scope.observe(el))
 }
 if(reduce.addEventListener)reduce.addEventListener('change',request)
 request()
})()

;

window.VoyageUI=(()=>{
 const $=(sel,n=document)=>n.querySelector(sel),$$=(sel,n=document)=>Array.from(n.querySelectorAll(sel))
 const low=matchMedia('(prefers-reduced-motion:reduce)')
 const print=()=>document.body.classList.contains('print')
 const auto=()=>!low.matches&&!print()
 const keepStills=()=>{
   if(auto())return
   for(const el of $$('[data-static]')){
     if(el.matches('video'))el.poster=el.dataset.static
     else if(el.closest('.posterGlass'))el.src=el.dataset.static
   }
 }
 keepStills()
 new MutationObserver(keepStills).observe(document.body,{attributes:true,attributeFilter:['class']})
 low.addEventListener?.('change',keepStills)
 const active=()=>!document.hidden&&!$('dialog[open]')
 const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(x,max))
 const set=(el,s)=>{if(el&&el.textContent!==String(s))el.textContent=s}
 const label=(el,s)=>{el.setAttribute('aria-label',s);el.title=s}
 const press=(el,k)=>{const value=String(!!k);if(el.getAttribute('aria-pressed')!==value)el.setAttribute('aria-pressed',value)}
 function roll(el,frames,duration=380,easing='cubic-bezier(.18,.8,.25,1)'){
   if(!auto()||!el||!el.animate)return
   el.ride?.cancel()
   return el.ride=el.animate(frames,{duration,easing,fill:'none'})
 }
 function animateIn(el){roll(el,[{opacity:.1,transform:'translateY(9px) scale(.985)'},{opacity:1,transform:'none'}],360)}
 const watch=(node,cb,threshold=0.15,margin='0px')=>{
  if(!('IntersectionObserver'in window)){cb(true);return}
  const io=new IntersectionObserver(list=>{const e=list[list.length-1];cb(e.isIntersecting&&e.intersectionRatio>=threshold)},{rootMargin:margin,threshold:[0,threshold]})
  io.observe(node)
  return io
 }
 // Prefetch is independent of playback. All staged media & one-shot entrances
 // share one read phase per scroll, followed by writes only for changed cues.
 const stages=new Set()
 let paint=0,alarm=0
 const pending=()=>{if(!paint)paint=requestAnimationFrame(readPositions)}
 const near=new Set
 const bounds=typeof IntersectionObserver==='function'?new IntersectionObserver(items=>{
   for(const item of items){
     if(item.isIntersecting)near.add(item.target)
     else near.delete(item.target)
   }
   pending()
 },{rootMargin:'160px 0px'}):null
 const changes=typeof ResizeObserver==='function'?new ResizeObserver(pending):null
 const setStage=(s,value,starting=false)=>{
    if(value===s.playing)return
    s.playing=value;s.since=null
    if(s.cue)s.el.toggleAttribute('data-in-view',value)
    s.fn(value,starting)
 }
 function readPositions(){
    paint=0;clearTimeout(alarm);alarm=0
    if(!active())return
    const now=performance.now(),vv=window.visualViewport
    const h=vv?.height||innerHeight,origin=vv?.offsetTop||0,y=scrollY+origin
    if(h<=1)return
    const reads=new Map,writes=[],tracks=[]
    const rect=el=>{
      if(!reads.has(el))reads.set(el,el.getBoundingClientRect())
      return reads.get(el)
    }
    let due=Infinity
    for(const s of stages){
      if(bounds&&!near.has(s.el)&&!s.playing){s.since=null;continue}
      const r=rect(s.el),top=r.top-origin,bottom=r.bottom-origin
      const size=Math.min(h,r.height)
      const coverage=size>1&&r.width>1?Math.max(0,Math.min(h,bottom)-Math.max(top,0))/size:0
      if(s.playing){
        if(coverage<=s.exit)writes.push([s,false])
        continue
      }
      // Partly visible scenery can move with the page. A short pause protects
      // the first beat of a film during a fast pass, even on a short screen.
      const reach=Math.min(h-top,bottom)
      const first=s.intro&&y<22&&coverage>.48
      // Short strips (cabinet prizes, cutaway, small rivals) should not
      // have to clear the entire bottom edge before their movement begins.
      const need=Math.min(size*(s.cue ? .605 : .65),Math.max(s.inset*h,s.portion*size))
      const fraction=coverage>0?clamp(reach/need,0,1):0
      if(s.follow&&fraction>0)tracks.push([s.follow,fraction])
      if(!first&&fraction<1){
         s.since=null
         continue
      }
      if(s.since===null||Math.abs(y-s.from)>Math.max(22,h*.083)){
         s.since=now;s.from=y
      }
      const remaining=s.since+(first?0:s.dwell)-now
      if(remaining<=1)writes.push([s,true])
      else due=Math.min(due,remaining)
    }
    for(const [track,p]of tracks)track(p)
    for(const [stage,v]of writes)if(stages.has(stage)&&active())setStage(stage,v)
    if(due<Infinity)alarm=setTimeout(pending,Math.max(5,Math.ceil(due)))
 }
 const sleepCues=()=>{
    clearTimeout(alarm);alarm=0
    for(const s of stages)s.since=null
 }
 for(const event of ['scroll','resize']){
    window.addEventListener(event,pending,{passive:true})
    window.visualViewport?.addEventListener(event,pending,{passive:true})
 }
 document.addEventListener('quietAll',sleepCues)
 document.addEventListener('case-resume',pending)
 low.addEventListener?.('change',()=>{for(const s of stages)if(s.cue&&s.playing)setStage(s,false);pending()})
 const stageWatch=(el,fn,exit=.15,options={})=>{
   if(!el)return
   const root=options.root||el.closest('section')||el
   const s={el,fn,exit,playing:false,since:null,from:0,portion:.59,inset:.245,dwell:62,...options}
   stages.add(s);bounds?.observe(el);changes?.observe(el);pending()
   // Intentional controls remain responsive before the automatic gate.
   const manual=e=>{
     if(s.playing||!active())return
     const t=e.target.closest('button,canvas,input,[role=button]')
     if(!t||t.matches('.jumpMenu,[data-play],[data-peek],[data-insight]'))return
     const r=el.getBoundingClientRect()
     if(r.width<=1||r.height<=1||r.bottom<=0||r.top>=innerHeight)return
     // The click handler owns play/pause. Never autoplay under its first click.
     const starting=e.type==='click'&&t.matches('[data-do=pause],[data-do=flip],[data-scene-action=flip],[data-pose-play],[data-rival][aria-pressed=true],button[data-roll],[data-tune-play],[data-duet],#playPause,#movieButton,.handset canvas')
     setStage(s,true,starting)
   }
   const events=(s.cue||s.manual===false)?[]:['click','input']
   for(const event of events)root.addEventListener(event,manual,true)
   return {disconnect(){
      for(const event of events)root.removeEventListener(event,manual,true)
      stages.delete(s)
      if(!Array.from(stages).some(other=>other.el===el)){
        bounds?.unobserve(el);changes?.unobserve(el);near.delete(el)
      }
   }}
 }
 const seek=(el,t,len)=>{if(len>0){
  const v=Math.min(t,len),r=clamp(v/len)
  if(el.max!==String(len))el.max=len
  el.value=v;el.closest('.mixer').style.setProperty('--val',(100*r)+'%')
 }}
 const stamp=(el,t,len)=>{
  const show=n=>(n<10?n.toFixed(2):n.toFixed(1))+' s'
  let a=show(Math.max(0,t)),b=len?' / '+show(len):''
  if(!el.firstElementChild){el.innerHTML='<span></span><small></small>'}
  set(el.firstElementChild,a);set(el.lastElementChild,b)
 }
 const running=(el,k)=>{
   if(el.classList.contains('paused')===k){el.classList.toggle('paused',!k);label(el,k?'暂停':'播放')}
 }
 const safePlay=(v,onDenied)=>{
   const url=v.getAttribute('src')
   const task=v.play()
   task?.catch(error=>{
      if(error.name==='AbortError'||!v.paused||!url||v.getAttribute('src')!==url)return
      onDenied?.()
   })
 }
 const stopSound=(except=null)=>{document.dispatchEvent(new CustomEvent('case-audio',{detail:except}))}
 const ownSound=(owner,fn)=>{document.addEventListener('case-audio',e=>{if(e.detail!==owner)fn()})}
 const opening=$('.footage video')
 ownSound(opening,()=>{if(!opening.muted)opening.muted=true})
 opening.addEventListener('volumechange',()=>{if(!opening.muted)stopSound(opening)})
 document.addEventListener('quietAll',()=>{stopSound();if(!opening.paused)opening.pause()})
 const unfreeze=()=>document.dispatchEvent(new Event('case-resume'))
 const observing=new MutationObserver(()=>!$('dialog[open]')&&unfreeze())
 $$('dialog').forEach(m=>observing.observe(m,{attributes:true,attributeFilter:['open']}))
 document.addEventListener('visibilitychange',()=>{document.dispatchEvent(new Event(document.hidden?'quietAll':'case-resume'))})
 window.addEventListener('pagehide',()=>document.dispatchEvent(new Event('quietAll')))
 window.addEventListener('pageshow',unfreeze)
 let costume=0
 // A single fitting session links the gallery, dressing room, animation viewer and boat.
 function suit(i){
   if(!Number.isInteger(i)||!FLEET[i]||i===costume)return
   costume=i
   document.dispatchEvent(new CustomEvent('folio-dress',{detail:i}))
 }
 // Playback still belongs to stageWatch. This wider band only owns retention.
 const compact=document.documentElement.hasAttribute('data-compact')
 const posters=$$('video[data-cover]'),nearbyPosters=new WeakSet()
 for(const v of posters){
   const show=()=>{v.poster=auto()?v.dataset.cover:v.dataset.static}
   if(!compact)show()
   else watch(v,near=>{
     if(near){nearbyPosters.add(v);show()}
     else{
       nearbyPosters.delete(v)
       if(!v.hasAttribute('src'))v.removeAttribute('poster')
     }
   },0,'1000px 0px')
 }
 const videoPath=(id,full=false)=>'./film/'+(compact&&!full?'mobile/':'')+id+'.mp4'
 const eject=v=>{
   if(!v.hasAttribute('src'))return
   v.pause()
   v.autoplay=false
   v.removeAttribute('src')
   // A quick reversal may remain inside the wider poster band. Keep its
   // cover visible there until the first returning frame has decoded.
   if(compact&&v.hasAttribute('data-cover')&&!nearbyPosters.has(v))v.removeAttribute('poster')
   delete v.dataset.video
   v.load()
 }
 function residency(anchor,free,restore,delay=820,buffer=.46){
   if(!compact||!window.IntersectionObserver)return
   const distance=Math.round(Math.max(310,Math.min(innerHeight*buffer,1200)))
   let near=false,timer=0,cold=false
   const drop=()=>{
      clearTimeout(timer);timer=0
      if(cold||print())return
      cold=free()!==false
   }
   const changed=()=>{
      clearTimeout(timer);timer=0
      if(near&&!document.hidden){
        if(cold){cold=false;restore?.()}
      }else if(!cold)timer=setTimeout(drop,delay)
   }
   watch(anchor,inside=>{near=inside;changed()},0,distance+'px 0px')
   document.addEventListener('visibilitychange',changed)
   window.addEventListener('pagehide',drop)
   window.addEventListener('pageshow',changed)
 }
 return {compact,videoPath,eject,residency,suit,stageWatch,get costume(){return costume},$,$$,low,auto,active,print,set,press,label,clamp,roll,animateIn,watch,seek,stamp,running,safePlay,stopSound,ownSound}
})()


;
(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),v=$('.footage video'),bar=$('#seek'),level=$('#level'),pp=$('#playPause'),surface=$('#movieButton'),time=$('#timeText'),modal=$('#launch'),frame=$('.sandbox')
const rm=matchMedia('(prefers-reduced-motion:reduce)')
const desc={bird:'轻点抛钩',ticking:'松爪预警',cabinetEnd:'全收集',combo:'船员套装',mix:'船只混搭',confirm:'确认购买',sold:'货款到账',home:'满载选择',two:'两倍签收',three:'三倍签收',five:'满载而归',clear:'订单完成',chart:'海图换港',play:'落箱与平衡',shark:'五倍夺宝',crab:'风车湾 · 夺箱',walrus:'极光港 · 夺箱',result:'订单完成',sink:'翻船结算',bill:'货栈交货单',roam:'自由远航',cabinet:'三港收藏室',look:'小满换装'}
let automatic=!rm.matches,inSight=false,driver='',opener,wasPlaying=false,session=0,where=0,cameFrom=0
const {videoPath,eject,residency,active}=VoyageUI
const cue=surface.querySelector('.reelCue')
let saved=0,resumeAt=null,serial=0,blocked=false,requested=false,loadingTimer=0,stallTimer=0,attempted=false
function prompt(key=''){
 clearTimeout(loadingTimer);clearTimeout(stallTimer);loadingTimer=stallTimer=0
 const words={wait:'加载中…',tap:'轻点播放',retry:'点按重试'}
 if(key)surface.dataset.cue=key
 else delete surface.dataset.cue
 cue.hidden=!key
 cue.textContent=words[key]||''
 icon()
}
function pending(){
 if(!visible()||!automatic||blocked||loadingTimer||surface.dataset.cue==='wait')return
 loadingTimer=setTimeout(()=>{
   loadingTimer=0
   if(!visible()||!automatic||blocked||v.readyState>=3&&!v.paused)return
   prompt('wait')
   stallTimer=setTimeout(()=>{
      if(visible()&&automatic&&(v.paused||v.readyState<3))prompt('retry')
   },8500)
 },450)
}
function visible(){return inSight&&active()}
function attach(){
 if(v.hasAttribute('src')&&!v.error)return
 if(v.error)eject(v)
 v.autoplay=false;v.preload='auto'
 if(resumeAt===null&&saved>.01)resumeAt=saved
 v.src=videoPath('voyage')
}
function seekTo(t){
 saved=t;resumeAt=t
 if(v.readyState>=1){
   v.currentTime=Math.max(0,Math.min(t,v.duration||t))
   resumeAt=null
 }
}
function stop(){
 serial++;requested=false;v.autoplay=false
 if(!v.paused)v.pause()
 prompt(blocked||rm.matches&&!automatic&&!attempted?'tap':'')
}
function play(user=false){
 if(!visible()||!automatic||blocked&&!user)return
 if(user){
   attempted=true;blocked=false;requested=false
   if(surface.dataset.cue==='retry'){
     saved=v.currentTime||saved
     eject(v)
   }
   prompt()
 }
 attach()
 if(!v.paused&&v.readyState>=3){prompt();return}
 if(requested&&!user)return
 const run=++serial
 requested=true
 pending()
 // Keep play inside the original tap. Waiting for metadata loses user activation.
 const rejected=error=>{
  if(run!==serial)return
  requested=false
  if(!visible()||!automatic||!v.paused)return
  blocked=true
  prompt(error?.name==='NotAllowedError'||error?.name==='AbortError'?'tap':'retry')
 }
 try{
  const task=v.play()
  task?.then(()=>{if(run===serial)requested=false},rejected)
 }catch(e){rejected(e)}
}
function check(){
 if(!visible()){stop();return}
 if(!automatic){
   if(saved>0&&!v.hasAttribute('src'))attach()
   stop();return
 }
 if(blocked){prompt(v.error?'retry':'tap');return}
 play()
}
function icon(){
 const off=v.paused||blocked||surface.dataset.cue==='retry'
 let name=surface.dataset.cue==='retry'?'重新加载实玩剪辑':off?'播放实玩剪辑':'暂停实玩剪辑'
 for(let el of [surface,pp])el.setAttribute('aria-label',name)
 pp.classList.toggle('waited',off)
 level.classList.toggle('off',v.muted);level.setAttribute('aria-label',v.muted?'打开声音':'静音')
}
rm.addEventListener?.('change',ev=>{
 if(ev.matches){automatic=false;attempted=false;blocked=false;stop()}
 else if(!attempted){automatic=true;check()}
})
if(!automatic)stop()
function update(){
 const t=resumeAt??v.currentTime,d=v.duration||41.767
 time.textContent='00:'+('0'+Math.floor(t)).slice(-2)
 bar.value=Math.round(t*1000);bar.max=Math.round(d*1000)
 bar.style.setProperty('--load',(t*100/d)+'%')
 bar.setAttribute('aria-valuetext',Math.floor(t)+' 秒')
 const clips=all('[data-clip]');let idx=0
 clips.forEach((c,i)=>{if(t>=Number(c.dataset.clip))idx=i})
 clips.forEach((c,i)=>c.setAttribute('aria-pressed',String(idx===i)))
}
function movie(){
 if(!v.paused&&!blocked&&surface.dataset.cue!=='retry'){attempted=true;automatic=false;stop();return}
 automatic=true;play(true)
}
surface.onclick=pp.onclick=movie
level.onclick=()=>{v.muted=!v.muted;if(!v.muted&&(v.paused||blocked)){automatic=true;play(true)}icon()}
v.addEventListener('play',icon)
v.addEventListener('pause',()=>{
 icon()
 if(automatic&&!blocked&&!requested&&visible()&&v.hasAttribute('src')&&!v.ended&&v.paused)prompt('tap')
})
v.addEventListener('volumechange',icon)
v.addEventListener('loadedmetadata',()=>{if(resumeAt!==null)seekTo(resumeAt);update()})
v.addEventListener('playing',()=>{
 if(!active()||!automatic||!inSight&&scrollY>innerHeight){stop();return}
 requested=false;blocked=false;prompt()
})
v.addEventListener('waiting',pending)
v.addEventListener('stalled',pending)
v.addEventListener('error',()=>{
 if(!v.hasAttribute('src'))return
 requested=false;blocked=true;prompt('retry')
})
v.addEventListener('timeupdate',()=>{
 if(!v.hasAttribute('src')||resumeAt!==null)return
 if(v.readyState>=2&&v.currentTime>0&&!v.paused&&surface.dataset.cue)prompt()
 saved=v.currentTime;update()
})
bar.addEventListener('input',()=>{const t=+bar.value/1000;attach();seekTo(t);update()})
all('[data-clip]').forEach(el=>el.onclick=()=>{
 automatic=true;attach();seekTo(+el.dataset.clip);play(true);update()
})
VoyageUI.stageWatch(v,(inside,starting)=>{inSight=inside;if(!starting)check()},.1,{intro:true})
document.addEventListener('case-resume',check)
document.addEventListener('quietAll',stop)
residency(v,()=>{
 if(!v.hasAttribute('src'))return
 if(resumeAt===null&&v.readyState>=1)saved=v.currentTime
 stop();eject(v)
},()=>{if(visible())check()})
function spawn(){document.dispatchEvent(new Event("quietAll"));
 let token=++session
 const waiting=$('#buffer')
 waiting.hidden=false;waiting.textContent='小满准备出航…'
 frame.querySelector('iframe')?.remove()
 let box=document.createElement('iframe')
 box.title='再装一箱！· '+desc[driver]
 box.setAttribute('allow','autoplay')
 box.src='./trial/index.html'+(driver==='combo'?'?fit='+VoyageUI.costume:'')+'#'+driver
 // The game signals its first painted frame. A slow 'load' alone is not a frame.
 box.onload=()=>{if(session!==token)return;setTimeout(()=>{
    if(session!==token||!modal.open||box.classList.contains('ready'))return
    waiting.textContent='正在加载 · 可点右上角重来'
    HarborZoom.waiting(modal)
 },6300)}
 frame.querySelector('.aperture').appendChild(box)
}
function open(el){
 opener=el;driver=el.dataset.play||el.dataset.peek;wasPlaying=!v.paused;where=window.scrollY;cameFrom=window.innerWidth
 v.pause();document.documentElement.classList.add('docked')
 $('#nowAt').textContent=desc[driver]
 HarborZoom.begin(modal,el,frame)
 spawn()
}
function leave(e){if(!modal.open)return
 HarborZoom.leave(modal,()=>{
 ++session;frame.querySelector('iframe')?.remove();modal.close()
 document.documentElement.classList.remove('docked')
 opener?.focus({preventScroll:true})
 if(Math.abs(cameFrom-window.innerWidth)<30)window.scrollTo({top:where,behavior:'instant'})
 else opener?.scrollIntoView({block:'center',behavior:'instant'})
 if(wasPlaying&&inSight&&automatic&&!document.hidden)play()
 },opener,e?.type==='pagehide')
}
all('[data-play],[data-peek]').forEach(el=>el.addEventListener('click',()=>open(el)))
$('#again').onclick=()=>{if(modal.dataset.phase!=='closing')spawn()};$('#exit').onclick=leave
modal.addEventListener('cancel',e=>{e.preventDefault();leave()})
modal.onclick=e=>{if(e.target===modal)leave()}
window.addEventListener('message',e=>{
 const box=frame.querySelector('iframe')
 if(!box||e.source!==box.contentWindow)return
 if(e.data==='harbour-exit')leave()
 if(e.data==='harbour-painted'&&modal.open&&modal.dataset.phase!=='closing'){
    $('#buffer').hidden=true
    box.classList.add('ready')
    HarborZoom.ready(modal)
 }
})
window.addEventListener('pagehide',leave)
icon();update()
})()

;
(()=>{
 const {$,$$,roll,animateIn,set,press,label}=VoyageUI
 const rack=$('.atlasShell'),focus=$('.focusArt'),entries=$$('.specimen',rack),fluid=$('.variantTools'),name=$('.itemTitle'),leaves=$$('[data-shelf]',rack),thumbs=$$('[data-spread]',rack),allPics=new Map([...rack.querySelectorAll('img')].map(img=>[img.dataset.pic,img.src]))
 let group='icons',held=null
 focus.decoding='sync'
 const init=new Map
 const pop=()=>roll(focus,[{opacity:.5,scale:.83},{opacity:1,scale:1.055,offset:.65},{scale:1}],430)
 const inspect=$('[data-inspect]',rack),stage=$('.hudStage',rack),pin=$('.anchorMark',stage),panel=$('.referenceScreen',stage),ref=$('.island',panel)
 const path=$('path',stage),terminal=$('circle',stage)
 const atlas=$('.specTray',rack)
 let full=false,locateRaf=0
 function lead(){
    if(locateRaf||full||group!=='hud')return
    locateRaf=requestAnimationFrame(()=>{
     locateRaf=0
     const a=pin.getBoundingClientRect(),b=stage.getBoundingClientRect()
     if(!b.width||!a.width)return
     const c=$('.drawing',rack).getBoundingClientRect()
     const x=a.right-b.left,y=a.top+a.height/2-b.top,v=c.top+c.height*.5-b.top
     const factor=ref.src.includes('widget')?.91:.697
     const imageWidth=Math.min(c.width,c.height*2.214),u=c.left-b.left+c.width*.5-imageWidth*factor*.5-8
     const turn=Math.min(u-8,Math.max(panel.offsetWidth+6,x+3))
     const stem=Math.max(7,(u-turn)*.35)
     path.setAttribute('d','M'+x+' '+y+'H'+turn+'C'+(turn+stem)+' '+y+' '+(u-stem)+' '+v+' '+u+' '+v)
     terminal.setAttribute('cx',u)
     terminal.setAttribute('cy',v)
    })
 }
 if(window.ResizeObserver)new ResizeObserver(lead).observe(atlas)
 else addEventListener('resize',lead)
 function highlight(id){
   const feed=/enter/.test(id),ring=/ring/.test(id),keel=/incline/.test(id)
   const [x,y,w,h]=ring?[78.1,16.3,31.7,6.7]:keel?[50,86.6,80,11.1]:[50,feed?81.6:73.6,49,feed?10.6:9.94]
   pin.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
   ref.src='./art/where-'+id+'.webp'
   panel.style.aspectRatio=feed?'390 / 761':'390 / 844'
   roll(pin,[{scale:1.26,opacity:.28},{scale:.984,opacity:1,offset:.63},{scale:1}],410)
   lead()
 }
 function detail(on){
   full=on;press(inspect,on);atlas.classList.toggle('partOnly',on)
   set($('span',inspect),on?'查看位置':'放大原件');label(inspect,on?'查看游戏中的位置':'放大控件原件')
   if(!full)requestAnimationFrame(lead)
 }
 $('.drawing',atlas).addEventListener('transitionend',lead)
 const toggle=()=>{detail(!full)}
 inspect.onclick=toggle
 $('.drawing',atlas).onclick=()=>{if(group==='hud')toggle()}
 rack.addEventListener('keydown',e=>{if(group==='hud'&&full&&e.key==='Escape')detail(false)})
 function picture(id){
   focus.src=allPics.get(id)
   focus.dataset.pic=id
   if(group==='hud')highlight(id)
 }
 const inkStrip=$('.letterInks',rack)
 let pressedInk=-1,sampleSeq=0
 function typesetter(inks){
   const dots=inks.split(',')
   const hex=document.createElement('button')
   hex.type='button';hex.className='inkCode'
   function paint(i){
     pressedInk=i
     inkStrip.querySelectorAll('.inkSpot').forEach((p,j)=>press(p,i===j))
     set(hex,i===-1?'':dots[i].toUpperCase());hex.hidden=i===-1
     if(i!==-1)label(hex,'收起色值 '+hex.textContent)
   }
   inkStrip.replaceChildren()
   dots.forEach((code,i)=>{
     const p=document.createElement('button')
     p.style.setProperty('--pigment',code);p.type='button';p.className='inkSpot';label(p,code.toUpperCase())
     p.onclick=()=>paint(pressedInk===i?-1:i)
     inkStrip.append(p)
   })
   hex.onclick=()=>paint(-1);inkStrip.append(hex);paint(pressedInk)
 }
 function layIn(list){
   const seq=sampleSeq
   const sheets=list.slice(0,2).map((id,i)=>{
     const im=new Image();im.src=allPics.get(id);im.alt='';im.className='inkCast'
     im.setAttribute('aria-hidden','true')
     return im
   })
   Promise.all([...sheets,focus].map(el=>el.decode().catch(()=>null))).then(()=>{
     if(seq!==sampleSeq||!VoyageUI.auto()||!VoyageUI.active())return
     if(focus.getBoundingClientRect().bottom<0||focus.getBoundingClientRect().top>innerHeight)return
     const dst=focus.parentElement
     dst.prepend(...sheets)
     // Cut one clean pass across the original plates, revealing the highlight ink last.
     function lay(el,delay){
       const move=el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:489,delay,fill:'backwards',easing:'cubic-bezier(.25,.53,.21,1)'})
       return move
     }
     lay(sheets[1],126)
     const reveal=lay(focus,342)
     focus.inkMotion=reveal
     const clear=()=>sheets.forEach(im=>im.remove())
     reveal.onfinish=clear;reveal.oncancel=clear
   })
 }
 function resetInks(){
    sampleSeq++
    focus.inkMotion?.cancel()
    $$('.inkCast',rack).forEach(sheet=>sheet.remove())
    delete rack.dataset.tone
 }
 function choose(b,entrance=true){
   resetInks()
   let {label:tag,illustration:id,versions,keys,origin}=b.dataset
   entries.forEach(s=>press(s,s===b));init.set(group,b);held=b
   picture(id)
   focus.style.width='';focus.alt=tag;set(name,tag)
   if(group==='type'){
     focus.ride?.cancel()
     typesetter(b.dataset.ink)
   }else if(entrance)pop()
   fluid.replaceChildren()
   if(versions){
     const list=versions.split(','),ks=keys.split(',')
     const select=i=>{
       picture(list[i]);set(name,tag)
       if(group==='type')rack.dataset.tone=i
       $$('.ver',fluid).forEach((k,j)=>press(k,i===j))
     }
     ks.forEach((s,i)=>{
       const v=document.createElement('button')
       v.className='ver';v.textContent=s
       v.onclick=()=>{resetInks();select(i);roll(focus,[{scale:.95},{scale:1}],190)}
       fluid.append(v)
     })
     select(id.startsWith('title')?list.length-1:Math.max(0,list.indexOf(id)))
     if(group==='type')layIn(list)
   }else if(origin){
     const v=document.createElement('span')
     v.className='originLine';v.textContent=origin;fluid.append(v)
   }else if(group==='type'){
     const v=document.createElement('span')
     v.className='originLine'
     v.textContent=id==='title0'||id==='title3'||id==='title2'?'航次签收':id==='title4'||id==='title5'?'失利':'夺宝奖励'
     fluid.append(v)
   }else{
     for(let n of [40,72,120,'原图']){
       let o=document.createElement('button')
       o.textContent=typeof n==='number'?n+' px':n
       o.dataset.size=n;press(o,n==='原图')
       o.onclick=()=>{
        $$('[data-size]',fluid).forEach(s=>press(s,s===o))
        if(typeof n==='number')focus.style.width=n+'px'
        else focus.style.width=''
       }
       fluid.append(o)
     }
   }
 }
 function unfold(i){
   group=i;rack.dataset.leaf=group;detail(false)
   $('.mapSheet').scrollLeft=0
   leaves.forEach(s=>press(s,s.dataset.shelf===i))
   thumbs.forEach(p=>{
    p.hidden=p.dataset.spread!==i
    if(!p.hidden){choose(init.get(i)||$('.specimen',p));animateIn(p)}
   })
 }
 leaves.forEach(b=>b.onclick=()=>unfold(b.dataset.shelf))
 entries.forEach(b=>{
    b.onclick=()=>{choose(b)}
    b.onkeydown=e=>{
      const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:group==='icons'?4:group==='keeps'?3:2,ArrowUp:group==='icons'?-4:group==='keeps'?-3:-2}[e.key]
      if(!delta)return
      e.preventDefault()
      let a=$$('.specimen',b.parentNode),c=a[(a.indexOf(b)+delta+a.length)%a.length]
      c.focus({preventScroll:true});choose(c)
    }
 })
 choose(entries[0],false)
})()


;
(()=>{
'use strict'
const {$,$$,set,low,print,active,auto,press,label,clamp,watch,roll,seek,stamp,running,stopSound,ownSound}=VoyageUI
const env={"jabAir":[23,22,18,5],"rakeAir":[15,18,18,17,6],"liftAir":[21,27,24,22,21,7],"nosePop":[29,25,19,15,11,9,7,3,0],"slashSnap":[29,27,28,29,30,25,21,14,5,0],"uppercut":[42,42,42,31,34,31,35,29,30,19,25,19,20,16,5,0],"drawBreath":[25,19,18,16,14,12,11,11,13,13,15,16,18,18,19,20,10,3,0],"hiss":[10,19,17,17,19,19,22,21,21,20,17,14,12,12,11,9,8,6,5,5,4,2,2,1,1,0,0,0,0,0],"waveCrack":[44,41,38,34,41,38,27,26,23,25,20,22,18,17,15,16,14,12,11,9,7,6,6,5,3,3,2,2,2,1,1,1,1,1,0,0],"retreat":[17,35,32,31,24,22,19,16,13,11,9,7,6,4,4,15,21,18,16,16,17,16,12,11,10,9,8,6,5,4,4,3,2,1,1,0,0,0],"lockIn":[28,37,34,30,27,21,18,17,12,10,10,6,7,5,4,4,3,3,3,2,2,1,1,1,1,1,1,0,1,0,0],"tick":[46,31,14,6,3,1,0,0],"bob":[9,64,48,44,37,41,30,34,26,26,21,19,21,23,21,14,10,9,8,8,11,8,6,6,4,3,2,2,3,4,3,1,1,0,0,0],"sharkBite":[37,36,28,27,32,29,22,19,18,15,12,11,10,9,10,6,7,8,11,9,5,2,2,1,1,0,0],"ropeSnap":[22,30,29,24,18,15,15,12,11,7,7,6,5,3,2,2,1,1,1,1,0,0,0,0,0,0,0],"sharkDive":[35,44,38,34,28,31,31,26,29,27,27,25,22,21,20,19,19,16,18,16,14,12,13,12,11,8,7,7,6,5,5,4,2,2,1,5,6,3,2,1,1,0,0,0,0,0,0],"slack":[8,13,12,18,19,23,25,24,26,32,27,31,27,28,25,23,22,25,17,11,7,3,0],"latch":[46,32,24,13,13,11,11,14,13,15,15,18,15,19,14,18,15,17,15,15,16,14,12,13,10,18,10,6,4,3,1,0]}
let request=null,wave=null
function getCore(){
 if(window.HarborCore)return Promise.resolve(window.HarborCore)
 if(request)return request
 return request=new Promise((ok,no)=>{
   const js=document.createElement('script')
   js.onload=()=>ok(window.HarborCore);js.onerror=()=>{request=null;js.remove();no('motion')}
   js.src='./motion/game.js?mobile=2';document.head.append(js)
 })
}
VoyageUI.motionCore=getCore
const millis=t=>Math.round(t*1000/120)
const timeline=(node)=>{
 const kind=node.dataset.exhibit,duel=kind==='punch',sel=s=>$(s,node),all=s=>$$(s,node),op=id=>sel('[data-do="'+id+'"]')
 let core,runner,gone,loading=null,ready=false,fps=0,watching=false,delayed=0,pause=true,stamped=-1,runningFrame=0,speed=1,sounding=false,mode=duel?'strike':'auto',speedMemo=1
 const panel=sel('.handset'),screen=sel('canvas'),companion=sel('.lensKey canvas'),list=sel('.scrubber'),ops=sel('.transport'),toggle=op('pause'),ear=op('sound'),act=op('act'),mine=op('mine'),banner=sel('.inlay'),title=sel('.inlay span'),card=sel('.endResult'),phrase=sel('[data-phrase]'),aim=sel('.aimPad'),note=sel('[data-help]'),note0=note.textContent,mix=sel('.mixer'),vibe=op('vibe')
 let generation=0,prewarm=0
 if(VoyageUI.compact){
   screen.width=585;screen.height=1266
   if(companion){companion.width=702;companion.height=317}
 }
 const hands=all('[data-hit]'),face=all('[data-aim]'),lock=all('[data-mode]')
 const falls=all('[data-fall]'),delays=[14,42,118,184]
 let fallStart=-1,lossMode=false,listenUntil=136,lastGradient=null,autoStop=0
 function lossLayout(v){
   if(!duel)return
   lossMode=v
   const top=sel('.castKeys'),bottom=sel('.lostKeys')
   top.hidden=v;bottom.hidden=!v
   const name=v?'试听夺箱':'试听三连击'
   label(op('sample'),name);set($('span',op('sample')),name)
   if(v)set(note,'从失手开始计时 · 点鲨鱼看动作')
 }
 const canBuzz=typeof navigator.vibrate==='function'
 if(vibe&&canBuzz)vibe.hidden=false
 let live=false,holding=false,done=false,trained=false,audition=false,recorded=null,trace=[],rpath=[],data=[],sounds=[],inputs=[],contacts=[],stops=[],haptics=[],hot=[],gradient=[],rec=null
 let point=0,duration=0,clicking=false,percent=0,aiming=false,lastBeat=0,current=0,start=0,then=0,played=false,leased=false,video=false,mutate=0,rewinding=false,feedback=0
 let currentKey=null,lastPointer=null,retry=0,silent=false,dragging=false,sticky=false,pauseMark=-1,atEnd=false
 const credit=dt=>Math.max(0,dt)/120
 const signal=(track,t,id)=>{
   if(!silent){
     if(track==='audio'&&sounding)core.hear(id)
     if(track==='motor'&&live&&canBuzz&&$('#punch [data-do=vibe]')?.getAttribute('aria-pressed')==='true'&&active())try{navigator.vibrate?.(id==='launch'?28:id==='lift'||id==='growl'?23:15)}catch{}
   }
   if(live||rewinding){
    if(track==='audio'){
      sounds.push([t,id])
      if(['nosePop','slashSnap','uppercut'].includes(id)){
        const n=['nosePop','slashSnap','uppercut'].indexOf(id)
        contacts.push([t,[7,10,13][n]])
      }
      if(id==='hiss')contacts.push([t,0])
    }else haptics.push([t,id])
   }
 }
 const sample=(p,n,action='pointerdown')=>[p,action,...runner.dots()[n]]
 function example(id){
    if(id==='mine')return recorded?.path||[]
    if(!duel)return id==='auto'?[]:[sample(117,3),sample(124,3,'pointerup')]
    let route=runner.dots(),out=[sample(33,0)]
    // One continuous stroke. Intermediate positions are delivered at the simulation rate.
    for(let i=1;i<=28;i+=1){
      let seg=i>14?1:0,t=(i-14*seg)/14,a=route[seg],b=route[seg+1]
      out.push([33+i,'pointermove',a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
    }
    out.push(sample(63,2,'pointerup'))
    if(id!=='miss')out.push(sample(186,3),sample(193,3,'pointerup'))
    return out
 }
 function prime(){inputs=[];sounds=[];contacts=[];haptics=[];hot=[];gradient=[];stops=[];data=[];feedback=0}
 function pulse(t,type,x,y){
   const sub=runner.state()
   runner.strike(type,x,y)
   const fin=runner.state()
   if(!rewinding&&!live)return
   if(duel){
    if(fin.touches>sub.touches){
      for(let j=sub.touches;j<fin.touches;j++)inputs.push([t,j])
    }else if(fin.phase==='roar'&&sub.phase==='focus')inputs.push([t,3])
   }else if(type==='pointerdown')inputs.push([t,0])
 }
 function inputAt(t){while(point<rpath.length&&rpath[point][0]===t){pulse(...rpath[point]);point++}}
 function reset(){runner.reset();point=0;if(!live)inputAt(0)}
 function derive(id){
   prime();silent=true;rewinding=true;runner.reset();rpath=example(id);reset()
   let prev='',k=0,endScan,tail=-1,last='';duration=duel?1080:718
   for(let t=0;t<=duration;t++){
     if(t){runner.step();inputAt(t)}
     const st=runner.state()
     if(duel){
       if(st.phase==='lost'&&tail===-1){tail=t;stops.push(t)}
       if(st.ready&&prev!=='lit')stops.push(t)
       prev=st.ready?'lit':st.phase
       if(st.phase==='tug'||st.phase==='win'){duration=t;break}
     }else{
       const shade=st.phase!=='aim'?'empty':st.hot?'hot':st.remain<=1?'alarm':'normal'
       if(shade!==last){gradient.push([t,shade]);last=shade}
       if(st.hot)hot.push([t,st.remain])
       if(st.phase!=='aim'&&endScan===undefined){endScan=t;stops.push(t)}
       if(st.contact&&tail===-1){tail=t;stops.push(t)}
       if(st.done||tail>=0&&t-tail>=76){duration=t-1;break}
     }
   }
   rewinding=false;silent=false
   if(duel){
    const hit=contacts.map(c=>c[0])
    data=hit.slice()
    fallStart=tail;lossLayout(tail>=0)
   }else{
    if(id==='auto'){lastGradient=gradient.map(v=>v.slice());autoStop=duration}
    const best=(min,max)=>hot.find(x=>x[0]>=min&&x[0]<=max)?.[0]
    data=[8,(best(115,130)??best(33,55)??32),328,369]
   }
   if(id==='mine'&&recorded)duration=recorded.len
   reset();drawTrack()
 }
 const pos=(n,d=duration)=>clamp(n/d)*100+'%'
 const waveParts=()=>{let bins=[]
   for(const [t,s] of sounds){
    let profile=env[s];if(!profile)continue
    for(let j=0;j<profile.length;j++){
      const b=Math.floor((t+2*j)/Math.max(2,duration/234))
      bins[b]=Math.max(bins[b]||0,profile[j])
    }
   }
   return bins.map((v,i)=>[i*Math.max(2,duration/234),v]).filter(s=>s&&s[1]>0&&s[0]<duration)
 }
 const clips=(name,a,fn=()=>'',b=()=>'',part=0)=>{
    let lane=sel('[data-lane="'+name+'"]');if(!lane)return
    lane.innerHTML=a.filter(s=>s[0]<=duration).map((p,i)=>'<i data-t="'+p[0]+'" style="--x:'+pos(p[0])+';'+fn(p,i)+'" class="'+b(p,i)+'"></i>').join('')
 }
 function drawTrack(){
  if(duel){
   clips('tap',inputs)
   clips('hit',contacts.filter(d=>d[1]),p=>'--wide:'+pos(p[1]))
   clips('syllable',waveParts(),p=>'--amp:'+Math.min(98,8+Math.sqrt(p[1])*11)+'%')
   clips('touch',haptics)
  }else{
   clips('loading',gradient,(p,i)=>'--wide:'+pos((gradient[i+1]?.[0]??duration)-p[0]),p=>p[1])
  }
  current=0;stamped=-1
  const allPts=all('[data-t]').sort((a,b)=>+a.dataset.t-Number(b.dataset.t))
  currentKey=allPts
  for(let el of allPts)el.classList.remove('struck')
 }
 function adjust(){
   if(!live||!duel)return
   let key=inputs.length*100000+contacts.length*1000+sounds.length*20+haptics.length
   if(feedback!==key){feedback=key;drawTrack()}
 }
 function showMark(t){
   if(!currentKey)return
   let c=0
   while(current<currentKey.length&&+currentKey[current].dataset.t<=t)currentKey[current++].classList.add('struck')
   while(current>0&&+currentKey[current-1].dataset.t>t)currentKey[--current].classList.remove('struck')
 }
 function clearKeys(){if(core&&sounding)core.silence();if(wave){wave.pause();wave=null}}
 function unlock(){if(sounding&&core)core.unlock()}
 function audio(changed){
   sounding=!!changed;press(ear,sounding);label(ear,sounding?'关闭声音':'打开声音')
   if(sounding){stopSound(node);core?.unlock()}else{core?.silence()}
 }
 ownSound(node,()=>{if(sounding){audio(false)}if(audition)stopAudition()})
 const setmode=m=>lock.forEach(btn=>press(btn,btn.dataset.mode===m))
 function speedTo(s){
  speed=s;all('[data-rate]').forEach(btn=>press(btn,Number(btn.dataset.rate)===s))
 }
 function badge(on,txt=''){
  if(on)set(title,txt)
  banner.classList.toggle('active',on)
 }
 function info(on,txt=''){
  if(on)set($('span',card),txt)
  card.classList.toggle('active',on)
 }
 function paint(){
   if(!ready)return
   adjust();runner.paint()
   const st=runner.state(),t=st.tick
   seek(list,t,duration)
   list.setAttribute('aria-valuetext',credit(t).toFixed(2)+' 秒')
   stamp(sel('output'),credit(t),live?0:credit(duration))
   showMark(t);running(toggle,!pause&&watching)
   let tag='',at=-1,dot=-1
   if(duel){
    at=st.lost?-1:st.phase==='roar'?3:st.landed-1
    const focus=st.phase==='focus'
    if(st.phase==='trail')tag=st.landed?'第 '+st.landed+' 击':'一笔划过三个点'
    else if(st.lost)tag=st.phase==='win'?'保住三倍':st.age<.18?'逼近':st.age<.43?'扑咬':st.age<.90?'咬住金箱':st.age<1.49?'绳索断开':'潜入海底'
    else if(st.phase==='roar')tag=st.age<.315?'蓄力':st.age<.91?'哈气特写':'击退鲨鱼'
    else if(focus)tag=st.ready?'点按哈气':st.landed<3?'连续命中':'收势 · 蓄力'
    else tag='金箱收回'
    if(st.frozen)tag=['直拳','横扫','上挑'][at]+' · 顿帧 '+[58,83,108][at]+' ms'
    set(phrase,tag)
    if(lossMode)falls.forEach((b,i)=>press(b,st.lost&&i===(st.phase==='win'?3:st.age<.18?0:st.age<.9?1:st.age<1.49?2:3)))
    if(live&&st.lost&&fallStart<0)fallStart=t-Math.round(st.age*120)
    if(live&&!st.lost){
      if(st.phase==='trail')dot=st.index
      if(st.ready)dot=3
    }
    hands.forEach((b,i)=>{
      let lit=live?dot===i:at===i;press(b,lit)
      const num=live?Math.max(0,dot):i
      label(b,(live?'执行':'查看')+['直拳','横扫','上挑','哈气'][i])
    })
    if(st.frozen&&lastBeat!==st.landed){
     lastBeat=st.landed;let e=hands[at]?.querySelector('img')
     if(e)roll(e,[{translate:'0 0'},{translate:at===2?'0 -8%':'6% -2%',offset:.22,scale:1.11},{translate:'0 0'}],270)
    }else if(t<12)lastBeat=0
    if(dot>=0){
     const [x,y]=runner.dots()[dot];aim.style.left=x*100+'%';aim.style.top=y*100+'%'
    }
    badge(live,holding?'从 1 开始划':st.lost?'金箱被抢':st.phase==='roar'?'哈气！':st.ready?'点哈气！':st.phase==='trail'?'按顺序划过':'等绿灯')
   }else{
    at=st.phase!=='aim'?-1:(st.remain<=1?2:0)+(st.hot?1:0)
    face.forEach((key,i)=>press(key,i===at))
    let text=st.phase==='aim'?(Math.ceil(st.remain*10-1e-6)/10).toFixed(1)+' s':st.phase==='drop'?(st.free?'自动松爪':'手动放下'):st.grade==='normal'?'平稳落箱':st.grade==='perfect'?'正中落点':st.grade==='wave'?'连击':'已落箱'
    const pane=sel('.unstack'),expanded=pane.dataset.open==='true'
    if(at>=0)currentFace=at
    peek(st,pane)
    if(expanded||pane.dataset.glance==='true'){
      if(st.phase==='aim'){
        if(VoyageUI.compact)for(const layer of layers){
          if(layer.width!==526){layer.width=526;layer.height=238}
        }
        runner.parts(layers)
        stackInfo(currentFace,st)
      }
      if(expanded)text=['摆动','对准','预警','预警＋对准'][currentFace]+(currentFace>=2?' '+(Math.ceil(st.remain*10-1e-6)/10).toFixed(1)+' s':'')
    }
    set(sel('[data-face]'),text)
    op('key').disabled=st.phase!=='aim'
    set(sel('.aimHint span'),st.phase==='aim'?(st.hot?'对准了，轻点放箱':st.remain<=1?'即将松爪，轻点放箱':'在这里也能放箱'):st.free?'到时自动松开':'已放下')
    badge(live,st.phase==='aim'?(st.hot?'现在放箱！':'找准绿勾'):'已落箱')
   }
   aim.classList.toggle('on',dot>=0)
   if(live)info(false)
 }
 function halt(flag=true){
   pause=true;if(runningFrame)cancelAnimationFrame(runningFrame);runningFrame=0;then=0
   running(toggle,false);if(flag)clearKeys()
 }
 function canRun(){return watching&&active()&&!print()&&!gone}
 function run(){
   if(!ready||!canRun()||pause||holding||runningFrame)return
   then=0;runningFrame=requestAnimationFrame(loop)
 }
 function advanceTo(t,mute=false){
   t=clamp(Math.floor(t),0,duration)
   silent=mute
   if(t<runner.tick){reset();lastBeat=0}
   while(runner.tick<t){runner.step();if(!live)inputAt(runner.tick)}
   silent=false
 }
 function loop(now){
  runningFrame=0
  if(!canRun()||pause||holding)return
  let dt=then?Math.min(93,now-then):0;then=now
  if(delayed){
   delayed-=dt
   if(delayed<=0){delayed=0;percent=0;reset();info(false)}
  }else{
   percent=Math.min(duration,percent+dt*speed*.12)
   if(Math.floor(percent)!==runner.tick||!dt){
    advanceTo(percent);paint()
   }
   if(audition&&percent>=listenUntil){endSample();return}
   if(live){
    const state=runner.state()
    if(!duel&&state.contact&&pauseMark<0)pauseMark=state.tick
    if(duel&&(state.phase==='tug'||state.phase==='win')||!duel&&(state.done||pauseMark>=0&&state.tick-pauseMark>=73)||runner.tick>=duration){
       finishTake(state);return
    }
   }else if(percent>=duration){
    if(audition){endSample();return}
    if(trained||!auto()||mode==='mine'){
      atEnd=true;halt(false);return
    }
    delayed=690
   }
  }
  if(!pause&&!holding)runningFrame=requestAnimationFrame(loop)
 }
 function startRun(){
   if(!duel&&sel('.unstack').dataset.open==='true')setOpen(false)
   pause=false;unlock();if(percent>=duration&&!live){reset();percent=0;atEnd=false}
   run()
 }
 function still(t){
   if(!ready||live)return
   halt();delayed=0;percent=clamp(Math.floor(t),0,duration);advanceTo(percent,true);paint()
 }
 function unlive(){
   live=false;holding=false;lastPointer=null;node.removeAttribute('data-live')
   if(runner)runner.off()
   for(let el of [list,toggle,op('skip'),...all('[data-rate]')])el.disabled=false
   set($('span',act),duel?'亲自反击':'亲自放箱')
   set(note,note0);mine.hidden=!recorded
   badge(false);aim.classList.remove('on')
 }
 function select(which,play=true){
   if(!ready)return
   halt();unlive();info(false);stopAudition()
   mode=which;setmode(which);mine.classList.toggle('on',which==='mine')
   speedTo(speedMemo);node.dataset.playback=which
   derive(which);percent=0;delayed=0;lastBeat=0
   if(which==='miss'&&fallStart>0){percent=fallStart-27;advanceTo(percent,true)}
   paint()
   if(which==='mine')set(note,'上一次操作 · 可慢放或拖动')
   if(play)startRun()
 }
 let currentFace=2
 let glimpsed=false,glanceVisible=false,introEnd=0
 const finishPeek=()=>{
   if(duel)return
   clearTimeout(introEnd)
   const pane=sel('.unstack')
   pane.removeAttribute('data-glance')
   if(VoyageUI.compact)releaseLayers()
 }
 function peek(st,pane){
   if(glimpsed||!glanceVisible||!auto()||!active()||!ready||live||trained||pane.dataset.open==='true'||st.phase!=='aim'||st.remain<1.5)return
   glimpsed=true
   pane.dataset.glance='true'
   introEnd=setTimeout(finishPeek,1540)
   rollOpen()
 }
 function rollOpen(){
   VoyageUI.roll(op('split'),[{scale:1},{scale:1.062,offset:.36},{scale:1}],632)
 }
 if(!duel){
   const pane=sel('.unstack')
   const manual=ev=>{
     glimpsed=true
     if(!ev.target.closest('[data-do=split]'))finishPeek()
   }
   // A pan that starts over this chapter is not a request to skip the cutaway.
   node.addEventListener('click',e=>{if(e.target.closest('button,input,canvas'))manual(e)},true)
   node.addEventListener('input',manual,true)
   document.addEventListener('quietAll',finishPeek)
   low.addEventListener?.('change',finishPeek)
   VoyageUI.stageWatch(pane,yes=>{
     glanceVisible=yes
     if(!yes){finishPeek();if(!trained)glimpsed=false;return}
     ensure().then(ok=>{
        if(!ok||!auto()||!active()||glimpsed||!glanceVisible||trained||live)return
        const state=runner.state()
        const panelRect=panel.getBoundingClientRect()
        if(!watching&&(panelRect.bottom<=0||panelRect.top>=innerHeight)&&(state.phase!=='aim'||state.remain<1.5))select('auto',true)
        paint()
     })
   },.03,{cue:true})
 }
 const layers=all('[data-plane]')
 let layerTimer=0
 function releaseLayers(){
   clearTimeout(layerTimer)
   layerTimer=setTimeout(()=>{
     const pane=sel('.unstack')
     if(pane?.dataset.open==='true'||pane?.dataset.glance)return
     for(const layer of layers)if(layer.width>1)layer.width=layer.height=1
   },590)
 }
 if(VoyageUI.compact)for(const layer of layers)layer.width=layer.height=1
 function stackInfo(i,st){
   const p=sel('.unstack'),urgent=i>=2,green=i%2===1
   p.dataset.layerState=i
   const captions=['底托',green?'对准键面':'常态键面',urgent?'预警红环':'计时环',urgent?'秒数与文字':'图标与文字',green?(urgent?'双重提示光':'对准光效'):'预警光效']
   all('.dimension b').forEach((n,j)=>set(n,captions[j]))
   const box=sel('.stackRig')
   box.setAttribute('aria-label',captions.slice(0,i===0?4:5).join('、'))
 }
 function setOpen(force=false){
   if(duel)return
   let box=sel('.unstack'),on=force
   finishPeek();box.dataset.open=on
   sel('.stackRig').setAttribute('aria-hidden',String(!on))
   op('split').setAttribute('aria-expanded',String(on))
   press(op('split'),on)
   set($('span',op('split')),on?'合起来':'拆开看')
   label(op('split'),on?'合起来':'拆开看');op('key').tabIndex=on?-1:0
   if(ready)paint()
 }
 function startTake(t=0){
   halt();unlive();stopAudition();info(false);setOpen(false)
   if(!duel&&t>0){if(runner.tick!==t||runner.state().phase!=='aim')t=0}
   if(duel||!t)runner.reset()
   node.dataset.playback='live';node.setAttribute('data-live','')
   lossLayout(false);fallStart=-1
   trace=[];prime();live=true;holding=duel;chosen();lastBeat=0;pauseMark=-1;delayed=0;speedTo(1)
   duration=duel?1030:(autoStop||685);percent=t;drawTrack()
   if(!duel){gradient=(lastGradient||[]).map(v=>v.slice());drawTrack()}
   setmode('');set(note,duel?'划 1、2、3，再点哈气':'轻点游戏画面或放大按钮')
   mine.hidden=true;set($('span',act),duel?'重新挑战':'重新吊起')
   for(let el of [list,toggle,op('skip'),...all('[data-rate]')])el.disabled=true
   paint()
   if(!duel)startRun()
 }
 function finishTake(state){
   halt(false)
   let verdict=duel?state.lost||state.phase==='win'?'金箱被抢':'反击成功':state.free?'超时松爪':state.grade==='wave'||state.grade==='perfect'?'正中落点':state.grade==='saved'?'救生圈接住了':state.grade==='normal'?'平稳落箱':state.grade==='unsafe'?'落点偏了':'货物落水'
   recorded={path:trace.map(row=>row.slice()),len:state.tick}
   unlive();mode='mine';node.dataset.playback=mode
   duration=state.tick;percent=duration;mine.hidden=false
   if(!duel){gradient=gradient.filter(([t])=>t<(inputs[0]?.[0]??376));gradient.push([inputs[0]?.[0]??376,'empty'])}
   if(duel&&fallStart>=0)lossLayout(true)
   drawTrack();paint();info(true,verdict)
   set(note,'刚才的操作已记录，可慢放回看')
   set($('span',act),'再试一次');speedTo(speedMemo)
   // Replay consumes the recorded path only after the player chooses a control.
   rpath=recorded.path;point=rpath.length
   if(duel)data=contacts.map(c=>c[0])
 }
 function chosen(){trained=true}
 function poke(type,x,y){
   if(!ready||!live)return
   const t=runner.tick,old=runner.state()
   let line=[t,type,x,y]
   trace.push(line);pulse(...line)
   let cur=runner.state()
   if(holding&&(cur.touches>0||!duel)){holding=false;startRun()}
   if(holding&&type==='pointerup')trace=[]
   if(type!=='pointermove'||cur.touches!==old.touches)paint()
 }
 function pressDot(i){
   if(!live)return
   const pos=runner.dots()[i]
   poke('pointerdown',...pos);poke('pointerup',...pos)
 }
 function stopAudition(){
   audition=false
   op('sample')?.setAttribute('aria-pressed','false')
 }
 function endSample(){halt(false);stopAudition();speedTo(speedMemo)}
 function change(){
   trained=true
   if(audition){stopAudition();speedTo(speedMemo)}
   info(false)
 }
 async function ensure(){
  if(ready)return true
  if(loading)return loading
  const ticket=++generation
  loading=(async()=>{
    try{
      core=await getCore()
      if(ticket!==generation)return false
      await core.ready(kind)
      if(ticket!==generation)return false
      if(runner){
        // The simulator holds the exact timeline, including an unfinished take.
        ready=true;paint();housekeeping()
      }else{
        runner=core.make(kind,screen,companion,signal)
        ready=true
        select(mode,false);node.setAttribute('data-loaded','')
        if(auto()&&!trained)startRun()
        else if(!trained&&print())still(duel?76:328)
      }
      return true
    }catch(e){
      if(ticket!==generation)return false
      ready=false;set(note,'载入失败，点按重试');console.error('Motion / '+kind,e);loading=null;return false
    }
  })()
  return loading
 }


 const withCore=fn=>function(ev){
   if(ready)fn(ev)
   else ensure().then(ok=>{if(ok)fn(ev)})
 }
 function enablePress(el,fn){
   for(let type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,e=>{
     if(!ready||e.isPrimary===false||e.button>0)return
     if(type==='lostpointercapture'&&lastPointer!==e.pointerId)return
     if(type==='pointerdown'){
       if(lastPointer!==null)return
       if(el===screen&&!live)return
       if(el===op('key')&&!live){
         if(runner.state().phase!=='aim')return
         startTake(runner.tick)
       }
       unlock();lastPointer=e.pointerId
       try{el.setPointerCapture(lastPointer)}catch{}
     }else if(lastPointer!==e.pointerId)return
     if(!live)return
     if(type==='pointermove'&&!(e.buttons&1)&&e.pointerType==='mouse')return
     e.preventDefault()
     const b=el.getBoundingClientRect(),xy=fn?fn(e):[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]
     poke(type==='lostpointercapture'?'pointercancel':type,...xy)
     if(type==='pointerup'||type==='pointercancel'||type==='lostpointercapture')lastPointer=null
   })
 }
 enablePress(screen,duel?null:()=>runner.dots()[3])
 screen.addEventListener('click',e=>{
   if(!ready||live||node.hasAttribute('data-live'))return
   if(duel){
    let b=screen.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height
    if(Math.hypot((x-.254)*390,(y-.749)*844)<48&&runner.state().phase==='trail'){
      startTake();pressDot(0);return
    }
   }
   toggle.click()
 })
 screen.addEventListener('keydown',e=>{
  if(!['1','2','3','Enter',' ','h','H'].includes(e.key)||!ready||e.repeat)return
  e.preventDefault();if(!live)startTake()
  const n=duel&&'123'.includes(e.key)?Number(e.key)-1:3;pressDot(n)
 })
 act.onclick=withCore(()=>{
   unlock();startTake()
   const target=panel.getBoundingClientRect()
   if(target.top<4||target.bottom>innerHeight-5)(matchMedia('(max-width:760px)').matches?panel:sel('.insetGame')).scrollIntoView({block:'center',behavior:'instant'})
 })
 mine.onclick=withCore(()=>{if(recorded){change();select('mine')}})
 lock.forEach(b=>b.onclick=withCore(()=>{change();select(b.dataset.mode)}))
 ear.onclick=withCore(()=>{
   audio(!sounding);chosen()
   if(sounding&&pause&&!live&&!print())startRun()
 })
 if(vibe&&canBuzz){
    vibe.onclick=()=>{let on=vibe.getAttribute('aria-pressed')!=='true';press(vibe,on);label(vibe,on?'关闭触感':'开启触感');try{navigator.vibrate(on?23:0)}catch{}}
 }
 function fresh(){
   if(mode==='mine'&&recorded&&node.dataset.playback==='mine'&&trained&&pause&&runner.tick===duration){
     select('mine',false)
   }
 }
 toggle.onclick=withCore(()=>{change();if(live)return
   if(pause){fresh();startRun()}else halt()
 })
 op('replay').onclick=withCore(()=>{change();if(live)select(duel?'strike':'auto');else select(mode)})
 op('skip').onclick=withCore(()=>{if(!live){change();if(runner.tick>=duration)fresh();still(runner.tick>=duration?0:runner.tick+2)}})
 all('[data-rate]').forEach(el=>el.onclick=withCore(()=>{
   if(live)return;change()
   const n=Number(el.dataset.rate);speedMemo=n;speedTo(n)
   if(pause){fresh();startRun()}
 }))
 list.addEventListener('pointerdown',()=>{if(!live){if(!duel)setOpen(false);change();halt()}})
 list.addEventListener('input',withCore(()=>{if(!live){if(!duel&&sel('.unstack').dataset.open==='true')setOpen(false);change();still(+list.value)}}))
 hands.forEach((el,i)=>el.onclick=withCore(()=>{
    if(live){pressDot(i);return}
    change()
    if(lossMode||!data[i])select('strike',false)
    const t=data[i]+(i===3?20:2)
    still(t)
    if(sounding)core.hear(['nosePop','slashSnap','uppercut','hiss'][i])
    roll($('img',el),[{scale:.96},{scale:1.065,offset:.35},{scale:1.02}],300)
 }))
 if(duel){
   falls.forEach((b,i)=>b.onclick=withCore(()=>{
      change();if(fallStart<0)select('miss',false)
      still(fallStart+delays[i]);if(sounding)core.hear(['bob','sharkBite','ropeSnap','sharkDive'][i]);roll($('img',b),[{scale:.87},{scale:1.1,offset:.52},{scale:1}],305)
   }))
   op('sample').onclick=withCore(()=>{
    if(audition){endSample();return}
    change();audio(true);select(lossMode?'miss':'strike',false)
    audition=true;press(op('sample'),true);speedTo(1)
    listenUntil=lossMode?Math.min(duration,fallStart+221):136
    still(lossMode?fallStart-2:32);pause=false;run()
   })
 }else{
   enablePress(op('key'),()=>runner.dots()[3])
   op('key').onclick=e=>{if(e.detail===0&&ready){if(!live)startTake(runner.tick);pressDot(3)}}
   op('split').onclick=withCore(()=>{
    const on=sel('.unstack').dataset.open!=='true'
    if(live)select('auto',false)
    if(on){leased=!pause;change();halt()
       if(runner.state().phase!=='aim'){if(mode!=='auto')select('auto',false);still(data[2])}
    }
    setOpen(on)
    if(!on&&leased)startRun()
   })
   face.forEach((el,i)=>el.onclick=withCore(()=>{
    change();leased=false
    if(live||mode!=='auto')select('auto',false)
    still(data[i])
    if(sel('.unstack').dataset.open==='true'){
       for(let el of layers)roll(el,[{opacity:.48,translate:'0 4%'},{opacity:1,translate:'0 0'}],215)
    }
   }))
 }
 function housekeeping(){
   if(!canRun()){
     if(runningFrame)cancelAnimationFrame(runningFrame);runningFrame=0;then=0
     if(ready){
       if(lastPointer!==null){poke('pointercancel',0,0);lastPointer=null}
       runner.off();if(sounding)core.silence();running(toggle,false)
     }
   }else if(ready&&!pause)run()
 }
 watch(node,near=>{
   clearTimeout(prewarm)
   if(near)prewarm=setTimeout(ensure,90)
 },0,'760px 0px')
 VoyageUI.residency(node,()=>{
   clearTimeout(prewarm);generation++
   if(runningFrame)cancelAnimationFrame(runningFrame)
   runningFrame=then=0
   if(ready)runner.off()
   ready=false;loading=null
   core?.release(kind)
 },()=>{if(watching||glanceVisible)ensure()},580,1.23)
 VoyageUI.stageWatch(panel,(on,starting)=>{watching=on
 if(starting){pause=true;trained=true;return}
 if(on){
   ensure().then(housekeeping)
 }else{
   housekeeping()
 }},.06)
 document.addEventListener('quietAll',()=>{gone=true;housekeeping()})
 document.addEventListener('case-resume',()=>{
    gone=false
    if(watching&&!ready)ensure().then(housekeeping)
    else housekeeping()
 })
 low.addEventListener?.('change',()=>{if(!auto()&&!live)halt()})
 if(!duel)node.addEventListener('click',e=>{if(sel('.unstack').dataset.open==='true'&&!e.target.closest('.unstack,.scales')&&!live){setOpen(false)}})
 node.addEventListener('cancel-frame',()=>{if(ready&&!live)halt()})
}
$$('[data-exhibit]').forEach(timeline)
})()


;
// Reproject the actual 60 Hz camera path into the inset film. Same frame number as the scrubber.
(()=>{
 const {$,$$,set,press,label,roll,active,auto,clamp}=VoyageUI
 const frames={"fold":[],"wharf":[[105,516,789],[107,517,787],[113,518,781],[122,520,772],[133,522,760],[148,524,745],[164,527,728],[182,531,709],[202,534,688],[223,538,666],[245,542,644],[267,546,620],[290,550,597],[312,554,574],[334,558,551],[354,562,529],[374,565,509],[392,569,490],[408,572,473],[422,574,459],[433,576,447],[441,578,439],[446,579,434],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,579,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,578,433],[447,577,433],[447,577,433],[447,577,433],[447,577,433],[447,577,433],[446,577,432],[445,577,432],[444,576,431],[442,576,430],[440,575,428],[437,574,426],[434,573,424],[431,571,421],[428,570,418],[424,568,414],[420,567,411],[416,565,407],[412,563,403],[407,561,398],[402,559,394],[398,557,389],[392,555,384],[387,552,379],[382,550,374],[376,548,369],[371,546,364],[365,543,359],[359,541,353],[353,538,348],[348,536,343],[342,534,338],[336,532,332],[330,529,327],[324,527,322],[318,525,318],[312,523,313],[307,521,308],[301,519,304],[295,517,300],[290,516,296],[284,514,293],[279,513,291],[273,512,288],[268,511,287],[262,511,286],[257,510,286],[252,510,286],[247,511,287],[242,511,289],[237,512,291],[233,513,294],[229,514,297],[225,515,300],[223,516,303],[220,517,307],[219,518,311],[217,520,315],[216,521,319],[214,523,323],[213,524,328],[211,526,333],[210,527,338],[208,529,343],[207,531,348],[205,533,353],[203,534,359],[201,536,365],[200,538,370],[198,540,376],[196,542,382],[194,544,389],[193,547,395],[191,549,401],[189,551,408],[187,553,415],[185,555,421],[183,558,428],[181,560,435],[179,562,442],[177,565,449],[175,567,456],[173,570,464],[171,572,471],[169,575,478],[167,577,486],[165,580,493],[163,582,501],[161,585,509],[159,587,516],[157,590,524],[155,592,531],[153,595,539],[151,597,547],[149,600,555],[148,603,562],[146,605,570],[144,608,578],[142,610,586],[140,613,593],[138,615,601],[136,618,609],[134,620,617],[132,623,624],[130,626,632],[129,628,639],[127,630,647],[125,633,654],[123,635,662],[122,638,669],[120,640,677],[118,643,684],[117,645,691],[115,647,698],[114,649,705],[112,652,712],[111,654,719],[109,656,726],[108,658,732],[106,660,739],[105,662,745],[104,664,751],[102,666,758],[101,668,764],[100,670,770],[99,672,775],[98,674,781],[97,676,787],[96,677,792],[95,679,797],[94,681,802],[93,682,807],[93,684,812],[92,685,816],[91,686,821],[91,688,825],[90,689,829],[90,690,833],[90,691,836],[91,692,839],[92,693,843],[93,694,846],[95,695,848],[96,696,851],[98,696,853],[101,697,855],[103,697,857],[106,698,859],[109,698,860],[112,698,861],[115,698,862],[119,699,862],[122,699,863],[126,699,863],[130,698,863],[135,698,862],[139,698,861],[144,697,859],[149,696,856],[154,695,853],[160,694,850],[165,693,846],[171,691,842],[179,690,837],[187,688,831],[195,686,826],[205,684,819],[216,682,813],[227,679,806],[240,677,799],[253,675,791],[266,672,783],[280,669,774],[295,667,766],[311,664,757],[327,661,747],[343,658,738],[360,655,728],[377,651,718],[395,648,707],[413,645,697],[431,641,686],[450,638,675],[469,634,664],[488,631,653],[508,627,641],[528,624,630],[548,620,618],[569,616,606],[590,612,594],[611,609,582],[633,605,570],[655,601,558],[677,597,546],[699,594,534],[721,590,522],[744,586,510],[766,582,498],[789,579,486],[811,575,474],[834,571,462],[857,567,450],[879,564,438],[901,560,426],[924,557,415],[946,553,403],[967,550,392],[989,546,381],[1011,543,370],[1032,540,360],[1053,536,349],[1073,533,339],[1093,530,329],[1113,527,319],[1132,524,310],[1151,522,300],[1170,519,291],[1188,516,283],[1205,514,275],[1222,511,267],[1238,509,259],[1254,507,252],[1269,505,245],[1283,503,239],[1296,501,233],[1309,499,227],[1321,498,222],[1333,497,217],[1343,495,213],[1353,494,209],[1361,493,206],[1369,493,203],[1376,492,201],[1382,492,200],[1387,491,198],[1391,491,198],[1394,491,198],[1396,491,198],[1397,491,198],[1397,492,198],[1397,492,198],[-176,479,166],[-176,479,166],[-175,479,166],[-174,480,167],[-173,480,167],[-171,480,168],[-168,481,169],[-165,482,171],[-162,482,172],[-159,483,174],[-155,484,175],[-151,485,177],[-146,486,179],[-141,487,181],[-136,488,184],[-130,489,186],[-124,490,189],[-118,491,192],[-112,492,194],[-105,494,197],[-98,495,201],[-91,496,204],[-84,498,207],[-76,499,211],[-68,501,214],[-60,502,218],[-52,504,221],[-43,506,225],[-35,507,229],[-26,509,233],[-17,511,237],[-8,512,241],[2,514,245],[11,516,249],[21,518,254],[30,520,258],[40,521,262],[50,523,267],[60,525,271],[70,527,276],[80,529,280],[90,531,285],[100,533,289],[110,534,294],[121,536,298],[131,538,303],[141,540,308],[151,542,312],[162,544,317],[172,546,321],[182,548,326],[192,549,330],[202,551,335],[212,553,339],[222,555,344],[232,557,348],[242,558,352],[251,560,357],[261,562,361],[270,564,365],[280,565,369],[289,567,374],[298,569,378],[307,570,382],[315,572,385],[324,573,389],[332,575,393],[341,576,397],[349,578,400],[356,579,404],[364,581,407],[372,582,410],[379,583,414],[386,584,417],[392,586,420],[399,587,423],[405,588,426],[411,589,428],[417,590,431],[422,591,433],[428,592,436],[433,593,438],[437,593,440],[442,594,442],[446,595,444],[449,596,445],[453,596,447],[456,597,448],[459,597,450],[462,598,451],[464,598,452],[466,598,453],[468,599,454],[469,599,454],[470,599,455],[471,599,455],[472,599,455],[472,599,455],[472,599,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456],[472,-1,456]],"cabinet":[[300,699,610],[300,699,610],[300,699,610],[300,700,610],[298,702,613],[294,706,618],[289,712,625],[282,720,634],[274,729,645],[265,739,657],[254,751,672],[243,764,687],[231,778,704],[217,793,722],[203,809,741],[189,826,760],[174,843,781],[159,860,801],[143,878,823],[127,896,844],[112,914,865],[96,932,887],[80,950,908],[65,967,929],[50,984,949],[35,1001,969],[22,1017,988],[8,1032,1006],[-4,1046,1022],[-15,1059,1038],[-26,1071,1052],[-35,1081,1065],[-43,1090,1076],[-50,1098,1085],[-55,1104,1092],[-59,1108,1097],[-61,1110,1099],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1111,1100],[-61,1110,1099],[-59,1108,1097],[-55,1104,1092],[-50,1098,1085],[-44,1091,1076],[-36,1082,1066],[-27,1072,1054],[-17,1060,1040],[-6,1048,1025],[6,1034,1008],[19,1019,991],[33,1004,973],[47,988,954],[61,971,934],[76,954,913],[92,937,893],[107,919,872],[123,901,850],[138,884,829],[154,866,808],[169,849,788],[184,832,768],[198,816,748],[212,800,729],[225,785,711],[238,770,694],[249,757,678],[260,745,664],[270,734,651],[278,724,639],[285,716,629],[291,709,621],[296,704,615],[299,701,611],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,700,610],[298,701,613],[294,703,618],[289,707,625],[282,711,634],[274,717,645],[265,723,657],[254,730,672],[243,738,687],[231,746,704],[217,755,722],[203,765,741],[189,774,760],[174,785,781],[159,795,801],[143,806,823],[127,816,844],[112,827,865],[96,838,887],[80,848,908],[65,859,929],[50,869,949],[35,879,969],[22,888,988],[8,897,1006],[-4,905,1022],[-15,913,1038],[-26,920,1052],[-35,926,1065],[-43,932,1076],[-50,936,1085],[-55,940,1092],[-59,942,1097],[-61,944,1099],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1100],[-61,944,1099],[-59,942,1097],[-55,940,1092],[-50,937,1085],[-44,932,1076],[-36,927,1066],[-27,921,1054],[-17,914,1040],[-6,906,1025],[6,898,1008],[19,890,991],[33,880,973],[47,871,954],[61,861,934],[76,851,913],[92,840,893],[107,830,872],[123,819,850],[138,809,829],[154,799,808],[169,788,788],[184,778,768],[198,768,748],[212,759,729],[225,750,711],[238,742,694],[249,734,678],[260,726,664],[270,720,651],[278,714,639],[285,709,629],[291,705,621],[296,702,615],[299,700,611],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[300,699,610],[298,700,613],[294,701,618],[289,702,625],[282,703,634],[274,705,645],[265,708,657],[254,710,672],[243,713,687],[231,716,704],[217,719,722],[203,722,741],[189,725,760],[174,729,781],[159,732,801],[143,736,823],[127,740,844],[112,743,865],[96,747,887],[80,751,908],[65,754,929],[50,758,949],[35,761,969],[22,764,988],[8,768,1006],[-4,770,1022],[-15,773,1038],[-26,776,1052],[-35,778,1065],[-43,780,1076],[-50,781,1085],[-55,782,1092],[-59,783,1097],[-61,784,1099],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1100],[-61,784,1099],[-60,784,1099],[-60,784,1098],[-59,783,1097],[-58,783,1096],[-57,783,1094],[-55,783,1092],[-54,782,1090],[-52,782,1088],[-50,782,1085],[-48,781,1082],[-46,781,1079],[-44,780,1076],[-41,780,1072],[-39,779,1069],[-36,779,1065],[-33,778,1061],[-30,777,1056],[-27,777,1052],[-24,776,1047],[-20,775,1042],[-17,775,1037],[-13,774,1032],[-9,773,1027],[-5,772,1021],[-1,771,1016],[3,770,1010],[7,770,1004],[11,769,998],[16,768,992],[20,767,985],[25,766,979],[29,765,972],[34,764,966],[39,763,959],[43,762,952],[48,761,945],[53,760,939],[58,759,932],[63,758,924],[68,757,917],[73,756,910],[79,755,903],[84,754,896],[89,752,888],[94,751,881],[99,750,873],[105,749,866],[110,748,859],[115,747,851],[120,746,844],[126,745,836],[131,744,829],[136,743,821],[141,742,814],[147,740,807],[152,739,799],[157,738,792],[162,737,785],[167,736,777],[172,735,770],[177,734,763],[182,733,756],[187,732,749],[192,731,742],[197,730,736],[202,729,729],[206,728,722],[211,727,716],[216,726,709],[220,725,703],[225,724,697],[229,723,691],[233,722,685],[237,722,679],[241,721,673],[245,720,668],[249,719,662],[253,718,657],[256,718,652],[260,717,647],[263,716,642],[266,715,638],[269,715,634],[272,714,629],[275,714,625],[278,713,622],[280,713,618],[282,712,615],[285,712,612],[287,711,609],[289,711,606],[290,710,604],[292,710,602],[293,710,600],[294,710,598],[295,709,597],[296,709,595],[297,709,595],[297,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594],[298,709,594]]}, beats={"fold":[[14,"合云",475],[73,"展图",375],[163,"航行",641],[312,"散云",300]],"wharf":[[104,"拉远",446],[210,"近景",468],[277,"出画",450],[352,"进港",436]],"cabinet":[[65,"推近",535],[197,"入柜",359],[434,"拉远",510],[494,"全收集",111]]}
 VoyageUI.framing=(kind,i)=>Math.round(frames[kind][clamp(i,0,frames[kind].length-1)][2]/10)
 VoyageUI.viewfinder=(stage,kind,pauseAt,clock)=>{
   const dock=kind==='wharf',film=$('.scenicFilm',stage),target=$(dock?'[data-play=home]':'[data-play=cabinetEnd]',stage)
   const guide=$('.lensLink',stage),parent=target.parentNode,scrub=$('.miniTrack input',stage),steps=beats[kind],all=frames[kind]
   const plate=document.createElement('aside'),ruler=document.createElement('span')
   const name=dock?'船身':'柜体'
   plate.className='cameraPad';plate.id='director-'+kind;plate.hidden=true
   plate.setAttribute('aria-label',name+'与画幅比例')
   ruler.className='trackWidth';ruler.hidden=true;ruler.setAttribute('aria-hidden','true')
   const lo=Math.min(...all.map(v=>v[2])),hi=Math.max(...all.map(v=>v[2]))
   const value=k=>90-80*(all[k][2]-lo)/(hi-lo)
   const plot=all.map((s,i)=>(i?'L':'M')+(i*500/(all.length-1)).toFixed(2)+','+value(i).toFixed(2)).join(' ')
   plate.innerHTML='<div class="filmLog"><header><span>'+name+' / 画宽</span><b></b></header>'+
      '<div class="stripChart"><svg viewBox="0 0 500 100" preserveAspectRatio="none"><path d="'+plot+'"/></svg><i></i>'+
      '<input type="range" aria-label="拖动查看'+name+'占比" min="0" max="'+(all.length-1)+'" step="1" value="0"></div>'+
      '<div class="proofStrip">'+steps.map(([f,txt])=>'<button type="button" data-grab="'+f+'" aria-label="定格在'+txt+'，第'+f+'帧">'+
      '<img loading="lazy" alt="" draggable="false" src="./film/'+kind+'-'+f+'.jpg"><span>'+txt+'<small>'+(f/60).toFixed(2)+' s</small></span></button>').join('')+'</div></div>'
   parent.append(plate);film.append(ruler)
   const mini=$('input',plate),meter=$('.stripChart',plate),pct=$('header b',plate),snaps=$$('button',plate)
   let opened=false,previous=-1,last=-1,token=0
   const align=()=>{
     if(!opened)return
     const a=parent.getBoundingClientRect(),b=$('.frame',target).getBoundingClientRect()
     plate.style.cssText='left:'+(b.left-a.left)+'px;top:'+(b.top-a.top)+'px;width:'+b.width+'px;height:'+b.height+'px'
   }
   function paint(t){
     if(!opened)return
     const f=clamp(Math.round(60*t),0,all.length-1)
     if(previous===f)return
     previous=f
     const [x,y,w]=all[f],p=VoyageUI.framing(kind,f)
     const l=clamp(x,41,959),r=clamp(x+w,41,959)
     ruler.hidden=y<0||r-l<94
     ruler.style.cssText='left:'+l/10+'%;top:'+clamp(y/10,9,87)+'%;width:'+(r-l)/10+'%'
     ruler.classList.toggle('edgeL',x<41)
     ruler.classList.toggle('edgeR',x+w>959)
     set(pct,p+'%')
     mini.value=f
     mini.setAttribute('aria-valuetext',(f/60).toFixed(2)+' 秒，'+p+'%')
     meter.style.setProperty('--at',100*f/(all.length-1)+'%')
     meter.style.setProperty('--size',value(f)+'%')
     const at=steps.reduce((best,step,i)=>Math.abs(step[0]-f)<Math.abs(steps[best][0]-f)?i:best,0)
     if(at!==last){last=at;snaps.forEach((b,i)=>press(b,at===i))}
   }
   function show(on){
     if(opened===on)return
     opened=on
     let epoch=++token
     previous=-1
     const txt=on?'收起拆解':'运镜拆解'
     set($('span',guide),txt);label(guide,txt)
     guide.setAttribute('aria-expanded',String(on))
     target.inert=on
     target.classList.toggle('filmUnder',on)
     target.setAttribute('aria-hidden',String(on))
     const sign=dock?1:-1
     if(on){
       plate.hidden=false;plate.inert=false
       align();paint(clock())
       roll(plate,[{transform:'translateX('+sign*6+'%) perspective(840px) rotateY('+sign*21+'deg) scale(.95)',opacity:0},{transform:'none',opacity:1}],451)
       snaps.forEach((b,i)=>{roll(b,[{translate:'0 10%',opacity:.2},{translate:'0 0',opacity:1}],395+i*83)})
     }else{
       ruler.hidden=true;plate.inert=true
       const a=roll(plate,[{transform:'none',opacity:1},{transform:'translateX('+sign*5+'%) scale(.94)',opacity:0}],191)
       const done=()=>{if(epoch===token)plate.hidden=true}
       if(a)a.finished.then(done,done);else done()
       roll(target,[{scale:.97},{scale:1}],416)
     }
   }
   guide.onclick=()=>show(!opened)
   snaps.forEach(b=>b.onclick=()=>pauseAt(+b.dataset.grab/60))
   mini.oninput=()=>pauseAt(+mini.value/60)
   stage.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&opened&&active()){
        show(false);guide.focus({preventScroll:true})
     }
   })
   if(window.ResizeObserver){
     const o=new ResizeObserver(align)
     o.observe(parent);o.observe(target)
   }else window.addEventListener('resize',align)
   return {paint}
 }
})()

;

(()=>{
'use strict'
const {$,$$,set,press,label,clamp,auto,active,low,print,animateIn,watch,seek,stamp,running,stopSound,ownSound,safePlay}=VoyageUI
const curves={"fold":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,5,8,10,13,15,18,20,23,25,28,30,32,35,37,39,42,44,46,48,51,53,55,57,59,61,63,65,67,69,71,72,74,76,77,79,81,82,84,85,87,88,89,91,92,93,94,95,96,97,98,99,99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,99,98,96,94,92,90,87,84,81,77,74,70,66,62,58,54,50,45,41,37,33,29,25,22,18,15,11,9,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"wharf":[343,342,340,336,330,324,316,308,299,290,280,270,259,249,239,230,221,213,206,199,194,191,189,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,187,187,186,185,184,183,182,180,179,177,175,173,171,169,167,165,163,160,158,156,154,151,149,147,144,142,140,138,136,134,132,130,129,127,126,125,125,124,124,124,125,125,126,128,129,130,132,133,135,137,139,141,143,145,147,149,151,154,156,158,161,164,166,169,172,174,177,180,183,186,189,192,195,198,202,205,208,211,214,218,221,224,228,231,234,238,241,244,248,251,255,258,261,265,268,271,275,278,281,284,288,291,294,297,300,303,306,309,312,315,318,321,324,327,329,332,335,337,339,342,344,346,349,351,353,355,357,358,360,362,363,365,366,368,369,370,371,372,373,373,374,374,375,375,375,375,375,375,374,373,372,371,369,368,366,364,361,359,356,353,350,347,344,340,337,333,329,325,321,316,312,307,303,298,293,289,284,279,274,269,263,258,253,248,243,237,232,227,222,216,211,206,201,195,190,185,180,175,170,166,161,156,152,147,143,139,135,131,127,123,119,116,113,109,107,104,101,99,96,94,93,91,90,88,87,87,86,86,86,86,86,86,86,72,72,72,72,73,73,74,74,75,75,76,77,78,79,80,81,82,83,85,86,87,89,90,91,93,95,96,98,100,101,103,105,107,108,110,112,114,116,118,120,122,124,126,128,130,132,134,136,138,140,142,144,146,147,149,151,153,155,157,159,161,162,164,166,168,169,171,172,174,175,177,178,180,181,182,184,185,186,187,188,189,190,191,192,193,194,194,195,195,196,196,197,197,197,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198],"cabinet":[265,265,265,265,266,269,272,276,280,286,292,299,306,314,322,330,339,348,358,367,376,385,395,404,413,421,429,437,444,451,457,463,467,471,474,477,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,477,475,472,468,463,458,452,445,438,431,423,414,406,397,388,379,370,361,351,342,334,325,317,309,302,295,289,283,278,274,270,267,266,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,266,269,272,276,280,286,292,299,306,314,322,330,339,348,358,367,376,385,395,404,413,421,429,437,444,451,457,463,467,471,474,477,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,477,475,472,468,463,458,452,445,438,431,423,414,406,397,388,379,370,361,351,342,334,325,317,309,302,295,289,283,278,274,270,267,266,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,266,269,272,276,280,286,292,299,306,314,322,330,339,348,358,367,376,385,395,404,413,421,429,437,444,451,457,463,467,471,474,477,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,478,477,477,476,476,475,474,473,472,470,469,468,466,464,463,461,459,457,455,453,451,449,446,444,441,439,436,434,431,428,426,423,420,417,414,411,408,405,402,399,396,392,389,386,383,380,376,373,370,367,363,360,357,354,351,347,344,341,338,335,332,329,326,323,320,317,314,311,308,306,303,300,298,295,293,290,288,286,283,281,279,277,275,274,272,270,269,267,266,265,263,262,261,261,260,259,259,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258,258]}, keys={"fold":[[14,"合云",475],[73,"展图",375],[163,"航行",641],[312,"散云",300]],"wharf":[[104,"拉远",446],[210,"近景",468],[277,"出画",450],[352,"进港",436]],"cabinet":[[65,"推近",535],[197,"入柜",359],[434,"拉远",510],[494,"全收集",111]]}
const receipts={
 clear:['满舱出港',245,[[34,'落箱'],[76,'挂单'],[101,'逐星'],[140,'签收']]],
 five:['满载而归',369,[[50,'提箱'],[97,'聚光'],[148,'爆金币'],[271,'签收']]],
 three:['碧海奇珍',275,[[27,'拉满'],[60,'开箱'],[104,'珠光'],[186,'签收']]],
 two:['金箱签收',246,[[16,'拉满'],[48,'开箱'],[72,'落金'],[143,'签收']]],
 wet:['货船侧翻',342,[[48,'失衡'],[82,'掉货'],[124,'侧翻'],[210,'湿单']]]
}
const lensNames={fold:'海图展开',wharf:'船身 / 画宽',cabinet:'柜体 / 画宽'}
const names={gale:'迎风稳钩',gull:'海鸟空投',fish:'放箱赶鱼',streak:'连续正中'}
const namesList=Object.keys(names)
const openDialog=$('#clipView')
const hold=id=>auto()?'film/first-'+id+'.webp':'film/'+id+'.jpg'
function media(v,id,full=false){
 if(!v)return
 v.muted=true;v.setAttribute('disablepictureinpicture','')
 if(v.dataset.video!==id){
   if(v.getAttribute('poster')?.replace(/^\.\//,'')!==hold(id))v.poster=hold(id)
   v.dataset.video=id;v.preload='auto'
   v.src=VoyageUI.videoPath(id,full)
 }
}
function theatre(root){
 const mode=root.dataset.theatre, bill=mode==='bill',track=mode==='journey',modal=root===openDialog
 const sel=s=>$(s,root),all=s=>$$(s,root),op=n=>sel('[data-do="'+n+'"]')
 const scrub=sel('.scrubber'),clock=sel('[data-clock]'),pauseKey=op('pause'),ear=op('sound')
 const boards=all('.billboard'),screens=all('video'),modes=all('[data-coda]'),skips=all('[data-tier]'),slides=all('[data-berth-tab]'),timeline=sel('.mixer'),needle=sel('.needle')
 let id=bill?'five':modal?'gale':'fold',slot=1,treasure='five',rate=1,shown=false,manual=false,permitted=auto(),audible=false
 let film=null,meter=0,frame=0,pending=-1,clips=[],btns=[],path=null,mark=-1,cycle=0,loopTimer=0,loading=false,loaded=false
 const clouds=track?['.cloudNW','.cloudNE','.cloudSW'].map(s=>sel(s)):[]
 let extent=-1
 const nframes=()=>bill?receipts[id][1]:track?curves[id].length:136
 const fps=modal?48:60
 const allowed=()=>shown&&!document.hidden&&(modal?root.open:active())
 function sound(on){
   if(on)stopSound(root)
   audible=!!on
   press(ear,audible);label(ear,audible?'静音':'打开声音')
   if(film)film.muted=!audible
 }
 ownSound(root,()=>sound(false))
 function ui(){
   running(pauseKey,!!(permitted&&allowed()&&loaded))
 }
 function draw(f){
   const frames=nframes(),t=clamp(Math.round(f),0,frames-1)
   if(t===meter)return
   meter=t
   const position=t/(frames-1)
   seek(scrub,t,frames-1)
   stamp(clock,t/fps,frames/fps)
   if(track){
     const v=id==='fold'?curves[id][t]:VoyageUI.framing(id,t)
     set(sel('[data-percent]'),v+'%')
     const spread=auto()&&id==='fold'?v/100:0
     if(spread!==extent){
        extent=spread
        clouds[0].style.translate=(-8*spread)+'% '+(-4*spread)+'%'
        clouds[1].style.translate=(6*spread)+'% '+(-2.5*spread)+'%'
        clouds[2].style.translate='0% '+(-7*spread)+'%'
     }
     timeline.style.setProperty('--ordinate',path[t]+'%')
     sel('.traceLine').style.strokeDasharray=(100*position)+' 100'
   }
   if(!modal){
     let i=0
     clips.forEach(([f],k)=>{if(t>=f)i=k})
     if(mark!==i){mark=i;btns.forEach((el,n)=>press(el,n===mark))
       if(bill&&i===2&&auto())document.dispatchEvent(new CustomEvent('folio-settlement',{detail:id}))
     }
     scrub.setAttribute('aria-valuetext',(t/fps).toFixed(2)+' 秒，'+clips[i][1])
   }else scrub.setAttribute('aria-valuetext',(t/fps).toFixed(2)+' 秒')
 }
 function stopLoop(){cancelAnimationFrame(frame);frame=0;clearTimeout(loopTimer);loopTimer=0}
 function progress(){
   frame=0
   if(!film||!allowed()||!permitted||!loaded||film.paused)return
   if(pending===-1)draw(Math.floor(film.currentTime*fps+.0001))
   frame=requestAnimationFrame(progress)
 }
 function pause(){
   if(film)film.pause()
   stopLoop();ui()
 }
 function sync(){
   if(!allowed()||!permitted){
     pause()
     if(allowed()&&manual&&!loaded&&pending>=0)connect()
     return
   }
   if(!film)return
   if(!loaded){connect();return}
   if(film.ended||film.currentTime>=(nframes()-.51)/fps){film.currentTime=0;draw(0)}
   film.muted=!audible;film.playbackRate=rate
   if(film.paused){
     const phase=cycle
     film.play()?.catch(e=>{
      if(e.name!=='AbortError'&&phase===cycle&&film.paused){permitted=false;ui()}
     })
   }
   if(!frame)frame=requestAnimationFrame(progress)
   ui()
 }
 function connect(){
   if(!film||loaded||loading||!allowed()||(!manual&&!permitted))return
   // A fresh source is already at frame zero. Seeking it again in loadeddata
   // stalls decoding just as the first frame is uncovered. Keep explicit seeks.
   if(film.dataset.video!==id&&pending===0)pending=-1
   loading=true;media(film,id,modal)
   film.muted=!audible;film.playbackRate=rate
   if(film.readyState>=2)prepare(film)
   else if(permitted){
     const phase=cycle
     safePlay(film,()=>{if(phase===cycle&&allowed()){permitted=false;pause()}})
   }
 }
 function prepare(v){
   if(v!==film||v.dataset.video!==id||!loading)return
   loaded=true;loading=false
   if(modal){
     const stamp=cycle
     const complete=()=>{if(stamp===cycle&&film===v&&root.open)HarborZoom.ready(root)}
     if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(complete)
     else requestAnimationFrame(complete)
     // Paused playback and a single decoded frame need not request a second video frame.
     setTimeout(()=>{if(v.readyState>=2&&!v.seeking)complete()},360)
   }
   if(bill)boards[slot].classList.add('ready')
   if(track)sel('.rushes').classList.add('cutReady')
   v.playbackRate=rate;v.muted=!audible
   if(pending>=0){v.currentTime=(pending+.03)/fps;draw(pending);pending=-1}
   sync()
 }
 function attach(v){
   v.onloadeddata=()=>prepare(v)
   v.oncanplay=()=>prepare(v)
   v.onplaying=()=>{if(film!==v||!allowed()||!permitted)return v.pause();if(!frame)progress();ui()}
   v.onseeked=()=>{if(v===film&&loaded&&pending<0)draw(Math.floor(v.currentTime*fps+.0001))}
   v.onended=()=>{
     if(film!==v||!allowed())return
     draw(nframes()-1);stopLoop()
     if(permitted&&!low.matches&&!print())loopTimer=setTimeout(()=>{loopTimer=0;sync()},modal?400:1060)
     else{permitted=false;ui()}
   }
   v.onerror=()=>{
    if(v!==film||!v.dataset.video||v.dataset.video!==id||!v.getAttribute('src'))return
    loading=false;loaded=false;permitted=false;ui();clock.textContent='片段未载入'
    if(modal)HarborZoom.ready(root)
   }
 }
 function grab(f,resume=false){
   manual=true;permitted=resume;stopLoop()
   const t=clamp(Math.round(f),0,nframes()-1)
   draw(t)
   if(!loaded){pending=t;connect();ui();return}
   film.pause();film.currentTime=(t+.03)/fps
   if(resume)sync()
   else ui()
 }
 function toggle(){
   manual=true
   if(permitted&&loopTimer){clearTimeout(loopTimer);loopTimer=0;return grab(0,true)}
   if(permitted&&loaded&&film)return grab(Math.floor(film.currentTime*fps+.0001))
   permitted=!permitted
   if(permitted&&!loaded&&!loading)connect()
   sync()
 }
 function plot(){
   clips=keys[id];btns=all('[data-cards="'+id+'"] [data-peg]')
   set(sel('[data-lens]'),lensNames[id])
   const frames=curves[id],lo=Math.min(...frames),hi=Math.max(...frames)
   path=frames.map(n=>Math.round(100*(88-77*(n-lo)/Math.max(1,hi-lo)))/100)
   const curve=path.map((v,i)=>(i?'L':'M')+(1000*i/(frames.length-1)).toFixed(1)+' '+(1.2*v).toFixed(1)).join(' ')
   for(let i of ['.traceLine','.traceBack'])sel(i).setAttribute('d',curve)
   sel('.traceArea').setAttribute('d',curve+' L1000 120 H0 Z')
   sel('.traceLine').style.strokeDasharray='0 100'
 }
 function ticks(){
   clips=receipts[id][2]
   const cues=sel('.cueList')
   cues.replaceChildren();needle.replaceChildren()
   btns=clips.map(([f,title])=>{
     const b=document.createElement('button'),i=document.createElement('i')
     b.type='button';b.textContent=title;b.title='定格在 '+(f/fps).toFixed(2)+' s';b.dataset.frame=f
     b.onclick=()=>grab(f);cues.append(b);i.style.setProperty('--px',(100*f/(nframes()-1))+'%');needle.append(i)
     return b
   })
 }
 function select(k,user=true,rejoin=0){
   if(film){
     film.muted=true;pause()
     if(VoyageUI.compact&&bill&&film!==screens[k==='clear'?0:k==='wet'?2:1])VoyageUI.eject(film)
   }
   ++cycle
   if(user){manual=true;permitted=true}
   id=k;pending=0;meter=-1;mark=-1;loaded=false;loading=false
   if(bill){
    slot=id==='clear'?0:id==='wet'?2:1;root.dataset.slip=slot
    const i=boards[1]
    if(slot===1)treasure=id
    $('.billboardLabel b',i).textContent=receipts[treasure][0]
    const plate=$('img',i)
    if(user)plate.src=slot===1?hold(treasure):'./film/'+treasure+'.jpg';plate.alt=receipts[treasure][0]+'结算界面'
    boards.forEach((b,j)=>{
       b.toggleAttribute('data-active',slot===j);b.classList.remove('ready')
       const item=$('[data-roll]',b)
       label(item,(slot===j?'播放或暂停':'播放')+receipts[['clear',treasure,'wet'][j]][0])
    })
    skips.forEach(b=>press(b,b.dataset.tier===id));slides.forEach((b,i)=>press(b,i===slot))
    film=screens[slot];ticks()
   }else if(track){
    modes.forEach(b=>press(b,b.dataset.coda===id))
    all('[data-port]').forEach(b=>b.hidden=b.dataset.port!==id)
    all('[data-cards]').forEach(b=>b.hidden=b.dataset.cards!==id)
    sel('.rushes').classList.remove('cutReady')
    const cover=sel('.posterGlass img');if(user)cover.src=hold(id);cover.alt=modes.find(b=>b.dataset.coda===id).textContent
    if(user)animateIn(sel('[data-cards="'+id+'"]'))
    film=screens[0];plot()
   }else{
    film=screens[0];set(sel('#eventName'),names[id]);label(film,names[id]);film.poster=hold(id)
   }
   if(modal&&rejoin>0)pending=clamp(Math.floor(rejoin*fps),0,nframes()-1)
   draw(Math.max(0,pending));ui()
   if(allowed()&&!print())connect()
 }
 screens.forEach(attach)
 op('pause').onclick=toggle
 if(op('flip'))op('flip').onclick=toggle
 op('replay').onclick=()=>grab(0,true)
 if(op('skip'))op('skip').onclick=()=>grab((permitted&&loaded?Math.floor(film.currentTime*fps+.0001):meter)+1)
 op('sound').onclick=()=>{sound(!audible);if(audible&&(!permitted||film.paused)){manual=true;permitted=true;sync()}}
 all('[data-rate]').forEach(el=>el.onclick=()=>{
   rate=+el.dataset.rate;all('[data-rate]').forEach(b=>press(b,b===el));film.playbackRate=rate
 })
 scrub.oninput=()=>grab(+scrub.value)
 skips.forEach(el=>el.onclick=()=>select(el.dataset.tier))
 modes.forEach(el=>el.onclick=()=>select(el.dataset.coda))
 all('[data-peg]').forEach(el=>el.onclick=()=>grab(+el.dataset.peg))
 function focus(i){
    if(slot===i){toggle();return}
    select(['clear',treasure,'wet'][i])
 }
 all('[data-roll]').forEach((el,i)=>el.onclick=()=>focus(i))
 slides.forEach((el,i)=>el.onclick=()=>select(['clear',treasure,'wet'][i]))
 if(!modal){
   select(id,false)
   const anchor=sel(bill?'.boards':'.rushes .posterGlass')
   VoyageUI.residency(anchor,()=>{
     if(!film?.hasAttribute('src'))return
     if(loaded&&pending<0)pending=Math.max(0,meter)
     ++cycle;loading=false;loaded=false;pause()
     if(bill)boards[slot].classList.remove('ready')
     if(track)sel('.rushes').classList.remove('cutReady')
     screens.forEach(VoyageUI.eject)
   },()=>{if(shown)sync()})
   VoyageUI.stageWatch(anchor,(on,starting)=>{
     shown=on
     if(starting){permitted=false;return}
     if(!shown){if(audible)sound(false);pause();return}
     sync()
   },.17)
 }else{
   const shift=n=>{
     if(root.dataset.phase==='closing')return
     select(namesList[(namesList.indexOf(id)+n+namesList.length)%namesList.length])
     VoyageUI.roll(sel('.bigShort video'),[{opacity:.68},{opacity:1}],165)
   }
   op('previous').onclick=()=>shift(-1);op('next').onclick=()=>shift(1)
   let opener
   $$('[data-loop]').forEach(b=>b.addEventListener('click',()=>{
      opener=b;document.dispatchEvent(new Event('quietAll'));HarborZoom.begin(root,b,sel('.bigShort'));shown=true;select(b.dataset.loop,true,$('video',b)?.currentTime||0)
   }))
   const exit=e=>{if(root.open){shown=false;pause();sound(false)
     HarborZoom.leave(root,()=>{
       ++cycle;loading=false;loaded=false
       if(film)VoyageUI.eject(film)
       root.close();opener?.focus({preventScroll:true})
     },opener,e?.type==='pagehide')
   }}
   op('exit').onclick=exit
   root.addEventListener('cancel',e=>{e.preventDefault();exit()})
   root.onclick=e=>{if(e.target===root)exit()}
   root.addEventListener('keydown',e=>{
     if(e.target===scrub||e.ctrlKey||e.altKey||e.metaKey)return
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
   })
   window.addEventListener('pagehide',exit)
 }
 document.addEventListener('quietAll',()=>{sound(false);pause()})
 document.addEventListener('case-resume',sync)
 low.addEventListener?.('change',()=>{if(low.matches||!manual){permitted=auto();sync()}})
}
for(const n of $$('.shoal-films video')){
 let seen=false
 const update=()=>{if(!active()||!seen||!auto()||n.closest('[hidden]')){n.pause();return}
  media(n,n.dataset.src);safePlay(n)
 }
 VoyageUI.residency(n,()=>VoyageUI.eject(n),update)
 VoyageUI.stageWatch(n,on=>{seen=on;update()},.15,{manual:false})
 document.addEventListener('quietAll',()=>n.pause())
 document.addEventListener('case-resume',update)
 low.addEventListener?.('change',update)
}
$$('[data-theatre],#clipView').forEach(theatre)
})()


;
(()=>{
'use strict'
const {$,$$,clamp,active,auto,watch,press,low,print,safePlay,running,label,stamp,ownSound,stopSound,animateIn}=VoyageUI
const spans={wharf:457/60,cabinet:591/60,failure:255/60}
const positions={cabinet:[0,139,278],failure:[0,58,91,126,167]}

function createStage(root){
 const q=s=>$(s,root),all=s=>$$(s,root),op=id=>q('[data-do="'+id+'"]')
 const movies=all('video'),bar=q('.miniTrack input'),selector=all('[data-rival]'),rateButtons=all('[data-rate]'),play=op('pause'),chrome=op('sound'),clock=q('[data-clock]')
 const kind=root.dataset.scene,end=spans[kind],fight=kind==='failure',choices=all(fight?'[data-freeze]':'[data-scene-jump]'),stops=positions[kind]
 let shown=false,loading=false,started=false,chosen=fight?1:0,speed=1,audible=false,want=auto(),explicit=false,raf=0,then=0,position=0,last='',drawn=false,focused=false
 let lens=null
 const master=()=>movies[chosen]
 const tmax=v=>Number.isFinite(v.duration)?Math.min(v.duration-.001,end-.001):end-.001
 function init(){
  if(loading)return
  loading=true
  for(const v of movies){
   v.muted=v!==master()||!audible;v.defaultPlaybackRate=speed;v.preload='auto';v.playsInline=true;v.loop=false
   v.src=VoyageUI.videoPath(v.dataset.film)
  }
 }
 function startVideo(v){
   const id=master()
   safePlay(v,()=>{
     if(!readyToRun()||master()!==id||v!==id)return
     want=false;update()
   })
 }
 for(const v of movies){
   v.addEventListener('loadedmetadata',()=>{
    if(position>0)v.currentTime=Math.min(position,tmax(v));v.playbackRate=speed
   })
   v.addEventListener('canplay',()=>{
     if(loading&&readyToRun()&&v.paused&&!v.ended)startVideo(v)
   })
   v.addEventListener('ended',()=>{
     if(master()!==v)return
     if(readyToRun()){seekTo(0);update()}
     else paint(end)
   })
   v.addEventListener('error',()=>{if(v.hasAttribute('src'))root.classList.add('lostFilm')})
 }
 bar.max=end
 function sound(on){
  audible=on
  if(on)stopSound(root)
  for(let v of movies)v.muted=v!==master()||!on
  press(chrome,on);label(chrome,on?'静音':'打开声音')
 }
 ownSound(root,()=>sound(false))
 function paint(s){
  position=clamp(s,0,end)
  if(lens)lens.paint(position)
  bar.style.setProperty('--scenePct',(100*position/end)+'%')
  if(Math.abs(Number(bar.value)-position)>.0003)bar.value=String(position)
  if(clock)stamp(clock,position,end)
  if(choices.length){
    const step=Math.max(0,stops.findLastIndex?stops.findLastIndex(f=>f<=position*60+.01):stops.filter(f=>f<=position*60+.01).length-1)
    choices.forEach((el,j)=>press(el,j===step))
  }
 }
 function seekTo(time){
   init()
   const t=clamp(time,0,end-.002)
   for(let v of movies)if(v.readyState>=1&&Number.isFinite(v.duration))v.currentTime=Math.min(t,tmax(v))
   paint(t)
 }
 function readyToRun(){return shown&&active()&&want&&(!print()||explicit)}
 function mark(){
   let playing=want&&shown&&active()&&!master().paused
   if(last===String(playing))return
   last=String(playing)
   running(play,playing)
   for(let [i,b]of selector.entries())label(b,i===chosen?(playing?'暂停':'播放')+'失败演出':'切换到'+b.parentElement.querySelector('.rivalName b').textContent+'夺箱')
 }
 function tick(now){
  raf=0
  if(!readyToRun()){update();return}
  if(!master().seeking&&master().readyState>=2)paint(master().currentTime)
  if(now-then>=420){
    then=now
    for(let v of movies)if(v!==master()&&v.readyState>=2&&!v.seeking&&!v.ended&&Math.abs(v.currentTime-position)>.034)v.currentTime=position
  }
  mark()
  raf=requestAnimationFrame(tick)
 }
 function update(){
  if(shown&&active()&&explicit&&position>0&&!loading)init()
  if(readyToRun()){
    init()
    if(master().ended||position>=end-.02)seekTo(0)
    for(let v of movies)if(v.paused&&!v.ended)startVideo(v)
    if(!raf)raf=requestAnimationFrame(tick)
  }else{
    for(let v of movies)if(!v.paused)v.pause()
    if(raf)cancelAnimationFrame(raf);raf=0
  }
  mark()
  root.classList.toggle('userPaused',!want)
 }
 function act(rolling,exact=false){
  want=rolling;explicit=true;shown=true
  root.classList.toggle('keyPause',!!exact)
  init();update()
 }
 const flip=()=>act(!want||master().paused)
 play.onclick=flip
 op('replay').onclick=()=>{seekTo(0);act(true)}
 if(op('skip'))op('skip').onclick=()=>{act(false,true);seekTo((Math.floor(position*60+.003)+1)/60%end)}
 chrome.onclick=()=>{sound(!audible);if(audible)act(true)}
 if(!fight)q('.scenicFilm').onclick=flip
 if(fight)document.addEventListener('folio-rival',event=>{
   const i=selector.findIndex(el=>el.parentElement.dataset.enemy===event.detail)
   if(i<0||i===chosen)return
   chosen=i;last=''
   selector.forEach((el,k)=>{press(el,k===i);el.parentElement.toggleAttribute('data-featured',k===i)})
   sound(audible)
   if(loading)update()
 })
 for(let [i,b] of selector.entries())b.onclick=()=>{
   if(chosen===i){flip();return}
   chosen=i;selector.forEach((el,k)=>{press(el,k===i);el.parentElement.toggleAttribute('data-featured',k===i)})
   label(b,'播放或暂停失败演出');last='';sound(audible)
   if(!loading){seekTo(0);act(true)}else{seekTo(position);if(!want)act(false,true);else update()}
   animateIn(b)
 }
 for(let b of choices)b.onclick=()=>{
    const f=+(fight?b.dataset.freeze:b.dataset.sceneJump);if(fight)act(false,true)
    seekTo(f/60);if(!fight)act(true)
 }
 for(let b of rateButtons)b.onclick=()=>{
   speed=+b.dataset.rate;rateButtons.forEach(x=>press(x,b===x))
   for(let v of movies){v.defaultPlaybackRate=speed;v.playbackRate=speed}
 }
 let dragging=false,resume=false
 bar.onpointerdown=()=>{dragging=true;resume=want;act(false,true)}
 bar.oninput=()=>{let t=+bar.value;if(!dragging)act(false,true);seekTo(t)}
 function release(){if(!dragging)return;dragging=false;if(resume)act(true)}
 bar.addEventListener('pointerup',release);bar.addEventListener('pointercancel',release)
 bar.addEventListener('lostpointercapture',release)
 document.addEventListener('quietAll',()=>{
   for(let v of movies)v.pause()
   cancelAnimationFrame(raf);raf=0;mark()
 })
 document.addEventListener('case-resume',()=>update())
 low.addEventListener?.('change',()=>{if(!explicit){want=auto();update()}})
 const anchor=fight?q('.rivalline'):q('.scenicFilm')
 VoyageUI.residency(anchor,()=>{
   if(!loading)return
   if(master().readyState>=2&&!master().seeking)position=master().currentTime
   cancelAnimationFrame(raf);raf=0;loading=false
   movies.forEach(VoyageUI.eject)
 },()=>{if(shown)update()})
 VoyageUI.stageWatch(anchor,(yes,starting)=>{
   shown=yes
   if(starting)return
   if(!shown&&audible)sound(false)
   if(!explicit)want=auto()
   update()
 },.22)
 for(let v of movies){v.addEventListener('pause',mark);v.addEventListener('playing',mark)}
 if(!fight)lens=VoyageUI.viewfinder(root,kind,t=>{act(false,true);seekTo(t)},()=>position)
 sound(false);paint(0)
}
$$('[data-scene]').forEach(createStage)
})()


;
(()=>{
 const {$,$$,press,label,auto,active,low,print,watch,roll,set,running,clamp}=VoyageUI
 const host=$('#casting'),sel=s=>$(s,host),all=s=>$$(s,host),op=k=>sel('[data-do="'+k+'"]')
 const cv=sel('.artActor canvas'),groups=all('[data-take]'),cards=all('[data-move]'),racks=all('[data-rack]'),costumes=all('[data-coat]'),stamp=sel('[data-cast-time]'),times=sel('.castScrub input'),sh=sel('.toeShadow')
 const outfits=all('[data-fit-coat]')
 const chain=sel('[data-chain]'),joints=sel('[data-bones]'),play=op('pause'),speed=all('[data-rate]')
 const seq=[9,12,13,14,16,19,1,3,7,17,18,11,10,8,4,15,5,6,2,0]
 let current=9,coat=0,port=0,previous=-1,core=null,shown=false,manual=false,want=auto(),raf=0,prevTime=0,t=.8,rate=1,overlay=false,cycle=true,queue=null,delay=0,hover=null,reps=0
 let cycleId=0,firstPaint=true
 if(VoyageUI.compact){cv.width=760;cv.height=715}
 const name=i=>cards[i].dataset.move
 const key=i=>Number(cards[i].dataset.key)
 const group=i=>Math.floor(i/5)
 const duration=i=>core.period(name(i))
 const clock=f=>String(f).padStart(2,'0')
 const max=()=>Math.round(duration(current)*30)
 const shouldPlay=()=>!!(core&&shown&&active()&&want&&(!print()||manual))
 function showFrame(){
    if(!core)return
    let time=clamp(t,0,duration(current))
    let n=Math.round(time*30),end=max()
    let rise=core.actor(cv,name(current),time,coat,overlay,port)
    let shadow=clamp(1-rise/300,.36,1.1)
    sh.style.transform='scaleX('+shadow.toFixed(2)+')'
    sh.style.opacity=clamp(shadow,.49,1)
    if(previous!==n){
      times.max=end;times.value=n;previous=n
      times.setAttribute('aria-valuetext','第 '+n+' 帧，共 '+end+' 帧')
      set(stamp,clock(n)+' / '+clock(end)+' F')
    }
    times.style.setProperty('--scenePct',clamp(time/duration(current))*100+'%')
 }
 function miniature(i,time=key(i)){
    if(!core)return
    const c=$('canvas',cards[i])
    if(c.width===1){c.width=204;c.height=192}
    core.actor(c,name(i),time,coat,false,port)
 }
 function previews(){
   if(!core)return
   const start=group(current)*5
   if(VoyageUI.compact)for(let i=0;i<cards.length;i++){
     const c=$('canvas',cards[i])
     if((i<start||i>=start+5)&&c.width>1)c.width=c.height=1
   }
   for(let j=start;j<start+5;j++)miniature(j)
 }
 function choose(i,run=true,showKey=false){
   let g=group(i),old=group(current)
   current=i;t=showKey?key(i):0;delay=0;previous=-1;reps=0
   groups.forEach((btn,j)=>{press(btn,g===j);racks[j].hidden=j!==g})
   cards.forEach((b,k)=>press(b,k===i))
   if(g!==old){hover=null;previews();roll(racks[g],[{opacity:.26,translate:'0 4px'},{opacity:1,translate:'0'}],185)}
   if(run)want=true
   cv.setAttribute('aria-label',FLEET[coat].cat+' · '+cards[i].textContent)
   showFrame()
 }
 function setLoop(k){
  cycle=k;press(chain,k);label(chain,k?'取消连播，循环当前动作':'连播全部动作')
 }
 function draw(now){
   raf=0
   if(!core||!shown||!active())return
   let dt=prevTime?Math.min(.072,(now-prevTime)/1000):0;prevTime=now
   if(shouldPlay()){
     if(delay>0)delay-=dt
     else t+=dt*rate
     if(t>=duration(current)){
      if(cycle&&duration(current)<.88&&reps===0){reps++;t=0;delay=.12}
      else if(cycle){let i=(seq.indexOf(current)+1)%seq.length;choose(seq[i]);delay=.105}
      else {t=0;delay=.108}
     }
     showFrame()
   }
   if(hover&&auto()){hover.t=(hover.t+dt*rate)%duration(hover.i);miniature(hover.i,hover.t)}
   if((shouldPlay()||hover&&auto())&&!raf)raf=requestAnimationFrame(draw)
 }
 function update(){
   const on=shouldPlay()
   running(play,on)
   label(sel('[data-pose-play]'),(on?'暂停':'播放')+cards[current].textContent)
   if(!on&&!hover||!shown||!active()){if(raf)cancelAnimationFrame(raf);raf=0;prevTime=0}
   else if(!raf){prevTime=0;raf=requestAnimationFrame(draw)}
 }
 async function load(){
    if(core)return core
    if(queue)return queue
    const ticket=++cycleId
    queue=VoyageUI.motionCore().then(async mod=>{
      if(ticket!==cycleId)return null
      await mod.loadCaptain()
      if(ticket!==cycleId)return null
      core=mod
      if(firstPaint){
        choose(current,false,true);firstPaint=false
        if(!manual)delay=.09
      }else showFrame()
      delete host.dataset.fallback
      previews();host.dataset.ready='1';update();return core
    }).catch(()=>{
      if(ticket===cycleId){queue=null;host.dataset.fallback='true'}
      return null
    })
    return queue
 }
 async function engage(){
   manual=true;shown=true;return core||await load()
 }
 const flip=async()=>{if(await engage()){want=!want;update()}}
 sel('[data-pose-play]').onclick=play.onclick=flip
 op('replay').onclick=async()=>{if(await engage()){choose(current);update()}}
 op('skip').onclick=async()=>{if(await engage()){want=false;t=((Math.round(t*30)+1)%(max()+1))/30;showFrame();update()}}
 joints.onclick=async()=>{if(await engage()){
    overlay=!overlay;press(joints,overlay);label(joints,overlay?'隐藏骨骼':'叠加骨骼');showFrame();update()
 }}
 chain.onclick=async()=>{if(await engage()){setLoop(!cycle);if(cycle)want=true;update()}}
 groups.forEach((b,j)=>b.onclick=async()=>{if(await engage()){
   hover=null;choose([3,9,14,19][j]);setLoop(false);update()
 }})
 speed.forEach(b=>b.onclick=()=>{rate=+b.dataset.rate;speed.forEach(b1=>press(b1,b===b))})
 document.addEventListener('folio-dress',event=>{
   coat=event.detail
   outfits.forEach((btn,i)=>press(btn,i===coat))
   set(sel('[data-coat-name]'),FLEET[coat].cat)
   cv.setAttribute('aria-label',FLEET[coat].cat+' · '+cards[current].textContent)
   if(core){previews();showFrame();update()}
   if(shown){
     roll(cv,[{scale:.958,opacity:.72},{scale:1.016,offset:.7},{scale:1,opacity:1}],306)
     roll(sel('[data-coat-name]'),[{translate:'0 12%',opacity:.28},{translate:'0 0',opacity:1}],225)
   }
 })
 // Choose the same frame on a different rig, including during frame-by-frame inspection.
 const fit=i=>{
    if(!core)load()
    VoyageUI.suit(i)
 }
 costumes.forEach(b=>b.onclick=()=>fit((coat+Number(b.dataset.coat)+FLEET.length)%FLEET.length))
 outfits.forEach((b,i)=>{
   b.onclick=()=>fit(i)
   b.onkeydown=e=>{
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
     e.preventDefault()
     const next=e.key==='Home'?0:e.key==='End'?outfits.length-1:(i+(e.key==='ArrowLeft'?-1:1)+outfits.length)%outfits.length
     outfits[next].focus({preventScroll:true});fit(next)
   }
 })
 for(let [i,b] of cards.entries()){
   b.onclick=async()=>{if(await engage()){setLoop(false);choose(i);update()}}
   b.onpointerenter=e=>{if(e.pointerType!=='touch'&&auto()&&core){hover={i,t:0};update()}}
   b.onpointerleave=()=>{if(hover&&i===hover.i){hover=null;miniature(i);update()}}
 }
 times.oninput=async()=>{let val=Number(times.value);if(await engage()){want=false;delay=0;t=val/30;showFrame();update()}}
 let warmup=0
 watch(host,v=>{
    clearTimeout(warmup)
    if(v)warmup=setTimeout(load,80)
 },.01,'420px 0px')
 VoyageUI.residency(host,()=>{
    clearTimeout(warmup);cycleId++
    if(raf)cancelAnimationFrame(raf)
    raf=prevTime=0;hover=null;core=queue=null
    window.HarborCore?.release('captain')
 },()=>{if(shown)load()},620,1.1)
 VoyageUI.stageWatch(sel('.actorFoot'),(v,starting)=>{
  shown=v
  if(starting){want=false;return}
  if(!v&&hover){miniature(hover.i);hover=null}
  if(!manual)want=auto()
  if(v)load()
  update()
 },.025,{inset:.14})
 low.addEventListener?.('change',()=>{if(!manual)want=auto();update()})
 document.addEventListener('quietAll',()=>{if(raf)cancelAnimationFrame(raf);prevTime=0;raf=0})
 document.addEventListener('case-resume',update)
})()


;
(()=>{
const {$,$$,auto,low,active,watch,print,clamp,press,running,safePlay,animateIn,label}=VoyageUI
const area=$('#tuning'),sel=s=>$(s,area),all=s=>$$(s,area),views=all('[data-roll]'),names=all('[data-change]'),captions=all('[data-change-note]')
const bar=sel('input'),play=sel('[data-tune-play]'),slow=sel('[data-tune-slow]'),loop=sel('[data-tune-cycle]')
let group=0,ratio=0,rate=1,visible=false,explicit=false,want=auto(),cycling=true,raf=0,round=0,timeout=0,was=false,dragging=false,lastTest=0
const current=()=>views[group],screens=()=>$$('video',current()),duration=()=>Number(current().dataset.frames)/30,reference=()=>screens()[1],go=()=>visible&&active()&&want&&(!print()||explicit)
function progress(t){
 ratio=clamp(t,0,1)
 bar.value=String(ratio);bar.style.setProperty('--scenePct',100*ratio+'%')
}
function preload(){
 for(let v of screens())if(!v.hasAttribute('src')){
   v.muted=true;v.preload='auto';v.src=VoyageUI.videoPath(v.dataset.id);v.playbackRate=rate
 }
}
for(const v of all('video')){
   v.addEventListener('loadedmetadata',()=>{
     v.playbackRate=rate;if(current().contains(v)&&ratio>.005)v.currentTime=Math.min(v.duration-.002,ratio*duration())
   })
   v.addEventListener('playing',()=>{if(go()&&current().contains(v))running(play,true);else v.pause()})
   v.addEventListener('ended',()=>{
     if(v!==reference()||!go())return
     round++
     if(cycling&&round>=(group===2?1:2)){
        show((group+1)%views.length)
     }else{align(0);setMode()}
   })
}
function align(t){
 const u=clamp(t,0,.999)
 progress(u);preload()
 for(let v of screens())if(v.readyState>=1&&v.duration)v.currentTime=Math.min(u*duration(),v.duration-.003)
}
function tick(t){
 raf=0;if(!go()){setMode();return}
 const main=reference()
 if(main.readyState>=2&&!main.seeking){
   progress(main.currentTime/duration())
   if(t-lastTest>330){
     lastTest=t
     let other=screens()[0]
     if(other.readyState>=2&&!other.seeking&&Math.abs(other.currentTime-main.currentTime)>.042)other.currentTime=main.currentTime
   }
 }
 raf=requestAnimationFrame(tick)
}
function stop(){
 for(let v of all('video'))if(!v.paused)v.pause()
 cancelAnimationFrame(raf);raf=0;running(play,false)
}
function setMode(){
 if(!go()){
   stop()
   if(visible&&active()&&explicit&&ratio>0)preload()
   return
 }
 preload();if(reference().ended||ratio>=.999)align(0)
 for(let v of screens()){v.playbackRate=rate;if(v.paused)safePlay(v,()=>{
   if(go()&&current().contains(v)){want=false;stop()}
 })}
 if(!raf)raf=requestAnimationFrame(tick)
}
function show(index){
 stop()
 if(VoyageUI.compact&&index!==group)screens().forEach(VoyageUI.eject)
 group=index;round=0
 for(let i=0;i<views.length;i++){
   const on=i===index
   press(names[i],on);views[i].hidden=!on;captions[i].hidden=!on
 }
 align(0);setMode()
 animateIn(captions[index]);animateIn(views[index])
}
const cycle=on=>{
 cycling=on;round=0;press(loop,on);label(loop,on?'取消轮播':'轮播三组版本')
}
const manual=()=>{explicit=true;visible=true}
for(let [i,n] of names.entries())n.onclick=()=>{manual();want=true;cycle(false);show(i)}
for(let n of [play,...all('[data-duet]')])n.onclick=()=>{manual();want=!want||reference().paused;setMode()}
sel('[data-do=replay]').onclick=()=>{manual();align(0);round=0;want=true;setMode()}
slow.onclick=()=>{rate=rate===1?.5:1;for(let v of all('video')){v.defaultPlaybackRate=rate;v.playbackRate=rate}press(slow,rate===.5);label(slow,rate===.5?'恢复原速':'半速播放');setMode()}
loop.onclick=()=>{manual();cycle(!cycling);if(cycling)want=true;setMode()}
bar.onpointerdown=()=>{manual();dragging=true;was=want;want=false;setMode()}
bar.oninput=()=>{manual();want=false;setMode();align(+bar.value)}
const endDrag=()=>{if(dragging){dragging=false;want=was;setMode()}}
bar.addEventListener('pointerup',endDrag);bar.addEventListener('pointercancel',endDrag);bar.addEventListener('lostpointercapture',endDrag)
VoyageUI.residency(sel('.comparePair'),()=>{
 stop()
 all('video').forEach(VoyageUI.eject)
},()=>{if(visible)setMode()})
VoyageUI.stageWatch(sel('.comparePair'),(v,starting)=>{visible=v;if(starting){want=false;return}if(!explicit)want=auto();setMode()},.19)
document.addEventListener('quietAll',stop)
document.addEventListener('case-resume',setMode)
low.addEventListener?.('change',()=>{if(!explicit)want=auto();setMode()})
})()


;

(()=>{
 const {$,$$,set,auto,roll,label,print}=VoyageUI
 const menu=$('.caseIndex'),list=$('.indexSheet'),key=$('.openIndex'),links=$$('a',list)
 const stops=links.map(a=>$(a.hash))
 let next=0,previous=-1
 function position(){
   next=0
   const h=document.documentElement,progress=Math.min(1,Math.max(0,scrollY/Math.max(1,h.scrollHeight-innerHeight)))
   h.style.setProperty('--readPct',(progress*100).toFixed(2))
   menu.classList.toggle('here',scrollY>Math.min(500,innerHeight*.68))
   let index=0
   for(let i=0;i<stops.length;i++)if(stops[i].getBoundingClientRect().top<=innerHeight*.4)index=i
   if(index!==previous){
    previous=index
    menu.classList.toggle('artMode',links[index].hash==='#scroll')
    key.title='目录 · '+links[index].lastChild.textContent
    links.forEach((a,i)=>{if(index===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
   }
 }
 let sourceKey=null
 const localKeys=[]
 const later=()=>{if(!next)next=requestAnimationFrame(position)}
 function expand(on){
    for(const b of localKeys)b.setAttribute('aria-expanded',String(on));list.hidden=!on;key.setAttribute('aria-expanded',String(on));menu.classList.toggle('expanded',on)
    label(key,on?'关闭目录':'打开目录')
    if(on){position();roll(list,[{opacity:0,translate:'0 7px'},{opacity:1,translate:'none'}],190)}
 }
 key.onclick=()=>{expand(list.hidden);if(sourceKey&&!key.offsetWidth){sourceKey.focus({preventScroll:true});sourceKey=null}}
 for(let bar of $$('.series')){
   const b=document.createElement('button')
   b.type='button';b.className='jumpMenu';b.innerHTML=key.firstElementChild.outerHTML
   label(b,'章节目录');b.setAttribute('aria-controls','catalog');b.setAttribute('aria-expanded','false')
   b.onclick=()=>{sourceKey=b;expand(true);links[previous].focus({preventScroll:true})}
   bar.appendChild(b);localKeys.push(b)
 }
 key.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();expand(true);links[previous].focus()}})
 document.addEventListener('keydown',e=>{if(!list.hidden&&e.key==='Escape'){expand(false);(sourceKey||key).focus({preventScroll:true});sourceKey=null}})
 list.addEventListener('click',e=>{if(e.target.closest('a'))expand(false)})
 document.addEventListener('pointerdown',e=>{if((e.target===menu||!menu.contains(e.target))&&!e.target.closest('.jumpMenu')&&!list.hidden)expand(false)},{passive:true})
 document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!list.hidden)expand(false)})
 window.addEventListener('scroll',later,{passive:true});window.addEventListener('resize',later)
 addEventListener('pageshow',later);position()
})()


;
(()=>{
 const {$,$$,roll,auto,low}=VoyageUI
 const v=$('.footage video'),clock=$('#timeText'),markers=$$('[data-clip]'),timeline=$('.tactics'),cover=$('#feature')
 const m=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0')
 for(let btn of markers){
   const start=m(+btn.dataset.clip);btn.dataset.time=start
   btn.title=start+'　'+btn.textContent
   const f=document.createElement('b');f.setAttribute('aria-hidden','true');f.textContent=start;btn.appendChild(f)
 }
 function focus(){
  const t=v.currentTime
  for(let [i,b]of markers.entries()){
    let start=Number(b.dataset.clip),next=i+1<markers.length?Number(markers[i+1].dataset.clip):(v.duration||42)
    b.classList.toggle('watched',t>=next)
    b.style.setProperty('--local',Math.min(1,Math.max(0,(t-start)/(next-start))).toFixed(3))
  }
 }
 v.addEventListener('timeupdate',focus)
 v.addEventListener('seeking',focus)
 const bar=$('.watch')
 const end=document.createElement('span')
 end.className='endOfReel'
 end.setAttribute('aria-hidden','true')
 bar.insertBefore(end,$('#level'))
 const finish=()=>{end.textContent=m(v.duration||42)}
 v.addEventListener('loadedmetadata',finish);finish()
 const rooms=$$('.landing[data-play],.lensLink,.primarySail,.sceneAction .heroAct,.tryClash,.poseToggle')
 for(let el of rooms){
   el.addEventListener('pointerdown',e=>{
     if(e.button||!auto()||e.pointerType==='touch')return
     roll(el,[{scale:'1'},{scale:'.979',offset:.47},{scale:'1'}],235,'cubic-bezier(.24,.72,.34,.97)')
   })
 }
 const nav=$('.folioBar nav')
 for(let a of $$('a',nav))a.addEventListener('click',()=>{
    const target=$(a.hash)
    if(!target)return
    const t=target.querySelector('.series i,.galTitle,.ribbonHead h2')
    if(t&&auto())setTimeout(()=>roll(t,[{opacity:.22},{opacity:1}],340),190)
 })
})()


;
(()=>{
 const {$,$$,auto,press,set,roll}=VoyageUI
 const group=$('#interfaces'),tabs=$$('[data-tab]',group),panes=$$('.shoal',group),pill=$('.waymark',group),msg=$('.galTitle small',group)
 const ships=$$('[data-uniform]'),coats=$$('[data-style]'),port=$$('[data-hometown]'),shelf=$$('[data-port]',group)
 let last=0
 function flow(list,fn){
   list.forEach((el,i)=>{
      el.onclick=()=>fn(i)
      el.addEventListener('keydown',ev=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return
        ev.preventDefault()
        const p=ev.key==='Home'?0:ev.key==='End'?list.length-1:(i+(ev.key==='ArrowLeft'?-1:1)+list.length)%list.length
        list[p].focus({preventScroll:true});fn(p)
      })
   })
 }
 const choose=(bs,panels,idx)=>{
   bs.forEach((b,i)=>press(b,i===idx))
   panels.forEach((p,i)=>{p.hidden=i!==idx})
 }
 function treasures(i){
   choose(port,shelf,i)
   for(let [j,el]of $$('.displayGift',shelf[i]).entries()){
    let delay=[85,0,156][j]
    window.HarborMotion?.gem(el,delay)
   }
 }
 // Bow, captain and stern must be presented as a single painting. Keep the
 // previous outfit in place until its replacement is fully decoded.
 const prepared=new Map(),assembled=new Set()
 const warm=i=>{
   if(prepared.has(i))return prepared.get(i)
   const layers=$$('img',ships[i])
   const task=Promise.all(layers.map(img=>{
      img.loading='eager'
      if(img.decode)return img.decode().catch(()=>null)
      if(img.complete)return null
      return new Promise(done=>{
        img.addEventListener('load',done,{once:true})
        img.addEventListener('error',done,{once:true})
      })
   })).then(()=>{
     if(layers.every(img=>img.naturalWidth)){
       assembled.add(i)
       ships[i].style.removeProperty('visibility')
     }else prepared.delete(i)
   })
   prepared.set(i,task)
   return task
 }
 const fitTab=tabs.find(t=>t.dataset.tab==='4')
 let display=0
 function prepareDock(){
    warm(VoyageUI.costume)
    // Preload the other hulls only on an actual visit to this tab.
    for(let i=0;i<ships.length;i++)warm(i)
 }
 ships[0].style.visibility='hidden'
 VoyageUI.watch(group,near=>{if(near)warm(VoyageUI.costume)},0,'240px')
 for(let name of ['focus','pointerenter','pointerdown'])fitTab.addEventListener(name,()=>warm(VoyageUI.costume))
 function changeStyle(i){
    coats.forEach((b,j)=>press(b,i===j))
    const replace=()=>{
       if(i!==VoyageUI.costume||!assembled.has(i))return
       ships.forEach((p,j)=>{p.hidden=i!==j})
       set($('.previewCrewName'),FLEET[i].cat+'　·　'+FLEET[i].ship)
       if(display!==i&&!ships[i].closest('[hidden]'))roll(ships[i],[{opacity:.4},{opacity:1}],190,'ease-out')
       display=i
    }
    if(assembled.has(i))replace()
    else warm(i).then(replace)
 }
 flow(tabs,i=>{
    const n=tabs[i].dataset.tab
    if(i===last)return
    const fresh=panes.find(e=>e.dataset.shelf===n),sign=i>last?1:-1
    last=i
    if(n==='4')prepareDock()
    pill.style.setProperty('--pick',i)
    tabs.forEach((tab,j)=>press(tab,i===j))
    panes.forEach(p=>{
       p.hidden=p!==fresh
       if(p.hidden)$$('video',p).forEach(e=>e.pause())
    })
    set(msg,n==='2'?'点击画面，放大回看':'点击画面，进入游戏')
    window.HarborMotion?.gallery(fresh,sign)
    group.dataset.loc=n
 })
 const fittings=$$('[data-match]'),sample=$('#wardrobe [data-play=combo] .frame img'),caption=$('#wardrobe [data-play=combo] .glance')
 function wear(i){
    changeStyle(i)
    fittings.forEach((b,j)=>press(b,i===j))
    const file='look'+i
    sample.loading='eager'
    sample.decoding='sync'
    sample.src='./art/'+file+'.webp'
    sample.dataset.pic=file
    sample.alt=FLEET[i].cat+'与'+FLEET[i].ship
    caption.firstChild.textContent='成套 · '+FLEET[i].cat
    if(sample.getBoundingClientRect().top<innerHeight&&sample.getBoundingClientRect().bottom>0)roll(sample,[{opacity:.65,scale:1.035},{opacity:1,scale:1}],380)
 }
 document.addEventListener('folio-dress',event=>wear(event.detail))
 flow(port,treasures);flow(coats,VoyageUI.suit);flow(fittings,VoyageUI.suit)
})()

;
// A single screen travels from the exact thumbnail to the live surface.
// Never stretch the picture to compensate for a device's different safe insets.
window.HarborZoom=(()=>{
 const keepRail=()=>{
   const root=document.documentElement
   if(innerWidth-root.clientWidth>1)root.classList.add('fixedRail')
 }
 keepRail()
 window.addEventListener('resize',keepRail,{passive:true})
 const {$,$$,auto,clamp}=VoyageUI
 const pending=new WeakMap()
 const on=()=>auto()&&!!Element.prototype.animate&&!document.hidden
 const frame=(el)=>el?.querySelector('.frame')||el?.querySelector('.foilLeaf')||el?.querySelector('.scenicFilm')||null
 function picture(el,box){
    const src=frame(el)
    if(!src)return null
    const front=document.createElement('span')
    front.className='zoomStill';front.setAttribute('aria-hidden','true')
    const v=$('video',src)
    if(v){
      const cv=document.createElement('canvas')
      if(v.readyState>=2&&v.videoWidth&&!v.seeking){
        cv.width=v.videoWidth;cv.height=v.videoHeight
        cv.getContext('2d').drawImage(v,0,0)
        front.append(cv)
      }else{const img=new Image();img.src=v.poster;front.append(img)}
    }else if(src.matches('.foilLeaf')){
       front.classList.add('zoomReceipt')
       front.append(src.cloneNode(true))
    }else{
       for(let i of $$(':scope > img',src)){const img=i.cloneNode(false);img.loading='eager';front.append(img)}
       const leaf=el.querySelector('.pageFixture')
       if(leaf)front.append(leaf.cloneNode(true))
    }
    // A snapshot must not carry another receipt or shine animation.
    $$('.flash',front).forEach(n=>n.classList.remove('flash'))
    $$('img',front).forEach(n=>{n.loading='eager';n.decoding='sync'})
    ;($('.aperture',box)||box).appendChild(front)
    return front
 }
 const tween=(s,el,steps,timing)=>{
    if(!el||!on())return
    const a=el.animate(steps,timing)
    s.moves.push(a);return a
 }
 function skin(s,reverse=false){
    const parts=$$(s.game?'.outside':'.clipHeading,.pickClip,.filmMeter,.transport',s.dialog)
    parts.forEach((el,i)=>{
      const dx=el.matches('.pickClip')?(i===1?12:-12):0
      const dy=dx?0:i?6:-7
      const frames=[{opacity:0,transform:'translate('+dx+'px,'+dy+'px)'},{opacity:1,transform:'none'}]
      tween(s,el,reverse?frames.reverse():frames,{duration:reverse?102:183,delay:reverse?0:82+12*i,easing:'cubic-bezier(.22,.71,.31,1)',fill:'both'})
    })
 }
 const centre=r=>({x:r.left+r.width*.5,y:r.top+r.height*.5})
 function geometry(el,dest){
    const r=(frame(el)||el).getBoundingClientRect()
    const a=centre(r),b=centre(dest)
    const near=!!frame(el)&&r.width>36&&r.bottom>0&&r.top<innerHeight&&r.width<dest.width*1.04&&r.height<dest.height*1.11
    return {near,x:near?a.x-b.x:clamp((a.x-b.x)*.17,-48,48),y:near?a.y-b.y:clamp((a.y-b.y)*.17,-44,64),
      scale:near?clamp(Math.min(r.width/dest.width,r.height/dest.height),.16,1):.921}
 }
 const transform=(x,y,scale)=>'translate3d('+x+'px,'+y+'px,0) scale('+scale+')'
 function begin(dialog,opener,box){
   const s={dialog,box,opener,moves:[],game:dialog.id==='launch',start:performance.now(),arrived:false,live:false}
   const other=pending.get(dialog)
   if(other?.closing)return
   box.removeAttribute('data-covered')
   pending.set(dialog,s)
   dialog.dataset.phase='starting'
   if(!dialog.open)dialog.showModal()
   s.endRect=box.getBoundingClientRect()
   if(!on()){s.arrived=true;dialog.dataset.phase='ready';return}
   const {near,x,y,scale}=geometry(opener,s.endRect)
   if(frame(opener)){
     s.cover=picture(opener,box)
     if(s.cover){if(near)frame(opener).classList.add('borrowed');box.setAttribute('data-covered','')}
   }
   const span=near?358:227
   // Keep a composited boundary through the whole flight. Do not replace a
   // transforming video/iframe layer halfway with its untransformed live frame.
   s.move=tween(s,box,[
     {transform:transform(x,y,scale),opacity:near?1:0},
     {transform:transform(0,0,1),opacity:1}
   ],{duration:span,fill:'both',easing:'cubic-bezier(.23,.78,.23,1)'})
   skin(s)
   const veil=$('.veil',dialog)
   if(veil)tween(s,veil,[{opacity:0},{opacity:1}],{duration:252,fill:'both',easing:'ease-out'})
   dialog.dataset.phase='opening'
   const arrive=()=>{
     if(!dialog.open||s.closing||s.arrived||pending.get(dialog)!==s)return
     s.arrived=true
     dialog.dataset.phase='ready'
     release(s)
   }
   if(s.move){s.move.onfinish=arrive;s.timeout=setTimeout(arrive,span+120)}
   else arrive()
 }
 function release(s){
    if(!s.arrived||!s.live||s.closing||s.released||pending.get(s.dialog)!==s)return
    s.released=true
    s.box.classList.remove('slowLoad')
    s.box.removeAttribute('data-covered')
    if(!s.cover)return
    // Let the actual frame composite underneath before we dissolve the still.
    s.swap=requestAnimationFrame(()=>s.swap=requestAnimationFrame(()=>{
      if(s.closing||!s.cover||pending.get(s.dialog)!==s)return
      const cover=s.cover
      const a=tween(s,cover,[{opacity:1},{opacity:0}],{duration:168,easing:'ease-in-out',fill:'both'})
      const clean=()=>{if(!s.closing){cover.remove();s.cover=null}}
      if(a)a.onfinish=clean;else clean()
    }))
 }
 function ready(dialog){
   const s=pending.get(dialog)
   if(!s||s.closing||s.live)return
   s.live=true
   release(s)
 }
 function waiting(dialog){
   const s=pending.get(dialog)
   if(!s||!s.cover||s.closing||s.live)return
   s.box.classList.add('slowLoad')
 }
 function leave(dialog,done,button,instant=false){
   const s=pending.get(dialog)
   if(!s){if(dialog.open)done();return}
   if(s.closing){if(instant)s.finish();return}
   s.closing=true
   clearTimeout(s.timeout);cancelAnimationFrame(s.swap)
   const target=button||s.opener,b=s.box
   const before=b.getBoundingClientRect()
   const initial=getComputedStyle(b).opacity
   const beforeCenter=centre(before)
   const opacity=s.cover?getComputedStyle(s.cover).opacity:0
   const veil=$('.veil',dialog),dim=veil&&getComputedStyle(veil).opacity
   for(const a of s.moves)a.cancel()
   s.moves=[]
   let called=false
   s.finish=()=>{
     if(called)return;called=true
     clearTimeout(s.closure)
     pending.delete(dialog)
     frame(s.opener)?.classList.remove('borrowed')
     s.cover?.remove()
     b.removeAttribute('data-covered');b.classList.remove('slowLoad')
     for(const a of s.moves)a.cancel()
     done()
     delete dialog.dataset.phase
   }
   if(instant||!on()||!target||!target.isConnected){s.finish();return}
   dialog.dataset.phase='closing'
   const end=b.getBoundingClientRect(),ref=centre(end),{near,x,y,scale}=geometry(target,end)
   const duration=near?241:158
   if(!s.cover&&near)s.cover=picture(target,b)
   if(s.cover)tween(s,s.cover,[{opacity:Number(opacity)},{opacity:1}],{duration:Math.min(139,duration-25),easing:'ease-out',fill:'both'})
   if(veil)tween(s,veil,[{opacity:Number(dim)},{opacity:0}],{duration:duration-5,easing:'ease-in-out',fill:'both'})
   skin(s,true)
   const anim=tween(s,b,[
      {transform:transform(beforeCenter.x-ref.x,beforeCenter.y-ref.y,before.width/end.width),opacity:initial},
      {transform:transform(x,y,scale),opacity:near?1:0}
    ],{duration,easing:'cubic-bezier(.45,.03,.19,1)',fill:'both'})
   if(anim)anim.onfinish=s.finish
   s.closure=setTimeout(s.finish,duration+75)
 }
 return {begin,ready,leave,waiting}
})()

;

;
// Stage entrances are short cues. Never pin the scroll position or wait for an animation to finish.
(()=>{
 const {$,$$,auto,low,active,watch,press}=VoyageUI
 const ease='cubic-bezier(.18,.74,.21,1)',release='cubic-bezier(.16,.61,.3,1)'
 const live=new Set, clips=new WeakMap
 const move=(el,frames,duration=510,delay=0,easing=ease,after=null,preparing=false)=>{
    if(!el||!auto()||(!preparing&&!active())||!el.animate)return null
    clips.get(el)?.cancel()
    const a=el.animate(frames,{duration,delay,easing,fill:'backwards'})
    clips.set(el,a);live.add(a)
    const done=()=>{live.delete(a);if(clips.get(el)===a)clips.delete(el);if(after)after()}
    a.oncancel=done;a.onfinish=done
    return a
 }
 function cut(scope){
    for(const a of live)if(scope.contains(a.effect?.target))a.cancel()
    $$('.flash',scope).forEach(el=>el.classList.remove('flash'))
    $$('.cashTrail',scope).forEach(el=>el.remove())
 }
 // The first pose is installed before the audience can see a finished pose.
 // Scrub only the lead-in. The rest runs on its own clock from that very frame.
 function entrance(anchor,build,{portion=.52,inset=.169,dwell=52,lead=.25,intro=false,arrive}={}){
   if(!anchor||!auto())return
   const parts=[]
   let committed=false,front=0
   build((node,frames,ms,lag=0,curve=ease,after)=>{
      const a=move(node,frames,ms,lag,curve,after,true)
      if(!a)return
      a.pause();a.currentTime=0
      parts.push([a,ms])
   })
   function follow(p){
      if(committed||!auto()||p<=front)return
      // Do not seek across an entire entrance on a fling or a chapter link.
      front=Math.min(p,front+.075)
      const t=front*front*(3-2*front)*lead
      for(const [a,ms] of parts)if(a.playState==='paused')a.currentTime=t*ms
   }
   VoyageUI.stageWatch(anchor,on=>{
     if(!on||committed||!auto())return
     committed=true
     let played=false
     for(const [a] of parts)if(a.playState==='paused'){a.play();played=true}
     parts.length=0
     if(played)arrive?.()
   },0,{cue:true,portion,inset,dwell,follow,intro})
 }
 const cue=(el,fn,options={})=>{
    if(!el)return
    const {anchor=el,scope=el,leave,intro=false}=options
    VoyageUI.stageWatch(anchor,on=>{
      if(on){if(auto()&&active())fn(el)}
      else{cut(scope);leave?.()}
    },0,{intro,cue:true,inset:.18,portion:.52,dwell:50})
 }
 function flash(skim,delay){
   if(!skim||!auto())return
   skim.classList.remove('flash')
   skim.style.setProperty('animation-delay','')
   skim.style.setProperty('--gleam-wait',delay+'ms')
   void skim.offsetWidth
   skim.classList.add('flash')
 }
 const suspended=new Set()
 document.addEventListener('quietAll',()=>{
   for(const a of live)if(a.playState==='running'){a.pause();suspended.add(a)}
 })
 document.addEventListener('case-resume',()=>{
   if(!active())return
   for(const a of suspended)if(live.has(a)&&a.playState==='paused')a.play()
   suspended.clear()
 })
 function finishArt(){
   suspended.clear()
   cut(document)
 }
 low.addEventListener?.('change',finishArt)
 window.addEventListener('beforeprint',finishArt)
 new MutationObserver(()=>{if(VoyageUI.print())finishArt()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 // A package leaves the return film, becomes the manifest and is stamped twice.
 const dock=$('#harbour'),tour=$('#interfaces')
 function coins(group,source,dest,delay){
   if(!source||!dest||!auto())return
   const field=group.getBoundingClientRect(),a=source.getBoundingClientRect(),b=dest.getBoundingClientRect()
   if(!a.width||!b.width)return
   const dx=b.x+b.width*.5-(a.x+a.width*.676),dy=b.y+b.height*.5-(a.y+a.height*.5)
   const w=Math.min(35,b.width*.6),arc= Math.max(65,Math.abs(dx)*.31)
   const root=document.createElement('div')
   root.className='cashTrail';root.setAttribute('aria-hidden','true')
   group.append(root)
   let pending=3
   for(let i=0;i<3;i++){
     const coin=new Image()
     coin.src=$('[data-pic="p-coin"]').src
     coin.style.cssText='left:'+(a.left+a.width*.676-field.left)+'px;top:'+(a.top+a.height*.5-field.top)+'px;width:'+(w*[.76,1,.65][i])+'px'
     root.append(coin)
     const frames=Array.from({length:14},(_,j)=>{
       const t=j/13,s=t*t*(3-2*t),k=Math.sin(t*Math.PI),x=dx*(.38*t+.62*s),y=dy*t-arc*(.88+i*.27)*4*t*(1-t)
       return {transform:'translate3d('+x+'px,'+y+'px,0) rotate('+((t*280)-60+37*i)+'deg) scale('+(.62+k*.53)+') scaleX('+(.27+.73*Math.abs(Math.cos(Math.PI*2.0*t)))+')',opacity:Math.min(1,t*8,(1-t)*8)}
     })
     move(coin,frames,532+i*23,delay+i*86,'linear',()=>{if(--pending===0)root.remove()})
   }
 }
 const stampIn=(el,delay,spin=9,pose=move)=>{
    const full=pose===move,force=full?1.38:1.173
    const swing=full?spin:spin*.72
    pose(el,[
      {opacity:0,transform:'scale('+force+') rotate('+swing+'deg)',easing:'cubic-bezier(.34,.13,.68,.82)'},
      {opacity:1,transform:'scale(.937) rotate(-1deg)',offset:full ? .52 : .58,easing:'ease-out'},
      {transform:'scale(1.041) rotate(.5deg)',offset:full ? .72 : .79},
      {transform:'none',opacity:1}
    ],full?375:411,delay,'linear')
 }
 const group=$('.harbourViews'),bill=$('.ledger',group),sheet=$('.paperPlane',bill),paid=$('.paidStamp',group),skim=$('.skim',bill)
 function layReceipt(pose){
   const angle=matchMedia('(max-width:680px)').matches?1:-1
   // A shorter depth excursion reads continuously even on a 30 Hz display.
   const replay=pose===move,from=replay ? .49 : .735,peak=replay?1.19:1.118
   pose(sheet,[
    {transform:'perspective(900px) translate('+angle*89+'%,-27%) rotateZ('+angle*17+'deg) rotateY('+angle*27+'deg) scale('+from+')',opacity:0,easing:'cubic-bezier(.22,.12,.56,.56)'},
    {transform:'perspective(900px) translate('+angle*56+'%,-28%) rotateZ('+angle*10+'deg) rotateY('+angle*18+'deg) scale(.975)',opacity:1,offset:.265,easing:'cubic-bezier(.26,.25,.49,1)'},
    {transform:'perspective(900px) translate('+angle*12+'%,-14%) rotateZ('+angle*5.6+'deg) rotateY('+angle*-6+'deg) scale('+peak+')',opacity:1,offset:.55,easing:'cubic-bezier(.56,.04,.87,.48)'},
    {transform:'perspective(900px) translate(0,1.2%) rotateZ(.65deg) rotateY(0deg) scale(.978)',offset:.785,easing:'ease-out'},
    {transform:'perspective(900px) translate(0,-.54%) rotateZ(-.3deg) rotateY(0deg) scale(1.008)',offset:.90},
    {transform:'perspective(900px) translate(0,0) rotateZ(0deg) rotateY(0deg) scale(1)',opacity:1}
   ],940,0,'linear')
   pose($('.invoicePaper',bill),[{filter:'drop-shadow(0 0 0 transparent)'},{filter:'drop-shadow(0 12px 12px #0e233b59)',offset:.58},{filter:'drop-shadow(0 0 0 transparent)'}],762,0,'ease-out')
   stampIn($('.invoiceStamp',bill),737,11,pose)
   pose($('.foilLeaf',bill),[{transform:'none'},{transform:'translateY(.68%) scale(.993)',offset:.22},{transform:'none'}],222,852)
   stampIn(paid,1725,-14,pose)
   pose($('.incoming .frame',group),[{scale:1},{scale:.981,offset:.24},{scale:1.009,offset:.62},{scale:1}],381,1859)
 }
 function signReceipt(){
   flash(skim,986)
   coins(group,skim,paid,1255)
 }
 // Only a deliberate replay rewinds a delivered invoice.
 function deliver(){
   if(!auto()||!active())return
   cut(group)
   layReceipt(move)
   signReceipt()
 }
 function gem(el,delay=0){
    move($('img',el),[{translate:'0 -14%',scale:.85,opacity:.2,rotate:'-5deg'},{translate:'0 2%',scale:1.028,opacity:1,rotate:'2deg',offset:.64},{translate:'0 0',scale:1,rotate:'0deg'}],591,delay,release)
    move($('.prizeGleam',el),[{opacity:0,rotate:'-55deg',scale:.1},{opacity:1,scale:1.6,offset:.57},{opacity:1,rotate:'0deg',scale:1}],512,delay+365)
 }
 function gallery(pane,sign=0){
   if(!auto()||!pane)return
   cut(tour)
   const narrow=matchMedia('(max-width:680px)').matches
   const panels=$$('.landing',pane)
   const kind=pane.dataset.shelf
   for(const [i,el] of panels.entries()){
     let dir=i%2?1:-1
     const x=panels.length===2?dir*7:sign?sign*6:(narrow?dir*-6:(1.5-i)*14)
     const y=kind==='2'?(i%2?5.2:2.6):sign?1:dir*2+4
     const wait=panels.length===2?30:sign<0?(3-i)*44:i*44
     move($('.frame',el),[{transform:'translate('+x+'%,'+y+'%) scale(.963) rotate('+(-dir*(sign?.7:1.9))+'deg)',opacity:.24},{transform:'none',opacity:1}],sign?411:649,wait)
     move($('.glance',el),[{translate:'0 .52em',opacity:.24},{translate:'0 0',opacity:1}],366,wait+77)
   }
   const ring=$('.orbitRose span',pane)
   move(ring,[{rotate:(sign*-17)+'deg',opacity:.32},{rotate:'0deg',opacity:1}],864)
   if(kind==='1'){
     move($('.billFloat',pane),[{transform:'perspective(900px) translate(-14%,-12%) rotateY(19deg) scale(.92)',opacity:.06},{transform:'perspective(900px) translate(.72%,.58%) rotateY(-2deg) scale(1.016)',opacity:1,offset:.72},{transform:'none'}],567,32,release)
     stampIn($('.invoiceStamp',pane),422)
     flash($('.skim',pane),675)
     stampIn($('.paidStamp',pane),956,-12)
   }else if(kind==='3'){
     $$('.plinth:not([hidden]) .displayGift',pane).forEach((el,i)=>gem(el,[92,0,176][i]))
   }else if(kind==='4'){
     // The dock owns centering. Only the paint fades in, at its final coordinates.
     move($('.shipStand',pane),[{opacity:.06},{opacity:1}],260,0,'ease-out')
     $$('.styleSample span',pane).forEach((el,i)=>move(el,[{scale:.75,opacity:.3},{scale:1,opacity:1}],365,115+31*i))
   }
 }
 window.HarborMotion={gem,gallery,deliver}
 // The sender on the cover follows the same dotted route used at sea.
 const wrap=$('.papers')
 entrance(wrap,pose=>{
   const bird=$('.seaMail',wrap)
   pose(bird,[
    {translate:'-162% 13%',rotate:'-12deg',opacity:0},
    {translate:'-100% -30%',rotate:'-7deg',opacity:.93,offset:.31},
    {translate:'-31% 3%',rotate:'11deg',opacity:1,offset:.69},
    {translate:'-7% 2%',rotate:'5deg',offset:.84},
    {translate:'0 0',rotate:'4deg',opacity:1}
   ],1260,85,'cubic-bezier(.19,.44,.31,1)')
   wrap.insertAdjacentHTML('afterbegin','<svg class="coverTrace" viewBox="0 0 219 102" fill="none" aria-hidden="true"><path stroke="#518f97" stroke-linecap="round" stroke-dasharray="3 5" stroke-width="1.75" d="M4 63 C58 16 74 14 151 46 Q183 60 205 54"/></svg>')
   const line=$('.coverTrace',wrap)
   pose(line,[{clipPath:'inset(0 100% 0 0)',opacity:0},{clipPath:'inset(0 0 0 0)',opacity:.45,offset:.58},{clipPath:'inset(0 0 0 96%)',opacity:0}],1370,120,'linear',()=>line.remove())
 },{intro:true,lead:0})
 const repeat=$('[data-repeat=bill]')
 const hints=$('.harborCues')
 const narrow=matchMedia('(max-width:680px)')
 function layout(){
    if(narrow.matches){if(repeat.parentElement!==dock)dock.append(repeat)}
    else if(repeat.parentElement!==hints)hints.prepend(repeat)
 }
 layout();narrow.addEventListener?.('change',layout)
 repeat.onclick=()=>{if(!auto())return;deliver();move($('svg',repeat),[{rotate:'0deg'},{rotate:'-360deg'}],627)}
 const launchCards=$$('#tour-0 .landing')
 launchCards.forEach((el,i)=>entrance(el,pose=>{
   const x=narrow.matches?(i%2?1:-1)*4.5:(1.5-i)*7
   const delay=(narrow.matches?i%2:i)*49
   pose($('.frame',el),[{transform:'translate('+x+'%,4%) scale(.972) rotate('+(i%2?1:-1)+'deg)',opacity:.9},{transform:'none',opacity:1}],640,delay)
   pose($('.glance',el),[{translate:'0 .38em',opacity:.82},{translate:'0 0',opacity:1}],436,delay+56)
 },{lead:.36}))
 $('[data-insight=wharf]').addEventListener('click',()=>cut(dock))
 entrance($('.frame',bill),layReceipt,{lead:0,portion:.50,inset:.172,dwell:49,arrive:signReceipt})
 // Meet each port's collection as its triptych is placed, following playback and seeks.
 const cabinet=$('#collection'),rows=$$('.cabinetRow',cabinet)
 const polish=(row)=>{
   if(!row||!active()||!auto())return
   $$('.treasures img',row).forEach((item,i)=>move(item,[{translate:'0 0',scale:1},{translate:'0 -12%',scale:1.09,offset:.45},{translate:'0 1%',scale:.99,offset:.76},{translate:'0 0',scale:1}],504,i*92,release))
 }
 cue($('.cabRail'),rail=>{
    polish($('[aria-pressed=true]',rail))
    move($('.arcCrown',rail),[{opacity:.77,translate:'0 0'},{opacity:1,translate:'0 -4%',offset:.42},{opacity:.77,translate:'0 0'}],740,0,'ease-in-out')
 },{leave:()=>cycle.clear()})
 const cycle=new Set
 for(const row of rows){
    const observe=new MutationObserver(()=>{
      if(row.getAttribute('aria-pressed')!=='true'||!active()||!auto())return
      if(!row.closest('.cabRail[data-in-view]'))return
      if(!cycle.has(row)){polish(row);cycle.add(row)}
    })
    observe.observe(row,{attributes:true,attributeFilter:['aria-pressed']})
    row.addEventListener('click',()=>{polish(row);cycle.add(row)})
 }
 const film=$('[data-film="cabinet"]'),final=$('.landing .frame',cabinet)
 let crown=false
 film.addEventListener('timeupdate',()=>{
    if(film.currentTime<7.26||film.paused||crown||!auto()||!active())return
    crown=true
    flash(final,140)
 })
 $('#collection [data-do=replay]').addEventListener('click',()=>{crown=false;cycle.clear()})
 // In fitting, let the selected costume arrive first. Give the surrounding stills breathing room.
 const wardrobe=$('.dockViews')
 for(const [i,card] of $$('.landing .frame',wardrobe).entries())entrance(card.parentElement,pose=>{
    const x=i%2?-4:4
    pose(card,[{transform:'perspective(860px) rotateY('+x+'deg) translateY('+(i%2?7:3.4)+'%)',opacity:.92},{transform:'none',opacity:1}],650,(narrow.matches?i%2:i)*47)
 },{lead:.35})
 entrance($('.actorFoot'),pose=>{
    pose($('.artActor'),[
      {translate:'-4% 2%',rotate:'-2.5deg',scale:.966,opacity:.97},
      {translate:'-1.2% -2.7%',rotate:'1.65deg',scale:1.012,opacity:1,offset:.49},
      {translate:'.3% .8%',rotate:'.4deg',scale:'1.006 .99',offset:.76},
      {translate:'0 0',scale:1,rotate:'0deg'}
    ],718,0,'cubic-bezier(.22,.46,.25,1)')
    pose($('.castDial'),[{rotate:'-19deg',opacity:.55},{rotate:'0deg',opacity:1}],916)
 },{lead:.24,inset:.136})
 const boat=$('.heroPlate .boatGroup')
 entrance(boat,pose=>{
    pose(boat,[{translate:'12% -2.4%'},{translate:'8% 1.1%',offset:.33},{translate:'-.4% -.1%',offset:.85},{translate:'0 0'}],1120,0,'cubic-bezier(.23,.47,.18,1)')
    pose($('.heroPlate .birdFly'),[{translate:'-61% 20%',rotate:'9deg',opacity:.78},{translate:'-30% -10%',rotate:'-6deg',opacity:1,offset:.45},{translate:'0 0',rotate:'0deg'}],970,22,'cubic-bezier(.22,.54,.32,1)')
 },{lead:.25,inset:.13})
 const variations=[
    [{translate:'-6% 15%',rotate:'-5deg'},{translate:'1% -3%',rotate:'3deg',offset:.43},{translate:'0 1.6%',rotate:'-.8deg',offset:.72}],
    [{translate:'3% 16%',rotate:'4deg'},{translate:'0 -1.9%',rotate:'-.8deg',offset:.64},{translate:'0 1.2%',rotate:'.36deg',offset:.82}],
    [{translate:'-13% 17%',rotate:'-7deg'},{translate:'1.5% -5%',rotate:'3.7deg',offset:.53},{translate:'-.4% 2%',rotate:'-1deg',offset:.76}]
 ]
 for(const [i,reef] of $$('.reef').entries()){
   const animal=$('.badboy',reef),surf=$('.surfUnder',reef)
   const seconds=[765,985,820][i]
   entrance(animal,pose=>{
     pose(animal,[...variations[i],{translate:'0 0',rotate:'0deg'}],seconds,0,'cubic-bezier(.21,.45,.21,1)')
     pose(surf,[{translate:'0 1%'},{translate:'0 -7%',offset:.35},{translate:'0 2%',offset:.62},{translate:'0 0'}],seconds,seconds*.22)
   },{lead:.18,inset:.143})
   reef.addEventListener('click',ev=>{
     if(ev.target.closest('.pickPose,.badboy')){
       cut(reef)
       const selected=$('[data-enemy="'+['crab','walrus','shark'][i]+'"]')
       document.dispatchEvent(new CustomEvent('folio-rival',{detail:selected?.dataset.enemy}))
     }
   })
 }
 // One breath of light on the matching box when the haul actually lands.
 const previousHits=new Set
 document.addEventListener('folio-settlement',ev=>{
    const id=ev.detail
    if(!auto()||previousHits.has(id))return
    const icon=$('[data-tier="'+id+'"] img')
    if(!icon||icon.getBoundingClientRect().bottom<=0)return
    previousHits.add(id)
    const kick={two:1.085,three:1.14,five:1.24}[id]
    move(icon,[{scale:1,rotate:'0deg'},{scale:kick,translate:'0 -13%',rotate:'7deg',offset:.38},{scale:.974,translate:'0 1%',rotate:'-2deg',offset:.74},{scale:1,translate:'0 0',rotate:'0deg'}],456,0,release)
 })
 for(const b of $$('[data-tier]'))b.addEventListener('click',()=>previousHits.delete(b.dataset.tier))
 const line=$('.rivalline')
 entrance(line,pose=>{
    $$('.rivalFilm',line).forEach((card,i)=>{
      const featured=card.hasAttribute('data-featured'),x=[8,0,-8][i]
      pose(card,[{translate:x+'% '+(featured?3:1)+'%',rotate:-x*.24+'deg',opacity:.92},{translate:'0 0',rotate:'0deg',opacity:1}],580,featured?0:74)
    })
 })
})()

;
(()=>{
 const {$,$$,stageWatch,auto,active,low,roll}=VoyageUI
 const atlas=$('#assets'),sheet=$('.mapSheet',atlas),legend=$('[data-rechart]',atlas)
 const items=$$('.array0 .specimen',atlas)
 let here=false,visited=false,alarm=0,start=0
 const eligible=()=>auto()&&atlas.dataset.leaf==='icons'
 const state=key=>{
   clearTimeout(alarm)
   if(key)sheet.dataset.paper=key
   else delete sheet.dataset.paper
 }
 items.forEach((item,i)=>{
   // Print across the first open leaf, with a slight breath between rows.
   const lag=412+56*i+34*Math.floor(i/4)
   item.style.setProperty('--ink-time',lag+'ms')
 })
 const stop=()=>{state(null);visited=true}
 function spread(){
    if(!eligible()||!active()){stop();return}
    start=performance.now()
    state('opening')
    visited=true
    alarm=setTimeout(stop,1548)
 }
 function again(){
   if(!eligible()||!active())return
   roll($('svg',legend),[{rotate:'0deg'},{rotate:'-360deg'}],514)
   if(sheet.dataset.paper==='folded'){spread();return}
   if(sheet.dataset.paper==='closing')return
   if(sheet.dataset.paper==='opening'&&performance.now()-start<955){
      // Repeated input during the flip is coalesced into one more pass.
      clearTimeout(alarm);alarm=setTimeout(again,1010-(performance.now()-start))
      return
   }
   state('closing')
   alarm=setTimeout(spread,550)
 }
 const arm=()=>{
   if(!eligible()){stop();return}
   visited=false;state('folded')
 }
 arm()
 stageWatch(sheet,on=>{
   here=on
   if(on){if(!visited&&eligible())spread()}
   else arm()
 },0,{cue:true,dwell:64,inset:.18,portion:.57})
 // No category leaves hidden hit boxes or a timer behind.
 atlas.addEventListener('click',e=>{
    if(e.target.closest('[data-rechart]'))return
    if(e.target.closest('[data-shelf]')){
       stop()
       return
    }
    if(sheet.dataset.paper==='folded'&&sheet.contains(e.target)){spread();return}
    if(sheet.contains(e.target)&&e.target.closest('button')&&sheet.dataset.paper)stop()
 },true)
 sheet.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&sheet.dataset.paper)stop()})
 legend.onclick=again
 low.addEventListener?.('change',()=>{if(here)stop();else arm()})
 document.addEventListener('quietAll',()=>{
   if(sheet.dataset.paper&&sheet.dataset.paper!=='folded')stop()
 })
 window.addEventListener('beforeprint',stop)
})()

;
(()=>{
 const {$,$$,press,auto,active,stageWatch,roll}=VoyageUI
 const strip=$('.freightStrip'),view=$('#freightViewer'),part=s=>$(s,view)
 const tiles=$$('[data-freight]',strip),ids=[...new Set(tiles.map(b=>b.dataset.freight))]
 const states=$$('[data-state]',view),pick=part('.cargoPicture'),body=part('.freightBody')
 const category=part('[data-category]'),measure=part('[data-measure]'),ticker=part('[data-ordinal]')
 const label=part('.freightCaption h3'),periods=$$('.grips b',view),capsule=part('.lidGroup'),times=part('.gripGroup')
 const item=(index,open)=>tiles.find(el=>el.dataset.freight===ids[index]&&(!el.dataset.lid||Number(el.dataset.lid)===open))
 let current=0,lid=0,source,closing=false,cycle=0,flight
 const skippable=()=>auto()&&!document.hidden&&typeof Element.prototype.animate==='function'
 const ease='cubic-bezier(.19,.72,.19,1)'
 // On a scroll, keep each painted icon in place; the two ranks catch a small wave in succession.
 for(const list of [$('.loadList',strip),$('.prizeList',strip)]){
   let seen=false
   stageWatch(list,show=>{
     if(!show||seen||!auto()||!active())return
     seen=true
     const prize=list.classList.contains('prizeList')
     $$('.freightArt',list).forEach((slot,i)=>{
       const lag=prize?Math.floor(i/2)*88+(i%2)*185:(i%4)*53+Math.floor(i/4)*97
       rollSeat(slot,lag,prize&&i%2)
     })
   },0,{cue:true,inset:.14,portion:.55,dwell:50})
 }
 function rollSeat(el,delay,up){
   if(!skippable())return
   el.animate([{transform:'none'},{transform:'translateY('+(up?-9:-4.8)+'%) rotate('+(up?2:-1.7)+'deg)',offset:.41},{transform:'translateY(1.3%)',offset:.74},{transform:'none'}],{delay,duration:up?566:458,easing:'ease-in-out'})
 }
 const pad=i=>('0'+i).slice(-2)
 const sparks=()=>{
   if(!skippable())return
   const fx=[[18,28,24,-6],[70,12,16,7],[87,40,21,6],[32,9,14,-3],[72,26,11,1]]
   for(const [i,[x,y,w,dx]] of fx.entries()){
      const s=document.createElement('i')
      s.className='glint';s.setAttribute('aria-hidden','true')
      s.style.cssText='width:'+w+'px;height:'+w+'px;left:'+x+'%;top:'+y+'%'
      pick.append(s)
      const a=s.animate([{opacity:0,transform:'translateY(15px) rotate(-40deg) scale(.2)'},{opacity:1,transform:'translateY(0) rotate(0) scale(1)',offset:.42},{opacity:0,transform:'translate('+dx+'px,-13px) rotate(31deg) scale(.2)'}],{duration:529,delay:120+36*i,easing:'ease-out',fill:'backwards'})
      a.onfinish=()=>s.remove()
   }
 }
 const zoom=(button,img)=>{
   const r=$('img',button).getBoundingClientRect(),p=pick.getBoundingClientRect()
   const k=img.naturalWidth/Math.max(1,img.naturalHeight)||1
   const h=Math.min(r.width/k,r.height),H=Math.min(p.width/k,p.height)
   const x=r.x+r.width/2-p.x-p.width/2,y=r.bottom-h/2-p.y-p.height/2
   return 'translate('+x+'px,'+y+'px) scale('+Math.min(1,h/Math.max(1,H))+')'
 }
 function render(index,state,how){
   const tile=item(index,state)
   current=index;lid=state
   const prize=!!tile.dataset.prize,icon=$('img',tile)
   const name=prize?tile.dataset.prize:icon.alt
   ticker.textContent=pad(index+1)+' / '+pad(ids.length)
   category.textContent=prize?'倍率宝箱':'装船货物'
   label.textContent=name;measure.textContent=prize?'×'+tile.dataset.factor:tile.dataset.mass+' kg'
   if(!prize){
      const t=tile.dataset.times.split(',')
      periods.forEach((p,i)=>p.textContent=t[i]+' s')
      if(capsule.contains(document.activeElement))part('[data-dismiss]').focus({preventScroll:true})
   }
   capsule.hidden=!prize;times.hidden=prize
   states.forEach(b=>press(b,Number(b.dataset.state)===state))
   const hero=icon.cloneNode(false)
   hero.loading='eager';hero.decoding='sync';hero.removeAttribute('data-pic')
   flight?.cancel();pick.replaceChildren(hero)
   if(!skippable())return
   if(how==='zoom'){
      const from=zoom(tile,icon)
      flight=pick.animate([{transform:from},{transform:'translate(0,-1%) scale(1.025)',offset:.78},{transform:'none'}],{duration:327,easing:ease})
      for(const el of [part('.freightHead'),part('.cargoHalo'),part('.freightCaption'),part('.freightFoot'),...$$('.cargoArrow',view)])
         roll(el,[{opacity:.24},{opacity:1}],281)
   }else if(how==='lid'){
      roll(hero,[{transform:'scale(.99,.87)'},{transform:'scale(1.04,1.07)',offset:.42},{transform:'scale(.996,.986)',offset:.79},{transform:'none'}],363,'ease-out')
   }else roll(hero,[{scale:.94,opacity:.67},{scale:1,opacity:1}],245)
   if(prize&&state)sparks()
 }
 function open(b){
   if(view.open||closing)return
   source=b;cycle++
   document.dispatchEvent(new Event('quietAll'))
   if(skippable())view.dataset.shade='clear'
   view.showModal()
   if(view.dataset.shade){
      getComputedStyle(view,'::backdrop').opacity
      delete view.dataset.shade
   }
   render(ids.indexOf(b.dataset.freight),Number(b.dataset.lid||0),'zoom')
 }
 function close(immediate=false){
   if(!view.open||closing)return
   closing=true
   const mark=++cycle
   const finish=()=>{
      if(cycle!==mark)return
      view.close();delete view.dataset.shade;closing=false
      pick.replaceChildren()
      source?.focus({preventScroll:true})
      source=null
   }
   const from=getComputedStyle(pick).transform
   flight?.cancel()
   if(immediate||!skippable()){finish();return}
   view.dataset.shade='clear'
   const isOrigin=source===item(current,lid)
   if(isOrigin&&pick.firstElementChild){
     const to=zoom(source,pick.firstElementChild)
     flight=pick.animate([{transform:from},{transform:to}],{duration:204,easing:'cubic-bezier(.34,0,.56,1)',fill:'both'})
   }
   const exit=body.animate([{opacity:1},{opacity:0}],{duration:isOrigin?210:178,easing:'ease-in',fill:'backwards'})
   exit.onfinish=exit.oncancel=finish
   setTimeout(()=>{if(closing&&cycle===mark)finish()},263)
 }
 function next(delta){
    if(closing||!view.open)return
    const i=(current+delta+ids.length)%ids.length
    render(i,item(i,0).dataset.prize?lid:0,'browse')
 }
 for(const b of tiles)b.onclick=()=>open(b)
 for(const b of states)b.onclick=()=>{if(!closing)render(current,Number(b.dataset.state),'lid')}
 for(const b of $$('[data-browse]',view))b.onclick=()=>next(Number(b.dataset.browse))
 part('[data-dismiss]').onclick=()=>close()
 view.addEventListener('cancel',e=>{e.preventDefault();close()})
 view.addEventListener('click',e=>{if(e.target===view)close()})
 view.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      next(e.key==='ArrowLeft'?-1:1)
   }
 })
 window.addEventListener('pagehide',()=>close(true))
})()
