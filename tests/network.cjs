'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const load = file => readFileSync(require('node:path').resolve(__dirname, '..', file), 'utf8');
const worker = load('background.js');
const context = vm.createContext({
  URL, TextEncoder, TextDecoder, Response, Uint8Array, galleryJobs: new Map(),
  chrome:{runtime:{onMessage:{addListener(){}}}},
  uasNormalizeFetchHeaders: h=>({...h})
});
for (const file of ['modules/core.js','modules/network.js']) vm.runInContext(load(file),context);
vm.runInContext(worker.slice(worker.indexOf('function streamCheck('),worker.indexOf('function streamAttrs(')),context);

async function run(){
  const {Art71,dash71,readFile71,order71} = context;
  const url='https://v.redd.it/abc/DASHPlaylist.mpd';
  assert(Art71.stream(url));
  assert(!Art71.stream('https://eviltwimg.com/master.m3u8'));
  assert(!Art71.stream('http://v.redd.it/test.mpd'));
  assert.equal(Art71.match({'redd.it':{},'v.redd.it':{}},'v.redd.it'),'v.redd.it');
  assert(Art71.newer('7.10.0','7.2.0'));
  assert(!Art71.newer('7.1.0','7.1.1'));
  const xml='<MPD mediaPresentationDuration="PT5S"><Period><AdaptationSet mimeType="video/mp4">'+
    '<SegmentTemplate duration="2" initialization="$RepresentationID$.mp4" media="$Number%03d$.m4s"/>'+
    '<Representation id="large" height="1080"/><Representation id="small" height="360"/></AdaptationSet>'+
    '<AdaptationSet mimeType="audio/mp4"><Representation id="audio">'+
    '<SegmentTemplate initialization="a.mp4" media="a$Time$.m4s"><SegmentTimeline><S t="2" d="1" r="4"/></SegmentTimeline></SegmentTemplate>'+
    '</Representation></AdaptationSet></Period></MPD>';
  const plan=dash71(xml,url,720);
  assert.equal(plan.h,360);
  assert.equal(plan.init,'https://v.redd.it/abc/small.mp4');
  assert.equal(plan.parts[2].url,'https://v.redd.it/abc/003.m4s');
  assert.equal(plan.sound.parts[4].url,'https://v.redd.it/abc/a6.m4s');
  assert.equal(dash71(xml,url).h,1080);
  for(const bad of [xml.replace('<MPD ','<MPD type="dynamic" '),xml.replace('<Period>','<Period><ContentProtection/>'),
      xml.replace('r="4"','r="12000"'),xml.replace('a.mp4','https://other.invalid/a.mp4'),xml.slice(0,-8)]){
    assert.throws(()=>dash71(bad,url));
  }
  const job={next:1,list:['a','b','c','d'].map(key=>({key}))};
  assert(!order71(job,'a'));
  assert(order71(job,'d'));
  assert.deepEqual(job.list.map(x=>x.key),['a','d','b','c']);
  const headers={'accept-ranges':'bytes','content-length':'5',etag:'"one"'};
  const partial=()=>new Response('ab',{headers});
  const tail=etag=>new Response('cde',{status:206,headers:{etag,'Content-Range':'bytes 2-4/5'}});
  context.uasFetchWithRetry=async (u,opt)=>{
    assert.equal(opt.headers.Range,'bytes=2-');
    assert.equal(opt.headers['If-Range'],'"one"');
    return tail('"one"');
  };
  assert.equal(Buffer.from(await readFile71(partial(),url)).toString(),'abcde');
  context.uasFetchWithRetry=async()=>tail('"two"');
  await assert.rejects(readFile71(partial(),url),/resource-changed/);
  await assert.rejects(readFile71(new Response('ab',{headers:{...headers,etag:'W/"one"'}}),url),/incomplete/);
  console.log('PASS versions, domains, DASH, queue, range, resource changes');
}
run().catch(e=>{console.error(e);process.exitCode=1});
