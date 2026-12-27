'use strict';
// Shared by the dashboard and the content script. Only known destinations are built here.
globalThis.ArtSources72=(()=>{
  const list=[
    ['sakuga','Sakugabooru','www.sakugabooru.com','moe','/post'],
    ['xbooru','Xbooru','xbooru.com','gel'],
    ['realbooru','Realbooru','realbooru.com','gel'],
    ['hypnohub','HypnoHub','hypnohub.net','gel'],
    ['tbib','TBIB','tbib.org','gel',null,true],
    ['paheal','Paheal','rule34.paheal.net','shimmie','/post/list',false,'paheal-cdn.net'],
    ['e621','e621','e621.net','e','/posts'],
    ['e926','e926','e926.net','e','/posts',false,'e621.net'],
    ['derpi','Derpibooru','derpibooru.org','phil','/search',true,'derpicdn.net'],
    ['furbooru','Furbooru','furbooru.org','phil','/search',true,'furrycdn.org'],
    ['ponerpics','Ponerpics','ponerpics.org','phil','/search'],
    ['sankaku','Sankaku Channel','chan.sankakucomplex.com','sankaku','/',true,'sankakucomplex.com'],
    ['animepictures','Anime-Pictures','anime-pictures.net','anime','/posts?page=0&lang=ru',true],
    ['deviantart','DeviantArt','www.deviantart.com','da','/',true,'wixmp.com'],
    ['artstreet','ART street','medibang.com','art','/picture/recent/',true]
  ].map(([id,name,host,engine,path,trial,cdn])=>({id,name,host,engine,path:path||'/index.php?page=post&s=list',trial,cdn}));
  const ratings=[['','Любой рейтинг'],['s','Безопасный'],['q','Сомнительный'],['e','Откровенный'],['u','Без отметки']];
  const byHost=h=>/^(?:www\.)?sankakucomplex\.com$/.test(h)?list.find(s=>s.id==="sankaku"):list.find(s=>s.host.replace(/^www\./,'')===h.replace(/^www\./,''));
  const norm=t=>String(t||'').trim().toLowerCase().replace(/\s+/g,'_');
  function rating(value){
    const v=norm(value);
    if(['s','g','safe','general'].includes(v))return 's';
    if(['q','questionable','suggestive'].includes(v))return 'q';
    if(['e','explicit'].includes(v))return 'e';
    return 'u';
  }
  function matches(item,tags,r){
    if(r&&r!==(item.rating72||'u'))return false;
    if(!tags.trim())return true;
    const set=new Set(item.tags72||[]);
    return tags.trim().split(/[\s,]+/).filter(Boolean).every(t=>t.startsWith('-')?!set.has(norm(t.slice(1))):set.has(norm(t)));
  }
  function search(site,tags){
    const u=new URL(site.path,'https://'+site.host), q=tags.trim().replace(/[\s,]+/g,' ');
    if(!q)return u.href;
    if(site.engine==='shimmie'&&/^\.{1,2}$/.test(q))return u.href;
    switch(site.engine){
      case 'phil':u.searchParams.set('q',q.split(' ').map(t=>t.replaceAll('_',' ')).join(', '));break;
      case 'shimmie':u.pathname='/post/list/'+encodeURIComponent(q)+'/1';break;
      case 'da':u.pathname='/search/deviations';u.searchParams.set('q',q);break;
      case 'anime':u.searchParams.set('search_tag',q.replaceAll('_',' '));break;
      case 'art':break; // Unverified search syntax. Open the catalog.
      default:u.searchParams.set('tags',q);
    }
    return u.href;
  }
  return {list,ratings,byHost,norm,rating,matches,search};
})();
