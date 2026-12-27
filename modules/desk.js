'use strict';
let overrides71={},update71=null;
function editSite71(host){
  modal(host);
  const rule=overrides71[host]||{},g=grid(body);
  const enabled=field(g,'Автозапуск',rule.enabled!==false,'checkbox');
  const clean=field(g,'Фильтровать рекламу и значки',rule.clean!==false,'checkbox');
  const quality=field(g,'Источник',rule.quality||'best','',[['best','Лучший доступный'],['strict','Только подтверждённый оригинал'],['economy','Экономный'],['manual','Вручную']]);
  const cap=field(g,'Высота видео',rule.maxHeight||0,'',[0,360,480,720,1080,1440,2160].map(x=>[x,x?x+'p':'Максимум']));
  const min=field(g,'Мин. сторона, px',rule.minSide||0,'number');
  min.min=0;min.max=8192;
  const workers=field(g,'Одновременно, до',rule.workers||2,'',[1,2,3,4].map(x=>[x,x+' файл'+(x>1?'а':'')]));
  const layout=field(g,'Подпапки',rule.layout||'{site}/{folder}');
  const file=field(g,'Имя файла',rule.naming||'{name}');
  const side=field(g,'Метаданные JSON',rule.sidecar,'checkbox');
  const link=field(g,'Включать ссылку на публикацию',rule.includeLink,'checkbox');
  const chips=el('div','','chips71'),sample=el('div','','path71');
  let target=layout;
  layout.onfocus=()=>target=layout;file.onfocus=()=>target=file;
  for(const word of ['site','folder','author','type','date','name','index','id']){
    chips.append(btn('{'+word+'}',()=>{
      const text=(target===layout&&target.value&&!target.value.endsWith('/')?'/':'')+'{'+word+'}';
      target.setRangeText(text,target.selectionStart,target.selectionEnd,'end');target.focus();preview();
    }));
  }
  const preview=()=>{
    const vars={site:host,folder:'Коллекция',author:'Queenly',type:'Images',date:new Date().toISOString().slice(0,10),name:'illustration',index:'0001',id:'826'};
    sample.textContent='ArtSaver/'+(layout.value+'/'+file.value).replace(/\{(\w+)\}/g,(_,k)=>vars[k]||'…')+'.png';
  };
  layout.oninput=file.oninput=preview;preview();
  async function commit(remove){
    const map=(await chrome.storage.local.get('uas71_sites')).uas71_sites||{};
    if(remove)delete map[host];
    else{
      if(!layout.value||!file.value||layout.value.split('/').length>5||layout.value.split('/').some(x=>!x.trim()||/^\.+$/.test(x))||
        /[\\:*?"<>|]/.test(layout.value+file.value)||file.value.includes('/')||sample.textContent.includes('…')||!min.checkValidity()){
        sample.textContent='Проверьте названия и шаблон пути. Допускается до пяти папок.';return;
      }
      map[host]={enabled:enabled.checked,clean:clean.checked,quality:quality.value,maxHeight:+cap.value,
        workers:+workers.value,minSide:+min.value,layout:layout.value.slice(0,200),naming:file.value.slice(0,100),sidecar:side.checked,includeLink:side.checked&&link.checked};
    }
    await chrome.storage.local.set({uas71_sites:map});dlg.close();await load();note('Правила обновлены. Перезагрузите вкладку сайта.');
  }
  body.append(chips,sample,el('p','Эти правила имеют приоритет при открытии сайта. При отключённом автозапуске используйте значок расширения.'),
    btn('Сохранить правила',()=>commit(false),true),btn('Сбросить для сайта',()=>commit(true)));
}
function sites71(){
  const c=card('Правила сайтов','Тест проверяет доступную разметку открытой вкладки. Он не скачивает файлы.');
  const hosts=[...new Set([...sites,...tabs.map(t=>t.host),...Object.keys(overrides71)])].sort();
  const f=field(grid(c),'Поиск по '+hosts.length+' адресам','','search'),list=el('div');
  c.append(list);
  f.oninput=()=>{
    list.replaceChildren();
    for(const s of hosts.filter(x=>x.includes(f.value.trim().toLowerCase()))){
      const t=tabs.find(t=>t.host===s)||tabs.find(t=>t.host.endsWith('.'+s)),rule=overrides71[Art71.match(overrides71,s)];
      const actions=[btn('Настроить',()=>editSite71(s))];
      if(t)actions.push(btn('Проверить',async()=>{
        const result=await message(t,'probe71'),v=result.kinds;
        d.querySelector('.sub').textContent='Фото '+v.photos+'   ·   Анимации '+v.gifs+'   ·   Видео '+v.videos+'   ·   Отсеяно '+result.blocked;
      }),btn('Галерея',()=>go(t,'gallery')));
      const d=row(list,s,[t?'Открыт':'',rule?.enabled===false?'Вручную':sites.some(x=>s===x||s.endsWith('.'+x))?'Автозапуск':'Универсальный режим',rule?'Свои правила':''].filter(Boolean).join(' / '),...actions);
    }
  };
  f.oninput();
}
function appearance71(panel,g,theme,accent,opacity){
  const radius=field(g,'Скругление, px',config.radius??18,'range');
  radius.min=0;radius.max=28;
  const resume=field(g,'Возобновлять прерванные задачи при открытии исходной страницы',config.autoResume,'checkbox');
  const preview=el('div','','live71');
  const controls=el('div','','chips71');
  const title=el('b','Art Saver');
  const details=el('div','Выбрано 18 из 24     /     152 МБ','sub');
  preview.append(title,details,el('span','Скачать'));
  function paint(){
    Art71.paint(preview,{theme:theme.value,accent:accent.value,radius:+radius.value});
    preview.style.opacity=Math.max(.55,Math.min(1,opacity.value/100));
    for(const button of controls.children)button.setAttribute('aria-pressed',String(button.dataset.name===theme.value));
  }
  for(const [id,[name,,,,color]] of Object.entries(Art71.themes)){
    const b=btn(name,()=>{theme.value=id;theme.onchange()});
    b.dataset.name=id;b.style.setProperty('--dot',color);controls.append(b);
  }
  theme.onchange=()=>{accent.value=Art71.themes[theme.value]?.[4]||'#6647e9';paint()};
  radius.oninput=accent.oninput=opacity.oninput=paint;paint();panel.append(controls,preview);
  return ()=>({radius:+radius.value,autoResume:resume.checked});
}
function versions71(){
  const current=chrome.runtime.getManifest().version;
  const c=card('Обновления','Установлена версия '+current+'. Проверка обращается к GitHub без передачи истории и адресов сайтов.');
  const auto=field(grid(c),'Проверять при запуске браузера, не чаще раза в сутки',config.updates,'checkbox');
  auto.onchange=()=>save({updates:auto.checked});
  const info=el('p'),content=el('div');
  function display(){
    content.replaceChildren();
    if(!update71){info.textContent='Проверка ещё не выполнялась';return;}
    const newer=Art71.newer(update71.version,current);
    info.textContent=(newer?'Есть новая версия '+update71.version:'Обновлений нет')+' / '+date(update71.checked);
    content.append(el('pre',update71.notes||'Описание доступно на GitHub'));
  }
  c.append(info,btn('Проверить обновления',async()=>{
    const result=await chrome.runtime.sendMessage({action:'updates71'});
    if(!result){note('Не удалось получить релиз. Проверьте соединение или откройте GitHub.');return;}
    update71=result;display();
  },true),btn('Релизы GitHub',()=>chrome.tabs.create({url:Art71.project+'/releases'})),content);
  display();
  const news=card('Что нового в 7.2.4','Добавлена поддержка разрешённых загрузок DeviantArt. Галерея сообщает, если оригинал недоступен. В разделе «Источники» можно сохранить поиск и открыть один из 15 новых сайтов.');
  news.append(btn('История изменений',()=>chrome.tabs.create({url:Art71.project+'/blob/main/CHANGELOG.md'})));
}
