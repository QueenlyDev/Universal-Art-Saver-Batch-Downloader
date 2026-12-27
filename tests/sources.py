"""Exercise the unpacked build in Chromium with deterministic, offline responses."""
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
import os
import tempfile
import zipfile
from playwright.sync_api import sync_playwright, expect

repo = Path(__file__).resolve().parents[1]
out = Path(os.environ.get('ART_TEST_OUTPUT', tempfile.gettempdir()))
calls = []
errors = []

def card(n):
    return f'<span class="thumb"><a href="?page=post&s=view&id={n}"><img src="/thumb/{n}.jpg" title="sky {"rain" if n==2 else "blue"} rating:{"safe" if n==1 else "questionable"}"></a></span>'

def route(r):
    u = urlsplit(r.request.url)
    if r.request.resource_type == 'image':
        return r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="360" height="225"><rect width="360" height="225" fill="#87baff"/><circle cx="270" cy="52" r="25" fill="#ffd683"/><path d="M0 200L140 47L260 200L300 135L390 225H0Z" fill="#345484"/></svg>')
    if r.request.resource_type not in ('document','fetch'):
        return r.abort()
    if u.hostname=='medibang.com' and u.path in ('/picture/work321/','/picture/work322/','/picture/work323/'):
        cdn='https://dthezntil550i.cloudfront.net'
        zoom=cdn+'/aa/latest/work321/original.jpg'
        if u.path.endswith('323/'):
            zoom='https://other.cloudfront.net/aa/latest/work323/original.jpg'
        html=f"""<div class="pictureDetails__image"><a data-zoom-url="{zoom}" data-zoom-prev-url="{cdn}/bb/latest/work123/previous.jpg">
          <img src="{cdn}/aa/latest/work321/1280_960/preview.jpg"></a></div>
          <div class="pictureDetails__tagArea"><a class="tag">Cloud</a></div>
          <div class="pictureDetails-image"><img src="{cdn}/bb/latest/work123/440_330/other.jpg"></div>"""
    elif u.hostname=='anime-pictures.net' and u.path in ('/posts/21','/posts/22'):
        html="""<div class="file-specs"><span class="resolution-item"><a>2770x4096</a></span></div>
          <div class="big-preview-cont"><a class="picture-link" href="https://api.anime-pictures.net/pictures/get_image/sky.jpg">
          <picture><img id="big_preview" width="405" height="600" src="https://opreviews.anime-pictures.net/small.avif"></picture></a></div>
          <ul itemprop="keywords"><li><a href="/posts?search_tag=blue+sky">Blue Sky</a></li></ul>"""
        if u.path.endswith('21'):
            html+='<div class="picture-actions"><a class="icon-download" download href="https://api.anime-pictures.net/pictures/download_image/sky.jpg"></a></div>'
    elif u.hostname=='chan.sankakucomplex.com' and u.path=='/ru/posts/fresh123':
        html="""<div id="stats"><a id="highres" href="https://s.sankakucomplex.com/data/hi.jpg?expires=4102444800">1448x1086</a>
          <span class="rating-s"></span></div>
          <div id="post-content"><img id="image" orig_width="1448" orig_height="1086" src="/sample/picture.jpg"></div>
          <ul id="tag-sidebar"><li><a class="tag-link">Ocean</a></li></ul>"""
    elif u.hostname=='derpibooru.org':
        if r.request.resource_type=='fetch':
            assert u.path=='/images' and u.query=='page=7'
            calls.append(r.request.url)
            html="""<div class="image-container" data-image-id="78" data-image-tags="sun, safe" data-uris='{"full":"/img/78.png"}'><a href="/images/78"><img src="/thumb.png"></a></div>"""
        else:
            html="""<div class="image-container" data-image-id="1" data-uris='{"full":"/img/side.jpg"}'><a href="/images/1"><img src="/side.jpg"></a></div>
            <div id="imagelist-container"><div class="media-list">
            <div class="image-container" data-image-id="77" data-width="1600" data-height="900" data-image-tags="[11,22]" data-image-tag-aliases="blue sky, safe" data-uris='{"full":"https://derpicdn.net/img/77.webm","thumb":"/thumb.webm"}'><a href="/images/77"><img src="/thumb.gif"></a></div>
            <div class="image-container" data-image-id="55" data-uris='{"full":"/img/55.png"}'><div class="js-spoiler-info-overlay"></div><a href="/images/55"><img></a></div>
            <div class="image-container" data-image-id="54" data-uris='{"full":"/img/54.png"}'><a href="/images/54"><img src="/images/tagblocked.svg"></a></div>
            </div></div><a class="js-next" href="/images?page=7">Next</a>"""
    elif u.hostname=='chan.sankakucomplex.com':
        if r.request.resource_type=='fetch':
            calls.append(r.request.url)
            assert u.path=='/ru/posts' and u.query=='page=2'
            html='<main></main>'
        else:
            html="""<article class="post-preview" data-id="ABC123" data-rating="s" data-tags="summer">
            <a class="post-preview-link" href="/ru/posts/ABC123"><picture><img src="/preview.avif"></picture></a></article>
            <a class="next_page" href="/ru/posts?page=2">Next</a>"""
    elif u.hostname=='anime-pictures.net' and u.path=='/posts':
        if r.request.resource_type=='fetch':
            calls.append(r.request.url)
            assert parse_qs(u.query)=={'page':['1'],'lang':['ru'],'order_by':['date'],'ldate':['0']}
            html='<a href="/posts/14?lang=ru" title="Sky 2300x1500"><img src="/thumb.avif"></a>'
        else:
            html="""<a href="/posts/13?lang=ru"><img src="/preview.avif"></a>
            <div class="pagination"><p class="numeric_pages"><a href="/posts?page=1&lang=en">Different language</a>
            <a href="/posts?page=1&order_by=date&ldate=0&lang=ru">Next</a></p></div>"""
    elif u.hostname=='anime-pictures.net' and u.path=='/posts/14':
        calls.append(r.request.url)
        html='<div id="big_preview"><a href="/files/14.png"><img src="/preview/small.jpg"></a></div>'
    elif u.hostname=='anime-pictures.net' and u.path=='/':
        html='<div class="images-block">'+2*'<a href="./posts/13?lang=ru"><img src="/sample.jpg"></a>'+'</div><table class="comment_block"><tr><td><a href="./posts/2"><img src="/comment.jpg"></a></td></tr></table>'
    elif u.hostname=='anime-pictures.net' and r.request.resource_type=='fetch':
        assert u.path=='/posts/13' and u.query=='lang=ru'
        calls.append(r.request.url)
        html='<div id="big_preview"><a href="https://opreviews.anime-pictures.net/thumb.avif"><img src="/thumb.jpg"></a></div>'
    elif r.request.resource_type == 'fetch':
        calls.append(r.request.url)
        assert u.hostname=='xbooru.com' and u.path=='/index.php' and r.request.method=='GET'
        q = parse_qs(u.query)
        if 'pid' in q:
            assert q['pid']==['42']
            html = card(2)+card(3)+card(4)+'<script>throw Error("not inert")</script>'
        else:
            n = int(q['id'][0])
            assert 1<=n<=4
            src = 'https://external.invalid/ad.jpg' if n==4 else '/images/'+str(n)+('.gif' if n==2 else '.png')
            html = '<img id="image" src="/samples/small.jpg"><a href="'+src+'">Original image</a>'
    elif u.hostname=='xbooru.com':
        html = card(1)+card(1)+card(2)+'<div class="ad">'+card(9)+'</div><div class="pagination"><a href="https://external.invalid/">2</a><a href="?page=post&s=list&pid=42">2</a></div>'
    elif u.hostname in ('tbib.org','realbooru.com','hypnohub.net'):
        html = '<a href="/images/art.jpg">Original image</a><img id="image" src="/samples/sample.jpg">'
    elif u.hostname=='e926.net' and u.path=='/posts':
        html="""<article class="thumbnail" data-id="80" data-rating="s" data-tags="tree" data-width="1360"
        data-height="768" data-size="500100" data-file-url="https://static1.e926.net/data/80.mp4">
        <a href="/posts/80"><img src="/80.jpg"></a></article><div class="adzone"><img src="/ad.jpg"></div>"""
    elif u.hostname=='e926.net':
        html = '<section id="image-container" data-file-url="https://static1.e621.net/data/original.png"><img id="image" src="/samples/sample.jpg"></section>'
    elif u.hostname in ('ponerpics.org','furbooru.org'):
        html = '''<div class="image-show-container" data-image-id="44" data-uris='{"full":"/images/44.jpg"}'></div>'''
    elif u.hostname=='e621.net':
        html = '<article class="thumbnail" data-id="123" data-tags="green" data-rating="s" data-file-url="https://static1.e621.net/data/ad/0f/'+'a'*32+'.png"><a href="/posts/123"><img src="/thumb.jpg"></a></article>'
    elif u.hostname=='www.sankakucomplex.com':
        html = '<a id="highres" href="/images/artwork.jpg"></a><img id="image" src="/sample/small.jpg">'
    elif u.hostname=='medibang.com':
        html = '<div class="picture-detail"><img data-original="/images/full.png"></div>'
    elif u.hostname=='anime-pictures.net':
        html = '<div id="big_preview"><a href="/files/full.png"><img src="/preview/small.jpg"></a></div>'
    elif u.hostname=='www.sakugabooru.com':
        html = '<a class="thumb" href="/post/show/12"><img src="/thumb.jpg"></a><script type="application/json">Post.register({"id":12,"tags":"clouds","rating":"s","file_url":"/data/clip.mp4"})</script>'
    elif u.hostname=='rule34.paheal.net':
        html = '<img id="main_image" src="https://r34i.paheal-cdn.net/aa/aa/'+'a'*32+'">'
    elif u.hostname=='www.truyen-hentai.com':
        html = """<meta property="og:video" content="https://shorts.truyen-hentai.com/clip.mp4">
        <article class="blog-wrapper"><div class="blog-content--shorts"><video poster="/cover.jpg"></video></div>
        <div class="section-hide-container"><video src="https://shorts.truyen-hentai.com/other.mp4"></video></div></article>"""
    elif u.hostname=='www.deviantart.com':
        html = '<div data-hook="art_stage"><img src="/preview.jpg"></div><a download aria-disabled="true" href="/locked.png"></a>'
        if u.path.endswith('-2'):
            html += '<a download href="/art.png"></a>'
    else:
        html = '<main></main>'
    r.fulfill(content_type='text/html; charset=utf-8',body=html)

