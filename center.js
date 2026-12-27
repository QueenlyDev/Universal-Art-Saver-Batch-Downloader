'use strict';
const $=s=>document.querySelector(s), page=$('#page'), dlg=$('dialog'), body=$('#body');
function el(tag,text='',cls=''){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
let timer;
function note(s){$('output').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('output').textContent='',4500)}
function btn(text,fn,primary=false){
  const b=el('button',text,primary?'primary':'');
  b.onclick=async()=>{b.disabled=true;try{await fn()}catch{note('Не удалось выполнить действие. Обновите страницу сайта и повторите.')}finally{b.disabled=false}};
  return b;
}
function card(title,desc){
  const node=el('section');node.append(el('h2',title));if(desc)node.append(el('p',desc));page.append(node);return node;
}
function row(parent,title,desc,...buttons){
  const n=el('div','','row'),d=el('div'),a=el('div','','actions');
  d.append(el('h3',title),el('div',desc,'sub'));a.append(...buttons);n.append(d,a);parent.append(n);return d;
}
function modal(title){$('#head').textContent=title;body.replaceChildren();if(!dlg.open)dlg.showModal()}
function field(grid,name,value,type='text',choices){
  const l=el('label',name,type==='checkbox'?'check':''),f=el(choices?'select':'input');
  if(choices)for(const [v,t] of choices)f.add(new Option(t,v));else f.type=type;
  if(type==='checkbox'){f.checked=!!value;l.prepend(f)}else{f.value=value??'';l.append(f)}
  grid.append(l);return f;
}
function grid(parent){const g=el('div','','grid');parent.append(g);return g}
const nav=[
 ['Обзор','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
 ['Галереи','M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.01'],
 ['Загрузки','M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'],
 ['История','M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5M12 7v5l4 2'],
 ['Дубликаты','M9 9h12v12H9zM15 6V3H3v12h3'],
 ['Сайты','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18'],
 ['Профили','M4 6h4m4 0h8M4 18h8m4 0h4M8 4h4v4H8zM12 16h4v4h-4z'],
 ['Диагностика','M2 12h5l3-8 4 16 3-8h5'],
 ['Настройки','M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
, ['Обновления','M12 3v12m-5-5 5 5 5-5M3 17v4h18v-4']
, ['Источники','M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14M15 15l6 6M7 10h6M10 7v6']
];
let current=0,config={},tabs=[],jobs=[],history=[],active=[],sites=[],duplicates=[],epoch=0;
const date=v=>new Date(v).toLocaleString('ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const modes=[['all','Все типы'],['photos','Изображения'],['gifs','Анимации'],['videos','Видео'],['audio','Аудио']];
const defaults=[['Арты','photos',1600,0,''],['Обои','photos',1920,1080,'wide'],['Мобильные обои','photos',1080,1920,'tall'],['Видео 1080p со звуком','videos',0,1080,'',true],['Анимации','gifs'],['Все файлы','all']].map(([name,mode,width=0,height=0,orientation='',sound=false],i)=>({id:'p'+i,name,mode,width,height,orientation,sound}));
const profiles=()=>[...defaults,...(config.profiles||[])];
async function save(patch){
  const now=(await chrome.storage.local.get('uas7_config')).uas7_config||{};
  await chrome.storage.local.set({uas7_config:{...now,...patch}});
  dlg.close();await load();note('Настройки сохранены');
}
async function message(tab,op,extra={}){
  const res=await chrome.tabs.sendMessage(tab.id,{action:'hub7',op,...extra});
  if(!res?.ok)throw Error('tab');return res;
}
async function go(tab,op,extra={}){
  const res=await message(tab,op,extra);
  if(res.note)note(res.note);
  if(['gallery','settings','diagnostics','duplicates','profile'].includes(op)){
    await chrome.tabs.update(tab.id,{active:true});
    if(tab.windowId!=null)await chrome.windows.update(tab.windowId,{focused:true}).catch(()=>{});
  }else await load();
}
function galleries(parent,limit=Infinity){
  if(!tabs.length)parent.append(el('div','Откройте поддерживаемый сайт или нажмите значок расширения на странице с изображениями.','empty'));
  for(const t of tabs.slice(0,limit)){
    const buttons=[btn('Настроить',()=>go(t,'settings')),btn('Галерея',()=>go(t,'gallery'),true)];
    if(t.running)buttons.unshift(btn(t.paused?'Продолжить':'Пауза',()=>go(t,t.paused?'resume':'pause')));
    row(parent,t.host,'Выбрано '+t.count+'　/　Скачано '+t.saved+(t.running?'　/　'+t.done+' из '+t.total:''),...buttons);
  }
}
function resume(j){
  const choices=tabs.filter(t=>t.host===j.host&&t.site===j.site&&!t.running);
  modal('Продолжение загрузки');
  body.append(el('p','Осталось '+j.left.length+' из '+j.total+'. Будут использованы доступные файлы из выбранной вкладки и текущие настройки сайта. Уже сохранённые позиции исключены.'));
  if(!choices.length)body.append(el('p','Откройте исходную страницу '+j.host+', при необходимости включите расширение и обновите список вкладок.'));
  for(const t of choices)row(body,t.host,'Вкладка '+t.id+'　/　Выбрано '+t.count,btn('Проверить',async()=>{
    const res=await message(t,'check',{id:j.id});
    body.replaceChildren(el('p','Найдено '+res.count+' из '+j.left.length+'. Остальные позиции сохранятся в очереди.'));
    if(res.count)body.append(btn(j.zip?'Создать ZIP':'Скачать остаток',async()=>{await go(t,'continue',{id:j.id});dlg.close()},true));
  }));
}
function queue(parent,list){
  if(!list.length)parent.append(el('div','Здесь появятся партии файлов и ZIP-архивов.','empty'));
  for(const j of list){
    const done=j.total-j.left.length,busy=active.includes(j.id)||tabs.some(t=>t.tgJob===j.id),target=tabs.find(t=>(t.id===j.tab||t.tgJob===j.id)&&t.running),buttons=[];
    if(busy&&target)buttons.push(btn(target.paused?'Продолжить':'Пауза',()=>go(target,target.paused?'resume':'pause')),btn('Остановить',()=>go(target,'cancel')));
    if(!busy&&j.left.length)buttons.push(btn('Восстановить',()=>resume(j),true));
    const status=busy?(j.state==='paused'?'Пауза':'Загрузка'):!j.left.length?'Завершено':j.state==='stopped'?'Остановлено':'Остались файлы';
    const d=row(parent,j.host+'　/　'+(j.zip?'ZIP':'Файлы')+'　/　'+done+' из '+j.total,status+'　/　'+date(j.updated)+(j.failed?'　/　Ошибок '+j.failed:''),...buttons);
    const p=el('progress');p.max=j.total;p.value=done;d.append(p);
  }
}
function profileEdit(p={}){
  modal(p.id?'Изменить профиль':'Новый профиль');
  const g=grid(body),name=field(g,'Название',p.name||''),mode=field(g,'Тип',p.mode||'photos','',modes);
  const w=field(g,'Мин. ширина, px',p.width||0,'number'),h=field(g,'Мин. высота, px',p.height||0,'number');
  const orientation=field(g,'Ориентация',p.orientation||'','',[['','Любая'],['wide','Альбомная'],['tall','Портретная']]);
  const sound=field(g,'Только со звуком',p.sound,'checkbox');
  body.append(btn('Сохранить',async()=>{
    if(!name.value.trim()||[w,h].some(x=>!(x.valueAsNumber>=0&&x.valueAsNumber<=65535))){name.focus();return}
    const values={name:name.value.trim().slice(0,60),id:p.id||crypto.randomUUID(),mode:mode.value,width:+w.value,height:+h.value,orientation:orientation.value,sound:sound.checked};
    await save({profiles:[...(config.profiles||[]).filter(x=>x.id!==p.id),values]});
  },true));
}
function profilesView(){
  const top=card('Фильтры галереи','Примените профиль к открытой вкладке или назначьте его сайту по умолчанию. Для фильтрации по разрешению и звуку сначала проверьте файлы в галерее.');
  top.append(btn('Создать профиль',()=>profileEdit(),true));
  const target=field(grid(top),'Вкладка',tabs[0]?.id,'',tabs.map(t=>[t.id,t.host+'  /  '+t.id]));
  for(const p of profiles()){
    const actions=[];
    if(!defaults.includes(p))actions.push(btn('Изменить',()=>profileEdit(p)));
    if(tabs.length){
      const tab=()=>tabs.find(t=>t.id===Number(target.value));
      actions.push(btn('По умолчанию',()=>save({mapping:{...config.mapping,[tab().host]:p.id}})),btn('Применить',()=>go(tab(),'profile',{profile:p})));
    }
    row(top,p.name,[modes.find(x=>x[0]===p.mode)?.[1],p.width?'от '+p.width+' px по ширине':'',p.height?'от '+p.height+' px по высоте':'',p.sound?'со звуком':'',p.orientation==='wide'?'альбомная':p.orientation==='tall'?'портретная':''].filter(Boolean).join('　/　'),...actions);
  }
  const map=card('Назначения сайтов');
  for(const [host,id] of Object.entries(config.mapping||{}))row(map,host,profiles().find(p=>p.id===id)?.name||'—',btn('Снять',()=>{const mapping={...config.mapping};delete mapping[host];return save({mapping})}));
  if(!map.querySelector('.row'))map.append(el('div','Нет назначений','empty'));
}
function settings(){
  const panel=card('Внешний вид','Параметры применяются к открытым вкладкам расширения.');
  const g=grid(panel);
  const theme=field(g,'Оформление',config.theme||'site','',[['site','Настройки сайта'],['auto','Системное'],['light','Светлое'],['dark','Тёмное'],...Object.entries(Art71.themes).map(([id,t])=>[id,t[0]])]);
  const accent=field(g,'Акцент',config.accent||'#6647e9','color');
  const opacity=field(g,'Непрозрачность панели, %',config.opacity||100,'number');
  opacity.min=55;opacity.max=100;
  const compact=field(g,'Компактная панель',config.compact,'checkbox'),reduced=field(g,'Отключить переходы',config.reduced,'checkbox'),still=field(g,'Статичные превью GIF',config.still,'checkbox');
  const extras=appearance71(panel,g,theme,accent,opacity);
  panel.append(btn('Применить',()=>save({...extras(),theme:theme.value,accent:accent.value,opacity:Math.max(55,Math.min(100,+opacity.value||100)),compact:compact.checked,reduced:reduced.checked,still:still.checked}),true));
  const backup=card('Резервная копия','Содержит оформление, профили и их назначения. История, ссылки на файлы и снимки страниц в неё не входят.');
  const input=el('input');input.type='file';input.accept='.json';input.hidden=true;
  input.onchange=async()=>{
    try{
      const f=input.files[0];if(!f||f.size>100000)throw Error();
      const v=JSON.parse(await f.text());
      if(v.format!=='uas-7'||!Array.isArray(v.profiles)||!/^#[\da-f]{6}$/i.test(v.accent)||!['site','auto','dark','light',...Object.keys(Art71.themes)].includes(v.theme))throw Error();
      const profiles=v.profiles.map(p=>{
        if(!/^[a-z0-9-]{1,45}$/i.test(p.id)||typeof p.name!=='string'||!modes.some(x=>x[0]===p.mode))throw Error();
        return {id:p.id,name:p.name.slice(0,60),width:+p.width||0,height:+p.height||0,mode:p.mode,orientation:['wide','tall'].includes(p.orientation)?p.orientation:'',sound:p.sound===true};
      });
      const mapping=Object.fromEntries(Object.entries(v.mapping||{}).filter(([h,id])=>/^[\w.-]+$/.test(h)&&typeof id==='string'));
      modal('Импорт настроек');
      body.append(el('p','Профилей в копии — '+profiles.length+'. Оформление и назначения из копии заменят текущие.'),btn('Импортировать',()=>save({profiles,mapping,radius:Math.max(0,Math.min(28,v.radius??18)),theme:v.theme,accent:v.accent,opacity:Math.max(55,Math.min(100,+v.opacity||100)),compact:!!v.compact,reduced:!!v.reduced,still:!!v.still}),true));
    }catch{note('Неверный файл настроек')}
    input.value='';
  };
  backup.append(input,btn('Экспорт JSON',()=>download('ArtSaver-7.json',{format:'uas-7',accent:'#6647e9',theme:'site',profiles:[],...config})),btn('Импорт',()=>input.click()));
}
function download(name,data){
  const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function draw(){
  page.replaceChildren();$('h1').textContent=nav[current][0];
  [...$('nav').children].forEach((x,i)=>x.classList.toggle('active',i===current));
  const total=history.reduce((n,x)=>n+x.count,0);
  if(current===0){
    if(update71&&Art71.newer(update71.version,chrome.runtime.getManifest().version)){
      card('Доступна версия '+update71.version).append(btn('Что нового',()=>{current=9;draw()},true));
    }
    const cards=el('div','','stats');page.append(cards);
    for(const [label,n] of [['Вкладки',tabs.length],['Выбрано',tabs.reduce((n,t)=>n+t.count,0)],['В истории',total],['Осталось',jobs.reduce((n,j)=>n+j.left.length,0)]]){
      const stat=el('div',label,'stat');stat.append(el('b',n.toLocaleString('ru')));cards.append(stat);
    }
    galleries(card('Открытые галереи'),4);queue(card('Последние загрузки'),jobs.slice(0,5));
  }
  if(current===1)galleries(card('Открытые вкладки','Выбор файлов и просмотр открываются на исходном сайте.'));
  if(current===2)queue(card('Партии загрузок','Прерванные загрузки можно продолжить вручную или включить восстановление в настройках. Для временных ссылок откройте исходную публикацию. В Telegram откройте нужный чат и загрузите сообщения.'),jobs);
  if(current===3){
    const c=card('История по сайтам','Файлы из локальной истории расширения. Завершённые партии показаны в разделе «Загрузки».');
    for(const h of history)row(c,h.site,'Сохранено в истории — '+h.count,btn('Файлы',async()=>{
      const key='history_meta_'+h.site, records=Object.values((await chrome.storage.local.get(key))[key]||{}).reverse();
      modal('История · '+h.site);
      const q=field(grid(body),'Найти по имени','','search'),list=el('div');body.append(list);
      q.oninput=()=>{
        list.replaceChildren();
        const results=records.filter(x=>String(x.filename||'').toLowerCase().includes(q.value.toLowerCase()));
        list.append(el('p',results.length?'Показано '+Math.min(150,results.length)+' из '+results.length:'Нет доступных имён файлов'));
        for(const x of results.slice(0,150))row(list,String(x.filename||'Файл').split(/[?#]/)[0],x.date?date(x.date):'');
      };q.oninput();
    }));
    if(!history.length)c.append(el('div','История пока пуста','empty'));
  }
  if(current===4){
    const c=card('Похожие файлы','Откройте галерею и нажмите «Проверить». Для сравнения с другими сайтами включите общую историю отпечатков.');
    c.append(btn(config.shared?'Отключить общую историю':'Включить общую историю',()=>save({shared:!config.shared})));
    for(const t of tabs)row(c,t.host,'Похожих файлов — '+t.duplicates,btn('Показать',()=>go(t,'duplicates')));
    const d=card('Совпадения между сайтами','Сравнение локальных отпечатков. Отбор лучших остаётся за вами.');
    if(config.shared)d.append(btn('Найти точные копии',async()=>{
      const groups=new Map();
      const keys=(await chrome.storage.local.getKeys()).filter(k=>k.startsWith('history_meta_'));
      for(const key of keys){
        const site=key.slice('history_meta_'.length);
        const data=(await chrome.storage.local.get(key))[key]||{};
        for(const item of Object.values(data)){
          if(!/^[a-f0-9]{64}$/.test(item?.contentHash||''))continue;
          if(!groups.has(item.contentHash))groups.set(item.contentHash,new Map());
          const file=String(item.filename||'Файл').split(/[?#]/)[0].split('/').pop();
          groups.get(item.contentHash).set(site,file);
        }
      }
      if(!config.shared||current!==4)return;
      const exact=[...groups.values()].filter(g=>g.size>1);
      modal('Точные копии между сайтами');
      body.append(el('p','Найдено групп — '+exact.length+'. Показаны первые 100 групп с совпадающей суммой SHA-256. Файлы сохраняются на диске.'));
      for(const g of exact.slice(0,100))row(body,[...g.keys()].join(' / '),[...g.values()].join(' / '));
    }));
    for(const x of duplicates.slice(0,100))row(d,x.join('　/　'),'Похожее изображение');
    if(!duplicates.length)d.append(el('div','Совпадений пока нет','empty'));
  }
  if(current===5)sites71();
  if(current===9)versions71();
  if(current===10)sources72().catch(()=>note('Не удалось открыть избранное'));
  if(current===6)profilesView();
  if(current===7){
    const c=card('Снимок страницы для разработчика','В снимок входят только типы элементов, размеры, счётчики и причины пропуска. Просмотрите JSON перед сохранением. Отправка отсутствует.');
    for(const t of tabs)row(c,t.host,'Вкладка '+t.id,btn('Диагностика',()=>go(t,'diagnostics')),btn('Плееры',async()=>{
      const p=await message(t,'players71');modal('Диагностика плееров');
      for(const [title,n] of [['Видео',p.total],['Прямые файлы',p.direct],['Поддерживаемые адреса HLS / DASH',p.streams],['Локальные blob',p.blob],['Встроенные фреймы',p.frames]])row(body,title,String(n));
      body.append(el('p','Проверены первые 100 плееров основной страницы. Для blob нужен доступный источник. Содержимое сторонних фреймов не проверяется.'));
    }),btn('Просмотреть снимок',async()=>{
      const {data}=await message(t,'snapshot');modal('Снимок страницы');body.append(el('pre',JSON.stringify(data,null,2)),btn('Сохранить JSON',()=>download('ArtSaver-snapshot.json',data),true));
    }));
    if(!tabs.length)c.append(el('div','Нет открытых вкладок с расширением','empty'));
  }
  if(current===8)settings();
}
async function load(){
  const token=++epoch;
  const list=await chrome.tabs.query({});
  const keys=chrome.storage.local.getKeys?await chrome.storage.local.getKeys():null;
  const wanted=keys?.filter(k=>/^(?:downloaded_|uas71_(?:sites|update)$|uas7_(?:job_|config$|visual_))/.test(k))||null;
  const [data,next,running]=await Promise.all([chrome.storage.local.get(wanted),Promise.all(list.map(async t=>{
    try{const info=await message(t,'info');return {...info,id:t.id,windowId:t.windowId}}catch{return null}
  })),chrome.runtime.sendMessage({action:'active7'})]);
  if(token!==epoch)return;
  config=data.uas7_config||{};tabs=next.filter(Boolean);active=running||[];
  const dark=config.theme==='dark'||config.theme==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches;
  document.documentElement.classList.toggle('dark',dark);
  document.documentElement.style.setProperty('--accent',config.accent||'#6647e9');
  document.documentElement.style.setProperty('--gap',config.compact?'16px':'24px');
  Art71.paint(document.documentElement,config);
  overrides71=data.uas71_sites||{};update71=data.uas71_update||null;
  const pairs=Object.entries(data);
  jobs=pairs.filter(([k,v])=>k.startsWith('uas7_job_')&&Array.isArray(v.left)).map(x=>x[1]).sort((a,b)=>b.updated-a.updated);
  history=pairs.filter(([k,v])=>k.startsWith('downloaded_')&&Array.isArray(v)&&v.length).map(([k,v])=>({site:k.slice(11),count:v.length})).sort((a,b)=>b.count-a.count);
  sites=[...new Set(chrome.runtime.getManifest().content_scripts[0].matches.map(s=>s.split('/')[2].replace(/^\*\./,'')))].sort();
  duplicates=[];
  if(config.shared){
    const signatures=pairs.filter(([k])=>k.startsWith('uas7_visual_')).flatMap(([k,v])=>v.map(x=>({...x,site:k.slice(12)}))).slice(-600);
    for(let i=0;i<signatures.length;i++)for(let j=0;j<i;j++){
      const a=signatures[i],b=signatures[j];
      if(a.site===b.site||Math.abs(a.ratio/b.ratio-1)>.04)continue;
      let d=0;for(let n=0;n<400&&d<=2000;n++)d+=Math.abs(a.p[n]-b.p[n]);
      if(d<=2000)duplicates.push([a.site,b.site]);
    }
  }
  draw();
}
nav.forEach(([name,path],i)=>{
  const n=btn(name,()=>{current=i;draw();n.scrollIntoView({block:'nearest',inline:'center'})});
  n.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'+name;
  $('nav').append(n);
});
$('#refresh').onclick=load;
window.addEventListener('focus',()=>{if(current<5&&!dlg.open)load()});
setInterval(()=>{if(!document.hidden&&!dlg.open&&current<=2&&!document.activeElement?.matches('input,select')&&(!document.activeElement?.closest('#page')||current===2))load()},6000);
load().catch(()=>note('Не удалось прочитать данные расширения'));

async function sources72(){
  const S=globalThis.ArtSources72,key='uas72_searches';
  const main=card('Поиск по источникам','12 booru и 3 арт-площадки. Запрос отправляется выбранному сайту только при открытии. Некоторые сайты содержат материалы 18+.');
  const fields=grid(main);
  const source=field(fields,'Источник',S.list[0].id,'text',S.list.map(s=>[s.id,s.name+(s.id==='tbib'?' · доступ не подтверждён':s.trial?' · тест':'')]));
  const query=field(fields,'Запрос','','search');
  query.maxLength=180;query.placeholder='landscape sky -rain';
  const help=el('p'),actions=el('div','','actions');
  const currentSite=()=>S.list.find(s=>s.id===source.value);
  const launch=(site,q)=>chrome.tabs.create({url:S.search(site,q)});
  const open=btn('Открыть поиск',()=>launch(currentSite(),query.value),true);
  const saved=card('Избранные запросы','Сохраняются в этом браузере. Чтобы изменить запрос, выберите «Подставить» и сохраните новый вариант.');
  function update(){
    const site=currentSite(),local=site.engine==='art';
    query.placeholder=site.engine==='anime'?'blue sky':'landscape sky -rain';
    open.textContent=local?'Открыть каталог':'Открыть поиск';
    query.disabled=local;
    save.disabled=local;
    help.textContent=(local?'Поиск по URL ещё не проверен. Задайте запрос на самом сайте. ':site.engine==='anime'?'Введите один тег. Внутри него можно использовать пробелы. ':site.engine==='da'?'Доступные ссылки Download действуют ограниченное время. ':'Для нескольких тегов используйте пробелы, внутри тега — подчёркивания. ')+
      (site.trial?'Тестовая поддержка. ':'')+'В галерее можно отобрать найденные файлы по тегам и рейтингу.';
  }
  async function read(){
    const data=(await chrome.storage.local.get(key))[key];
    return Array.isArray(data)?data.filter(v=>v&&S.list.some(s=>s.id===v.id)&&typeof v.q==='string'&&v.q.length<=180):[];
  }
  async function show(){
    const data=await read();
    if(!saved.isConnected)return;
    saved.querySelectorAll('.row,.no72').forEach(n=>n.remove());
    if(!data.length)saved.append(el('p','Здесь появятся сохранённые запросы.','no72'));
    for(const {id,q} of data){
      const site=S.list.find(s=>s.id===id);
      row(saved,q,site.name,btn('Открыть',()=>launch(site,q)),btn('Подставить',()=>{
        source.value=id;query.value=q;update();query.focus();
      }),btn('Убрать',async()=>{
        await chrome.storage.local.set({[key]:(await read()).filter(v=>v.id!==id||v.q!==q)});await show();
      }));
    }
  }
  const save=btn('В избранное',async()=>{
    const q=query.value.trim().replace(/\s+/g,' '),id=source.value;
    if(!q)return note('Введите запрос');
    const data=await read();
    if(data.some(v=>v.id===id&&v.q===q))return note('Уже в избранном');
    await chrome.storage.local.set({[key]:[{id,q},...data]});await show();note('Сохранено');
  });
  source.onchange=update;query.onkeydown=e=>{if(e.key==='Enter')open.click()};
  actions.append(open,save);main.append(help,actions);update();
  await show();
}
