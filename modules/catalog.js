// Publication discovery is passive. Only selected, same-origin article links may be fetched.
globalThis.createCatalog711 = function(env) {
  const {site,L,make,resolve,extract,getKey,vanlett,viewerKey,viewerPreview,commit,changed} = env;
  const rules = {
    comichara:'#the-content img',
    doujinhibiki:'.content_main img',
    erokan:'.entry-content img',
    eromanidc:'article.l-mainContent__inner .post_content img',
    hentaianimeai:'article .entry-content img',
    kimootoko:'.post_content img, .l-mainContent__inner .tyuou img',
    kyarabetsunijiero:'#the-content img',
    loveliveforever:'.entry-content img',
    moeimg:'.post-single img.thumbnail_image',
    nijifan:'.td-post-content figure.wp-block-image img',
    nukigazo:'.entry-content img',
    situero:'.entry-content img',
    moeero:'.post_content img',
    femmedoll:'.post_content img',
    erocon:'.article-body img,.article-body-inner img,#more .imgbox img',
    ehentai:'#gdt a[href*="/s/"]',
    vanlett:'.attachments img,.attachments video,.attachment img,.gallery-video video,video[data-url],.still-image img',
    cool18:'#content-section img,.content-section img,.post-content img'
  };
  const special={
    ehentai:'a[href*="/g/"]',
    erocon:'.article-title a[href],.article-body-continue a[href],article h2 a[href]',
    cool18:'a[href*="threadview"]',
    vanlett:'a[href*="/status/"]'
  };
  const common='article a[href],a.entry-image,a.entry-card-wrap,a.p-postList__link,.gakubuchi a[href],.post-field-left a[href],a.fdg-tile,a.nfr-hero,.wpp-list a[href],.entry-title a[href]';
  const junk='aside,nav,footer,.sidebar,.related,.related-posts,.recommend,.advertisement,.ads,[data-ad],[rel~=sponsored],.ad_banner,.rss-blogroll,.avatar,.widget,.fanza-ad-container,.custom-banner-item';
  const allowedFile=/\.(?:jpe?g|png|webp|avif|gif|apng|mp4|webm)(?:$|[?#])/i;
  const maxPosts=60;
  let entries=[],originPage='',controller,summary='',dialog,bar,openButton,activity,meter,stop;
  const chosen=new Set();
  const enabled=Object.hasOwn(rules,site)&&!env.universal;
  function gate(doc){
    if(doc.querySelector('.fd-agegate,.age-gate,#age-verification,html.fd-ag-pending')||/年齢認証|年齢確認|age verification|confirm your age/i.test(doc.title))
      return L('Сайт просит подтвердить возраст.','The site requires age confirmation.');
    if(doc.querySelector('#challenge-running,#challenge-stage,#anubis_version,#anubis_challenge')||
       /make sure you.re not a bot|making sure you.re not a bot|just a moment|verify you are human|access denied|captcha|checking your browser|attention required/i.test(doc.title))
      return L('Откройте публикацию после проверки браузера на сайте.','Open the post after completing the site’s browser check.');
    return '';
  }
  function article(raw){
    try{
      if(!raw)return;
      const u=new URL(raw,location.href);
      if(u.protocol!=='https:'||u.origin!==location.origin||u.username||u.password||u.href.length>1500)return;
      u.hash='';
      const path=u.pathname;
      if(site==='cool18'){
        if(!/^\/bbs\d+\/index\.php$/.test(path)||u.searchParams.get('act')!=='threadview'||!/^\d+$/.test(u.searchParams.get('tid')))return;
        u.search='?app=forum&act=threadview&tid='+u.searchParams.get('tid');
      }else{
        if(u.search&&![...u.searchParams.keys()].every(k=>/^utm_/i.test(k)))return;
        u.search='';
        if(!/^\/[^/]/.test(path)||/\.(?!html?$)[a-z0-9]{2,6}$/i.test(path)||
           /\/(?:wp-|tag\/|category\/|author\/|page\/|search\/|feed\/|login|logout|admin|account|settings|register|delete|remove|subscribe|download)|%2f|%5c/i.test(path))return;
        if(site==='ehentai'&&!/^\/g\/\d+\/[a-f0-9]{6,16}\/?$/i.test(path))return;
        if(site==='erocon'&&!/^\/archives\/\d+\.html$/.test(path))return;
        if(site==='vanlett'&&!/^\/[\w-]+\/status\/\d+\/?$/.test(path))return;
        if(site==='moeimg'&&!/^\/\d+\.html$/.test(path))return;
      }
      if(u.href===location.href.split('#')[0]||u.pathname===location.pathname&&site!=='cool18')return;
      return u.href;
    }catch{}
  }
  function discover(){
    if(controller)return;
    if(originPage!==location.href){chosen.clear();summary='';originPage=location.href;}
    entries=[];
    if(!enabled||gate(document))return;
    const seen=new Set();
    for(const a of document.querySelectorAll(special[site]||common)){
      if(a.closest(junk)||a.hasAttribute('download'))continue;
      const url=article(a.getAttribute('href'));
      if(!url||seen.has(url))continue;
      const card=a.closest('article,.article,.thumbBox,.p-postList__item,.gallery,.tweet-body,tr')||a;
      const img=a.querySelector('img')||card.querySelector('img');
      if(!special[site]&&!img)continue;
      const title=(a.title||a.querySelector('h2,h3,.entry-title,.p-postList__title')?.textContent||
        img?.alt||a.textContent||card.querySelector('h2,h3')?.textContent||'').trim().replace(/\s+/g,' ').slice(0,125);
      let cover='';
      try{
        const src=img?.currentSrc||img?.src||img?.dataset.src;
        if(src&&new URL(src,location.href).protocol==='https:'&&img?.naturalWidth)cover=img.currentSrc||img.src;
      }catch{}
      seen.add(url);
      entries.push({url,title:title||L('Публикация ','Post ')+(entries.length+1),cover});
      if(entries.length>=maxPosts)break;
    }
    for(const url of chosen)if(!seen.has(url))chosen.delete(url);
  }
  // Template fragments stay inert. No scripts, iframes or images from the fetched page are mounted.
  async function readPage(url,signal){
    const res=await fetch(url,{credentials:'same-origin',mode:'same-origin',redirect:'error',
      referrerPolicy:'same-origin',signal:AbortSignal.any([signal,AbortSignal.timeout(15000)])});
    if(!res.ok||!/^text\/html\b/i.test(res.headers.get('content-type')||'')||
       Number(res.headers.get('content-length'))>4194304){
      await res.body?.cancel();throw Error(String(res.status));
    }
    const reader=res.body.getReader(),decoder=new TextDecoder();
    let bytes=0,text='';
    try{
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.length;
        if(bytes>4194304){await reader.cancel();throw Error('large');}
        text+=decoder.decode(value,{stream:true});
      }
    }finally{reader.releaseLock();}
    const temp=document.createElement('template');
    temp.innerHTML=text+decoder.decode();
    const doc=temp.content;
    doc.title=doc.querySelector('title')?.textContent||'';
    if(gate(doc)||doc.querySelector('form input[type=password]')&&!doc.querySelector(rules[site]))throw Error('gate');
    return doc;
  }
  function media(doc,url){
    const result=new Map();
    for(const el of doc.querySelectorAll(rules[site])){
      if(el.closest(junk)||el.closest('.related-entry-thumbnail,.ad,.user-avatar,.avatar,.profile-banner,.header-logo,.p-relatedPosts'))continue;
      try{
        const attr=(e,k)=>{const raw=e?.getAttribute(k);return raw?new URL(raw,url).href:'';};
        if(site==='ehentai'){
          const href=attr(el,'href'),key=viewerKey(href);
          if(!key||new URL(href).origin!==location.origin||!key.startsWith('eh_'+new URL(url).pathname.split('/')[2]+'_'))continue;
          const style=el.querySelector('div')?.style;
          const sprite=style?{w:parseInt(style.width),h:parseInt(style.height),x:-parseInt(style.backgroundPositionX||0),y:-parseInt(style.backgroundPositionY||0)}:null;
          result.set(key,{url:href,ehViewerUrl:href,previewUrl:viewerPreview(el),sprite,isVideo:false});
          continue;
        }
        const anchor=el.closest('a[href]');
        if(anchor)anchor.href=attr(anchor,'href');
        for(const node of [el,...el.querySelectorAll('source')]){
          for(const name of ['src','data-src','data-lazy-src','data-original','poster']){
            if(node.hasAttribute(name))node.setAttribute(name,attr(node,name));
          }
        }
        const raw=extract(el)||attr(el,'src');
        let file;
        if(site==='vanlett')file=vanlett(el);
        else for(const candidate of [anchor?.href,el.dataset.original,el.dataset.lazySrc,el.dataset.src,raw,attr(el,'src')]){
          if(!candidate||!allowedFile.test(candidate))continue;
          file=resolve(candidate,el,url);
          if(file)break;
        }
        if(!file)continue;
        const u=new URL(file,url);
        if(u.protocol!=='https:'||u.username||u.password||(!allowedFile.test(u.href)&&!Art71.stream(u.href)&&!(site==='vanlett'&&u.hostname==='pbs.twimg.com')))continue;
        if(site==='cool18'&&u.hostname!=='img.xwbo.com')continue;
        if(/\/(?:avatars?|icons?|logos?|banners?|emoji|thumbnails?|thumbs?|ads?)\/|(?:placeholder|loading|spacer|favicon|blank)\.\w+$/i.test(u.pathname))continue;
        const key=getKey(u.href);
        if(!key||result.has(key))continue;
        const video=el.tagName==='VIDEO'||/\.(mp4|webm)$/i.test(u.pathname)||Art71.stream(u.href);
        const confirmed=[anchor?.href,el.dataset.original,el.dataset.fileUrl].includes(u.href)||
          /[?&]name=orig(?:&|$)/i.test(u.href);
        result.set(key,{url:u.href,previewUrl:video?attr(el,'poster'):u.href,isVideo:video,kind:video?'video':'image',explicit711:confirmed});
      }catch{}
    }
    return result;
  }
  function empty(){
    const reason=gate(document);
    if(reason)return reason;
    if(controller)return L('Проверяем выбранные публикации…','Checking selected posts…');
    if(summary&&entries.length)return L('Новых файлов нет. Проверьте выбранные записи, историю и лимит.','No new files. Check selected posts, history and the selection limit.');
    if(entries.length)return L('Здесь показаны обложки. Выберите публикации для поиска файлов.','These are covers. Pick posts to look for files.');
    if(env.progress().done<env.progress().total)return L('Получаем ссылки на файлы…','Resolving file links…');
    if(site==='telegram'||site==='vk'&&(!document.querySelector('[data-post-id],.wall_item')||document.querySelector('input[type=password]')))
      return L('Откройте доступную ленту или чат с вложениями. Проверьте вход на сайт.','Open a feed or chat with attachments. Check that you are signed in.');
    if(site==='erocon'&&/^\/archives\//.test(location.pathname)&&!document.querySelector('.article-body img,.article-body-inner img,#more img'))
      return L('В тексте этой статьи нет изображений. Боковые блоки пропущены.','No images in this article. Sidebar blocks were skipped.');
    if(site==='vanlett')return L('Вложений пока нет. Откройте запись с фото или запустите плеер.','No attachments yet. Open a photo post or start the player.');
    if(env.history())return L('Часть файлов уже есть в истории. Проверьте фильтр скачанных.','Some files are in your history. Check the downloaded filter.');
    if(env.skips())return L('Фильтры сайта исключили часть элементов. Подробности в диагностике.','Some items were filtered. See Diagnostics.');
    if(document.querySelector('input[type=password]'))return L('Проверьте, нужен ли вход для просмотра вложений.','Check whether you need to sign in to view attachments.');
    return L('Вложений не найдено. Откройте публикацию или прокрутите страницу и повторите поиск.','No attachments found. Open a post or scroll and scan again.');
  }
  function update(){
    if(!bar)return;
    const p=env.progress();
    const busy=!!controller;
    openButton.hidden=!entries.length||busy;
    openButton.textContent=L('Найти оригиналы внутри публикаций','Find originals in posts');
    stop.hidden=!busy;
    const showAuto=!busy&&p.total&&(p.done<p.total||Date.now()-p.at<5000);
    activity.textContent=busy?summary:showAuto?L('Проверено ','Checked ')+p.done+' / '+p.total+L(' · найдено ',' · found ')+p.found:
      summary||(entries.length?L('Публикаций на странице — ','Posts on this page — ')+entries.length:'');
    meter.hidden=!(busy||showAuto);
    if(showAuto){meter.max=p.total;meter.value=p.done;}
    bar.hidden=!activity.textContent&&!entries.length;
  }
  function cancel(){
    controller?.abort();
    if(dialog?.open)dialog.close();
  }
  async function search(){
    const list=entries.filter(x=>chosen.has(x.url));
    if(!list.length||controller)return;
    const task=new AbortController(),{signal}=task;
    controller=task;
    let done=0,added=0,failed=0,emptyPosts=0,restricted=0,limit=false,throttle=false;
    const status=()=>{
      summary=L('Проверено ','Checked ')+done+' / '+list.length+L(' · добавлено ',' · added ')+added;
      if(emptyPosts)summary+=L(' · без файлов ',' · empty ')+emptyPosts;
      if(restricted)summary+=L(' · нужен доступ ',' · access required ')+restricted;
      if(failed)summary+=L(' · ошибок ',' · errors ')+failed;
      meter.max=list.length;meter.value=done;update();
    };
    status();changed();
    try{
      for(const post of list){
        if(signal.aborted||location.href!==originPage)break;
        if(env.full()){limit=true;break;}
        try{
          const doc=await readPage(post.url,signal);
          if(signal.aborted||location.href!==originPage)break;
          const files=media(doc,post.url);
          if(!files.size)emptyPosts++;
          for(const [key,item] of files){
            if(env.full()){limit=true;break;}
            if(commit(key,item,post.url))added++;
          }
          if(files.size)changed();
        }catch(e){
          if(signal.aborted)break;
          if(['gate','403','401'].includes(e.message))restricted++;else failed++;
          throttle=['429','503'].includes(e.message);
        }
        done++;status();
        if(limit||throttle)break;
        if(done<list.length)await new Promise(r=>setTimeout(r,350));
      }
    }finally{
      controller=null;
      if(location.href!==originPage){discover();summary='';}
      else if(signal.aborted)summary+=L(' · остановлено',' · stopped');
      else if(limit)summary+=L(' · лимит выбора',' · selection limit');
      else if(throttle)summary+=L(' · сайт просит паузу',' · site requested a pause');
      update();changed();
    }
  }
  function pick(){
    discover();update();
    if(!entries.length||controller)return;
    dialog?.remove();
    dialog=make('dialog','picker711');
    const top=make('div','row711'),list=make('div','covers711'),foot=make('div','row711');
    const button=(label,fn)=>{const b=make('button','',label);b.onclick=fn;return b;};
    const title=make('b','',L('Публикации','Posts'));
    title.id='postTitle711';dialog.setAttribute('aria-labelledby',title.id);
    top.append(title,button(L('Закрыть','Close'),()=>dialog.close()));
    const run=button('',()=>{dialog.close();search()});
    run.className='go711';
    const toggle=button('',()=>{const all=chosen.size===entries.length;for(const e of entries)all?chosen.delete(e.url):chosen.add(e.url);sync()});
    const checks=[];
    function sync(){
      for(const [c,e] of checks)c.checked=chosen.has(e.url);
      toggle.textContent=chosen.size===entries.length?L('Снять все','Clear all'):L('Выбрать все','Select all');
      run.disabled=!chosen.size;
      run.textContent=L('Найти файлы','Find files')+' ('+chosen.size+')';
    }
    for(const e of entries){
      const label=make('label','cover711'),check=make('input');
      check.type='checkbox';checks.push([check,e]);
      check.onchange=()=>{if(check.checked)chosen.add(e.url);else chosen.delete(e.url);sync()};
      label.append(check);
      if(e.cover){
        const image=make('img');image.alt='';image.loading='lazy';image.referrerPolicy='no-referrer';image.src=e.cover;
        label.append(image);
      }
      label.append(make('span','',e.title));list.append(label);
    }
    sync();foot.append(toggle,run);
    dialog.append(top,make('p','',L('Проверяются только выбранные страницы этого сайта. Обложки не добавляются. До 60 публикаций за раз.','Only selected pages on this site are checked. Covers are excluded. Up to 60 posts per search.')),list,foot);
    env.modal().append(dialog);
    dialog.addEventListener('cancel',e=>e.stopPropagation());
    dialog.addEventListener('close',()=>{list.replaceChildren()},{once:true});
    dialog.showModal();
  }
  function mount(node){
    bar=node;bar.replaceChildren();
    activity=make('span');activity.setAttribute('role','status');
    meter=make('progress');meter.setAttribute('aria-label',L('Проверка публикаций','Checking posts'));
    openButton=make('button','go711');openButton.onclick=pick;
    stop=make('button','',L('Стоп','Stop'));stop.onclick=cancel;
    bar.append(activity,meter,openButton,stop);
    discover();update();
  }
  return {mount,empty,update,cancel};
};
