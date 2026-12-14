'use strict';
const items=[
 {id:'inspiration',name:'Вдохновение',mood:'Любопытство',line:'Вышивка и тонкая шерсть',intro:'Последняя встреча в шесть, открытие выставки в семь. Вышивка на полупрозрачном слое меняется вместе со светом.',cut:'Прямой силуэт, мягкий широкий пояс. Под вышивкой — тонкая шерсть.',tip:'Утром наденьте голубой джемпер в тон вышивке и светлые лодочки. Для вечера замените джемпер на белый топ с графитовым жакетом.',alt:'Голубая юбка с вышивкой и джемпер в тон'},
 {id:'abundance',name:'Изобилие',mood:'Предвкушение',line:'Два слоя и боковой разрез',intro:'Ужин за столиком у окна. Вы делаете шаг, и из-под вышитой сетки выглядывает полоска кораллового цвета.',cut:'Прямая миди на поясе. Плотная основа, лёгкая сетка с авторской вышивкой и разрез сбоку.',tip:'Попробуйте мягкий свитер винного оттенка и лодочки цвета пудры. К ужину заправьте в юбку молочную блузу и добавьте небольшие серьги.',alt:'Коралловая юбка с цветочной вышивкой и бордовый свитер'},
 {id:'cruise',name:'Круиз',mood:'Свобода',line:'Принт и складка слева',intro:'Первый день в незнакомом городе. Вы сворачиваете к набережной, и в складке юбки проступает парусник.',cut:'Миди с авторским принтом на дизайнерской ткани. Асимметричная складка слева раскрывает рисунок в движении.',tip:'В чемодане уже есть белая рубашка. Закатайте рукава, добавьте кожаные сандалии. В прохладный день наденьте тонкую водолазку и шоколадную куртку.',alt:'Юбка с графичным рисунком парусника и тёмный верх'},
 {id:'elegance',name:'Элегантность',mood:'Спокойствие',line:'Шерсть или шёлк',intro:'Встреча за кофе, потом можно пройтись пешком. От талии к подолу юбка плавно расширяется и оставляет шаг свободным.',cut:'А-силуэт из итальянской шерсти или шёлка. Длина чуть ниже колена или миди. Выбор ткани уточним при заказе.',tip:'Начните с любимой пары сапог и подберите длину юбки к голенищу. В будни добавьте белую блузу и жакет, в выходной — мягкий трикотаж в тон.',alt:'Голубая юбка А-силуэта на модели справа'}
];
const $=s=>document.querySelector(s), panel=$('#panel'), body=$('#body'), get=id=>items.find(p=>p.id===id);
const price='18 000 ₽',src=id=>'assets/'+id+'.jpg';
let saved=new Set(),showItems=false,activeItem='',prior=null;
try{saved=new Set(JSON.parse(localStorage.getItem('nuok:saved')||'[]').filter(get))}catch{}
function track(action,id=''){window.dispatchEvent(new CustomEvent('nuok',{detail:{action,model:id}}))}
function saveButton(p){return '<button class="save" aria-pressed="'+saved.has(p.id)+'" aria-label="В избранное — '+p.name+'" data-save="'+p.id+'"><svg class="heart" aria-hidden="true"><use href="#heart"/></svg></button>'}
function render(){
 $('#cards').innerHTML=items.map(p=>'<article class="tile"><a href="#'+p.id+'"><div class="frame"><img loading="lazy" src="'+src(p.id+(showItems?'-detail':''))+'" alt="'+(showItems?'Юбка «'+p.name+'» на вешалке':p.alt)+'" class="'+(showItems?'only':p.id==='elegance'?'zoomBlue':'')+'"></div><h3>'+p.name+'</h3><p>'+p.line+'</p><p class="price">'+price+'</p></a>'+saveButton(p)+'</article>').join('');
 favCount()
}
function favCount(){
 $('.favs span').hidden=!saved.size;$('.favs span').textContent=saved.size;
 document.querySelectorAll('[data-save]').forEach(b=>b.setAttribute('aria-pressed',String(saved.has(b.dataset.save))));
}
function toggleSave(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem('nuok:saved',JSON.stringify([...saved]))}catch{}
 favCount();track('favorite',id);
}
function display(html,compact=true){
 body.innerHTML=html;panel.classList.toggle('compact',compact);
 if(!panel.open){prior=document.activeElement;panel.showModal()}
 panel.scrollTop=0;$('.close').focus({preventScroll:true})
}
function closePanel(){
 if(panel.open)panel.close();
 if(get(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search+'#collection');
 activeItem='';
 if(prior?.isConnected)prior.focus({preventScroll:true})
}
function product(id){
 const p=get(id);if(!p)return;
 activeItem=id;
 const photos=[id,id+'-detail'];if(id==='cruise')photos.push('cruise-print');
 display('<div class="product"><div class="gallery"><img id="photo" src="'+src(id)+'" alt="'+p.alt+'" class="'+(id==='elegance'?'both':'')+'"><button class="galleryBtn"></button></div><div class="productText"><div class="label"><span></span>'+p.mood+'</div><h2 id="panelTitle">'+p.name+'</h2><div class="row"><div class="price">'+price+'</div>'+saveButton(p)+'</div><p>'+p.intro+'</p><p>'+p.cut+'</p><h3>С чем носить</h3><p>'+p.tip+'</p><small>Пошив по вашим меркам от трёх дней. Доставка рассчитывается отдельно.</small><button class="btn" data-order="'+id+'">Обсудить пошив</button></div></div>',false);
 let i=0;const photo=$('#photo'),next=$('.galleryBtn');
 function switchPhoto(){
   photo.src=src(photos[i]);photo.alt=[p.alt,'Юбка «'+p.name+'» на вешалке','Рисунок парусника крупным планом'][i];
   photo.className=i===1?'hanger':id==='elegance'?'both':'';
   next.textContent=['Образ','Только юбка','Детали'][(i+1)%photos.length]+'   ·   '+(i+1)+' / '+photos.length
 }
 next.onclick=()=>{i=(i+1)%photos.length;reflectPhoto(photo,switchPhoto)};switchPhoto();
 let start=null;photo.ontouchstart=e=>{start=e.touches[0].clientX};photo.ontouchend=e=>{if(start!==null&&Math.abs(start-e.changedTouches[0].clientX)>55)next.click();start=null};
 track('view_model',id);
}
function favorites(){
 display('<section class="simple"><h2 id="panelTitle">Избранное</h2>'+(saved.size?[...saved].map(id=>'<a class="shortcut" href="#'+id+'"><img alt="" src="'+src(id+'-detail')+'"><div><h3>'+get(id).name+'</h3>'+price+'</div></a>').join(''):'<p>Нажмите на сердце рядом с понравившейся юбкой. Здесь останутся ваши модели.</p>')+'<a class="under" href="#collection">К коллекции</a></section>')
}
function order(id){
 display('<section class="simple"><h2 id="panelTitle">Обсудить пошив</h2><p>Выберите модель, чтобы увидеть пример сообщения для ателье.</p><div class="selectBox"><label>Модель<select id="pick"><option value="">Помогите выбрать</option>'+items.map(p=>'<option value="'+p.id+'" '+(id===p.id?'selected':'')+'>'+p.name+' · '+price+'</option>').join('')+'</select></label></div><div id="draft"></div><div class="row"><button class="btn" id="copy">Скопировать текст</button><button class="under" data-close>Закрыть</button></div><div class="row"><span class="phone">+7 903 002-75-05</span>'+(activeItem?'<button class="under" data-back>К модели</button>':'')+'</div><small>Это демонстрация сайта. Сообщение останется у вас.</small></section>');
 const select=$('#pick'),draft=$('#draft'),copy=$('#copy');
 function update(){
  const item=get(select.value);
  draft.textContent='Здравствуйте! '+(item?'Хочу обсудить пошив юбки «'+item.name+'» за 18 000 ₽ по моим меркам. Подскажите, какие мерки нужны и когда юбка будет готова?':'Помогите выбрать юбку из коллекции «НУ ОК ЮБКА». Хочу обсудить фасон и длину.');
  copy.textContent='Скопировать текст'
 }
 select.onchange=update;update();
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(draft.textContent);copy.textContent='Текст скопирован'}catch{const r=document.createRange();r.selectNodeContents(draft);const s=window.getSelection();s.removeAllRanges();s.addRange(r);copy.textContent=document.execCommand('copy')?'Текст скопирован':'Текст выделен'}};
 track('order_open',id);
}
function selectTip(id){
 const p=get(id);
 $('.editorial>div:first-child>img').src=src(id==='cruise'?'cruise-print':id==='elegance'?'elegance-detail':id);
 $('.editorial>div:first-child>img').alt=id==='cruise'?'Принт «Круиз» крупным планом':p.name;
 $('#scene-title').textContent=p.name;$('#scene-copy').textContent=p.tip;
 $('#scene-link').href='#'+id;
 document.querySelectorAll('[data-tip]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.tip===id)))
}
function menu(){display('<div class="simple menu"><h2 id="panelTitle">Меню</h2><a href="#collection">Коллекция</a><a href="#brand">О бренде</a><a href="#sewing">Пошив</a><a href="#questions">Доставка и оплата</a><a href="#contacts">Контакты</a><button class="btn" data-order="">Обсудить пошив</button></div>')}
document.addEventListener('click',event=>{
 const target=event.target.closest('button,a');if(!target)return;
 const d=target.dataset;
 if('view' in d)changeView(d.view);
 if('order' in d)order(d.order);
 if('favs' in d)favorites();
 if('menu' in d)menu();
 if('save' in d){toggleSave(d.save);pulseHeart(target)}
 if('tip' in d)changeTip(d.tip);
 if('back' in d)product(activeItem);
 if('close' in d)closePanel();
 if(target.matches('a[href^="#"]')&&panel.open&&!get(target.hash.slice(1)))closePanel();
});
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
panel.addEventListener('click',e=>{if(e.target===panel)closePanel()});
function route(){const p=get(location.hash.slice(1));if(p)product(p.id);else if(panel.open)closePanel()}
window.addEventListener('hashchange',route);
$('#selectors').innerHTML=items.map(p=>'<button aria-label="Совет для модели '+p.name+'" data-tip="'+p.id+'"><img loading="lazy" src="'+src(p.id+'-detail')+'" alt=""></button>').join('');

// Motion is independent of the catalogue and its order flow.
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const all=(sel,at=document)=>[...at.querySelectorAll(sel)];
const ease='cubic-bezier(.18,.76,.22,1)';
const fold='cubic-bezier(.63,.02,.2,1)';
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
function run(node,frames,ms,delay=0,easing=ease){
 if(!node||reduce.matches||!node.animate)return;
 return node.animate(frames,{duration:ms,delay,easing,fill:'backwards'})
}
function pulseHeart(btn){
 if(btn.getAttribute('aria-pressed')==='true'){
  run(btn.querySelector('.heart'),[{transform:'scale(.64)'},{transform:'scale(1.3)',offset:.42},{transform:'scale(1)'}],460);
  run($('.favs svg'),[{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],440)
 }
}
// Lift the previous photograph off the next, once the new source is decoded.
function reflectPhoto(image,swap,lag=0){
 const box=image.parentElement;
 box.querySelector('.swatch')?.remove();
 if(reduce.matches||!image.complete||!image.naturalWidth){swap();return}
 const layer=document.createElement('div'),copy=image.cloneNode();
 layer.className='swatch';layer.setAttribute('aria-hidden','true');copy.removeAttribute('id');
 copy.loading='eager';layer.append(copy);box.append(layer);
 swap();
 const reveal=()=>{
  if(!layer.isConnected)return;
  const wipe=run(layer,[{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],755,lag,fold);
  run(copy,[{translate:'0px'},{translate:'6%'}],755,lag,fold);
  run(image,[{scale:1.08},{scale:1}],1000,lag);
  if(wipe)wipe.finished.then(()=>layer.remove(),()=>layer.remove());else layer.remove()
 };
 if(image.decode)image.decode().then(reveal,reveal);else reveal()
}
function changeView(view){
 if(showItems===(view==='detail'))return;
 showItems=view==='detail';
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 all('.tile').forEach((tile,i)=>{
  const p=items[i],photo=tile.querySelector('.frame>img');
  reflectPhoto(photo,()=>{
   photo.className=showItems?'only':p.id==='elegance'?'zoomBlue':'';
   photo.loading='eager';photo.src=src(p.id+(showItems?'-detail':''));
   photo.alt=showItems?'Юбка «'+p.name+'» на вешалке':p.alt
  },i*58)
 })
}
function changeTip(id){
 if($('#scene-link').hash==='#'+id)return;
 reflectPhoto($('.editorial>div:first-child>img'),()=>selectTip(id));
 ['#scene-title','#scene-copy'].forEach((q,i)=>run($(q),[{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0'}],615,100+i*80))
}
function prepDraw(){
 const master=$('.atelierArt svg');
 if(!master)return;
 const groups=all('g[data-step]',master);
 const steps=all('.steps>div');
 steps.forEach((s,i)=>{
  const holder=document.createElement('div');
  holder.className='sewingArt';holder.setAttribute('aria-hidden','true');
  const sketch=master.cloneNode(false);
  sketch.setAttribute('viewBox',(75+420*i)+' 0 210 150');
  sketch.append(groups[i].cloneNode(true));
  holder.append(sketch);s.prepend(holder)
 });
}
function stitch(box){
 const mobile=box.classList.contains('sewingArt');
 if(!box.offsetWidth||reduce.matches)return;
 all('g',box).forEach((g,i)=>{
  all('path',g).forEach((p,j)=>{
   p.setAttribute('pathLength','1');
   const key={strokeDasharray:'1',strokeDashoffset:'1'};
   run(p,[key,{strokeDasharray:'1',strokeDashoffset:'0'}],p.hasAttribute('stroke')?820:670,(mobile?0:i*570)+j*88)
  })
 })
}
function scrollReveals(){
 if(!('IntersectionObserver' in window)||reduce.matches)return;
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(({target:t,isIntersecting})=>{
   if(!isIntersecting)return;
   observer.unobserve(t);
   if(t.matches('.atelierArt,.sewingArt'))stitch(t);
   else t.classList.add('seen')
  })
 },{rootMargin:'0px 0px -3% 0px',threshold:.024});
 all('.collection>.split,.tile,.storyText>* , .portrait,.process>.label,.process>h2,.steps>div,.process>.btn,.scene>*,.questions h2,.questions details,footer>.split,.footNav').forEach(node=>{
  const n=Array.from(node.parentElement.children).indexOf(node);
  const lag=node.matches('.tile')?n*(innerWidth<740?52:108):node.matches('.steps>div')?n*120:Math.min(3,n)*62;
  node.style.setProperty('--lag',lag+'ms');node.classList.add('enter');observer.observe(node)
 });
 all('.atelierArt,.sewingArt').forEach(node=>observer.observe(node));
 document.documentElement.classList.add('motion');
 reduce.addEventListener('change',()=>{
  if(reduce.matches){observer.disconnect();document.documentElement.classList.remove('motion')}
 })
}
function ambience(){
 const hero=$('.hero'),camera=$('.camera'),halo=$('.halo'),portrait=$('.portrait'),photo=$('.portrait img');
 const rail=document.createElement('div');
 rail.className='rail';rail.setAttribute('aria-hidden','true');document.body.append(rail);
 let raf=0,aimX=0,aimY=0,x=0,y=0;
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(sync)};
 function sync(){
  raf=0;
  if(reduce.matches){
   camera.style.transform='';photo.style.transform='';halo.style.transform='';return
  }
  const vh=innerHeight,h=hero.getBoundingClientRect(),b=portrait.getBoundingClientRect();
  const max=document.documentElement.scrollHeight-vh;
  rail.style.transform='scaleX('+clamp(scrollY/Math.max(1,max))+')';
  if(h.bottom>0&&h.top<vh){
   const depth=clamp(-h.top/h.height);
   x+=(aimX-x)*.065;y+=(aimY-y)*.065;
   const shift=innerWidth>720?depth*h.height*.155:0;
   camera.style.transform='translate3d('+x*4+'px,'+shift+'px,0) scale('+(1.007+depth*.04)+')';
   halo.style.transform='translate3d('+x*20+'%,'+y*14+'%,0)';
   if(Math.abs(x-aimX)+Math.abs(y-aimY)>.004)schedule()
  }
  if(b.bottom>0&&b.top<vh){
   const k=clamp((vh-b.top)/(vh+b.height));
   photo.style.transform='translate3d(0,'+((k-.5)*8)+'%,0) scale(1.085)'
  }
 }
 hero.addEventListener('pointermove',ev=>{
  if(ev.pointerType!=='mouse'||reduce.matches)return;
  aimX=ev.clientX/innerWidth*2-1;aimY=ev.clientY/innerHeight*2-1;schedule()
 },{passive:true});
 hero.addEventListener('pointerleave',()=>{aimX=aimY=0;schedule()});
 ['scroll','resize','load'].forEach(evt=>window.addEventListener(evt,schedule,{passive:true}));
 reduce.addEventListener('change',schedule);schedule()
}

// Four timed photo compositions. The same clock drives the image, type and timeline.
function setupShow(){
 const film=$('#film'),stage=film.querySelector('.scenes'),play=film.querySelector('.playback'),time=film.querySelector('.time'),bar=film.querySelector('.reelRail');
 const chapterMS=6000;
 const chapters=[
  ['abundance','#481b26','За ужином','Тёплый свет, вышивка и полоска кораллового цвета в движении.','abundance-detail','32% 61%',2.9],
  ['inspiration','#30474f','На выставке','Нежные цветы на голубом. Вечер начинается сразу после встречи.','inspiration-detail','33% 62%',2.96],
  ['cruise','#2c3336','В новом городе','Один шаг, и из складки появляется парусник.','cruise-print','49% 35%',1.6],
  ['elegance','#314854','На прогулке','Линия талии, мягкий клёш и свободный шаг.','elegance-detail','33% 59%',2.87]
 ];
 const total=chapterMS*chapters.length;
 let ix=-1,settled=false,position=0,last=0,frame=0,playing=false,anim=[],scenes=[],bars=[],touch=null;
 const sheets=()=>{if(scenes.length)return;
  chapters.forEach(([id,tone,where,phrase,second,origin,scale],n)=>{
   const p=get(id),s=document.createElement('section');
   s.className='reel';s.style.setProperty('--tone',tone);s.inert=true;s.dataset.id=id;
   s.innerHTML='<div class="reelImage"><img class="look" alt="'+p.alt+'" src="'+src(id)+'"><div class="fabric"><img alt="Деталь юбки «'+p.name+'»" src="'+src(second)+'"></div></div><div class="reelText"><div class="label"><span></span>'+where+'</div><h2>'+p.name+'</h2><p>'+phrase+'</p><a class="under" href="#'+id+'">Посмотреть юбку</a></div>';
   const detail=s.querySelector('.fabric img');
   detail.style.transformOrigin=origin;detail.style.transform='scale('+scale+')';
   if(id==='elegance')s.querySelector('.look').style.objectPosition='47% 50%';
   stage.append(s);scenes.push(s);
   const b=document.createElement('button');b.innerHTML='<i></i>';b.type='button';
   b.setAttribute('aria-label','Перейти к модели «'+p.name+'»');b.onclick=()=>jump(n);
   bar.append(b);bars.push(b.querySelector('i'))
  });
 };
 function add(el,keyframes,ms,start=0,easing=ease){
  if(reduce.matches||!el.animate)return;
  const a=el.animate(keyframes,{duration:ms,delay:start,easing,fill:'both'});
  a.pause();a.currentTime=0;anim.push(a)
 }
 function show(n){
  anim.forEach(a=>a.cancel());anim=[];
  const old=ix;ix=n;settled=false;
  scenes.forEach((el,k)=>{
   el.classList.toggle('previous',k===old&&old!==n);el.classList.toggle('current',k===ix);
   el.inert=k!==n;el.setAttribute('aria-hidden',String(k!==n));
   bars[k].parentElement.setAttribute('aria-pressed',String(k===ix))
  });
  const scene=scenes[ix],q=sel=>scene.querySelector(sel);
  if(reduce.matches){q('.fabric').hidden=true;return}
  q('.fabric').hidden=false;
  const incoming=n%2?'inset(0 0 0 100%)':'inset(0 100% 0 0)';
  if(old!==-1&&old!==ix)add(scene,[{clipPath:incoming},{clipPath:'inset(0 0 0 0)'}],800,0,fold);
  add(q('.look'),[{scale:1.075},{scale:1.003}],5400,0,'cubic-bezier(.2,.48,.29,1)');
  add(q('.fabric'),[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0 0 0)',offset:.32},{clipPath:'inset(0 0 0)',offset:.74},{clipPath:'inset(0 0 100%)'}],2800,2610,'linear');
  add(q('.fabric img'),[{translate:'0 4%',scale:1.08},{translate:'0 -3%',scale:1.005}],3300,2380,'linear');
  add(q('.label span'),[{scale:'0 1'},{scale:'1 1'}],900,260);
  ['.label','h2','p','a'].forEach((sel,k)=>add(q(sel),[{opacity:0,translate:'0 33px'},{opacity:1,translate:'0 0'}],830,170+135*k));
 }
 function paint(){
  const n=Math.min(chapters.length-1,Math.floor(position/chapterMS)),t=position-n*chapterMS;
  if(n!==ix)show(n);
  // A pause during the wipe should leave the selected model and its link readable.
  anim.forEach(a=>a.currentTime=(settled&&a.effect.target.closest('.reelImage')===null)?Math.max(1450,t):t);
  bars.forEach((b,k)=>b.style.transform='scaleX('+(k<n?1:k===n?t/chapterMS:0)+')');
  const label='00:'+String(Math.floor(position/1000)).padStart(2,'0')+' / 00:24';
  if(time.textContent!==label)time.textContent=label;
 }
 function tick(stamp){
  if(!playing||!film.open)return;
  if(last)position=clamp(position+stamp-last,0,total);
  last=stamp;paint();
  if(position>=total)setPlaying(false);
  else frame=requestAnimationFrame(tick)
 }
 function setPlaying(go){
  cancelAnimationFrame(frame);last=0;
  if(go&&position>=total){position=0;paint()}
  playing=go;
  if(!go&&ix>=0&&position-ix*chapterMS<1450){settled=true;paint()}
  play.classList.toggle('paused',!go);
  play.setAttribute('aria-label',go?'Пауза':position===total?'Смотреть сначала':'Продолжить показ');
  if(go)frame=requestAnimationFrame(tick)
 }
 function jump(n){
  position=((n+chapters.length)%chapters.length)*chapterMS;
  const before=playing;
  paint();setPlaying(before)
 }
 function stop(){
  setPlaying(false);film.close();anim.forEach(a=>a.cancel());anim=[];
  ix=-1;position=0;
 }
 function toggle(){setPlaying(!playing)}
 $('[data-film]').addEventListener('click',()=>{
  sheets();ix=-1;position=0;film.showModal();paint();setPlaying(!reduce.matches)
 });
 film.querySelector('.filmClose').onclick=stop;
 play.onclick=toggle;
 film.querySelector('.prev').onclick=()=>jump(ix-1);
 film.querySelector('.next').onclick=()=>jump(ix+1);
 film.addEventListener('cancel',e=>{e.preventDefault();stop()});
 stage.addEventListener('click',e=>{if(e.target.closest('a'))stop();else if(e.target.closest('.reelImage'))toggle()});
 film.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(ix+(e.key==='ArrowRight'?1:-1))}
  if(e.code==='Space'&&e.target===film){e.preventDefault();toggle()}
 });
 stage.addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
 stage.addEventListener('touchend',e=>{if(touch===null)return;
  const delta=e.changedTouches[0].clientX-touch;
  if(Math.abs(delta)>50)jump(ix+(delta<0?1:-1));touch=null
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&film.open)setPlaying(false)});
 reduce.addEventListener('change',()=>{if(film.open){setPlaying(false);ix=-1;paint()}});
 window.addEventListener('hashchange',()=>{if(film.open)stop()})
}
function setupMotion(){prepDraw();setupShow();scrollReveals();ambience()}



render();selectTip('cruise');route();setupMotion();

// The still remains in place until the first decoded frame is ready.
function setupCover(){
 const video=$('#evening'),control=$('.coverControl'),ring=$('.coverMeter');
 const connection=navigator.connection,area=$('.picture');
 const labelOff='Воспроизвести видео на обложке',labelOn='Остановить видео на обложке';
 const dataSaver=!!connection?.saveData;
 let visible=area.getBoundingClientRect().top<innerHeight && area.getBoundingClientRect().bottom>0;
 let manual=reduce.matches||dataSaver,requested=false,unavailable=false;
 const active=()=>visible&&!document.hidden&&!document.querySelector('dialog[open]');
 function meter(){
  if(video.duration>0){
   const progress=video.currentTime/video.duration;
   ring.style.transitionDuration=progress<.03?'0s':'.26s';
   ring.style.strokeDashoffset=String(1-progress)
  }
 }
 function icon(playing){
  control.classList.toggle('running',playing);
  control.setAttribute('aria-label',playing?labelOn:labelOff);
  control.title=playing?'Пауза':'Воспроизвести';
 }
 function fallback(){
  if(video.error?.code===4&&video.dataset.alternate){
   video.src=video.dataset.alternate;
   delete video.dataset.alternate;
   requested=false;
   sync();return
  }
  unavailable=true;
  control.hidden=true;
  video.classList.remove('screening')
 }
 function sync(){
  if(unavailable)return;
  if(manual||!active()){
   video.pause();
   if(manual)icon(false);
   return
  }
  if(!video.paused||requested)return;
  if(!video.hasAttribute('src')){
   let path=video.dataset.mobile&&innerWidth<=720&&area.clientWidth<=area.clientHeight*1.11?video.dataset.mobile:video.dataset.file;
   if(!video.canPlayType('video/mp4; codecs="avc1.4D4028"')&&video.dataset.alternate){
    path=video.dataset.alternate;delete video.dataset.alternate
   }
   video.src=path
  }
  video.muted=true;
  requested=true;
  video.play().then(()=>{requested=false},err=>{
   requested=false;
   if(err.name==='NotAllowedError'){manual=true;icon(false)}
   else if(err.name==='AbortError'){if(active()&&!manual)sync()}
   else if(!video.error)fallback()
  })
 }
 video.addEventListener('playing',()=>{
  if(manual||!active()){video.pause();return}
  video.classList.add('screening');icon(true)
 });
 video.addEventListener('pause',()=>{if(video.paused)icon(false)});
 video.addEventListener('timeupdate',meter);
 video.addEventListener('error',fallback);
 control.addEventListener('click',()=>{
  manual=!(video.paused&&!requested);
  if(manual)video.pause();
  sync()
 });
 reduce.addEventListener('change',()=>{manual=reduce.matches||dataSaver;sync()});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pageshow',sync);
 const dialogs=new MutationObserver(sync);
 document.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;sync()
 }).observe(area);
 control.hidden=false;icon(false);sync()
}
setupCover();
