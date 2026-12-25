document.querySelectorAll('.install').forEach(link => {
  link.onclick = () => { document.querySelector('#instructions').open = true }
})

// Illustrative data. Each canvas glyph represents one saved link.
const canvas = document.querySelector('.archive canvas')
const context = canvas.getContext('2d')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const columns = 48
const total = 1248
const working = 960
const mark = new Path2D('M0 2 Q0 0 2 0 H12 Q14 0 14 2 V19 L7 14 L0 19 Z')
const links = Array.from({length:total}, (_, index) => index)
for (let i = total - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1))
  ;[links[i], links[j]] = [links[j], links[i]]
}
// Preserve reading order as the scattered marks form a character after cleanup.
let good = 0, bad = 0
const marks = links.map((value, i) => {
  const broken = value >= working
  const n = broken ? bad++ : good++
  const x = i % columns * 20 + 3
  const y = Math.floor(i / columns) * 25 + 12
  if (!broken) {
    const col = n % 30
    const row = Math.floor(n / 30)
    const notch = Math.max(0,row - 22) * (1 - Math.abs(col - 14.5)/14.5)
    return {x,y,broken,tx:248 + col*15.5,ty:28 + row*19 - notch*11}
  }
  return {x,y,broken,hit:Infinity}
})

// Spread the shots across the grid. Each impact clears its nearby cluster.
const dead = marks.filter(m=>m.broken)
const burst = []
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)
function planVolley() {
  burst.length = 0
  // Ease from deliberate shots into a quick finish over the same 5.25 seconds.
  const hitTime = i => {
    const u = i / 15
    return 2600 + 3150*u + 2100*(1-(1-u)**3)
  }
  for (const m of dead) m.featured = false
  for (let i=0; i<16; i++) {
    const available = dead.filter(m=>!m.featured)
    const candidates = available.filter(m=>burst.every(other=>distance(m,other)>115)
      && (!i || distance(m,burst[i-1])>340))
    const pool = candidates.length ? candidates : available
    const target = pool[Math.floor(Math.random()*pool.length)]
    target.featured = true
    target.hit = hitTime(i)
    burst.push(target)
  }
  for (const m of dead) {
    if (m.featured) continue
    const nearest = burst.reduce((a,b)=>distance(m,a)<distance(m,b)?a:b)
    m.hit = nearest.hit + Math.min(170,distance(m,nearest)*.85)
  }
}
planVolley()
const captions = [
  [1,'Summer festival 2014','404 · Page not found'],
  [5,'Vintage camera shop','410 · Gone for good'],
  [8,'That pasta recipe','404 · Page not found'],
  [13,'Old portfolio','404 · Page not found']
]
const popup = document.querySelector('.callout')
const mascot = document.querySelector('.pal')
const eyes = mascot.querySelectorAll('ellipse')
const laser = document.createElement('canvas')
laser.className = 'laser'
laser.setAttribute('aria-hidden','true')
canvas.closest('.archive').append(laser)
const beam = laser.getContext('2d')
new ResizeObserver(([entry])=>{
  laser.width = Math.round(entry.contentRect.width*2)
  laser.height = Math.round(entry.contentRect.height*2)
  beam.scale(2,2)
}).observe(laser)

