// Shared by the settings page, the extension worker and isolated content scripts.
globalThis.Art71=(()=>{
  const themes={
    graphite:['Graphite','#191b20','#26292f','#3b414b','#70d6be','#f3f6f8','#afb9c9'],
    midnight:['Midnight','#0c162a','#132341','#243d61','#679aff','#edf4ff','#abbed9'],
    amethyst:['Amethyst','#171123','#241a36','#403059','#b594ff','#f6eeff','#c8b6dc'],
    pearl:['Pearl','#f4f4f9','#ffffff','#e1e1ee','#6042d8','#26263a','#65667b'],
    oled:['OLED','#000000','#0b0b0e','#2c2c31','#a58fff','#f9f9ff','#b5b5c3']
  };
  function paint(el,options){
    const t=themes[options.theme];
    const names=['bg','card','line','accent','ink','muted'];
    for(let i=0;i<names.length;i++){
      const k=names[i];
      const value=k==='accent'&&/^#[0-9a-f]{6}$/i.test(options.accent)?options.accent:t?.[i+1];
      if(value)el.style.setProperty('--'+k,value);else el.style.removeProperty('--'+k);
    }
    el.style.setProperty('--corner',Math.max(0,Math.min(28,options.radius??18))+'px');
    el.classList.toggle('palette71',!!t);
    el.classList.toggle('dark',t?options.theme!=='pearl':options.theme==='dark'||options.theme==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);
  }
  function match(map,host){
    return Object.keys(map||{}).filter(k=>k===host||host.endsWith('.'+k)).sort((a,b)=>b.length-a.length)[0];
  }
  const project='https://github.com/QueenlyDev/Universal-Art-Saver-Batch-Downloader';
  const hosts=['twimg.com','bsky.app','redd.it','redditmedia.com','truyen-hentai.com','truyen-hentai.co.uk','redgifs.com','sotwe.com','vanlett1.net','vkuser.net','vkvideo.ru'];
  function stream(url){
    try{
      const u=new URL(url);
      return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&hosts.some(h=>u.hostname===h||u.hostname.endsWith('.'+h))&&/\.(m3u8|mpd)$/i.test(u.pathname);
    }catch{return false}
  }
  const newer=(v,current)=>v.split('.').reduce((a,x,i)=>a||Number(x)-Number(current.split('.')[i]||0),0)>0;
  return {themes,paint,match,project,stream,newer};
})();
