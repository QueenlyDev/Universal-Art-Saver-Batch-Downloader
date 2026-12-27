"""Offline extension smoke tests. No real account, post, or media is required."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import tempfile, os, zipfile, json
repo=Path(__file__).resolve().parent.parent
out=Path(os.environ.get('ART_TEST_OUTPUT',tempfile.gettempdir()))
profile=Path(tempfile.mkdtemp(dir=out))
version=json.loads((repo/'manifest.json').read_text('utf8'))['version']
with sync_playwright() as pw:
    ctx=pw.chromium.launch_persistent_context(str(profile),channel='chromium',headless=True,offline=True,downloads_path=profile/'downloads',
        args=[f'--disable-extensions-except={repo}',f'--load-extension={repo}'])
    ctx.set_default_timeout(6000)
    errors=[]
    def listen(page):
        page.on('pageerror',lambda e:errors.append(str(e)[:120]))
    ctx.on('page',listen)
    pg=ctx.pages[0]
    listen(pg)
    pg.set_viewport_size({'width':1280,'height':850})
    html='<main>'+''.join(f'<article><img width="125" height="125" src="https://example.invalid/{i}.png"></article>' for i in range(5))+'</main>'
    def route(r):
        if r.request.is_navigation_request():
            return r.fulfill(body=html,content_type='text/html')
        if r.request.url.startswith('https://example.invalid/'):
            color=['#573ead','#573ead','#2769c6','#bf6933','#198579'][int(r.request.url.split('/')[-1][0])]
            svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="210"><rect width="240" height="210" fill="{color}"/><circle cx="162" cy="66" r="32" fill="#ffe9be"/><path d="M0 164L80 75L240 210H0" fill="#202036"/><path d="M0 200L190 108L240 154V210H0" fill="#131629"/></svg>'
            return r.fulfill(body=svg,content_type='image/svg+xml')
        return r.abort()
    ctx.route('https://**/*',route)
    sw=ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
    sw.evaluate("""()=>{self.fetch=async (url,opt)=>{
      if(String(url).startsWith('https://api.github.com/'))return Response.json({tag_name:'v99.0.0',body:'Update test'});
      if(!String(url).startsWith('https://example.invalid/'))throw Error('offline');
      const i=+url.split('/').pop().split('.')[0];
      const c=new OffscreenCanvas(140+10*i,135+10*i),g=c.getContext('2d');
      g.fillStyle=['red','red','blue','yellow','green'][i];g.fillRect(0,0,200,200);
      await new Promise(r=>setTimeout(r,130));
      return new Response(await c.convertToBlob(),{headers:{'Content-Type':'image/png'}});
    }}""")
    pg.goto('https://nijiimg.moe/')
    q=lambda s:pg.locator('#'+s)
    pg.locator('.uas-gallery-button').click()
    assert q('found').inner_text()=='5 / 5'
    q('measure').click()
    q('filter').click()
    q('compare71').wait_for()
    q('compare71').click()
    assert pg.locator('.compare71 .pane71').count()==2
    pg.locator('.compare71 button').last.click()
    pg.keyboard.press('Escape')
    q('center7').evaluate('b=>b.click()')
    for i in range(60):
        hub=next((p for p in ctx.pages if p.url.endswith('/center.html')),None)
        if hub:break
        pg.wait_for_timeout(100)
    assert hub
    def click(name):
        hub.get_by_role('button',name=name,exact=True).first.click()
    click('Настройки')
    for theme in ('Graphite','Pearl','OLED','Amethyst','Midnight'):
        click(theme)
        assert hub.locator('.live71.palette71').count()==1
        if os.environ.get('ART_TEST_OUTPUT'):
            hub.locator('.live71').screenshot(path=out/(theme+'.png'))
    click('Применить')
    hub.locator('html.palette71').wait_for()
    if os.environ.get('ART_TEST_OUTPUT'):
        hub.screenshot(path=out/'theme.png')
    click('Сайты')
    hub.locator('input[type=search]').fill('nijiimg')
    click('Проверить')
    expect(hub.locator('.row .sub').first).to_contain_text('Фото 5')
    click('Настроить')
    hub.locator('dialog select').nth(1).select_option('360')
    click('Сохранить правила')
    assert sw.evaluate("async()=> (await chrome.storage.local.get('uas71_sites')).uas71_sites['nijiimg.moe'].maxHeight")==360
    click('Обновления')
    click('Проверить обновления')
    hub.get_by_text('Update test',exact=True).wait_for()
    if os.environ.get('ART_TEST_OUTPUT'):
        for width in (390,1080):
            hub.set_viewport_size({'width':width,'height':760})
            for i in [0,5,8,9]:
                hub.locator('nav button').nth(i).click()
                assert hub.evaluate('document.documentElement.scrollWidth<=innerWidth'), (width,i)
    pg.bring_to_front()
    if os.environ.get('ART_TEST_OUTPUT'):
        pg.screenshot(path=out/'gallery71.png')
    sw.evaluate("""()=>chrome.storage.onChanged.addListener(changes=>{
      for(const [k,v] of Object.entries(changes))if(k.startsWith('uas7_job_')&&v.newValue?.left?.length===5)
        self.toResume=v.newValue;
    })""")
    q('zip').click()
    pg.wait_for_timeout(4000)
    path=next(p for p in (profile/'downloads').glob('*') if zipfile.is_zipfile(p))
    with zipfile.ZipFile(path) as z:
        assert len(z.namelist())==5 and not z.testzip()
    pg.keyboard.press('Escape')
    pg.wait_for_timeout(300)
    if os.environ.get('ART_TEST_OUTPUT'):
        pg.locator('.panel').first.screenshot(path=out/'panel71.png')
    sw.evaluate("""async()=>{
      const cfg=(await chrome.storage.local.get('uas7_config')).uas7_config;
      await chrome.storage.local.set({uas7_config:{...cfg,shared:true},history_meta_x:{a:{filename:'left.png',contentHash:'1'.repeat(64)}},
        history_meta_y:{b:{filename:'right.png',contentHash:'1'.repeat(64)}}});
    }""")
    hub.reload()
    hub.locator('nav button').nth(4).click()
    click('Найти точные копии')
    assert 'left.png / right.png' in hub.locator('dialog').inner_text()
    hub.close()
    pg.bring_to_front()
    key=sw.evaluate("""async()=>{
      const job=self.toResume,cfg=(await chrome.storage.local.get('uas7_config')).uas7_config;
      const key='uas7_job_'+job.id;
      await chrome.storage.local.set({[key]:{...job,left:job.left.slice(0,1)},['downloaded_'+job.site]:[],
        uas7_config:{...cfg,autoResume:true}});
      return key;
    }""")
    pg.goto('https://nijiimg.moe/another')
    pg.wait_for_timeout(2300)
    def state():
        return sw.evaluate("async k=>(await chrome.storage.local.get(k))[k].state",key)
    assert state()=='running'
    pg.goto('https://nijiimg.moe/')
    for _ in range(60):
        pg.wait_for_timeout(200)
        if state()=='done':break
    assert state()=='done',state()
    assert len(list((profile/'downloads').glob('*')))==2
    assert not errors,errors
    print('PASS',version,'comparison, themes, site preferences, update metadata, ZIP, exact copies, auto-resume')
    ctx.close()