with tempfile.TemporaryDirectory(dir=out) as folder, sync_playwright() as pw:
    profile = Path(folder)
    ctx = pw.chromium.launch_persistent_context(folder,channel='chromium',headless=True,offline=True,
        args=[f'--disable-extensions-except={repo}',f'--load-extension={repo}'],downloads_path=profile/'downloads')
    ctx.route('https://**/*',route)
    ctx.set_default_timeout(7000)
    sw = ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
    sw.evaluate("""()=>{self.sent=[];self.fetch=async url=>{
      self.sent.push(String(url));
      const canvas=new OffscreenCanvas(180,140);
      canvas.getContext('2d').fillRect(10,10,120,100);
      return new Response(await canvas.convertToBlob(),{headers:{'Content-Type':'image/png'}});
    }}""")
    p = ctx.pages[0]
    p.on('pageerror',lambda e:errors.append(e.name))
    def visit(path):
        p.goto('https://'+path)
        p.locator('.uas-gallery-button').click()
    def shot(name):
        if os.environ.get('ART_TEST_OUTPUT'):
            p.screenshot(path=out/(name+'.png'))
    bar = p.locator('#source72')
    button = bar.locator('button')
    found = p.locator('#found')
    tags = bar.locator('input[type=search]')
    visit('xbooru.com/index.php?page=post&s=list')
    expect(found).to_have_text('0 / 0')
    assert not calls
    bar.locator('input[type=checkbox]').nth(1).check()
    button.click()
    expect(bar.locator('[role=status]')).to_contain_text('Добавлено 1')
    button.click()
    expect(bar.locator('[role=status]')).to_contain_text('Остановлено')
    p.wait_for_timeout(500)
    assert len(calls)==1
    button.click()
    expect(bar.locator('[role=status]')).to_contain_text('Без файла 1')
    expect(found).to_have_text('3 / 3')
    assert len(calls)==5, len(calls)
    tags.fill('sky -rain')
    expect(found).to_have_text('2 / 3')
    bar.locator('select').select_option('s')
    expect(found).to_have_text('1 / 3')
    p.wait_for_timeout(450)
    shot('sources-gallery')
    p.set_viewport_size({'width':390,'height':790})
    assert bar.evaluate('b=>b.scrollWidth<=b.clientWidth && b.scrollHeight<=b.clientHeight')
    shot('sources-mobile')
    p.set_viewport_size({'width':1280,'height':810})
    p.locator('#zip').click()
    p.wait_for_timeout(3500)
    path=next(f for f in (profile/'downloads').glob('*') if zipfile.is_zipfile(f))
    with zipfile.ZipFile(path) as archive:
        assert len(archive.namelist())==1 and not archive.testzip()
    assert set(sw.evaluate('()=>self.sent'))=={'https://xbooru.com/images/1.png'}
    for path in ('e926.net/posts/66','ponerpics.org/images/44','furbooru.org/images/44',
                 'tbib.org/index.php?page=post&s=view&id=32','realbooru.com/index.php?page=post&s=view&id=32',
                 'hypnohub.net/index.php?page=post&s=view&id=32','e621.net/posts','www.sankakucomplex.com/en/posts/ABC123','medibang.com/picture/abc123/',
                 'anime-pictures.net/posts/12','www.sakugabooru.com/post','rule34.paheal.net/post/view/12'):
        visit(path)
        expect(found).to_have_text('1 / 1')
    visit('anime-pictures.net/?lang=ru')
    expect(bar.locator('[role=status]')).to_contain_text('Уникальных публикаций — 1')
    button.click()
    expect(bar.locator('[role=status]')).to_contain_text('Без файла 1')
    assert calls[-1]=='https://anime-pictures.net/posts/13?lang=ru'
    expect(found).to_have_text('1 / 1')  # only the previously queued original
    visit('anime-pictures.net/posts?page=0&lang=ru')
    def next_only():
        bar.locator('input[type=checkbox]').first.uncheck()
        bar.locator('input[type=checkbox]').nth(1).check()
        button.click()
    next_only()
    expect(found).to_have_text('2 / 2')
    p.wait_for_timeout(450)
    anime=sw.evaluate("async()=> (await chrome.storage.local.get('ready_animepictures')).ready_animepictures")
    assert dict(anime)['animepictures:14']['metadata']['resolution']=='2300x1500'
    visit('chan.sankakucomplex.com/ru/posts')
    expect(bar.locator('[role=status]')).to_contain_text('Уникальных публикаций — 1')
    next_only()
    expect(bar.locator('[role=status]')).to_contain_text('Нет доступных карточек')
    assert calls[-1]=='https://chan.sankakucomplex.com/ru/posts?page=2'
    visit('e926.net/posts')
    expect(found).to_have_text('2 / 2')
    p.wait_for_timeout(450)
    row=sw.evaluate("async()=>Object.fromEntries((await chrome.storage.local.get('ready_e926')).ready_e926)['e926:80']")
    assert row['isVideo'] and row['fileSize']==500100 and row['metadata']['resolution']=='1360x768'
    visit('derpibooru.org/images?page=6')
    bar.locator('select').select_option('s')
    tags.fill('blue_sky')
    expect(found).to_have_text('1 / 1')
    bar.locator('select').select_option('e')
    expect(found).to_have_text('0 / 1')
    bar.locator('select').select_option('')
    tags.fill('')
    bar.locator('input[type=checkbox]').nth(1).check()
    button.click()
    expect(found).to_have_text('2 / 2')
    assert calls[-1]=='https://derpibooru.org/images?page=7'
    p.wait_for_timeout(400)
    meta=sw.evaluate("async()=> (await chrome.storage.local.get('ready_derpi')).ready_derpi[0][1]")
    assert meta['url'].endswith('/77.webm') and meta['previewUrl'].endswith('/thumb.gif')
    assert meta['metadata']['resolution']=='1600x900' and meta['rating72']=='s'
    visit('medibang.com/picture/work321/')
    tags.fill('cloud')
    expect(found).to_have_text('1 / 2')
    def queued(site,key):
        p.wait_for_timeout(450)
        return sw.evaluate("async ([site,key])=>Object.fromEntries((await chrome.storage.local.get(site))[site]||[])[key]",['ready_'+site,site+':'+key])
    art=queued('artstreet','work321')
    assert art['url'].endswith('/work321/original.jpg') and '/1280_960/' in art['previewUrl']
    for slug in ('work322','work323'):
        visit('medibang.com/picture/'+slug+'/')
        expect(found).to_have_text('2 / 2')
        assert not queued('artstreet',slug)
    visit('anime-pictures.net/posts/21?lang=ru')
    tags.fill('blue_sky')
    expect(found).to_have_text('1 / 3')
    photo=queued('animepictures','21')
    assert photo['url'].endswith('/download_image/sky.jpg') and photo['previewUrl'].endswith('/small.avif')
    assert photo['metadata']['resolution']=='2770x4096'
    visit('anime-pictures.net/posts/22')
    assert queued('animepictures','22')['url'].endswith('/get_image/sky.jpg')
    visit('chan.sankakucomplex.com/ru/posts/fresh123')
    tags.fill('ocean')
    bar.locator('select').select_option('s')
    expect(found).to_have_text('1 / 2')
    assert not queued('sankaku','fresh123')
    visit('www.truyen-hentai.com/zh/spotlight/sample')
    expect(found).to_have_text('1 / 1')
    p.wait_for_timeout(450)
    clip=sw.evaluate("async()=> (await chrome.storage.local.get('ready_truyenhentai')).ready_truyenhentai[0][1]")
    assert clip['isVideo'] and clip['url']=='https://shorts.truyen-hentai.com/clip.mp4'
    visit('www.deviantart.com/name/art/disabled-1')
    expect(found).to_have_text('0 / 0')
    visit('www.deviantart.com/name/art/enabled-2')
    expect(found).to_have_text('1 / 1')
    p.goto(sw.url.rsplit('/',1)[0]+'/center.html')
    p.get_by_role('button',name='Источники',exact=True).click()
    assert p.locator('#page select option').count()==15
    p.locator('#page select').select_option('animepictures')
    p.locator('#page input[type=search]').fill('blue sky')
    sw.evaluate("()=>chrome.tabs.onCreated.addListener(t=>self.opened=t.pendingUrl||t.url)")
    with ctx.expect_page() as result:
        p.get_by_text('Открыть поиск',exact=True).click()
    actual=sw.evaluate('()=>self.opened') or result.value.url
    assert actual=='https://anime-pictures.net/posts?page=0&lang=ru&search_tag=blue+sky'
    result.value.close()
    p.locator('#page select').select_option('e621')
    p.locator('#page input[type=search]').fill('sky & rain')
    save=p.get_by_text('В избранное',exact=True)
    save.click()
    expect(p.locator('#page .row')).to_have_count(1)
    save.click()
    expect(p.locator('output')).to_have_text('Уже в избранном')
    p.reload()
    p.get_by_role('button',name='Источники',exact=True).click()
    p.get_by_text('Подставить',exact=True).click()
    shot('sources-center')
    with ctx.expect_page() as opened:
        p.get_by_text('Открыть',exact=True).click()
    actual=sw.evaluate('()=>self.opened') or opened.value.url
    assert actual=='https://e621.net/posts?tags=sky+%26+rain',actual
    opened.value.close()
    p.set_viewport_size({'width':390,'height':790})
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.get_by_text('Убрать',exact=True).click()
    expect(p.locator('#page .row')).to_have_count(0)
    assert not errors, errors
    ctx.close()
print('PASS sources, pages, cancellation, original ZIP, tags, ratings, favorites, mobile, author controls')
