const $ = id => document.getElementById(id)
const icons = {
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
  quote:'M4 5h6v8q0 5-6 6v-3q3-1 3-4H4zM15 5h6v8q0 5-6 6v-3q3-1 3-4h-3z',
  menu:'M2 5h20M2 12h20M2 19h20',close:'M5 5l14 14M5 19 19 5',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6',
  copy:'M8 8h13v13H8zM4 16H3V3h13v1',
  prev:'M6 5v14m13-14L9 12l10 7z',next:'M18 5v14M5 5l10 7-10 7z',
  play:'M6 4v16l13-8z',pause:'M7 5v14M17 5v14',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'
}
function icon(name) {
  return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))

let zh=false
const tr=(en,cn)=>zh?cn:en
const tasks=[
 ['video','Video Player','视频播放器','Review three clips in SlatePort. Loop a jellyfish sequence, bookmark a frame, then check the next clip’s metadata.','在 SlatePort 中查看三段视频，循环播放水母片段，添加书签，再查看下一段视频的媒体信息。',
 'Pause the woodland scene|Expand the local video queue|Seek to the four-second mark|Open playback speeds|Select 1.25× speed|Open the repeat options|Choose Repeat All|Switch to the jellyfish clip and pause|Open the Playback menu|Set the loop start (A)|Seek to the end of the segment|Set the loop end (B)|Enable A–B repeat|Open the Bookmarks tab|Bookmark the frame at 00:08|Select Sintel in the queue|Play Sintel and pause the action|Scrub to the six-second mark|Inspect the video and audio tracks',
 '暂停林间画面|展开本地视频队列|跳转到第 4 秒|打开倍速菜单|选择 1.25 倍速|展开循环播放选项|选择全部循环|切换到水母视频并暂停|打开播放菜单|设置循环起点 A|拖动进度条定位片段结尾|设置循环终点 B|启用 A–B 区间循环|打开书签面板|在 00:08 添加书签|从队列中选中 Sintel|播放并暂停在动作画面|跳转到第 6 秒|查看视频和音轨信息'],
 ['coast','Image Editor','图片编辑器','Compare grayscale and color in BatchBright, adjust the light, and export the coastal photograph as a JPEG.','在 BatchBright 中比较黑白和彩色效果，调整明暗并将海岸照片导出为 JPEG。',
 'Open the coastal photograph|Browse image filters|Preview the grayscale conversion|Review the monochrome edit in History|Undo grayscale and select Crop|Frame the shoreline with a crop box|Keep the full frame and flip horizontally|Preview a brightness adjustment|Raise the brightness|Apply the brighter exposure|Inspect the background layer|Preview a vignette|Apply the darker edges|Check the edit history|Open the export dialog|Compare output formats|Select JPEG and set the quality|Verify the export confirmation|Inspect the finished photograph',
 '打开海岸照片|展开滤镜菜单|预览灰度转换|在历史面板查看黑白效果|撤销灰度处理并选择裁剪|框选海岸线区域|保留完整画面并水平翻转|预览亮度调整|调高亮度|应用亮度调整|查看背景图层|预览暗角效果|应用暗角|检查编辑历史|打开导出窗口|查看可用格式|选择 JPEG 并调整质量|确认导出成功|查看最终照片'],
 ['deck','Slides','幻灯片','Turn SlideForge’s Photo Story template into a three-slide presentation about waves on the Pacific coast.','在 SlideForge 中从 Photo Story 模板开始，制作并放映三页太平洋海岸主题幻灯片。',
 'Start with the Photo Story template|Enter the Pacific Coast subtitle|Browse the design themes|Choose Studio and edit the title|Apply the Ocean Waves title|Set the photograph as the background|Hide the panels to check the cover|Review the slide thumbnails|Select the overview slide|Enter the Breaking Waves heading|Apply the new heading|Write a caption about the foam|Check the second slide in the sidebar|Open the two-column layout|Title the slide Across the Bay|Label the open water|Label the rocky shore|Open the Slide Show menu|Present the cover slide|Advance to Breaking Waves|Finish with Across the Bay',
 '从 Photo Story 模板新建|输入副标题 Pacific Coast|浏览设计主题|选择 Studio 主题并编辑标题|应用标题 Ocean Waves|设置海岸照片为背景|收起面板查看封面|查看幻灯片缩略图|选中第二页概览|输入标题 Breaking Waves|应用新标题|添加浪花说明文字|在侧边栏检查第二页|打开第三页双栏版式|设置标题 Across the Bay|标注开阔水域|标注岩石海岸|打开放映菜单|从封面开始放映|切换至 Breaking Waves|放映末页 Across the Bay']
]
let task=0,step=0,timer=null
function selectButton(container,index){
  Array.from(container.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
}
function stop(){
  clearInterval(timer)
  timer=null
  $('play').innerHTML=icon('play')
  $('play').setAttribute('aria-label',tr('Play','播放'))
}
function showFrame(i){
  const items=$('steps').children
  step=i
  const label=items[i].textContent
  $('current-action').textContent=label
  $('frame').src='assets/'+tasks[task][0]+(i+1)+'.webp'
  $('frame').alt=$('task-name').textContent+' — '+label
  $('counter').textContent=(i+1)+' / '+items.length
  $('range').value=i+1
  $('range').setAttribute('aria-valuetext',(i+1)+' / '+items.length+' · '+label)
  if(i+1<items.length){
    const preload=new Image()
    preload.src='assets/'+tasks[task][0]+(i+2)+'.webp'
  }
  $('prev').disabled=i===0
  $('next').disabled=i===items.length-1
  if($('next').disabled)stop()
  Array.from(items).forEach((item,j)=>item.firstChild.setAttribute('aria-current',i===j))
  const active=items[i].getBoundingClientRect(), list=$('steps').getBoundingClientRect()
  if(active.top<list.top||active.bottom>list.bottom)$('steps').scrollTop+=active.top-list.top-(list.height-active.height)/2
}
function jump(i){stop();showFrame(i)}
function showTask(t,index=0){
  stop()
  task=t
  const [,en,cn,goal,goalCN,actions,actionsCN]=tasks[t]
  $('task-name').textContent=tr(en,cn)
  $('goal').textContent=tr(goal,goalCN)
  const steps=tr(actions,actionsCN).split('|')
  $('steps').replaceChildren(...steps.map((label,i)=>{
    const li=document.createElement('li'), b=document.createElement('button')
    b.textContent=label
    b.onclick=()=>jump(i)
    li.append(b)
    return li
  }))
  $('steps').scrollTop=0
  $('range').max=steps.length
  selectButton($('app-tabs'),t)
  showFrame(index)
}
$('range').oninput=e=>jump(Number(e.target.value)-1)
$('prev').onclick=()=>jump(step-1)
$('next').onclick=()=>jump(step+1)
$('play').onclick=()=>{
  if(timer)return stop()
  if($('next').disabled)showFrame(0)
  $('play').innerHTML=icon('pause')
  $('play').setAttribute('aria-label',tr('Pause','暂停'))
  timer=setInterval(()=>showFrame(step+1),2200)
}
const viewer=document.querySelector('.viewer'), box=$('lightbox')
$('zoom').onclick=()=>{
  if(box.open){box.close();return}
  box.append(viewer)
  box.showModal()
  $('zoom').setAttribute('aria-label',tr('Exit full view','退出大图'))
}
$('close-view').onclick=()=>box.close()
box.onclick=e=>{if(e.target===box)box.close()}
box.onclose=()=>{
  document.querySelector('.demo').prepend(viewer)
  $('zoom').setAttribute('aria-label',tr('Enlarge screenshot','放大截图'))
  $('zoom').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
  if(!box.open&&!viewer.contains(document.activeElement))return
  if(e.target===$('range')||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    $(e.key==='ArrowLeft'?'prev':'next').click()
  }
})
let bench=0
const diagram=$('diagram')
document.querySelectorAll('.paper-figure').forEach((button,i)=>{
  button.onclick=()=>{
    const img=diagram.querySelector('img'), source=button.querySelector('img')
    img.src=source.src
    img.alt=source.alt
    $('fig-name').textContent=tr('Figure ','图 ')+(i+2)
    $('close-figure').setAttribute('aria-label',tr('Close figure','关闭图片'))
    diagram.showModal()
    diagram.querySelector('.scroll-figure').scrollTo(0,0)
  }
})
$('close-figure').onclick=()=>diagram.close()
diagram.onclick=e=>{if(e.target===diagram)diagram.close()}
const results=[
 ['OSWorld',244,['Overall','Chrome','GIMP','Calc','Impress','Writer','Thunderbird','VLC','VS Code'],[41.39,28.26,53.85,27.66,48.94,56.52,66.67,47.06,30.43],[56.97,58.70,84.62,31.91,53.19,65.22,73.33,58.82,60.87]],
 ['SoftwareGym-Bench',120,['Overall','Image','Mail','PDF','Music','Code','Forum','Writer','Browser','Video','Slides','Spreadsheet','Chat'],[25.8,20,30,40,30,10,40,20,10,20,30,20,40],[40,40,40,60,50,70,40,30,60,20,20,10,40]]
]
function showResults(i){
  bench=i
  selectButton($('bench-tabs'),i)
  const [name,total,labels,base,sft]=results[i]
  const fmt=n=>n.toFixed(i?1:2)
  $('bench-name').textContent=name
  $('sample').textContent=total+tr(' tasks',' 个任务')+' · Pass@3'
  $('gain').textContent='+'+fmt(sft[0]-base[0])+tr(' percentage points',' 个百分点')
  $('finding').textContent=i
    ? tr('Pass@3 rose from 25.8% to 40.0% across 12 categories. Code editing saw the largest gain, from 10% to 70%.','在 12 类应用上，整体 Pass@3 从 25.8% 提升到 40.0%。代码编辑类提升最大，从 10% 增至 70%。')
    : tr('Training on synthesized software improved Pass@3 in all eight OSWorld domains. The largest gain was in GIMP, from 53.85% to 84.62%.','仅使用合成软件训练后，OSWorld 的八个领域均有提升。GIMP 的增幅最大，Pass@3 从 53.85% 提升至 84.62%。')
  $('chart').innerHTML=labels.map((label,j)=>
    '<div class="row"><b>'+(j?label:tr('Overall','总体'))+'</b><div><i style="width:'+base[j]+'%"></i><i style="width:'+sft[j]+'%"></i></div><span>'+fmt(base[j])+'%<strong>'+fmt(sft[j])+'%</strong></span></div>'
  ).join('')
}

