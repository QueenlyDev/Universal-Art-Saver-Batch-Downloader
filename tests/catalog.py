"""Offline tests for catalog isolation, limits, cancellation and the three site fixes."""
from pathlib import Path
from urllib.parse import urlsplit
import os
import tempfile
from playwright.sync_api import sync_playwright, expect

repo = Path(__file__).resolve().parents[1]
out = Path(os.environ.get('ART_TEST_OUTPUT', tempfile.gettempdir()))
calls = []
def entry(href, title):
    return f'<article><a class="entry-image" href="{href}" title="{title}"><img src="/cover.jpg"></a></article>'
def article(*files):
    return '<div id="the-content">' + ''.join(f'<img data-src="/wp-content/uploads/2026/10/{name}">' for name in files) + '</div>'

def route(r):
    u = urlsplit(r.request.url)
    if r.request.resource_type == 'image':
        return r.fulfill(content_type='image/svg+xml',body='<svg width="200" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="180" fill="#374b85"/><circle cx="128" cy="60" r="34" fill="#ffd377"/><path d="M0 140L70 48L200 180H0" fill="#141d38"/></svg>')
    if r.request.resource_type not in ('document','fetch'):
        return r.abort()
    status = 200
    if r.request.resource_type == 'fetch':
        calls.append((u.netloc,u.path))
        assert u.netloc=='comichara.com' and r.request.method=='GET'
        if u.path=='/first':
            html = article('first.jpg','same.gif')+'<aside>'+article('advert.jpg')+'</aside><script>throw Error("inert")</script>'
        elif u.path=='/second':
            html = article('same.gif','second.png')
        elif u.path=='/missing':
            status,html=404,'Missing post'
        else:
            raise AssertionError(u.path)
    elif u.netloc=='comichara.com':
        html = '<main>'+entry('/first','Первая публикация')+entry('/first#comments','Duplicate')+entry('/second','Вторая публикация')+entry('/missing','Архив')+entry('/logout','Blocked')+entry('https://example.invalid/post','External')+'<aside>'+entry('/promo','Ad')+'</aside></main>'
    elif u.netloc=='vanlett1.net':
        if u.path=='/check':
            html="<title>Making sure you're not a bot!</title><main><img src='/cover.jpg'></main>"
        else:
            html='<div class="attachments"><img data-src="/pic/media%2Fsample.jpg"><video data-url="https://video.twimg.com/ext_tw_video/100/vid/1280x720/test.mp4"></video></div><div class="avatar"><img src="https://pbs.twimg.com/media/ignored.jpg"></div>'
    elif u.netloc=='erocon.gger.jp':
        html='<div class="article-body"><a href="https://livedoor.blogimg.jp/eroga0721-1vsaopad/imgs/1/a/abc.jpg"><img src="/cover.jpg"></a></div><aside class="article-body"><img src="https://livedoor.blogimg.jp/eroga0721-1vsaopad/imgs/1/a/ignore.jpg"></aside>'
    elif u.netloc=='plurk.com':
        html='<div class="plurk_content"><div class="plurk"><div class="text_holder"><a class="pictureservices" href="https://images.plurk.com/test.jpg"><img src="https://images.plurk.com/mx_test.jpg"></a></div></div></div>'
    else:
        raise AssertionError(u.netloc)
    r.fulfill(status=status,content_type='text/html; charset=utf-8',body=html)

with sync_playwright() as pw:
    with tempfile.TemporaryDirectory(dir=out) as profile:
        ctx=pw.chromium.launch_persistent_context(profile,channel='chromium',headless=True,offline=True,
            args=[f'--disable-extensions-except={repo}',f'--load-extension={repo}'])
        ctx.route('**/*',route)
        ctx.set_default_timeout(8000)
        p=ctx.pages[0]
        errors=[]
        p.on('pageerror',lambda e:errors.append(e.name))
        def visit(path):
            p.goto('https://'+path)
            p.locator('.uas-gallery-button').click()
        def shot(name):
            if os.environ.get('ART_TEST_OUTPUT'):
                p.screenshot(path=out/(name+'.png'))
        visit('comichara.com/')
        bar=p.locator('#scan711')
        button=bar.locator('button.go711')
        expect(p.locator('#found')).to_have_text('0 / 0')
        expect(button).to_be_visible()
        assert not calls
        shot('empty711')
        button.click()
        expect(p.locator('.cover711')).to_have_count(3)
        pick=p.locator('.picker711')
        start=pick.locator('.go711')
        expect(start).to_be_disabled()
        pick.locator('.row711').last.locator('button').first.click()
        shot('picker711')
        p.set_viewport_size({'width':390,'height':790})
        assert pick.evaluate('d=>d.scrollWidth<=d.clientWidth')
        shot('mobile711')
        p.set_viewport_size({'width':1280,'height':820})
        start.click()
        expect(bar.locator('progress')).to_be_visible()
        expect(button).to_be_visible()
        expect(bar.locator('span')).to_contain_text('3 / 3')
        expect(bar.locator('span')).to_contain_text('ошибок 1')
        expect(p.locator('#found')).to_have_text('3 / 3')
        assert [x[1] for x in calls]==['/first','/second','/missing']
        shot('results711')
        button.click()
        start.click()
        expect(bar.locator('span')).to_contain_text('1 / 3')
        bar.get_by_text('Стоп',exact=True).click()
        expect(bar.locator('span')).to_contain_text('остановлено')
        assert len(calls)==4
        expect(p.locator('#found')).to_have_text('3 / 3')
        visit('vanlett1.net/check')
        expect(p.locator('#empty')).to_contain_text('проверки браузера')
        for path,count in [('vanlett1.net/profile',2),('erocon.gger.jp/archives/123.html',1),('plurk.com/portal',1)]:
            visit(path)
            expect(p.locator('#found')).to_have_text(f'{count} / {count}')
        assert not errors,errors
        ctx.close()
print('PASS: discovery, same-origin selection, duplicates, 404, cancellation, mobile, Vanlett, Erocon, Plurk')
