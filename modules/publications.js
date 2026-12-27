// Dedicated Artmug, Momon-ga and Sotwe scanners. One instance per content script.
globalThis.createPublications71=function({isMomon,isArtmug,isSotwe,momonId,bestSrcset,mediaAddress,directVideo701,
  resolveOriginalUrl,getImageKey,state,attachCheckbox,bskyOverlayEntries,temporarilyOff,persistQueue,updateUI,stopAutoScroll}){
  function scanPublication(limit,useHistory) {
    if (isMomon && !momonId) return;
    const selector = isMomon ? '.pop--excl img, img.pop--excl' :
      isArtmug ? 'img' : '.tweet-card img, .tweet-card video';
    const scope = isSotwe && !document.querySelector('.tweet-card') ?
      '.media-carousel img,.media-carousel-image img,img.img-content,img[src*="pbs.twimg.com/media/"],video' : selector;
    const pages = new Set(),seen=new Set();
    let changed=false;
    for(const el of document.querySelectorAll(scope)){
      let url, key, fileName='', previewUrl=el.currentSrc||el.src||'';
      const isVideo=el.tagName==='VIDEO';
      if (isMomon) {
        if(el.closest('.yarpp,.post-list-image,.yarpp-related,aside,footer'))continue;
        const pattern=/^https:\/\/(?:[\w-]+\.)?momon-ga\.(?:la|me)\/galleries\/\d+\/[^/?#]+\.(?:webp|avif|png|jpe?g|gif)(?:[?#]|$)/i;
        url=[el.dataset.original,el.dataset.src,bestSrcset(el.dataset.srcset||el.srcset),el.src].map(v=>mediaAddress(v,pattern)).find(Boolean);
        if(!url)continue;
        const path=new URL(url).pathname;
        if(pages.has(path))continue;
        pages.add(path);
        key=momonId+'_'+path.split('/').pop();
        const number=Number(path.match(/\/(\d{1,6})\.\w+$/)?.[1])||pages.size;
        fileName=String(number).padStart(3,'0')+path.slice(path.lastIndexOf('.')).toLowerCase();
        previewUrl=url;
      } else if(isArtmug) {
        if(el.closest('header,footer,aside,nav,#logo,#profile,.avatar,[class*="ad_banner"],.recommend,.related'))continue;
        const pattern=/^https:\/\/(?:(?:[\w-]+\.)?artmug\.kr|artmugfile\d*\.cafe24\.com)\/image\/(?:goods_img\d*|up_img\/(?:detail|portfolio)|portfolio)\/[^?#]+\.(?:png|webp|avif|jpe?g|gif)(?:[?#]|$)/i;
        url=[el.dataset.fileUrl,el.dataset.original,el.closest('a')?.href,bestSrcset(el.dataset.srcset||el.srcset),el.dataset.src,el.src].map(v=>mediaAddress(v,pattern)).find(Boolean);
        if(!url)continue;
        key='artmug_'+new URL(url).pathname;
        previewUrl=mediaAddress(previewUrl,pattern)||url;
      } else {
        const videoPattern=/^https:\/\/video\.twimg\.com\/[^?#]+\.(?:mp4|webm)(?:[?#]|$)/i;
        const raw=isVideo?directVideo701(el,videoPattern):[el.dataset.original,el.dataset.src,bestSrcset(el.srcset),previewUrl,el.src].find(v=>mediaAddress(v,/^https:\/\/pbs\.twimg\.com\/media\//i));
        url=raw && resolveOriginalUrl(raw,el);
        if(!url)continue;
        key=getImageKey(url);
        previewUrl=isVideo?mediaAddress(el.poster,/^https:\/\/pbs\.twimg\.com\//i):raw;
      }
      if(!key||seen.has(key))continue;
      const prev=state.readyToDownload.get(key);
      if(!prev&&limit>0&&state.readyToDownload.size>=limit)continue;
      if(attachCheckbox(el,key,url,previewUrl)===false)continue;
      seen.add(key);
      const item={url,previewUrl,isVideo,kind:isVideo?'video':'image',fileName};
      const overlay=bskyOverlayEntries.get(key);
      if(overlay)overlay.btn._uasItem=item;
      if(state.inProgressKeys.has(key)||state.clearedNewKeys.has(key)||(useHistory&&state.downloadedHistory.has(key)))continue;
      if(state.ignoredKeys.has(key)){if(isMomon)temporarilyOff.set(key,item);continue;}
      if(prev?.url===url&&prev.fileName===fileName&&prev.previewUrl===previewUrl)continue;
      state.readyToDownload.set(key,item);
      changed=true;
    }
    if(changed){persistQueue();updateUI();}
    if(limit>0&&state.readyToDownload.size>=limit&&state.isScrolling)stopAutoScroll();
  }
  return scanPublication;
};
