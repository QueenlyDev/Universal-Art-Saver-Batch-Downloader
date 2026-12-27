"""Offline checks for per-work permission, delayed controls and original-only downloads."""
import base64
import json
import os
import tempfile
import zipfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

repo=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('ART_TEST_OUTPUT',tempfile.gettempdir()))
origin='https://www.deviantart.com'
def page(n):
    endpoint=f'{origin}/download/{n}/original.png?ts=987654321'
    work={'deviationId':n,'isPublished':True,'isDownloadable':n!=10}
    extra={'originalFile':{'width':2200,'height':1800,'filesize':67890},
           'tags':[{'name':'blue sky'}],'download':{'url':endpoint},
           'downloadRestrictions':{'allocation':5,'remaining':0 if n==11 else 3}}
    if n==12:
        extra['download']['url']=endpoint.replace('/12/','/90/')
    if n==13:
        extra['download']['url']=endpoint.replace('www.deviantart.com','untrusted.invalid')
    if n==14:
        extra.pop('download')
    if n==19:
        extra['download']['url']=f'{origin}/download/{n}/late.png'
    entities={'deviation':{str(n):work,'90':{'deviationId':90,'isDownloadable':True}},
              'deviationExtended':{str(n):extra,'90':{'download':{'url':origin+'/download/90/other.png'}}}}
    state=json.dumps(json.dumps({'title':"Artist's work",'@@entities':entities})).replace("'","\\'")
    return f'''<main><img property="contentUrl" src="https://example.wixmp.com/view.png">
      <aside><a download href="/other.png">Download</a></aside>
      <a id="late" aria-disabled="true" aria-label="Download" href="/download/{n}/late.png"></a>
      </main><script type="application/json" id="_R_">window.__INITIAL_STATE__ = JSON.parse({state});</script>'''

with tempfile.TemporaryDirectory(dir=out) as folder, sync_playwright() as pw:
    disk=Path(folder)/'downloads'
    ctx=pw.chromium.launch_persistent_context(folder,channel='chromium',headless=True,offline=True,
        downloads_path=disk,args=[f'--disable-extensions-except={repo}',f'--load-extension={repo}'])
    ctx.set_default_timeout(7000)
    calls=[]
    def route(r):
        u=urlsplit(r.request.url)
        if r.request.resource_type=='document':
            return r.fulfill(content_type='text/html; charset=utf-8',body=page(int(u.path.split('-')[-1])))
        if '/download/' in u.path:
            calls.append(u.path)
        return r.abort()
    ctx.route('https://**/*',route)
    sw=ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
    sample=sw.evaluate("""async()=>{
      self.requested=[];
      const canvas=new OffscreenCanvas(230,175);
      canvas.getContext('2d').fillRect(0,0,90,50);
      const data=new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
      self.fetch=async u=>{
        const url=new URL(u);
        self.requested.push(url.pathname);
        if(!url.pathname.startsWith('/download/')||url.searchParams.get('ts')!=='987654321')throw Error('Unexpected URL');
        if(url.pathname.includes('/17/'))return new Response('<html>Login</html>',{headers:{'Content-Type':'text/html'}});
        return new Response(data,{headers:{'Content-Type':'image/png'}});
      };
      return btoa(String.fromCharCode(...data));
    }""")
    p=ctx.pages[0]
    found=p.locator('#found')
    def visit(n):
        p.goto(origin+f'/creator/art/Test-{n}')
        p.locator('.uas-gallery-button').click()
    for n in (10,11,12,13,19,14):
        visit(n)
        expect(found).to_have_text('0 / 0')
        if n==10:expect(p.locator('#empty')).to_contain_text('недоступно')
        if n==11:expect(p.locator('#empty')).to_contain_text('лимит')
    p.locator('#late').evaluate("a=>a.removeAttribute('aria-disabled')")
    expect(found).to_have_text('1 / 1')
    assert not calls
    for n,mode in [(15,'zip'),(16,'files'),(17,'zip')]:
        visit(n)
        expect(found).to_have_text('1 / 1')
        p.locator('#source72 input[type=search]').fill('blue_sky')
        expect(found).to_have_text('1 / 1')
        assert not calls
        before=set(disk.glob('*'))
        p.locator('#'+mode).click()
        # A regular batch also writes a text history. Both downloads can
        # finish in the same poll, and Chromium uses opaque filenames here.
        expected_count=1 if n==15 else 3
        for _ in range(100):
            status=sw.evaluate("""async()=>[
                self.requested.length, galleryJobs.size,
                (await chrome.downloads.search({})).map(d=>d.state)
            ]""")
            if status==[n-14,0,['complete']*expected_count]:
                break
            p.wait_for_timeout(100)
        else:
            raise AssertionError((n,mode,status))
        files=sorted(set(disk.glob('*'))-before)
        assert sw.evaluate('()=>self.requested')==[f'/download/{j}/original.png' for j in range(15,n+1)]
        if n==17:
            assert not files
        else:
            if mode=='zip':
                assert len(files)==1
                with zipfile.ZipFile(files[0]) as z:
                    assert len(z.namelist())==1
                    data=z.read(z.namelist()[0])
            else:
                assert len(files)==2
                payloads=[f.read_bytes() for f in files]
                data,=[b for b in payloads if b.startswith(b'\x89PNG\r\n\x1a\n')]
                history,=[b for b in payloads if b.startswith(b'# ')]
                assert b'KEY | FILENAME | DATE | URL' in history
                assert b'987654321' not in history
            assert data==base64.b64decode(sample)
        assert sw.evaluate("async()=>!JSON.stringify(await chrome.storage.local.get(null)).includes('987654321')")
    ctx.close()
print('PASS DeviantArt permissions, identity, delayed button, regular and ZIP bytes, HTML rejection and storage')
