(()=>{
const r=document.getElementById('wardrobe').attachShadow({mode:'open'})
r.innerHTML=`<style>
:host{display:block;color:white;font:14px/1.5 Inter,system-ui,sans-serif}
*{box-sizing:border-box}
main{display:grid;grid-template-columns:55% 45%;background:#0d171a;border:1px solid #ffffff16;border-radius:26px;overflow:hidden}
section{padding:clamp(20px,3vw,40px)}
h2{font-size:clamp(24px,3vw,34px);letter-spacing:-.05em;margin:0}
p,small{color:#a7bbbb;margin:4px 0 15px}
h4{margin:18px 0 7px;font-size:13px;font-weight:550;color:#c2d4d3}
button{color:#d2e0df;background:#ffffff08;font:inherit;border:1px solid transparent;cursor:pointer;padding:7px 12px;border-radius:11px;transition:.18s}
button:hover{background:#ffffff15}
button[aria-pressed=true]{color:#a1ffdb;border-color:#76efbe55;background:#76efbe16}
.choices,footer{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.stage{position:relative;min-height:500px;background:radial-gradient(ellipse at 50% 49%,#192e33aa,#061213f5),url(chamber.png) center/cover;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;perspective:940px}
.stage:active{cursor:grabbing}
.stage:focus-visible{outline:2px solid #76efbe;outline-offset:-3px}
#pivot,.box,.spark,.ring{position:absolute;transform-style:preserve-3d}
#pivot{top:48%;left:50%;width:0;height:0}
.box i{position:absolute;display:block;backface-visibility:hidden;image-rendering:pixelated}
.ring{width:218px;height:218px;border:1px solid #8effda80;border-radius:50%;box-shadow:0 0 38px #61ffc530,inset 0 0 38px #61ffc521;transform:translate3d(-109px,52px,0) rotateX(90deg)}
.spark{width:5px;height:5px;background:currentColor;box-shadow:0 0 9px currentColor}
footer{position:absolute;bottom:15px;left:0;right:0;justify-content:center}
footer button{background:#091319cc}
footer input{accent-color:#76efbe;width:30%}
.tag{position:absolute;left:20px;top:18px;color:#94eeca;font-size:11px;letter-spacing:.15em}
@media(max-width:790px){main{grid-template-columns:1fr}.stage{min-height:415px}section{padding-top:12px}}
</style><main><div class="stage" tabindex="0" aria-label="Вращение персонажа стрелками или мышью"><span class="tag">COBRAVISUAL　/　3D</span><div id="pivot"></div><footer><button>Спереди</button><input type="range" min="-180" max="180" aria-label="Поворот"><button>Сзади</button></footer></div><section><h2>Примерочная</h2><p>Потяни персонажа, чтобы рассмотреть образ со всех сторон.</p></section></main>`
const q=s=>r.querySelector(s),stage=q('.stage'),pivot=q('#pivot'),slider=q('input'),panel=q('section')
function el(parent,tag,cls){const e=document.createElement(tag);e.className=cls||'';parent.append(e);return e}
let angle=155,drag,cap=0,aura=0,hat=1,back,stars=[],frames=[]
function rotate(a){angle=((a+180)%360+360)%360-180;slider.value=angle;pivot.style.transform='scale('+Math.min(1,stage.clientWidth/335,stage.clientHeight/500)+') rotateX(-9deg) rotateY('+angle+'deg)'}
new ResizeObserver(()=>rotate(angle)).observe(stage)
stage.onpointerdown=e=>{if(e.target.closest('footer'))return;stage.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
stage.onpointermove=e=>{if(drag)rotate(drag[1]+(e.clientX-drag[0])*.75)}
stage.onlostpointercapture=()=>drag=null
stage.onkeydown=e=>{if(e.target===stage&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(angle+(e.key==='ArrowRight'?12:-12))}}
slider.oninput=()=>rotate(+slider.value)
q('footer button').onclick=()=>rotate(-15);q('footer button:last-child').onclick=()=>rotate(165)
function box(x,y,z,w,h,d,c,rot=''){
 const e=el(pivot,'div','box')
 e.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) '+rot
 return [0,180,90,-90,90,-90].map((a,i)=>{
 const f=el(e,'i'),W=i===2||i===3?d:w,H=i>=4?d:h,Z=i>=4?h:i>=2?w:d
 f.style.cssText='width:'+W+'px;height:'+H+'px;left:'+(-W/2)+'px;top:'+(-H/2)+'px;transform:rotate'+(i>=4?'X':'Y')+'('+a+'deg) translateZ('+Z/2+'px);background:'+c+';filter:brightness('+[1,.93,.8,.72,1.14,.55][i]+')'
 return f
 })
}
const mint='#66efbe',black='#17242e'
function model(){
 pivot.replaceChildren();el(pivot,'div','ring');back=null
 const head=box(0,-120,0,80,80,80,'#202e39')
 head[0].style.background='linear-gradient(#1b2935 25%,transparent 25%),linear-gradient(90deg,#202e39 12.5%,#f0bf99 12.5% 87.5%,#202e39 87.5%)'
 for(const s of [-1,1]){
 box(s*19,-113,41,20,10,2,'#fff');box(s*15,-113,43,10,10,2,'#167769')
 box(s*60,-20,0,40,120,40,'linear-gradient(#30414a 0 22%,#182731 22% 68%,#5de3b9 68% 76%,#1b2c33 76% 88%,#efbc95 88%)')
 box(s*20,100,0,39.8,120,40,'linear-gradient(#202f39 46%,#283a43 46% 60%,#1c2933 60% 83%,#101e23 83% 95%,#72ddbb 95%)')
 }
 box(0,-94,41,20,5,2,'#af715b')
 const body=box(0,-20,0,80,120,40,black)
 body[0].style.background='url(logo.png) center 44% / 54px auto no-repeat,linear-gradient(#32474b 12%,#16242f 12% 87%,#325251 87% 92%,#15232b 92%)'
 if(hat===1){box(0,-148,0,86,13,86,'#efac36');for(const x of [-36,0,36])for(const z of [-36,36])box(x,-160,z,13,16,13,'#ffda67');box(0,-148,44,10,10,4,mint)}
 if(hat===2)for(const s of [-1,1]){box(39*s,-119,0,15,37,35,black);box(47*s,-119,0,5,24,24,mint);box(s*39,-147,0,8,36,13,black);box(0,-164,0,84,8,13,black)}
 if(hat===3)for(const s of [-1,1]){box(40*s,-154,0,21,21,20,'#ae4260');box(49*s,-172,0,14,20,14,'#fe6a78')}
 if(cap>=0){back=box(0,4,-47,100,160,6,'#153e40','rotateX(-16deg)')[1];back.style.backgroundSize='640% 340%';back.style.backgroundPosition='2.25% 3%'}
 stars=aura<0?[]:Array.from({length:44},()=>el(pivot,'span','spark'))
 draw(0)
}
const colors=['#50ffc0','#a4eaff','#ff8746','#bb93ff','#ff9ac9','#ffe16f','#b060ff','#45caff','#ff6483','#fff']
function draw(t){
 if(back&&frames[cap])back.style.backgroundImage='url('+frames[cap][Math.floor(t*12)%frames[cap].length]+')'
 stars.forEach((s,i)=>{
 let a=i*2.4+t*1.6,y=145-((i*33+t*48)%300),radius=100+12*Math.sin(a*3)
 if(aura===0)y=100*Math.sin(a*.5+t)
 if(aura===3)y=95*Math.sin(a+i%2*3.14)
 if(aura===5)y=-174+6*Math.cos(a*6),radius=68
 if(aura===6)y=138*Math.sin(a),radius=124
 if(aura===7)y=112+15*Math.sin(a*4)
 if(aura===8)a=i%2*Math.PI+t*3-i*.036,y=Math.cos(a)*96
 if(aura===4||aura===1)y=-y
 s.style.color=aura===9?'hsl('+((i*9+t*60)%360)+' 95% 73%)':colors[aura]
 s.style.transform='translate3d('+Math.cos(a)*radius+'px,'+y+'px,'+Math.sin(a)*radius+'px) rotateY('+(-angle)+'deg) rotateZ('+i*23+'deg) scale('+(1+.5*Math.sin(i+t*2))+')'
 })
}
function group(title,options,selected,set){
 el(panel,'h4').textContent=title
 const g=el(panel,'div','choices')
 options.forEach((v,i)=>{const b=el(g,'button');b.textContent=v;b.setAttribute('aria-pressed',i===selected);b.onclick=()=>{for(const x of g.children)x.setAttribute('aria-pressed',x===b);set(i);model()}})
}
group('Плащ',['Нет','Изумруд','Сверхновая','Магма','Ледник'],1,i=>{cap=i-1;rotate(155)})
group('Аура',['Нет','Кобра','Иней','Искры','Орбиты','Сакура','Корона','Затмение','Прилив','Кометы','Призма'],1,i=>aura=i-1)
group('Аксессуар',['Нет','Корона','Наушники','Рожки'],1,i=>{hat=i;rotate(-25)})
el(panel,'p').textContent='Демо · Ауры и аксессуары показаны схематично. Образ не меняет скин в игре.'
model();rotate(angle)
let timer,loaded=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
new IntersectionObserver(([entry])=>{
 clearInterval(timer)
 if(!entry.isIntersecting)return
 if(!loaded){loaded=true;fetch('cape-frames.json').then(res=>res.json()).then(data=>{frames=data;draw(0)}).catch(()=>{loaded=false})}
 if(!reduced.matches)timer=setInterval(()=>{if(!document.hidden)draw(performance.now()/1000)},50)
},{rootMargin:'150px'}).observe(stage)
})()