Array.from($('bench-tabs').children).forEach((b,i)=>b.onclick=()=>showResults(i))
function render(){
  document.documentElement.lang=zh?'zh-CN':'en'
  document.querySelectorAll('[data-zh]').forEach(el=>{
    el.dataset.en??=el.innerHTML
    el.innerHTML=tr(el.dataset.en,el.dataset.zh)
  })
  $('app-tabs').replaceChildren(...tasks.map(([,en,cn],i)=>{
    const b=document.createElement('button')
    b.textContent=tr(en,cn)
    const count=document.createElement('span')
    count.textContent=tasks[i][5].split('|').length+tr(' steps',' 步')
    b.append(count)
    b.onclick=()=>showTask(i)
    return b
  }))
  for(const [id,en,cn] of [['close-view','Close','关闭'],['prev','Previous step','上一步'],['next','Next step','下一步'],['range','Step','步骤'],['zoom','Enlarge screenshot','放大截图']])$(id).setAttribute('aria-label',tr(en,cn))
  showTask(task,step)

  showResults(bench)
}
$('lang').onclick=()=>{zh=!zh;render()}
$('copy').onclick=async()=>{
  const label=$('copy').lastElementChild
  try{
    await navigator.clipboard.writeText($('bib').textContent)
    label.textContent=tr('Copied','已复制')
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('bib'))
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    label.textContent=tr('Select & copy','请手动复制')
  }
  setTimeout(()=>label.textContent=tr('Copy BibTeX','复制 BibTeX'),2000)
}
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('menu').setAttribute('aria-expanded',false);$('nav').classList.remove('open')}
function highlight(){
  const links=Array.from($('nav').children)
  const active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=130).pop()||links[0]
  links.forEach(a=>a.classList.toggle('active',a===active))
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()
render()

