const $=s=>document.querySelector(s),main=$('main'),lang=$('#lang')
let initial=navigator.language.slice(0,2)
try{initial=localStorage.getItem('pockiiit.locale')||initial}catch{}
let jp=initial==='ja',kr=initial==='ko',en=initial==='en',n=3,style='classic',sleep=false,follow=false,wear=0,tm
const winterDate=d=>d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=3)
const yearDate101=d=>(d.getFullYear()===2026&&d.getMonth()===11&&d.getDate()>=30)||(d.getFullYear()===2027&&d.getMonth()===0&&d.getDate()<=3)
let ny101=yearDate101(new Date())
let winter=winterDate(new Date())
const q=(zh,eng,k,j)=>jp?j:kr?k:en?eng:zh
const t=(a,b)=>jp||kr?(Array.isArray(a)?a.map(x=>(jp?ja:ko)[x]):(jp?ja:ko)[a]||b):en?b:a, id=i=>(i<5?'A':'B')+'-0'+(i%5+1),src=(i,s='idle',v=style)=>'media/'+id(i)+'_'+v+'_'+s+'.png'
const logo='<a class="logo" href="#top"><img width="46" src="media/device.png" alt="">Pockiiit ✦</a>'
// Approved sprites and separate accessory layers retain their original aspect ratios.
let stopBanner=()=>{}
const filmSeason=yearDate101
let showFilm=filmSeason(new Date())
const art=(film=false)=>{
 if(film)return `<div class="art ny-film">
 <video muted playsinline loop preload="none" poster="media/party101.png?v=circle" src="media/party101.mp4?v=circle" aria-label="${q('伙伴跨年派对倒数','New Year party countdown','새해 파티 카운트다운','年越しカウントダウン')}"></video>
 <div class="ny-caption">✦ MIDNIGHT POP · 2027 <span><button type="button" id="film-sound" aria-pressed="false"></button> <button type="button" id="film-toggle"></button></span></div></div>`
 const piece=(url,x,width,y)=>`<img alt="" src="${url}" style="left:${x}%;width:${width}%;bottom:${y}%">`
 const buddy=(i,x,w,y,accessory,pose='idle')=>`<div class="guest ${i===9?'inward':''}" style="left:${x}%;width:${w}%;bottom:${y}%">${piece(src(i,pose,i===3?'classic':'soft'),0,100,0)}${accessory}</div>`
 if(ny101)return `<div class="art winter-scene" aria-hidden="true">
 <b style="left:6%;top:18%">✦</b><b style="right:7%;top:12%">✧</b>
 ${piece('media/nyBalloon.png',15,19,56)}
 ${piece('media/nyBalloon.png',68,17,61)}
 ${piece('media/nyClock.png',35,30,49)}
 ${buddy(6,0,32,12,piece('media/nyHat.png',36,42,65))}
 ${buddy(9,67,33,14,piece('media/nyHat.png',38,42,62),'happy')}
 ${buddy(3,32,33,0,piece('media/nyHat.png',32,42,72),'happy')}</div>`
 return `<div class="art winter-scene" aria-hidden="true">
 <b style="left:12%;top:12%">✦</b><b style="right:9%;top:4%">✧</b>
 ${piece('media/winter0.png',30.5,39,15)}
 ${buddy(6,0,32,14,piece('media/winter5.png',32,50,65))}
 ${buddy(9,67,33,16,piece('media/winter5.png',37,49,61),'happy')}
 ${piece('media/winter1.png',58,16,8)}
 ${buddy(3,29,31,0,piece('media/winter6.png',14,72,7))}
 ${piece('media/winter1.png',18,15,2)}
 ${piece('media/winter1.png',72,11,4)}</div>`
}
const headline=()=>'<h1>KiiiKiii in<br><span>your pocket!</span></h1>'+art()
const bar=x=>'<div class="bar">'+x+'<span>✦ ✦ ✦</span></div>'
function render(){
 stopBanner()
 clearTimeout(tm)
 document.documentElement.lang=jp?'ja':kr?'ko':en?'en':'zh-CN'
 lang.value=document.documentElement.lang
 $('nav').innerHTML=['demo','tour','download','help'].map((x,i)=>'<a href="#'+x+'">'+t(['试玩','功能','下载','关于'][i],['Play','Tour','Get','About'][i])+'</a>').join('')
 const tours=t(['我的口袋','小屋','装扮','专注与待办','音乐与声音','收藏与奖励'],['My Pocket','Little Room','Dress up','Focus & To-do','Music & Sound','Rewards'])
 main.innerHTML=`<section class="sky">${headline()}
 <div class="row"><a class="btn cta" href="#demo">▶ ${t('在线试玩','Play here')}</a><a class="btn" href="#download">↓ ${t('桌面版','Desktop')}</a></div></section>
 <section id="demo">${bar('01 / POCKET PLAYGROUND')}<h2>${t('今天，谁来陪你？','Pick a little buddy')}</h2><div class="split"><div><div class="stage"><div class="pet"></div><span class="bubble" aria-live="polite"></span></div>
 <div class="row" id="acts">${t(['喂饼干','摸摸','睡觉','跟随'],['Feed','Pet','Sleep','Follow']).map(x=>'<button>'+x+'</button>').join('')}</div></div>
 <div><div class="row"><button id="classic">Classic Pixel</button><button id="soft">Soft Pixel</button></div><div class="pick"></div>
 <div class="row"><select aria-label="Accessory" id="wear">${t(['无装扮','圣诞帽','围巾'],['No accessory','Santa hat','Scarf']).map(x=>'<option>'+x+'</option>').join('')}</select><select aria-label="Theme" id="theme"><option>${t('雪夜口袋','Snowy Pocket')}</option><option>${t('樱粉','Blush')}</option><option>${t('薄荷','Mint')}</option></select></div></div></div>
 <small>${t('拖动伙伴，或者点点它。试玩只在本页生效，不会修改桌面版存档。','Drag or tap your buddy. This demo stays on the page and leaves desktop saves untouched.')}</small>
 <div class="demo-note"><span>${t('网页版只展示基础互动。想让伙伴住进你的桌面，陪你专注、听歌、布置小屋？','This is a small taste of the app. Bring a buddy to your desktop for focus sessions, music and room decorating.')}</span><a href="#download">${t('了解桌面版','Explore the app')} →</a></div></section>
 <section id="tour">${bar('02 / INSIDE POCKIIIT')}<div class="split"><div><h2>${t('口袋里有什么？','Inside the pocket')}</h2><div class="row" id="tabs">${tours.map(x=>'<button>'+x+'</button>').join('')}</div><p id="detail"></p><button id="motion" type="button"></button> <small>macOS · ${t('点击图片放大','Click to enlarge')}</small></div><img class="tour" tabindex="0" role="button" loading="lazy"></div></section>
 <section id="gift" class="gift"><img class="giftimg" src="media/nyBalloon.png" alt=""><small>★ MIDNIGHT POP · 2027</small><h2>${q('新年派对','New Year Party','새해 파티','新年パーティー')}</h2><p id="letter">${q('戴上派对帽，来小屋和伙伴们一起倒数吧！','Put on a party hat and count down with your buddies in the Little Room!','파티 모자를 쓰고 작은 방에서 친구들과 함께 카운트다운해요！','パーティー帽をかぶって、小さなお部屋で仲間と一緒にカウントダウンしよう！')}</p><button id="open">${q('查看邀请函','View invitation','초대장 보기','招待状を見る')} ♡</button></section>
 <section id="download">${bar('03 / DOWNLOAD')}<h2>${t('把伙伴带到桌面','Bring a buddy home')}</h2><div id="mobile"><p>${q('桌面版需在电脑上使用，可先在手机试玩。','Use a computer for the app or try the demo here.','앱은 컴퓨터에서, 체험은 여기에서.','アプリはパソコンで。スマホでは体験できます。')}</p><a class="btn" href="#demo">${t('在线试玩','Play here')}</a> <button id="copy">${q('复制网站链接','Copy link','링크 복사','リンクをコピー')}</button></div><div class="split">${['macOS 13+ · Apple Silicon / Intel','Windows 11 / 10 · x64'].map((x,i)=>'<div><h3>'+x+'</h3><button disabled>'+t('尚未开放下载','Coming soon')+'</button><p><small>'+(i?q('Windows版正在测试中','Windows testing in progress','Windows 버전 테스트 중','Windows版はテスト中です'):q('退出旧版，打开DMG，将Pockiiit拖入「应用程序」。','Quit the old version. Open the DMG and drag Pockiiit into Applications.','DMG를 열고 Pockiiit을 응용 프로그램으로 옮기세요. 업데이트 전에 이전 버전을 종료하세요.','DMGを開いてPockiiitをアプリケーションに移動します。更新前に旧版を終了してください。'))+'</small></p></div>').join('')}</div><details id="changes101"><summary>1.0.1 · ${q('版本记录','Release notes','업데이트 기록','更新履歴')}</summary>
 <p>${q('新增新年派对，修复部分问题。','New Year party and bug fixes.','새해 파티 추가 및 버그 수정.','新年パーティーの追加と不具合の修正。')}</p></details>
 <details><summary>${q('如何更新并保留存档','Upgrade with your saves','저장 데이터를 유지하며 업데이트','セーブを引き継いで更新')}</summary>
 <p>${q('建议先在设置备份存档，再完全退出旧版。Mac解压后替换原应用，Windows运行安装包。请勿重置数据。1.0.0用户请手动下载新版。','Back up in Settings and quit the app. Replace the Mac app or run Windows Setup. Do not reset data. Download manually from 1.0.0.','설정에서 백업하고 앱을 종료하세요. Mac 앱을 교체하거나 Windows 설치 파일을 실행하세요. 초기화하지 마세요. 1.0.0은 직접 다운로드하세요.','設定でバックアップして終了し、Macではアプリを置き換え、Windowsではインストーラーを実行してください。初期化は不要です。1.0.0からは手動でダウンロードしてください。')}</p></details><details><summary>${q('版本记录','Release notes','버전 기록','リリースノート')} · 1.0.0</summary><p>${q('十位桌面伙伴，支持装扮、小屋、专注与待办。播放音乐时，上桌的伙伴会在播放器里跟着节拍跳舞。','Meet ten desktop buddies. Dress them up, decorate their room and focus together. Your desktop companions dance in the player to the music.','열 명의 친구를 만나 보세요. 친구와 방을 꾸미고 함께 집중해요. 음악을 틀면 바탕 화면의 친구들이 플레이어에서 춤을 춰요.','10人の仲間と着せ替えやお部屋の模様替え、集中タイムを楽しめます。音楽に合わせてデスクトップの仲間がプレーヤーで踊ります。')}</p></details></section>
 <section id="help">${bar('04 / ABOUT')}<h2>${t('关于Pockiiit','About Pockiiit')}</h2>
 <p>${t('由粉丝制作的非官方桌面陪伴应用。请多多关心KiiiKiii吧！','Unofficial fan-made companion. Please support KiiiKiii!')}</p>
 <p>${q('角色设计灵感来自KiiiKiii官方周边，以像素艺术风格进行二次创作。本应用与KiiiKiii及其所属公司无官方关联。','Pixel designs inspired by KiiiKiii merchandise. Not affiliated with KiiiKiii or their agency.','KiiiKiii 공식 굿즈에서 영감을 얻은 픽셀 아트입니다. KiiiKiii 및 소속사와 공식적인 관계가 없습니다.','KiiiKiii公式グッズを参考にしたピクセルアートです。KiiiKiiiおよび所属事務所との公式な関係はありません。')}</p>
 <p>${t('Pockiiit的部分编程和美术、音频创作使用了AI辅助工具。','AI tools assisted parts of the programming, art and audio.')}</p>
 <details><summary>${q('如何反馈','Feedback','의견 보내기','お問い合わせ')}</summary><p>${q('如果你在使用过程中遇到问题，或有任何建议，欢迎联系作者♡','Questions or suggestions? Contact the creator ♡','문제나 제안이 있다면 알려 주세요♡','ご質問やご意見をお寄せください♡')}</p>${q('联系作者邮箱','Email','이메일','メール')}　<a href="mailto:anycolorulike.lll@gmail.com">anycolorulike.lll@gmail.com</a></details></section>
 <footer><span>© 2026 Pockiiit</span>
 <button type="button" aria-controls="terms" aria-expanded="false">${t('使用条款','Terms & Conditions')}</button>
 <button type="button" aria-controls="privacy" aria-expanded="false">${t('隐私说明','Privacy')}</button>
 <div id="terms" hidden><p>${q('Pockiiit是粉丝制作的非官方桌面陪伴应用，与KiiiKiii及其所属公司无关联。欢迎免费体验和分享官网链接。请勿冒充官方、转售或将应用和素材用于商业用途。','Pockiiit is a free fan project unaffiliated with KiiiKiii or their agency. Feel free to share the website. Please do not present it as official, resell it or use the app or assets commercially.','Pockiiit은 KiiiKiii 및 소속사와 무관한 팬 제작 앱입니다. 무료로 즐기고 사이트 링크를 공유해 주세요. 공식 사칭, 재판매 및 앱과 소재의 상업적 이용은 삼가 주세요.','PockiiitはKiiiKiiiおよび所属事務所とは関係のないファン制作の非公式アプリです。無料で楽しみ、サイトのリンクを共有できます。公式を装う行為、転売、アプリや素材の商用利用はご遠慮ください。')}</p>
 <p>${q('角色原型参考自KiiiKiii官方周边。角色原型、音乐和标识等权利归各自权利人所有。更新或卸载前建议备份存档。如有使用或权益问题，请通过「关于Pockiiit」联系作者。','Characters are inspired by official KiiiKiii merchandise. Rights to the original designs, music and marks belong to their owners. Back up saves before updating or uninstalling. For support or rights inquiries, see About Pockiiit.','캐릭터는 KiiiKiii 공식 굿즈에서 영감을 받았습니다. 원본 디자인, 음악 및 로고의 권리는 각 권리자에게 있습니다. 업데이트나 삭제 전 데이터를 백업해 주세요. 문의는 Pockiiit 정보에서 할 수 있습니다.','キャラクターはKiiiKiii公式グッズを参考にしています。元のデザイン、音楽、ロゴの権利は各権利者に帰属します。更新や削除の前にバックアップをおすすめします。お問い合わせは「Pockiiitについて」からどうぞ。')}</p></div>
 <div id="privacy" hidden><p>${q('网站会在您的设备上通过浏览器保存语言偏好。刷新页面后，试玩进度会重置。','Your browser saves your language preference on your device. Reloading resets the web demo.','브라우저가 사용자의 기기에 언어 설정을 저장합니다. 새로 고침하면 체험 진행 상황이 초기화됩니다.','お使いの端末のブラウザに言語設定を保存します。ページを再読み込みすると体験版の進行状況はリセットされます。')}</p>
 <p>${q('桌面应用将伙伴、装扮、待办和专注记录保存在您的设备上，不会上传存档。桌宠使用当前鼠标位置和窗口位置、大小来互动。音乐分析在您的设备上完成，无需麦克风。手动检查或允许每日自动检查时，应用会访问官网读取版本和更新说明，不会自动安装。核心功能可离线使用。选择应用内更新后，应用会从GitHub下载更新包，验证通过并经您确认后安装。','The desktop app keeps your companions, outfits, tasks and focus history on your device and does not upload saves. Interactions use pointer position and window geometry. Music is analyzed on your device without a microphone. Manual or opt-in daily checks read versions and notes from this site without installing updates. Core features work offline. In-app updates download from GitHub on request and install after verification and your confirmation.','앱은 친구, 꾸미기, 할 일과 집중 기록을 사용자의 기기에 저장하며 업로드하지 않습니다. 상호작용에 마우스 위치와 창 위치 및 크기를 사용합니다. 음악은 마이크 없이 기기에서 분석합니다. 수동 확인 또는 동의한 일일 확인 시 이 사이트에서 버전과 설명만 읽고 자동 설치하지 않습니다. 주요 기능은 오프라인으로 작동합니다. 요청 시 GitHub에서 업데이트를 받아 검증 후 사용자가 확인하면 설치합니다.','仲間、着せ替え、タスク、集中記録はお使いの端末に保存され、アップロードされません。動作にはマウスの位置とウィンドウの位置・サイズを使います。音楽はマイクを使わず端末上で解析します。手動または許可した毎日の確認でこのサイトからバージョンと更新情報を読み取ります。自動インストールはしません。基本機能はオフラインで使えます。アプリ内更新を選ぶとGitHubからダウンロードし、検証とユーザーの確認後にインストールします。')}</p></div></footer>`
 const legal=main.querySelectorAll('footer button[aria-controls]')
 function showPolicy(id){
  for(const button of legal){
   const target=button.getAttribute('aria-controls')
   button.setAttribute('aria-expanded',String(target===id))
   document.getElementById(target).hidden=target!==id
  }
 }
 for(const button of legal)button.onclick=()=>showPolicy(button.getAttribute('aria-expanded')==='true'?null:button.getAttribute('aria-controls'))
 $('#gift').hidden=!ny101
 const info=main.querySelector('#help h2');if(info)info.append(' · 1.0.1')
 const banner=document.createElement('a')
 banner.href='#changes101'
 banner.style.cssText='display:block;background:#d9ebf7;color:#833452;padding:14px 20px;margin:12px 0;border-radius:10px;line-height:1.6'
 banner.textContent='✦ Pockiiit 1.0.1 · '+(ny101?q('新年派对','New Year Party','새해 파티','新年パーティー'):q('更新已上线','Update available','업데이트 출시','アップデート公開'))+'  '+q('查看更新','See changes','자세히','詳細')+' →'
 banner.onclick=()=>{$('#changes101').open=true}
 $('#demo').before(banner)
 
 if(ny101){
   $('#wear').options[1].text=q('派对帽','Party hat','파티 모자','パーティ帽')
   $('#theme').options[0].text=q('新年口袋','New Year','새해 포켓','新年ポケット')
 }
 if(showFilm){
   const hero=$('.sky'), strip=document.createElement('div'), nav=document.createElement('div')
   hero.classList.add('rotator')
   strip.className='hero-strip'
   const first=document.createElement('div')
   first.className='hero-panel'
   first.append(...hero.childNodes)
   const second=document.createElement('div')
   second.className='hero-panel'
   second.innerHTML='<div class="party-heading">Happy<br><span>2027!</span></div>'+art(true)
   second.append(first.querySelector('.row').cloneNode(true))
   strip.append(first,second)
   nav.className='hero-nav'
   nav.innerHTML=`<button aria-label="${q('上一张','Previous','이전','前へ')}">◀</button><i></i><i></i><button aria-label="${q('下一张','Next','다음','次へ')}">▶</button><button></button>`
   hero.append(strip,nav)
   const video=$('.ny-film video'), toggle=$('#film-toggle')
   const label=()=>{
     toggle.textContent=video.paused?'▶':'Ⅱ'
     toggle.setAttribute('aria-label',video.paused?q('播放','Play','재생','再生'):q('暂停','Pause','일시 정지','一時停止'))
   }
   const sound=$('#film-sound')
   function audioLabel(){
     sound.textContent=video.muted?q('开声音','Sound on','소리 켜기','音をオン'):q('静音','Mute','음소거','消音')
     sound.setAttribute('aria-pressed',String(!video.muted))
   }
   video.muted=true
   audioLabel()
   video.onvolumechange=audioLabel
   sound.onclick=()=>{
      video.muted=!video.muted
      if(!video.muted){video.currentTime=0;play()}
      audioLabel()
   }
   video.onplay=video.onpause=label
   video.onerror=()=>{toggle.hidden=true;sound.hidden=true}
   const play=()=>video.play().catch(label)
   const [prev,next,auto]=nav.querySelectorAll('button')
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   let index=0,timer,rotating=!reduced,point=null
   function schedule(){
     clearTimeout(timer)
     auto.textContent=rotating?'Ⅱ':'▶'
     auto.setAttribute('aria-label',rotating?q('暂停轮播','Pause slides','자동 전환 정지','自動切替を停止'):q('继续轮播','Resume slides','자동 전환 시작','自動切替を再開'))
     if(rotating&&!document.hidden)timer=setTimeout(change,index?9000:5000)
   }
   function change(){
     if(strip.contains(document.activeElement))auto.focus({preventScroll:true})
     index=1-index
     first.inert=index===1; second.inert=index===0
     hero.classList.toggle('show-party',!!index)
     if(index){video.currentTime=0;play()}
     else {video.pause();video.muted=true;audioLabel()}
     schedule()
   }
   first.onfocusin=second.onfocusin=()=>{rotating=false;schedule()}
   prev.onclick=next.onclick=change
   auto.onclick=()=>{rotating=!rotating;if(rotating&&index){video.muted=true;play()}schedule()}
   toggle.onclick=()=>{rotating=false;schedule();video.paused?play():video.pause()}
   sound.addEventListener('click',()=>{rotating=false;schedule()})
   hero.addEventListener('touchstart',e=>{point=e.touches.length===1?e.touches[0]:null;clearTimeout(timer)},{passive:true})
   hero.addEventListener('touchend',e=>{
     const p=e.changedTouches[0]
     if(point&&Math.abs(p.clientX-point.clientX)>42&&Math.abs(p.clientX-point.clientX)>1.4*Math.abs(p.clientY-point.clientY))change()
     else schedule()
     point=null
   },{passive:true})
   hero.addEventListener('touchcancel',schedule)
   hero.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change()}}
   function visible(){if(document.hidden)video.pause();else if(index&&rotating)play();schedule()}
   document.addEventListener('visibilitychange',visible)
   stopBanner=()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',visible);video.pause();stopBanner=()=>{}}
   second.inert=true;label();schedule()
 }
 if(!winter){$('.sky').classList.add('daily');$('.art').innerHTML=[6,3,9].map((i,k)=>'<img style="left:'+k*31+'%;width:36%;bottom:8%" src="'+src(i,'happy','soft')+'">').join('')+'<em>'+q('今天也陪着你♡','Here with you today ♡','오늘도 네 곁에♡','今日もそばにいるよ♡')+'</em>'}
 $('#copy').onclick=async()=>{const link=location.href.split('#')[0];try{await navigator.clipboard.writeText(link);$('#copy').textContent=q('已复制','Copied','복사됨','コピー済み')}catch{prompt('URL',link)}}
 $('#mobile').hidden=location.protocol==='file:'
 if(location.hash==='#privacy')showPolicy('privacy')
 $('#open').onclick=()=>{$('#letter').textContent=q('打开桌面版「小屋」，进入「跨年派对」。12月31日至1月3日，还可以在「收藏与奖励」领取新年徽章和相框。','Open Little Room in the desktop app and choose Midnight Party. Claim your badge and frame in Rewards from Dec 31 to Jan 3.','데스크톱 앱의 작은 방에서 새해 파티를 열어요. 12월 31일부터 1월 3일까지 보상에서 배지와 액자를 받아요.','デスクトップ版の小さなお部屋から年越しパーティーへ。12月31日から1月3日まで報酬でバッジと額縁を受け取れます。');$('#open').hidden=true}
 const tour=$('.tour')
 $('#tabs').childNodes.forEach((b,i)=>b.onclick=()=>{
 const motion=$('#motion'),gif=['desktop','room','dress'][i]
 motion.hidden=!gif
 const play=q('▶ 查看互动演示','▶ Play demo','▶ 동작 보기','▶ 動きを見る')
 motion.textContent=play
 motion.setAttribute('aria-pressed','false')
 tour.src='media/'+(jp?'ja':kr?'ko':en?'en':'zh')+'-'+['my-pocket','room','dressing','focus','player','collection'][i]+'.png';tour.alt=tours[i]
 const still=tour.src
 motion.onclick=()=>{
   const playing=motion.getAttribute('aria-pressed')==='true'
   tour.src=playing?still:'media/'+gif+'.gif'
   motion.textContent=playing?play:q('■ 返回截图','■ Show screenshot','■ 화면으로 돌아가기','■ 画像に戻る')
   motion.setAttribute('aria-pressed',String(!playing))
 }
 $('#detail').textContent=t(['挑选伙伴，为它取个名字。','摆放家具，打开小屋专属音乐。','搭配帽子和围巾，拍一张合影。','让伙伴在你身边安静等候。','导入本地音乐，看伙伴随节拍跳舞。','收藏一起度过的时光。'],['Pick and name your companions.','Move furniture and turn on room music.','Try a hat and scarf, then take a photo.','Have a quiet study buddy.','Play local tracks and dance along.','Collect shared moments.'])[i]
 $('#tabs').childNodes.forEach(x=>x.classList.toggle('on',x===b))})
 $('#tabs button').click()
 tour.onclick=()=>{$('dialog img').src=tour.src;$('dialog').showModal()}
 tour.onkeydown=e=>{if(e.key==='Enter')tour.click()}
 $('dialog').onclick=()=>$('dialog').close()
 const pet=$('.pet'),stage=$('.stage'),bubble=$('.bubble'),acts=$('#acts').children
 function move(x,y){x=Math.max(0,Math.min(x-75,stage.clientWidth-150));y=Math.max(42,Math.min(y-75,stage.clientHeight-150));pet.style.cssText='left:'+x+'px;top:'+y+'px';bubble.style.cssText='top:'+(y-40)+'px;left:'+Math.max(1,Math.min(x+15,stage.clientWidth-150))+'px'}
 function paint(s='idle',line=t('你好呀！','Hello!')){
 clearTimeout(tm);pet.innerHTML='<img alt="'+id(n)+'" src="'+src(n,sleep?'sleep':s)+'">'+(wear?'<img class="wear '+(wear===2?'neck':'')+'" alt="" src="media/'+(wear===1&&ny101?'nyHat':'winter'+(wear===1?5:n<5?6:8))+'.png">':'')
 bubble.textContent=sleep?'Zzz…':line
 acts[2].textContent=sleep?t('唤醒','Wake'):t('睡觉','Sleep')
 acts[3].classList.toggle('on',follow)
 if(!sleep&&s!=='idle')tm=setTimeout(()=>paint(),1200)
 }
 function choices(){
 $('.pick').innerHTML=Array.from({length:10},(_,i)=>'<button class="'+(i===n?'on':'')+'"><img alt="'+(i+1)+'" src="'+src(i)+'"></button>').join('')
 $('.pick').childNodes.forEach((b,i)=>b.onclick=()=>{n=i;sleep=false;choices()})
 for(const v of ['classic','soft']){$('#'+v).classList.toggle('on',v===style);$('#'+v).onclick=()=>{style=v;choices()}}
 paint()}
 $('#wear').selectedIndex=wear;$('#wear').onchange=e=>{wear=e.target.selectedIndex;paint()}
 $('#theme').onchange=e=>stage.style.setProperty('--sky',['#b8dcf5','#ffd0df','#a6e7d9'][e.target.selectedIndex])
 Array.from(acts).forEach((b,i)=>b.onclick=()=>{sleep=i===2?!sleep:false;if(i===3)follow=!follow;paint('happy',t(['好吃！','喜欢！','早安！','好呀！'],['Yum!','Love it!','Morning!','Okay!'])[i])})
 let start=null
 pet.onpointerdown=e=>{pet.setPointerCapture(e.pointerId);start=e.clientX}
 stage.onpointermove=e=>{if(start!==null||follow&&!sleep){let r=stage.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)}}
 pet.onpointerup=e=>{if(Math.abs(e.clientX-start)<4)acts[1].click();start=null}
 pet.onpointercancel=()=>start=null
 choices();playground(stage,pet,move,paint);window.onresize=()=>!mode&&move(stage.clientWidth/2,stage.clientHeight*.59);window.onresize()
 const notice=q('GitHub Pages会记录访问IP以保障安全。','GitHub Pages logs visitor IPs for security.','GitHub Pages는 보안을 위해 방문자 IP를 기록합니다.','GitHub PagesはセキュリティのためIPを記録します。')
 $('#privacy p').textContent+=' '+notice
 $('#privacy p').textContent+=' '+q('本站使用Cloudflare Web Analytics统计访问量。','This site uses Cloudflare Web Analytics for traffic statistics.','Cloudflare Web Analytics로 방문 통계를 집계합니다.','Cloudflare Web Analyticsでアクセスを集計します。')
 ;["https://github.com/pockiiit/pockiiit.github.io/releases/download/v1.0.1/Pockiiit-1.0.1-macOS.zip", "https://github.com/pockiiit/pockiiit.github.io/releases/download/v1.0.1/Pockiiit-1.0.1-Windows.zip"].forEach((url,i)=>{
 if(!url)return
 const panel=document.querySelectorAll('#download .split>div')[i]
 panel.id=i?'windows':'mac'
 if(location.hash==='#'+panel.id)requestAnimationFrame(()=>panel.scrollIntoView({block:'center'}))
 const link=document.createElement('a')
 link.href=url;link.className='btn cta';link.textContent=q('下载','Download','다운로드','ダウンロード')+' · '+(i?'Windows':'macOS')
 panel.querySelector('button').replaceWith(link)
 if(!i){
 const alt=document.createElement('a')
 alt.href=url.slice(0,-4)+'.dmg'
 alt.textContent=q('备用DMG（拖入应用程序）','DMG · Drag into Applications','DMG · 응용 프로그램으로 드래그','DMG版（アプリケーションにドラッグ）')
 link.textContent=q('下载Mac版ZIP','Download Mac ZIP','Mac ZIP 다운로드','Mac版ZIPをダウンロード')
 const copy=panel.querySelector('small')
 copy.textContent=''
 copy.append(document.createElement('br'),alt)
 }else{
 const fallback=document.createElement('a')
 fallback.href=url
 fallback.textContent=q('备用便携版ZIP（完整解压）','Portable ZIP (extract all)','휴대용 ZIP (모두 압축 해제)','ポータブル版 ZIP（すべて展開）')
 link.href=url.slice(0,-4)+'-Setup.exe'
 link.textContent=q('下载安装包','Get installer','설치 파일 다운로드','インストーラーをダウンロード')+' · Windows'
 const copy=panel.querySelector('small')
 copy.textContent=''
 copy.append(document.createElement('br'),fallback)
 }
 })

}
lang.onchange=()=>{try{localStorage.setItem('pockiiit.locale',lang.value)}catch{}jp=lang.value==='ja';en=lang.value==='en';kr=lang.value==='ko';render()}
render()

function refreshSeason(){const next=winterDate(new Date());const ny=yearDate101(new Date());const film=filmSeason(new Date());if(next!==winter||ny!==ny101||film!==showFilm){showFilm=film;winter=next;ny101=ny;render()}}
setInterval(refreshSeason,30000)
document.addEventListener('visibilitychange',refreshSeason)