function fire(x,y,age) {
  const charge = ease((age+650)/440)
  const kick = ease((age+170)/100)*(1-ease((age+70)/270))
  mascot.style.transform = 'translate('+kick*7+'px,'+(-kick*10)+'px) rotate('+(12+kick*9)+'deg)'
  const bounds = laser.getBoundingClientRect()
  const field = canvas.getBoundingClientRect()
  const tx = field.left-bounds.left + x*field.width/960
  const ty = field.top-bounds.top + y*field.height/680
  const flash = ease((age+210)/95)*(1-ease(age/150))
  beam.save()
  beam.globalAlpha = ease((age+480)/140)*(1-ease(age/180))
  beam.lineCap = 'round'
  beam.shadowColor = '#6941ff'
  for(const eye of eyes) {
    const rect = eye.getBoundingClientRect()
    const sx = rect.left-bounds.left+rect.width/2
    const sy = rect.top-bounds.top+rect.height/2
    beam.shadowBlur = 8+charge*14
    beam.fillStyle = '#7064ff'
    beam.beginPath()
    beam.arc(sx,sy,3+charge*3,0,Math.PI*2)
    beam.fill()
    if (flash) {
      beam.strokeStyle = '#6440ed'
      const reach = ease((age+210)/210)
      beam.beginPath()
      beam.moveTo(sx,sy)
      beam.lineTo(sx+(tx-sx)*reach,sy+(ty-sy)*reach)
      beam.lineWidth = 7*flash
      beam.stroke()
      beam.lineWidth = 2.5*flash
      beam.strokeStyle = 'white'
      beam.stroke()
    }
  }
  if(age>=0) {
    beam.translate(tx,ty)
    beam.fillStyle='#ffdf66'
    beam.beginPath()
    for(let i=0;i<20;i++){
      const radius=(i%2?12:35)*(1+age/300)
      beam.lineTo(radius*Math.cos(i*Math.PI/10),radius*Math.sin(i*Math.PI/10))
    }
    beam.fill()
  }
  beam.restore()
}
function shots(t) {
  beam.clearRect(0,0,laser.width,laser.height)
  if (mascot.style.transform) mascot.style.removeProperty('transform')
  popup.hidden=true
  // Peek above the folder, crouch, spring up, then duck as the grid reforms.
  const crouch = Math.sin(Math.PI*ease((t-1850)/290))
  const rise = ease((t-2030)/300)
  const bounce = Math.sin(Math.PI*ease((t-2090)/420))
  const hide = ease((t-7990)/410)
  const peek = ease((t-13300)/500)
  const height = 32 + crouch*10 - rise*51 - bounce*13 + hide*102 - peek*51
  mascot.style.translate = '0 '+height+'%'
  mascot.style.transform = 'rotate('+(rise*(1-hide)*12)+'deg)'
  mascot.style.setProperty('--arms',rise*(1-hide))
  for (const [index,title,reason] of captions) {
    const target = burst[index]
    const age = t-target.hit
    if (age < -180 || age > 880) continue
    const x=target.x+7, y=target.y+9
    popup.hidden=false
    updateText(popup.firstElementChild,title)
    updateText(popup.lastElementChild,reason)
    popup.style.left=Math.max(31,Math.min(69,x/9.6))+'%'
    popup.style.top=y/6.8+'%'
    popup.style.transform='translate(-50%,'+(y<310?'48%':'-148%')+')'
    popup.style.opacity=ease((age+180)/120)*(1-ease((age-700)/180))
  }
  for (const target of burst) {
    const age=t-target.hit
    const speed = 1.5 + .5*ease((t-5400)/1800)
    if(age*speed >= -210 && age*speed <= 180) fire(target.x+7,target.y+9,age*speed)
  }
  context.fillStyle='#ef532f'
  for(const m of marks){
    const age=(t-m.hit)/320
    if(!m.broken || age<0 || age>1) continue
    const size=(1-age)*(m.featured?13:5)
    for(let j=0;j<6;j++){
      const angle=j*Math.PI/3
      const r=age*(m.featured?106:33)
      context.fillRect(m.x+7+r*Math.cos(angle),m.y+9+r*Math.sin(angle),size,size)
    }
  }
}
const phase = document.querySelector('#phase')
const badge = document.querySelector('.totals span')
const counter = badge.querySelector('b')
function ease(x) {
  x = Math.max(0,Math.min(1,x))
  return x*x*(3-2*x)
}
function updateText(element, value) {
  if (element.textContent !== String(value)) element.textContent = value
}
function paint(t) {
  context.clearRect(0,0,960,680)
  const sweep = (t-550)/1400*960
  const out = ease((t-12450)/1350)
  const bounce = Math.sin((t-6100)/400)*10
  let detected = 0
  for (const {x,y,tx,ty,broken,hit} of marks) {
    const enter = ease((t-y*.68-x*.28)/510)
    if (broken && x <= sweep) detected++
    if (broken && t >= hit) continue
    const mix = broken ? 0 : ease((t-8250-y*.8)/1400)
    const checked = x <= sweep
    const scale = (.92 - mix*.12)*enter
    const left = x+((tx ?? x)-x)*mix+Math.sin(y*.08)*(1-enter)*160
    const top = y+((ty ?? y)-y)*mix+(1-enter)*550+mix*bounce*(broken?-1:1)
    context.fillStyle = !checked ? '#b2abe9' : broken ? '#f26145' : '#6756d4'
    context.setTransform(scale,0,0,scale,left,top)
    context.fill(mark)
  }
  context.resetTransform()
  if (sweep>0 && sweep<960) {
    const light = context.createLinearGradient(sweep-100,0,sweep,0)
    light.addColorStop(0,'transparent')
    light.addColorStop(1,'#53eaba99')
    context.fillStyle=light
    context.fillRect(sweep-100,0,100,680)
    context.fillStyle='#245e59'
    context.fillRect(sweep,0,5,680)
  }
  shots(t)
  const face = ease((t-10050)/400)
  if (face) {
    context.save()
    context.translate(480,260+bounce)
    context.scale(face,face)
    context.fillStyle='#29243f'
    for (const x of [-90,90]) {
      context.beginPath()
      context.ellipse(x,0,17,x>0 && t>10700 && t<11000 ? 4:36,0,0,Math.PI*2)
      context.fill()
      context.fillStyle='#ffbca5'
      context.fillRect(x*1.4-26,47,52,18)
      context.fillStyle='#29243f'
    }
    context.beginPath()
    context.moveTo(-42,54)
    context.quadraticCurveTo(0,116,42,54)
    context.lineWidth=16
    context.lineCap='round'
    context.strokeStyle='#29243f'
    context.stroke()
    context.restore()
  }
  // Show the result during the sweep and drop it out before the first shot.
  updateText(counter, detected)
  const enter = ease((t-390)/150)
  const drop = Math.max(0, Math.min(1,(t-1990)/220)) ** 2
  badge.style.opacity = enter*(1-ease((drop-.7)/.3))
  badge.style.transform = `translateY(${drop*340}%) scale(${.8+.2*enter})`
  canvas.style.opacity=1-out
  const status = t < 2220 ? 'Years of bookmarks…'
    : t < 8250 ? 'Zapping dead bookmarks…'
    : 'Your favorites stay ✓'
  updateText(phase, status)

}
let visible=false, frame, elapsed=0, last
function tick(now) {
  if (last === undefined || now-last>=32) {
    elapsed += last === undefined ? 0 : Math.min(100,now-last)
    last=now
    if (elapsed >= 13800) { elapsed %= 13800; planVolley() }
    paint(elapsed)
  }
  frame=requestAnimationFrame(tick)
}
function sync() {
  cancelAnimationFrame(frame)
  last=undefined
  if (reduced.matches) paint(1950)
  else if (visible && !document.hidden) frame=requestAnimationFrame(tick)
}
paint(1950)
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  sync()
}).observe(canvas)
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',sync)

