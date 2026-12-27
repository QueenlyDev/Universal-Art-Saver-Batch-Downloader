'use strict';
globalThis.createDiscovery72=function(site,env){
  const {engine}=site, S=globalThis.ArtSources72;
  const origin=location.origin, ignored='aside.ad,.ad,.ads,.advertisement,.sponsored,[data-ad],.avatar,.profile-avatar,[aria-hidden="true"],[hidden]';
  const url=(raw,base)=>{
    if(!raw)return;
    try{
      const u=new URL(raw,base);
      if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port){u.hash='';return u}
    }catch{}
  };
  const json=s=>{try{return JSON.parse(s)}catch{return null}};
  function file(raw,base,preview=false,opaque=false){
    const u=url(raw,base);
    if(!u)return '';
    const artCdn=engine==='art'&&u.hostname==='dthezntil550i.cloudfront.net';
    if(!artCdn&&![site.host.replace(/^www\./,''),site.cdn].some(h=>h&&(u.hostname===h||u.hostname.endsWith('.'+h))))return '';
    if(artCdn&&!preview){
      const id=post(base,base)?.id;
      const parts=u.pathname.split('/');
      if(!id||parts.length!==5||parts[2]!=='latest'||parts[3]!==id)return '';
    }
    if(!preview&&engine==='anime'&&/^(?:o?previews?|o?avatars?)\./i.test(u.hostname))return '';
    if([...u.searchParams.keys()].some(k=>/token|signature|credential|api.key|^auth$|^key$/i.test(k)))return '';
    if(!preview&&/\/(?:thumbnails?|samples?|previews?|avatars?|ads|banners?)(?:[\/_.-]|$)/i.test(u.pathname))return '';
    if(!preview&&/\/ad\//i.test(u.pathname)&&!/^\/+(data|images)\/[0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]{32}\./i.test(u.pathname))return '';
    return opaque||/\.(?:jpe?g|png|gif|webp|avif|webm|mp4|m4v|mov|ogv)$/i.test(u.pathname)?u.href:'';
  }
  function post(raw,base){
    const u=url(raw,base);
    if(u?.origin!==origin)return;
    const p=u.pathname, q=u.searchParams;
    if(engine==='gel'){
      const id=q.get('id');
      if(p==='/index.php'&&q.get('page')==='post'&&q.get('s')==='view'&&/^\d+$/.test(id||''))return {id,href:origin+p+'?page=post&s=view&id='+id};
      return;
    }
    const re={
      moe:/^\/post\/show\/(\d+)(?:\/[^/]*)?$/,shimmie:/^\/post\/view\/(\d+)\/?$/,
      e:/^\/posts\/(\d+)\/?$/,phil:/^\/images\/(\d+)\/?$/,
      sankaku:/^\/(?:[a-z]{2}\/)?(?:posts|post\/show)\/([\w-]+)\/?$/,
      anime:/^\/(?:posts|pictures\/view_post)\/(\d+)(?:-[^/]*)?\/?$/,
      da:/^\/[\w-]+\/art\/[^/]+-(\d+)\/?$/,art:/^\/picture\/([a-z\d_-]*\d[a-z\d_-]*)\/?$/i
    }[engine];
    const id=re?.exec(p)?.[1];
    if(id){
      const lang=q.get('lang');
      return {id,href:origin+p+(engine==='anime'&&/^[a-z]{2}$/i.test(lang||'')?'?lang='+lang:'')};
    }
  }
  function next(root,base){
    const here=new URL(base), candidates=[];
    const n=engine==='gel'?'pid':'page', start=engine==='gel'?0:1;
    const anime=engine==='anime'&&here.pathname==='/posts';
    const defaults={lang:/^[a-z]{2}$/i,order_by:/^date$/,ldate:/^0$/};
    const page=Number(here.searchParams.get(n)||(anime?0:start));
    if(!Number.isSafeInteger(page)||page<(anime?0:start))return;
    for(const a of root.querySelectorAll('a[rel~=next],a.next_page,a.js-next,a#paginator-next,.paginator a,#paginator a,.pagination a,nav a,.paginator-next a,.pages a')){
      const u=url(a.getAttribute('href'),base);
      if(u?.origin!==origin||post(u.href,base))continue;
      if(engine==='shimmie'){
        const m=here.pathname.match(/^(\/post\/list\/.*\/)(\d+)$/);
        if(m&&u.pathname===m[1]+(+m[2]+1))return origin+u.pathname;
        continue;
      }
      // Philomena's front page links to /images?page=2. Only follow the site's next button.
      if(engine==='phil'&&a.matches('a.js-next,a[rel~=next]')&&u.pathname==='/images'&&
          (here.pathname==='/images'||here.pathname==='/'&&page===1)&&
          Number(u.searchParams.get('page'))===page+1&&[...u.searchParams.keys()].every(k=>k==='page')){
        return origin+'/images?page='+(page+1);
      }
      if(engine==='sankaku'&&a.matches('a.next_page,a[rel~=next]')&&
          /^\/(?:[a-z]{2}\/)?posts\/?$/.test(u.pathname)&&
          (u.pathname===here.pathname||u.pathname===here.pathname.replace(/\/$/,'')+'/posts')&&
          Number(u.searchParams.get('page'))===page+1&&
          [...u.searchParams].every(([k,v])=>k==='page'||here.searchParams.get(k)===v)){
        here.pathname=u.pathname;here.searchParams.set('page',page+1);return here.href;
      }
      if(anime&&a.closest('.pagination,.numeric_pages')&&u.pathname===here.pathname&&
          Number(u.searchParams.get('page'))===page+1&&[...u.searchParams].every(([k,v])=>
            k==='page'||here.searchParams.get(k)===v||(!here.searchParams.has(k)&&
              Object.hasOwn(defaults,k)&&defaults[k].test(v)))){
        for(const [k,v] of u.searchParams)here.searchParams.set(k,v);
        here.searchParams.set('page',page+1);
        return here.href;
      }
      if(u.pathname!==here.pathname||!/^\/(?:index\.php|post|posts|search|search\/deviations|picture\/(?:list|recent)\/|tag\/[\w-]+)?\/?$/.test(u.pathname))continue;
      if(engine==='gel'&&(here.searchParams.get('page')!=='post'||here.searchParams.get('s')!=='list'))continue;
      const pos=Number(u.searchParams.get(n));
      if(!Number.isSafeInteger(pos)||pos<=page||pos-page>(engine==='gel'?100:1))continue;
      if([...u.searchParams].some(([k,v])=>k!==n&&v!==(here.searchParams.get(k)||'')))continue;
      candidates.push(pos);
    }
    if(candidates.length){here.searchParams.set(n,Math.min(...candidates));return here.href}
  }
  function sakuga(root){
    const result=new Map();
    if(engine!=='moe')return result;
    // Read only JSON records, never execute page scripts.
    for(const script of root.querySelectorAll('script:not([src])')){
      const text=script.textContent;
      if(text.length>4000000)continue;
      let malformed=false;
      const calls=/\bPost\.register\(\s*(?=\{)/g;
      while(!malformed&&calls.exec(text)){
        malformed=true;
        let depth=0,quoted=false;
        for(let i=calls.lastIndex;i<text.length;i++){
          const c=text[i];
          if(quoted&&c==='\\'){i++;continue}
          if(c==='"')quoted=!quoted;
          if(quoted)continue;
          if(c==='{')depth++;
          if(c==='}'&&!--depth){
            const data=json(text.slice(calls.lastIndex,i+1));
            if(data?.id)result.set(String(data.id),data);
            malformed=false;calls.lastIndex=i+1;break;
          }
        }
        if(result.size>250)break;
      }
    }
    return result;
  }
  function metadata(node,img,record,detail){
    const d=node?.dataset||{}, title=img?.getAttribute('title')||'';
    // Some Philomena boards store numeric IDs in data-image-tags and names in a separate attribute.
    let names=d.imageTags;
    if(engine==='phil'){
      const ids=json(names);
      if(Array.isArray(ids))names=ids.filter(t=>typeof t==='string'&&!/^\d+$/.test(t)).join(', ');
      if(!names||/^[\d,\s]+$/.test(names)){
        const label=img?.getAttribute('alt')||img?.closest('a')?.getAttribute('title')||'';
        names=d.imageTagAliases||label.match(/(?:^|\|)\s*(?:tags|теги):\s*(.+)$/i)?.[1];
      }
    }
    const raw=String(names||d.tags||record?.tags||(['gel','moe','shimmie'].includes(engine)?title.replace(/^.*?\btags:\s*/i,'').replace(/\b(rating|score|user|size):.*/i,''):'')).slice(0,16384);
    let tags=raw.split(engine==='phil'||raw.includes(',')?/,/:/\s+/).map(S.norm).filter(Boolean);
    if(detail&&!tags.length){
      const selector={
        anime:'ul[itemprop="keywords"] a[href*="search_tag="]',
        art:'.pictureDetails__tagArea a.tag',
        sankaku:'#tag-sidebar a.tag-link'
      }[engine]||'.tag-name,#tag-list li a:last-child,#tag-sidebar li a:last-child';
      tags=[...detail.querySelectorAll(selector)].map(a=>S.norm(a.textContent)).filter(t=>t&&t.length<=150);
    }
    const mark=engine==='sankaku'&&detail?.querySelector('#stats .rating-s,#stats .rating-q,#stats .rating-e');
    const rating=mark&&[...mark.classList].find(c=>/^rating-[sqe]$/.test(c))?.slice(-1);
    const r=d.rating||record?.rating||rating||/rating:\s*(\w+)/i.exec(title)?.[1]||
      (engine==='phil'?['explicit','questionable','suggestive','safe'].find(t=>tags.includes(t)):null);
    return {tags72:[...new Set(tags)].slice(0,512),rating72:S.rating(r)};
  }
  function blockedPreview(node,img){
    if(engine!=='phil')return false;
    const src=img?.getAttribute('src')||'';
    if(/\/(?:tagblocked|spoilered|blocked|hidden)\.(?:svg|png|gif)(?:[?#]|$)/i.test(src))return true;
    return !!node?.querySelector('.js-spoiler-info-overlay')&&!src&&!node.querySelector('video source[src]');
  }
  function detailResolution(root,img){
    if(engine==='sankaku'&&img){
      const w=img.getAttribute('orig_width'),h=img.getAttribute('orig_height');
      if(/^[1-9]\d{1,4}$/.test(w)&&/^[1-9]\d{1,4}$/.test(h))return w+'x'+h;
    }
    const selector={anime:'.file-specs .resolution-item',sankaku:'#stats a#highres'}[engine];
    const m=selector&&root.querySelector(selector)?.textContent.match(/\b(\d{2,5})\s*[x×]\s*(\d{2,5})\b/);
    return m?m[1]+'x'+m[2]:'';
  }
  // Parse only the page's JSON literal. Never run scripts or use the related-post cache.
  const daCache=new WeakMap();
  function daRecord(root,id){
    for(const script of root.querySelectorAll('script#_R_,script:not([src]):not([type])')){
      const saved=daCache.get(script);
      if(saved?.id===id&&saved.text===script.firstChild&&saved.length===script.firstChild?.length)return saved.record;
      const s=script.textContent;
      if(!s||s.length>5000000)continue;
      const match=/\bwindow\.__INITIAL_STATE__\s*=\s*JSON\.parse\(\s*"/.exec(s);
      if(!match)continue;
      const start=match.index+match[0].length-1;
      let end=start+1;
      while(end<s.length&&s[end]!=='"'){if(s[end]==='\\')end++;end++}
      const entities=json(json(s.slice(start,end+1).replace(/\\'/g,"'")))?.['@@entities'];
      const data=entities?.deviation?.[id],ext=entities?.deviationExtended?.[id];
      if(!data||String(data.deviationId)!==id)continue;
      const info=ext?.download,original=ext?.originalFile;
      const record={
        denied:data.isBlocked||data.isDeleted||data.isPublished===false||data.isDownloadable===false,
        available:data.isDownloadable===true,
        limited:ext?.downloadRestrictions?.remaining===0&&ext?.downloadRestrictions?.allocation>0,
        href:info?.url,
        w:info?.width||original?.width,h:info?.height||original?.height,
        bytes:info?.filesize||original?.filesize,
        tags:Array.isArray(ext?.tags)?ext.tags.slice(0,512).map(t=>S.norm(t?.name)).filter(Boolean):[]
      };
      daCache.set(script,{id,record,text:script.firstChild,length:script.firstChild?.length});
      return record;
    }
    return {};
  }
  let daNotice='';
  function daDownload(root,ref){
    const data=daRecord(root,ref.id);
    const endpoint=raw=>{
      const u=url(raw,ref.href);
      if(!u||!['www.deviantart.com','deviantart.com'].includes(u.hostname))return '';
      const m=/^\/download\/(\d+)(?:\/[^/]+)?\/?$/.exec(u.pathname);
      if(m?.[1]!==ref.id||/\.(?:zip|rar|7z|exe|msi|psd|pdf)$/i.test(u.pathname))return '';
      return u.href;
    };
    let href='',reason='';
    if(data.denied)reason='disabled';
    else if(data.limited)reason='limit';
    else{
      const main=root.querySelector('main')||root;
      const official=data.available?endpoint(data.href):'';
      const disabled=main.querySelector('[data-hook=download_button]:is([disabled],[aria-disabled=true]),[data-hook=download_button] [aria-disabled=true]');
      if(disabled)return unavailable();
      function unavailable(){
        if(root===document)daNotice='disabled';
        return {href:'',data};
      }
      for(const a of main.querySelectorAll('a[download],a[data-hook=download_button],[data-hook=download_button] a,a[href*="/download/"],a[aria-label],a[title]')){
        if(a.closest(ignored+',aside,.comments,#comments,nav,footer,[data-hook*=related]'))continue;
        if(a.closest('.disabled,[disabled],[aria-disabled=true]')){
          if(official&&endpoint(a.getAttribute('href'))===official)return unavailable();
          continue;
        }
        const raw=a.getAttribute('href'),u=url(raw,ref.href);
        if(!u)continue;
        if(u.pathname.startsWith('/download/')){
          href=endpoint(raw);
        }else if(a.matches('a[download],a[data-hook=download_button]')||a.closest('[data-hook=download_button]')||
            /^(?:download(?: file| image| original)?|скачать(?: файл| оригинал)?)$/i.test((a.getAttribute('aria-label')||a.title||'').trim())){
          href=file(raw,ref.href);
        }
        if(href)break;
      }
      if(official)href=official;
      if(!href)reason='missing';
    }
    if(root===document)daNotice=reason;
    return {href,data};
  }
  function entry(ref,node,img,record,root){
    const base=ref.href,d=node?.dataset||{},uris=json(d.uris||d.imageUrls);
    const meta=metadata(node,img,record,root);
    let da;
    let direct=engine==='da'?[]:[d.fileUrl,uris?.full,record?.file_url],videoSource='';
    if(root){
      const attr=(s,k='href')=>root.querySelector(s)?.getAttribute(k);
      if(engine==='anime'){
        // Prefer the explicit download, then the full viewer link, never the AVIF thumbnail.
        direct=[];
        for(const selector of ['.picture-actions a.icon-download[download]','.big-preview-cont a.picture-link']){
          const a=root.querySelector(selector);
          const u=url(a?.getAttribute('href'),base);
          if(u?.hostname==='api.anime-pictures.net'&&/^\/pictures\/(?:download_image|get_image)\/[^/]+$/.test(u.pathname)&&
            !a.closest(ignored+',.disabled,[disabled],[aria-disabled=true]'))direct.push(u.href);
        }
        direct.push(attr('#big_preview a[href],a#big_preview'),attr('img#big_preview[data-original]','data-original'));
      }else if(engine==='art'){
        // The navigation strip also contains neighboring works. Use only the active illustration.
        const zoom=root.querySelector('.pictureDetails__image a[data-zoom-url]');
        direct=zoom?[zoom.getAttribute('data-zoom-url')]:[attr('.picture-detail img[data-original]','data-original')];
      }else if(engine==='da'){
        da=daDownload(root,ref);
        direct=[];
      }else{
        const original=[...root.querySelectorAll('a[href]')].find(a=>/^(?:original(?: image| file)?|full size|оригинал)$/i.test(a.textContent.trim())&&!a.closest(ignored+',.comments,#comments')&&file(a.getAttribute('href'),base));
        const player=root.querySelector('video#image,video#main_image,#image-container video,video.video-js,video#gelcomVideoPlayer,video#video');
        const src=player?.getAttribute('src')||player?.querySelector('source[src]')?.getAttribute('src');
        direct.push(attr('a#png'),attr('a#highres'),original?.getAttribute('href'),attr('a#download,.image-show-container a[download]'),src,
          attr('img#image,img#main_image','data-original'),
          attr('img#image,img#main_image','src'));
        videoSource=file(src,base);
      }
    }
    const original=da?.href||direct.map(v=>file(v,base,false,engine==='shimmie'&&/\/[a-f0-9]{32,}(?:\?|$)/i.test(v||''))).find(Boolean);
    const shown=file(img?.getAttribute('src')||img?.getAttribute('poster'),base,true);
    const thumb=file(d.previewUrl||uris?.thumb||record?.preview_url,base,true);
    let preview=engine==='phil'&&/\.(?:webm|mp4)(?:\?|$)/i.test(thumb)&&/\.(gif|webp|png|jpe?g|avif)(?:\?|$)/i.test(shown)?shown:thumb||shown;
    if(da&&original){
      const display=url(img?.getAttribute('src'),base);
      if(display&&/\.wixmp\.com$/i.test(display.hostname)&&!display.pathname.startsWith('/download/'))preview=display.href;
    }
    const item=original?{url:original,previewUrl:preview||'',publication711:base,explicit711:true,
      isVideo:original===videoSource||/\.(mp4|webm|mov|m4v|ogv)(?:\?|$)/i.test(original),...meta}:null;
    if(item&&(engine==='phil'||engine==='e')&&/^[1-9]\d{1,4}$/.test(d.width)&&/^[1-9]\d{1,4}$/.test(d.height)){
      item.metadata={resolution:d.width+'x'+d.height};
    }
    if(item&&da){
      const {w,h,bytes,tags}=da.data;
      if(Number.isSafeInteger(w)&&w>0&&Number.isSafeInteger(h)&&h>0)item.metadata={resolution:w+'x'+h};
      if(Number.isSafeInteger(bytes)&&bytes>0)item.fileSize=bytes;
      if(tags?.length)item.tags72=tags;
      item.daEndpoint=new URL(original).pathname.startsWith('/download/');
    }
    if(item&&root){
      const resolution=detailResolution(root,img);
      if(resolution)item.metadata={resolution};
    }
    if(item&&engine==='e'&&/^[1-9]\d{0,14}$/.test(d.size||''))item.fileSize=Number(d.size);
    const size=engine==='anime'&&(img?.closest('a')?.title||img?.alt||'').match(/\b(\d{2,5})\s*[x×]\s*(\d{2,5})\b/i);
    return {...ref,key:site.id+':'+ref.id,img,item,...meta,resolution:size?size[1]+'x'+size[2]:''};
  }
  function read(root,base){
    const detail=post(base,base),records=sakuga(root);
    if(detail){
      const node=root.querySelector('#image-container[data-file-url],.image-show-container,[data-file-url][data-id="'+detail.id+'"]');
      const imageSelector={da:'[data-hook=art_stage] img,main img[property="contentUrl"]',anime:'img#big_preview,#big_preview img',art:'.pictureDetails__image a[data-zoom-url] img,.picture-detail img[data-original]',
        sankaku:'#post-content #image,#image,video#video'}[engine]||'#image,#main_image,video.video-js,[data-hook=art_stage] img,.image-show-container img';
      const img=root.querySelector(imageSelector);
      if(blockedPreview(node,img))return [];
      return [entry(detail,node,img,records.get(detail.id),root)];
    }
    const refs=new Map();
    const grid=engine==='phil'&&root.querySelector('#imagelist-container .media-list');
    for(const a of (grid||root).querySelectorAll('a[href]')){
      if(engine==='anime'&&a.closest('.comment_block,.comments_wraparound'))continue;
      const raw=a.getAttribute('href');
      if(!/post|image|art\/|picture|index\.php/.test(raw))continue;
      const ref=post(raw,base);
      if(!ref||refs.has(ref.id)||a.closest(ignored+',.comments,#comments,[data-sponsored=true],[rel~=sponsored]'))continue;
      const node=a.closest('article.thumbnail,.image-container,[data-file-url],.thumb,article[data-id]')||a.querySelector('[data-file-url],.image-container');
      const img=a.querySelector('img,video')||node?.querySelector('img,video');
      if(!img&&!node&&!records.has(ref.id))continue;
      if(blockedPreview(node,img))continue;
      if((node?.dataset.imageId||node?.dataset.id||ref.id)!==ref.id)continue;
      refs.set(ref.id,entry(ref,node,img,records.get(ref.id)));
      if(refs.size===250)break;
    }
    return [...refs.values()];
  }

  async function fetchPage(href,signal){
    if(new URL(href).origin!==origin)throw Error('origin');
    const response=await fetch(href,{mode:'same-origin',credentials:'same-origin',redirect:'error',signal:AbortSignal.any([signal,AbortSignal.timeout(14000)])});
    if(!response.ok||!/^text\/html\b/i.test(response.headers.get('content-type')||'')){
      await response.body?.cancel();
      throw Error([401,403,429].includes(response.status)?'denied':'html');
    }
    const reader=response.body.getReader(), decoder=new TextDecoder();
    let text='',length=0;
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      if((length+=value.length)>5*1024*1024){await reader.cancel();throw Error('large')}
      text+=decoder.decode(value,{stream:true});
    }
    const template=document.createElement('template');
    template.innerHTML=text+decoder.decode();
    return template.content;
  }
  let job,bar,button,status,inputs=[],tags,rating,selection,activePage='',cached;
  const L=env.L;
  function matches(item){
    return S.matches(item,tags?.value||'',rating?.value||'');
  }
  function showCount(refs){
    if(!['anime','da','art','sankaku'].includes(engine)||!status?.isConnected||status.dataset.started)return;
    const msg=refs.length?L('Уникальных публикаций — ','Unique posts — ')+refs.length+L('. Нажмите «Найти файлы» для проверки оригиналов.','. Click Find files to check originals.'):'';
    if(status.textContent!==msg)status.textContent=msg;
  }
  function updateDaNotice(){
    if(engine!=='da'||!status?.isConnected||!post(location.href,location.href))return;
    const message=daNotice?empty():L('Оригинал доступен через Download. Ссылка может истечь.','Download available. The link may expire.');
    if(status.textContent!==message)status.textContent=message;
  }
  function scan(){
    if(bar?.isConnected&&cached!==location.href){mount(bar);env.refresh()}
    if(job&&location.href!==activePage)cancel();
    if(!env.valid())return;
    let changed=false;
    const oldNotice=daNotice;
    const refs=read(document,location.href);
    for(const ref of refs)if(ref.item&&env.commit(ref))changed=true;
    updateDaNotice();
    if(changed)env.changed();
    else if(daNotice!==oldNotice&&bar?.isConnected)env.refresh();
    if(!job&&button?.isConnected)showCount(refs);
    if(button?.isConnected&&!job)button.disabled=!refs.length||!!post(location.href,location.href);
  }
  function cancel(){
    if(job){job.abort();job=null;cached=null}
  }
  const wait=signal=>new Promise(resolve=>{
    const finish=()=>{clearTimeout(timer);signal.removeEventListener('abort',finish);resolve()};
    const timer=setTimeout(finish,420);
    signal.addEventListener('abort',finish,{once:true});
  });
  async function run(){
    if(job){job.abort();return}
    const pages=inputs.map((x,i)=>x.checked?i:-1).filter(i=>i>=0);
    if(!pages.length){status.textContent=L('Отметьте страницы','Select pages');return}
    const controller=job=new AbortController(),signal=job.signal;
    activePage=location.href;
    const valid=()=>!signal.aborted&&activePage===location.href&&env.valid();
    let root=document,base=activePage,added=0,visited=0,missing=0,checked=0,requests=0,reason='';
    const seen=new Set();
    const progress=()=>L('Страниц ','Pages ')+visited+'/'+pages.length+L(' · Проверено ',' · Checked ')+checked+L(' · Добавлено ',' · Added ')+added+L(' · Без файла ',' · Missing ')+missing;
    const load=async href=>{
      if(requests>=120)throw Error('budget');
      if(requests++)await wait(signal);
      if(!valid())throw Error('stop');
      return fetchPage(href,signal);
    };
    status.dataset.started='1';
    button.textContent=L('Стоп','Stop');
    for(const el of [...inputs,tags,rating])el.disabled=true;
    try{
      outer:for(let i=0;i<=pages.at(-1)&&valid();i++){
        if(i){
          base=next(root,base);
          if(!base){reason=L('Нет ссылки на следующую страницу','No next page link');break}
          root=await load(base);
        }
        if(!valid())break;
        if(!pages.includes(i))continue;
        visited++;
        const refs=read(root,base);
        if(!refs.length){reason=L('Нет доступных карточек','No available cards');break}
        for(const ref of refs){
          if(!valid())break outer;
          if(env.full()){reason=L('Достигнут лимит очереди','Queue limit reached');break outer}
          if(seen.has(ref.key)||env.skip(ref.key))continue;
          if(engine==='sankaku'&&ref.rating72!=='u'&&rating.value&&rating.value!==ref.rating72)continue;
          seen.add(ref.key);checked++;
          status.textContent=progress();
          if(!ref.item){
            if(requests>=120){reason=L('Лимит 120 запросов за запуск','120 request limit');break outer}
            try{
              const detail=await load(ref.href);
              if(!valid())break outer;
              const found=read(detail,ref.href)[0]?.item;
              if(found){
                found.tags72=[...new Set([...ref.tags72,...found.tags72])].slice(0,512);
                if(found.rating72==='u')found.rating72=ref.rating72;
                if(ref.resolution&&!found.metadata?.resolution)found.metadata={...found.metadata,resolution:ref.resolution};
                ref.item=found;
              }
            }catch(e){if(e.message==='denied'||!valid())throw e}
          }
          if(!ref.item){missing++;continue}
          if(matches(ref.item)&&env.commit(ref)){added++;env.changed()}
        }
        status.textContent=progress();
      }
    }catch(e){
      reason=e.message==='budget'?L('Лимит 120 запросов за запуск','120 request limit'):e.message==='denied'?L('Сайт ограничил доступ','Site restricted access'):L('Не удалось прочитать страницу','Cannot read page');
    }finally{
      if(job===controller){
        if(!valid())reason=L('Остановлено','Stopped');
        job=null;
        for(const el of [...inputs,tags,rating])el.disabled=false;
        button.textContent=L('Найти файлы','Find files');
        status.textContent=[reason,progress()].filter(Boolean).join(' · ');
        env.refresh();
      }
    }
  }
  function mount(container){
    if(bar===container&&cached===location.href)return;
    cancel();button=null;bar=container;cached=location.href;bar.hidden=false;bar.replaceChildren();
    const el=(tag,label='')=>{const x=document.createElement(tag);x.textContent=label;return x};
    tags=el('input');tags.type='search';tags.maxLength=180;tags.placeholder=L('Теги   sky -rain','Tags   sky -rain');
    tags.setAttribute('aria-label',L('Фильтр по тегам','Tag filter'));
    rating=el('select');rating.setAttribute('aria-label',L('Рейтинг','Rating'));
    S.ratings.forEach(([v,label],i)=>rating.add(new Option(L(label,['Any rating','Safe','Questionable','Explicit','Unrated'][i]),v)));
    tags.oninput=rating.onchange=()=>env.refresh();
    bar.append(el('strong',site.name),tags,rating);
    if(post(location.href,location.href)){
      if(engine==='da'){
        status=el('span');status.className='daNotice';status.setAttribute('role','status');bar.append(status);
        updateDaNotice();
      }
      return;
    }
    selection=el('div');selection.className='pages72';
    selection.append(el('span',L('Страницы','Pages')));
    inputs=Array.from({length:5},(_,i)=>{
      const label=el('label'),input=el('input');input.type='checkbox';input.checked=i===0;
      label.append(input,document.createTextNode(i?'+'+i:L('Текущая','Current')));selection.append(label);return input;
    });
    button=el('button',L('Найти файлы','Find files'));button.onclick=run;
    const initial=read(document,location.href);
    button.disabled=!initial.length;
    status=el('span');status.setAttribute('role','status');
    bar.append(selection,button,status);showCount(initial);
  }
  function empty(){
    if(engine==='da'&&post(location.href,location.href)){
      if(!daNotice)return L('Проверьте историю загрузок, корзину и лимит очереди.','Check download history, trash and queue limit.');
      if(daNotice==='disabled')return L('DeviantArt сообщает, что скачивание оригинала этой работы недоступно. Превью пропущено.','DeviantArt marks this work as unavailable for download. Preview skipped.');
      if(daNotice==='limit')return L('Достигнут лимит скачиваний DeviantArt. Повторите позже.','DeviantArt download limit reached. Try again later.');
      return L('Прямая ссылка Download пока не найдена. Проверьте доступ на сайте и обновите публикацию.','No direct Download link yet. Check access on the site and refresh the post.');
    }
    if(post(location.href,location.href))return L('Доступный оригинал не найден. Проверьте, загрузилась ли публикация.','No original found. Check that the post has loaded.');
    return L('Откройте выдачу с карточками, отметьте страницы и нажмите «Найти файлы».','Open a results page, select pages and click Find files.');
  }
  return {scan,mount,cancel,matches,empty};
};
