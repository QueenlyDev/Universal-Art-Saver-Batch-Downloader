// Only finite, same-origin, clear fMP4 presentations. No script or XML entity evaluation.
function dash71(text,url,cap){
  streamCheck(!/<!|ContentProtection|encrypted|xlink:|<BaseURL|type\s*=\s*["']dynamic|SegmentBase|mediaRange|indexRange/i.test(text));
  const attrs=s=>Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g)].map(m=>[m[1],m[3].replace(/&amp;/g,'&')]));
  const root={name:'root',nodes:[],a:{}},stack=[root];
  let count=0;
  for(const tag of text.matchAll(/<(\/?)([\w:-]+)([^<>]*?)\s*(\/?)>/g)){
    streamCheck(++count<6000);
    if(tag[1]){streamCheck(stack.length>1&&stack.pop().name===tag[2]);continue;}
    const node={name:tag[2],a:attrs(tag[3]),nodes:[]};
    stack.at(-1).nodes.push(node);
    if(!tag[4])stack.push(node);
  }
  const children=(x,name)=>x.nodes.filter(v=>v.name===name);
  const child=(x,name)=>children(x,name)[0];
  const mpd=child(root,'MPD');
  streamCheck(stack.length===1&&mpd&&children(mpd,'Period').length===1);
  const period=child(mpd,'Period'),dur=(period.a.duration||mpd.a.mediaPresentationDuration||'').match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/);
  const duration=dur&&(+dur[1]*3600||0)+(+dur[2]*60||0)+(+dur[3]||0);
  const tracks=[];
  for(const set of children(period,'AdaptationSet'))for(const rep of children(set,'Representation')){
    const a={...set.a,...rep.a},kind=a.contentType||a.mimeType?.split('/')[0];
    if(!['video','audio'].includes(kind)||a.mimeType&&!a.mimeType.endsWith('/mp4'))continue;
    const spec=child(rep,'SegmentTemplate')||child(rep,'SegmentList')||child(set,'SegmentTemplate')||child(set,'SegmentList');
    if(spec)tracks.push({spec,a,kind,w:+a.width||0,h:+a.height||0});
  }
  function parse({spec,a,w,h}){
    const scale=Number(spec.a.timescale||1),start=Number(spec.a.startNumber??1);
    const expand=(v,i,t)=>{
      streamCheck(v&&scale>0&&Number.isInteger(start));
      const path=v.replace(/\$(RepresentationID|Bandwidth|Time|Number)(?:%0([1-9])d)?\$/g,(_,k,pad)=>{
        const val={RepresentationID:a.id,Bandwidth:a.bandwidth,Time:t,Number:start+i}[k];
        streamCheck(val!=null);return String(val).padStart(+pad||0,'0');
      });
      streamCheck(!path.includes('$'));return streamUrl(path,url);
    };
    const list=children(spec,'SegmentURL'),parts=[];
    const init=expand(spec.a.initialization||child(spec,'Initialization')?.a.sourceURL,0,0);
    let ticks=0,sec=0;
    function add(d){
      streamCheck(Number.isFinite(d)&&d>0&&Number.isSafeInteger(ticks)&&parts.length<1200);
      const i=parts.length;
      parts.push({time:sec,url:expand(list.length?list[i]?.a.media:spec.a.media,i,ticks)});
      sec+=d/scale;ticks+=d;
    }
    const timeline=child(spec,'SegmentTimeline');
    if(timeline){
      for(const {a:s} of children(timeline,'S')){
        if(s.t!==undefined)ticks=+s.t;
        const repeat=Number(s.r||0);streamCheck(Number.isInteger(repeat)&&repeat>=0&&repeat<1200);
        for(let i=0;i<=repeat;i++)add(+s.d);
      }
    }else{
      const d=+spec.a.duration,total=list.length||Math.ceil(duration*scale/d);
      streamCheck(total>0&&total<=1200);
      for(let i=0;i<total;i++)add(d);
    }
    streamCheck(parts.length&&(!list.length||list.length===parts.length));
    return {init,parts,sec:duration||sec,w,h};
  }
  const clips=tracks.filter(t=>t.kind==='video').sort((a,b)=>b.h-a.h||b.a.bandwidth-a.a.bandwidth);
  streamCheck(clips.length);
  const video=parse(clips.find(x=>!cap||x.h&&x.h<=cap)||clips.at(-1));
  const sound=tracks.find(x=>x.kind==='audio');
  if(sound)video.sound=parse(sound);
  return video;
}