const feature=document.querySelector('.feature-section')
const steps=[...feature.querySelectorAll('.benefit')]
const ribbon=document.querySelector('.ribbon div')
const stack = feature.querySelector('.feature-copy')
const capture = matchMedia('(prefers-reduced-motion:no-preference) and (min-width:761px) and (min-height:550px)')
function sizeStage() {
  feature.classList.remove('compact')
  if (capture.matches && stack.offsetHeight > innerHeight - 112) feature.classList.add('compact')
  scrollScene()
}
let queued=false
function updateStep(step) {
  if (feature.dataset.step === String(step)) return
  feature.dataset.step = step
  steps.forEach((el,i) => el.classList.toggle('collected', i < step))
}
function scrollScene() {
  queued=false
  const distance=innerHeight-ribbon.parentElement.getBoundingClientRect().top
  const start = feature.getBoundingClientRect().top + feature.clientTop + parseFloat(getComputedStyle(feature).paddingTop)
  const progress = (90-start)/innerHeight
  // Separate forward and reverse thresholds prevent jitter near a trigger.
  let step = capture.matches ? Number(feature.dataset.step || 0) : 0
  if (capture.matches) {
    while (step < steps.length && progress >= .08 + step*.42) step++
    while (step > 0 && progress < .03 + (step-1)*.42) step--
  }
  ribbon.style.transform=reduced.matches?'':'translateX('+(-distance*.36)+'px)'
  updateStep(reduced.matches?0:step)
}
addEventListener('scroll',()=>{
  if (!queued) requestAnimationFrame(scrollScene)
  queued=true
},{passive:true})
addEventListener('resize',sizeStage)
document.fonts.ready.then(sizeStage)
reduced.addEventListener('change',sizeStage)
sizeStage()