// Bake the category marks once. The image editors use their own project artwork.
function libraryIcons(){
  // Each design is drawn in a 32 x 32 box, at 3x for high density displays.
  function tile(top,bottom,shape,detail,accent='#fff'){
    const el=document.createElement('canvas')
    el.width=el.height=96
    const c=el.getContext('2d')
    c.scale(3,3)
    const grad=c.createLinearGradient(4,0,26,32)
    grad.addColorStop(0,top);grad.addColorStop(1,bottom)
    c.fillStyle=grad
    c.beginPath();c.roundRect(0,0,32,32,8);c.fill()
    c.fillStyle='white';c.fill(new Path2D(shape))
    c.strokeStyle=accent;c.lineWidth=2;c.lineCap=c.lineJoin='round'
    c.stroke(new Path2D(detail))
    return el
  }
  return [
    // Video, mail, code, spreadsheets, music and discussion forums
    tile('#22c5ef','#5241e5','M11 8 Q10 7 10 10 V22 Q10 25 12 24 L24 17 Q26 16 24 15Z','M6 11V21','#aeefff'),
    tile('#63cdff','#1663d8','M5 10H27V24H5Z','M5 11L16 18L27 11','#2c88df'),
    tile('#3460b8','#182465','','M10 11L5 16L10 21 M22 11L27 16L22 21 M19 7L13 25','#affff6'),
    tile('#36cd99','#088889','M6 7H26V11H6Z','M7 15H25V24H7Z M13 15V24 M7 19.5H25'),
    tile('#ff807e','#d52691','M13 8L25 5V21A4 3.5 0 1 1 23 18V11L15 13V23A4 3.5 0 1 1 13 20Z',''),
    tile('#9b8cff','#5943d5','M6 7H26V21H17L10 26V21H6Z','M11 12H21 M11 16H17','#8367ec'),
    // Browser, slides, word processing, PDF reader and messaging
    tile('#38dbdb','#1572dc','M23 9L18 18L9 23L14 14Z','M27 16A11 11 0 1 1 5 16A11 11 0 1 1 27 16'),
    tile('#ffb03a','#f1663e','M15 22H17V25H21V27H11V25H15Z','M6 7H26V20H6Z M10 16L14 12L17 15L22 10'),
    tile('#579bff','#3c48cb','M8 6H20L25 11V26H8Z','M12 12H17 M12 16H21 M12 20H19','#4871ea'),
    tile('#ff8487','#da3055','','M7 24C12 25 22 4 16 5C11 6 20 24 26 20C27 14 7 18 7 24Z'),
    tile('#55dcb0','#0ca395','M5 14A11 9 0 1 1 11 22L6 25L8 20Q5 18 5 14','M11 14H11.2 M16 14H16.2 M21 14H21.2','#08ad91'),
    ...['LumaLayer','BatchBright','Pixora'].map(name=>{
      const image=new Image()
      image.src='assets/'+name+'.png'
      return image
    })
  ]
}

