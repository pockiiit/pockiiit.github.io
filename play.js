let mode=0,frame=0
function playground(stage,pet,move,paint){
 cancelAnimationFrame(frame)
 const layout=stage.closest('.split')
 layout.classList.add('playbox')
 const side=document.createElement('div');side.className='rail';layout.prepend(side)
 const labels=jp?['仲間','デスクトップ','お部屋']:kr?['친구','바탕 화면','작은 방']:en?['Buddy','Desktop','Room']:['伙伴试玩','模拟桌面','模拟小屋']
 labels.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.classList.toggle('on',mode===i);b.onclick=()=>{mode=i;render();$('#demo').scrollIntoView()};side.append(b)})
 if(!mode)return
 stage.classList.add(mode===1?'desk':'house')
 const note=$('#demo small')
 note.textContent=(jp?['','投げたり窓を動かしてみよう。','家具と仲間をドラッグしてみよう。']:kr?['','친구를 던지거나 창을 옮겨 보세요.','가구와 친구를 끌어 방을 꾸며 보세요.']:en?['','Fling a buddy or drag the little window.','Drag furniture and your buddy around the room.']:['','抓住伙伴快速甩出，试试落地、反弹和站上窗口。小窗也能拖动。','拖动家具、装饰和伙伴，布置你的小屋。'])[mode]
 const W=()=>stage.clientWidth,H=()=>stage.clientHeight
 let x=W()*.38,y=12,vx=38,vy=0,last=performance.now(),held=false,perch=false,angle=0,spin=0,mouse=null,platform
 function movable(url,left,top,width){
 const a=document.createElement(url?'img':'div');if(url){a.src='media/'+url+'.png';a.draggable=false;a.alt=url}else{a.className='mini';a.textContent='✦ Pockiiit　— □'}
 a.style.cssText='position:absolute;cursor:move;left:'+left+'%;top:'+top+'%;width:'+width+'%'
 stage.prepend(a)
 let px,py
 a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);px=e.clientX-a.offsetLeft;py=e.clientY-a.offsetTop}
 a.onpointermove=e=>{if(a.hasPointerCapture(e.pointerId)){a.style.left=Math.max(0,Math.min(W()-a.offsetWidth,e.clientX-px))+'px';a.style.top=Math.max(0,Math.min(H()-a.offsetHeight,e.clientY-py))+'px'}}
 return a}
 if(mode===1)platform=movable('',35,55,50)
 else {movable('desk',2,44,31);movable('bed',60,52,36);if(ny101){movable('nyBalloon',36,12,18);movable('nyClock',59,21,14)}else{movable('winter0',32,24,23);movable('winter1',45,77,12);movable('winter1',56,80,9)}y=H()-90}
 pet.style.width=pet.style.height='80px'
 let dx,dy,at,dist=0
 pet.onpointerdown=e=>{held=true;perch=false;dist=0;vx=vy=spin=0;pet.setPointerCapture(e.pointerId);dx=e.clientX-x;dy=e.clientY-y;at=performance.now()}
 stage.onpointermove=e=>{
 const r=stage.getBoundingClientRect();mouse=[e.clientX-r.left,e.clientY-r.top]
 if(!held)return
 const now=performance.now(),dt=Math.max(.012,(now-at)/1000),a=e.clientX-dx,b=e.clientY-dy
 dist+=Math.abs(a-x)+Math.abs(b-y);vx=(a-x)/dt;vy=(b-y)/dt;x=a;y=b;at=now
 }
 stage.onpointerleave=()=>mouse=null
 pet.onpointercancel=()=>held=false
 pet.onpointerup=e=>{held=false;if(dist<5)$('#acts button:nth-child(2)').click()
 if(performance.now()-at>95||mode===2)vx=vy=0
 vx=Math.min(850,Math.max(-850,vx));vy=Math.min(850,Math.max(-850,vy));spin=vx*.85}
 let leap=performance.now()+4200;let oldX=platform?.offsetLeft
 function step(now){
 if(!stage.isConnected)return
 const dt=Math.min(.033,(now-last)/1000);last=now
 const base=H()-80
 if(!held){
 if(platform&&!sleep&&!follow&&!perch&&now>leap&&y>=base-1&&platform.offsetTop>=85&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const rise=Math.sqrt(2700*(H()-platform.offsetTop+32))
 vx=(platform.offsetLeft+platform.offsetWidth/2-40-x)/((rise+294)/1350);vy=-rise;leap=now+8000
 }
 if(follow&&mouse&&!sleep){perch=false;vx=(mouse[0]-40-x)*5;vy=(mouse[1]-40-y)*5}
 else if(mode===1){
 if(perch){x+=platform.offsetLeft-oldX;y=platform.offsetTop-80}
 vy+=1350*dt;oldX=platform.offsetLeft
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sleep&&Math.abs(vx)<8&&Math.random()<.006)vx=Math.random()<.5?-56:56
 }
 x+=vx*dt;y+=vy*dt
 if(x<0||x>W()-80){vx*=-.66;spin*=-.5}
 if(y<0)vy=Math.abs(vy)*.45
 let floor=base
 if(platform&&x+42>=platform.offsetLeft&&x+42<=platform.offsetLeft+platform.offsetWidth&&y-vy*dt<=platform.offsetTop-79&&vy>=0&&!(follow&&mouse))floor=platform.offsetTop-80
 perch=false
 if(y>=floor){y=floor;vy=vy>115?-vy*.4:0;vx*=.93;spin*=.65;perch=vy===0&&floor<base}
 angle=spin?angle+spin*dt:0;if(Math.abs(spin)<8)spin=0
 }
 x=Math.min(W()-80,Math.max(0,x));y=Math.min(base,Math.max(0,y))
 pet.style.left=x+'px';pet.style.top=y+'px';pet.style.transform='rotate('+angle+'deg)'
 const bubble=$('.bubble');bubble.style.left=Math.max(0,Math.min(W()-bubble.offsetWidth,x))+'px';bubble.style.top=Math.max(0,y-39)+'px';bubble.hidden=held||Math.abs(vy)>120
 frame=requestAnimationFrame(step)}
 frame=requestAnimationFrame(step)
}