// A job owns a pending suffix. Running and completed entries never move.
function order71(job,key,before){
  if(!job?.list)return false;
  const q=job.list,i=q.findIndex((x,n)=>n>=job.next&&x.key===key);
  if(i<0)return false;
  const j=before?q.findIndex((x,n)=>n>=job.next&&x.key===before):job.next;
  if(j<0||j===i)return false;
  q.splice(j,0,q.splice(i,1)[0]);return true;
}
function transfer71(url,bytes,total){
  for(const [tab,job] of galleryJobs){
    const key=job.sources?.get(url);
    if(key)chrome.tabs.sendMessage(tab,{action:'transfer71',key,bytes,total}).catch(()=>{});
  }
}
async function readFile71(response,url,referer,headers){
  if(!response.body?.getReader)return response.arrayBuffer();
  const total=response.headers.get('Content-Encoding')?0:Number(response.headers.get('Content-Length'))||0;
  const etag=response.headers.get('etag');
  const canResume=total>0&&response.status===200&&/^"[^"]+"$/.test(etag||'')&&response.headers.get('accept-ranges')==='bytes';
  const chunks=[];let bytes=0,last=0;
  for(let attempt=0;attempt<3;attempt++){
    const reader=response.body.getReader();
    try{
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.byteLength;chunks.push(value);
        if(Date.now()-last>300){transfer71(url,bytes,total);last=Date.now();}
      }
      if(!total||bytes===total){transfer71(url,bytes,total);return chunks.length===1?chunks[0].slice().buffer:joinStream(chunks).buffer;}
    }catch(e){if(!canResume)throw e;}
    finally{reader.releaseLock();}
    if(!canResume||!bytes||bytes>=total||attempt===2)throw Error('incomplete');
    response=await uasFetchWithRetry(url,{bodyTimeoutMs:120000,referer,headers:{...uasNormalizeFetchHeaders(headers),Range:'bytes='+bytes+'-','If-Range':etag}});
    if(response.status!==206||response.headers.get('ETag')!==etag||response.headers.get('Content-Encoding')||
       response.headers.get('Content-Range')!=='bytes '+bytes+'-'+(total-1)+'/'+total){
      await response.body?.cancel();throw Error('resource-changed');
    }
  }
}

async function updates71(manual=false){
  const {uas71_update:last,uas7_config:cfg}=await chrome.storage.local.get(['uas71_update','uas7_config']);
  if(!manual&&(!cfg?.updates||Date.now()-Number(last?.checked||0)<86400000))return last;
  const res=await fetch('https://api.github.com/repos/QueenlyDev/Universal-Art-Saver-Batch-Downloader/releases/latest',
    {credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(8500)});
  if(!res.ok)throw Error(String(res.status));
  const data=await res.json(),version=String(data.tag_name).replace(/^v/,'');
  if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('version');
  const update={version,checked:Date.now(),notes:String(data.body||'').slice(0,4000)};
  await chrome.storage.local.set({uas71_update:update});
  await chrome.action.setBadgeText({text:Art71.newer(version,chrome.runtime.getManifest().version)?'NEW':''});
  return update;
}
chrome.runtime.onStartup?.addListener(()=>updates71().catch(()=>{}));
chrome.runtime.onMessage.addListener((m,sender,reply)=>{
  if(m.action==='updates71'&&sender.url===chrome.runtime.getURL('center.html')){
    updates71(true).then(reply,()=>reply(null));return true;
  }
  if(m.action==='order71'&&sender.tab?.id){
    reply({ok:order71(galleryJobs.get(sender.tab.id),m.key,m.before)});return;
  }
});