// Keep a single viewport-sized particle layer behind the entire page.
function startMotion(){
  const sky=document.querySelector('.sky'),canvas=$('universeCanvas'),ctx=canvas.getContext('2d')
  const header=document.querySelector('.site-header')
  const movie=$('desktop-film'),toggle=$('motion-switch'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frozen=reduce.matches,inView=false,userPaused=false,internalPause=false
  let travel=Math.max(0,scrollY),heroHeight,headerHeight,gutter
  let w,h,dpr,t=0,prev=0,raf=0,mx=-500,my=-500,tx=-500,ty=-500
  const pi=Math.PI,sin=Math.sin,cos=Math.cos
  let seed=8045
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const dust=Array.from({length:920},()=>[rand(),rand(),rand(),rand()])
  const marks=libraryIcons()
  for(const mark of marks)if(mark instanceof Image)mark.onload=()=>{if(frozen)draw()}
  // Stagger the two sides. Each position cycles through a separate part of the library.
  const lanes=[
    [[.10,.76,32,2],[.24,.24,41,11],[.40,.67,28,3],[.56,.34,36,4],[.73,.76,29,9],[.91,.24,38,1]],
    [[.08,.31,29,5],[.20,.74,42,0],[.36,.29,32,7],[.51,.69,35,6],[.69,.22,39,10],[.86,.68,30,8]]
  ]
  let margins=[]
  function measureMargins(){
    const range=document.createRange()
    margins=[]
    for(const el of document.querySelectorAll('.news>*,#title,.hero-content p,.authors span,.university,.hero-cta-group a,.film-wrap')){
      range.selectNodeContents(el)
      const box=el.getBoundingClientRect()
      const rects=el.matches('#title,.hero-content p') ? Array.from(range.getClientRects()) : [box]
      const left=Math.min(...rects.map(r=>Math.min(r.left,w-r.right)))
      margins.push([box.top+scrollY,box.bottom+scrollY,Math.max(0,left-4)])
    }
  }
  function drawApps(side,birth){
    const usable=h-headerHeight
    const mobile=w<=760
    // Stay outside the text even during a fast scroll or a jump to an anchor.
    const top=Math.max(0,scrollY)
    const spacing=Math.min(1,usable/720)
    for(const [row,col,base,id] of lanes[side]){
      const phase=id*2.4+t*.49+top*.0016
      const y=headerHeight+row*usable+spacing*(12*sin(phase)+10*cos(id+top*.004))
      const docY=y+top
      let room=Math.min(w*.23,360,gutter+Math.max(0,heroHeight+headerHeight+45-docY))
      for(const [start,end,margin] of margins){
        const gap=Math.max(0,start-docY-28,docY-end-28)
        room=Math.min(room,margin+gap*1.15)
      }
      const space=Math.min(room,mobile ? 52 : 360)
      const size=Math.min(base*spacing,space*.67,mobile?23:44)
      if(size<8 || (mobile && [3,9,7,10].includes(id)))continue
      const sway=col+.10*sin(phase*1.24)+.06*cos(phase*.67)
      const x0=size*.63+(space-size*1.26)*sway
      const x=side?w-x0:x0
      const time=t*.079+.13+(id%5)*.15,cycle=Math.floor(time)
      const gleam=.5+.5*cos(phase*1.55)
      const visibility=frozen ? 1 : Math.min(1,Math.min(time-cycle,cycle+1-time)*10)
      const index=frozen?id:(id+cycle*5)%marks.length
      const mark=marks[index]
      if(!mark.width)continue
      const distance=Math.hypot(mx-x,my-y)
      const near=frozen ? 0 : Math.max(0,1-distance/118)
      const scale=size*(.87+.13*birth+.055*gleam+.14*near)
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(.17*sin(phase*.63+id))
      ctx.globalAlpha=birth*visibility*Math.min(1,(size-8)/6)*(.50+.22*gleam+.22*near)
      ctx.shadowColor='rgba(40,90,175,.24)'
      ctx.shadowBlur=scale*.30*dpr
      ctx.shadowOffsetY=scale*.11*dpr
      if(mark instanceof Image)ctx.drawImage(mark,2,9,130,130,-scale/2,-scale/2,scale,scale)
      else ctx.drawImage(mark,-scale/2,-scale/2,scale,scale)
      ctx.restore()
    }
  }
  function draw(){
    ctx.clearRect(0,0,w,h)
    // Pull the waves toward the margins as the title gives way to the text.
    const small=w<=760, blend=Math.min(1,travel/Math.max(1,heroHeight*.8))
    const wide=small?w*.36:Math.min(590,w*.335)
    const edge=Math.min(wide,gutter+Math.min(125,Math.max(45,gutter)))
    const breadth=wide+(edge-wide)*blend
    const height=heroHeight+(h-headerHeight-heroHeight)*blend
    // Fade at the actual content boundary, even when a pointer displaces particles.
    const strength=1-blend*(small?.06:.12)
    const ramp=Math.max(9,gutter*.52)
    const opacity=x=>strength*(1-blend*.93*Math.min(1,Math.max(0,(Math.min(x,w-x)-gutter)/ramp+.8)))
    const birth=frozen?1:1-Math.pow(1-Math.min(1,t/1.55),4)
    const rows=small?25:52,cols=Math.ceil(breadth/(small?4:4.7))
    mx+=(tx-mx)*.135;my+=(ty-my)*.135
    for(let side=0;side<2;side++){
      const dir=side?-1:1,origin=w*side,clock=t*.43+side*2.4+travel*.0015
      const drift=blend*dir*h*.09*sin(travel*.002+t*.21)
      for(let row=0;row<rows;row++){
        const a=row/rows
        ctx.fillStyle=['#2d6df0','#039ecb','#6962e7','#4774f6'][Math.floor(a*4)]
        for(let j=0;j<cols;j++){
          const u=(j+((t*.89+row*.07)%1))/cols
          const phase=u*6+clock*.56+a*3
          const envelope=.13+.87*Math.pow(1-u,1.32)
          const amp=(small?.46:1)*envelope
          let x=origin+dir*(u*breadth+amp*21*sin(phase+a*5))
          let y=headerHeight+drift+height*(.79-.38*(1-u)+amp*(.24*sin(phase+side*.8)+.135*cos(8*a+u*4-clock)+.19*(a-.5)))
          const noise=sin(row*451+j*121.3)
          y+=noise*(2.5+6*a)+(1-birth)*175*noise
          x+=(1-birth)*cos(j*12+row)*143
          const dx=x-mx,dy=y-my,r=dx*dx+dy*dy
          if(r<23000){const force=.46*(1-r/23000)**2;x+=dx*force;y+=dy*force}
          const fade=(1-u)**1.34
          ctx.globalAlpha=Math.min(.88,(.55+.3*sin(phase+clock))*fade)*(small?.56:1)*opacity(x)
          const size=(1.24+.79*(1+sin(clock+u*9+a*5)))*(.55+.53*fade)*(small?.78+.22*blend:1)
          ctx.fillRect(x,y,size,size)
        }
      }
      ctx.fillStyle=side?'#6454ef':'#147ef7'
      const count=Math.round((small?280:920)*breadth/wide)
      for(let i=0;i<count;i++){
        const [u,v,z,b]=dust[i]
        const x=origin+dir*(u*breadth+19*cos(clock+v*8)),y=h*v+25*sin(u*12+clock*b*2)
        ctx.globalAlpha=(small?.32:.67)*(1-u)*(.65+.35*cos(clock*3+b*13))*opacity(x)
        ctx.beginPath();ctx.arc(x,y,.35+z*z*1.26,0,pi*2);ctx.fill()
      }
      drawApps(side,birth)
    }
    ctx.globalAlpha=1
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(2,devicePixelRatio)
    heroHeight=sky.clientHeight;headerHeight=header.offsetHeight
    gutter=(w-$('overview').clientWidth)/2
    measureMargins()
    canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
    draw()
  }
  function tick(ts){
    if(frozen||document.hidden){raf=0;return}
    if(ts-prev>=32){
      t+=Math.min(.058,(ts-prev)/1000);prev=ts
      travel+=(Math.max(0,scrollY)-travel)*.18
      draw()
    }
    raf=requestAnimationFrame(tick)
  }
  function run(){
    if(!raf&&!frozen&&!document.hidden)raf=requestAnimationFrame(tick)
  }
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){tx=e.clientX;ty=e.clientY}},{passive:true})
  document.documentElement.addEventListener('pointerleave',()=>{tx=ty=-500})
  const bounds=new ResizeObserver(resize)
  bounds.observe(canvas);bounds.observe(sky);bounds.observe(header)
  document.fonts.ready.then(resize)
  sky.addEventListener('animationend',measureMargins)
  document.addEventListener('visibilitychange',run)
  function film(){
    if(inView&&!frozen&&!userPaused){movie.muted=true;movie.play().catch(()=>{})}
    else if(!movie.paused){internalPause=true;movie.pause()}
  }
  movie.onpause=()=>{if(!internalPause)userPaused=true;internalPause=false}
  movie.onplay=()=>{userPaused=false}
  new IntersectionObserver(([e])=>{inView=e.isIntersecting;film()},{rootMargin:'120px'}).observe(movie)
  function apply(){
    document.body.classList.toggle('still',frozen)
    toggle.setAttribute('aria-pressed',String(frozen))
    toggle.innerHTML=icon(frozen?'play':'pause')
    toggle.title=tr(frozen?'Resume motion':'Pause motion',frozen?'恢复动画':'暂停动画')
    toggle.setAttribute('aria-label',toggle.title)
    if(frozen){travel=heroHeight;draw()}
    film();run()
  }
  toggle.onclick=()=>{frozen=!frozen;apply()}
  $('lang').addEventListener('click',()=>{resize();apply()})
  reduce.onchange=()=>{frozen=reduce.matches;apply()}
  resize();apply()
  const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(!e.isIntersecting)return
    e.target.classList.add('arrived')
    reveal.unobserve(e.target)
  }),{rootMargin:'0px 0px 30px'})
  document.querySelectorAll('.stats,.section>h2,.prose,#challenges,.phases,figure,.results,.demo').forEach(el=>{
    el.classList.add('enter');reveal.observe(el)
  })
}

function readingProgress(){
  const available=document.documentElement.scrollHeight-innerHeight
  document.querySelector(".site-header").style.setProperty("--progress",Math.min(1,Math.max(0,scrollY/(available||1))))
}
window.addEventListener("scroll",readingProgress,{passive:true})
readingProgress()


startMotion()
