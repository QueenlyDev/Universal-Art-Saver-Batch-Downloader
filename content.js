// [uas-site-repairs-21-72-v1]
// [uas-wallhaven-no-wrap-fix-v3]
// [uas-site-repairs-v4-downloads]
// [uas-site-repairs-v3-main]
// [uas-media-content-v1.4]
// [wallhaven-catalog-scan-fix-v3]
// [uas-media-content-v1]
// [ehentai-background-original-v2]
// [ehentai-support-v1]
// [poipiku-direct-original-v7]
// [poipiku-xml-original-fix-v6]
// [poipiku-fullscreen-original-v2]
// [poipiku-fullscreen-original-v1]
// [poipiku-safe-v4]
// [poipiku-original-fix-v4]
// [poipiku-support-v2]
// [runtime-marker-repair-v2]

// [zip-reference-repair-v1]

// [zip-reference-repair-v1]

// [uas-i18n-v1] Shared RU/EN UI localization.
const UAS_I18N = {
  ru: {
    settings:'Настройки', closeSettings:'Закрыть настройки', language:'Язык',
    all:'Все', photos:'Фото', videos:'Видео', onlyPhotos:'Только фото', onlyVideos:'Только видео',
    limit:'Лимит:', noRepeats:'Без повторов', noRepeatsTitle:'Не скачивать файлы, которые уже есть в истории',
    preview:'Превью', previewTitle:'Качать превью, если оригинал недоступен', scroll:'Скролл', pause:'Пауза', download:'Скачать', done:'Готово',
    deselectAll:'Снять все галочки / Выбрать все (Alt + A)', selectAll:'Выбрать все обратно (Alt + A)', deselectOnly:'Снять все галочки (Alt + A)',
    exportHistoryTitle:'Сохранить текстовый файл истории ссылок на диск (ArtSaver/_history/)',
    diagnosticsTitle:'Диагностика MediaCore / adapter / кандидатов', diagnostics:'Диагностика', diagnosticsEmpty:'Пустой ответ', diagnosticsClose:'Закрыть',
    clearNewTitle:'Очистить список новых найденных изображений',
    clearNewConfirm:'Очистить {count} новых найденных изображений для {site}? Они не будут добавлены в исключения.',
    clearHistoryTitle:'Очистить историю скачиваний', clearHistoryConfirm:'Очистить историю скачиваний для {site}?',
    zipHint:'Большие партии делятся на архивы. Файлы сохраняются без повторного сжатия.',
    autoZipFrom:'Авто-ZIP от файлов:', autoZipThresholdTitle:'При таком количестве выбранных новых файлов кнопка «Скачать» автоматически создаёт ZIP.',
    autoZipAria:'Количество файлов для автоматического ZIP', autoZipLabel:'Автоматически упаковывать при достижении порога',
    autoZipLabelTitle:'При достижении порога обычная кнопка «Скачать» запускает ZIP вместо отдельных файлов.',
    zipDownload:'Скачать выбранное в ZIP', zipDownloadTitle:'Упаковать выбранные файлы в ZIP',
    news:'Новых: {count}', downloaded:'Скачано: {count}', excluded:'Искл: {count}', limitReached:'Лимит ({count}) достигнут!',
    chatStartDone:'Готово (начало чата)', pageEndDone:'Готово (конец страницы)', extensionUpdated:'Расширение было обновлено. Перезагрузите страницу (F5).',
    telegramZipUnsupported:'ZIP для Telegram пока не используется: Telegram-модуль работает через свой загрузчик.', noImagesForZip:'Нет картинок для упаковки в ZIP.',
    ehentaiOriginalFailed:'Не удалось получить оригинальные изображения E-Hentai.', zipStartFailed:'Не удалось запустить ZIP-загрузку. Перезагрузите страницу.',
    noImages:'Нет картинок для скачивания.', telegramNotReady:'Telegram-модуль ещё не загрузился. Откройте чат заново или обновите страницу.',
    requestFailed:'Ошибка отправки запроса. Пожалуйста, перезагрузите страницу.', queuedTitle:'В очереди загрузки (кликните, чтобы исключить)', ignoredTitle:'Исключено из загрузки (кликните, чтобы вернуть)', downloadingTitle:'Скачивается...', clearedTitle:'Убрано из списка «Новых» (кликните, чтобы вернуть)', downloadedTitle:'Уже скачано (кликните, чтобы скачать повторно)', videoQueuedTitle:'Видео в очереди загрузки (кликните, чтобы исключить)', photoQueuedTitle:'В очереди загрузки (кликните, чтобы исключить)', unknown:'неизвестно', noSamples:'Media probes: no queued samples'
  },
  en: {
    settings:'Settings', closeSettings:'Close settings', language:'Language',
    all:'All', photos:'Photos', videos:'Videos', onlyPhotos:'Photos only', onlyVideos:'Videos only',
    limit:'Limit:', noRepeats:'No duplicates', noRepeatsTitle:'Do not download files already present in history',
    preview:'Preview', previewTitle:'Download preview if the original is unavailable', scroll:'Scroll', pause:'Pause', download:'Download', done:'Done',
    deselectAll:'Uncheck all / Select all (Alt + A)', selectAll:'Select all again (Alt + A)', deselectOnly:'Uncheck all (Alt + A)',
    exportHistoryTitle:'Save the link history as a text file (ArtSaver/_history/)',
    diagnosticsTitle:'MediaCore / adapter / candidate diagnostics', diagnostics:'Diagnostics', diagnosticsEmpty:'Empty response', diagnosticsClose:'Close',
    clearNewTitle:'Clear newly detected images',
    clearNewConfirm:'Clear {count} newly detected images for {site}? They will not be added to exclusions.',
    clearHistoryTitle:'Clear download history', clearHistoryConfirm:'Clear download history for {site}?',
    zipHint:'Large batches are split into ZIP files. Images inside the ZIP are not recompressed.',
    autoZipFrom:'Auto-ZIP from files:', autoZipThresholdTitle:'At this number of selected new files, the Download button automatically creates a ZIP.',
    autoZipAria:'Number of files for automatic ZIP', autoZipLabel:'Automatically create a ZIP when the threshold is reached',
    autoZipLabelTitle:'When the threshold is reached, the regular Download button starts ZIP creation instead of separate files.',
    zipDownload:'Download selected as ZIP', zipDownloadTitle:'Download all selected items as ZIP files',
    news:'New: {count}', downloaded:'Downloaded: {count}', excluded:'Excluded: {count}', limitReached:'Limit ({count}) reached!',
    chatStartDone:'Done (chat start)', pageEndDone:'Done (end of page)', extensionUpdated:'The extension was updated. Reload the page (F5).',
    telegramZipUnsupported:'ZIP is not used for Telegram yet: the Telegram module uses its own downloader.', noImagesForZip:'No images to package into ZIP.',
    ehentaiOriginalFailed:'Could not retrieve original E-Hentai images.', zipStartFailed:'Could not start ZIP download. Reload the page.',
    noImages:'No images to download.', telegramNotReady:'The Telegram module has not loaded yet. Reopen the chat or reload the page.',
    requestFailed:'Request failed. Please reload the page.', queuedTitle:'Queued for download (click to exclude)', ignoredTitle:'Excluded from download (click to restore)', downloadingTitle:'Downloading...', clearedTitle:'Removed from New (click to restore)', downloadedTitle:'Already downloaded (click to download again)', videoQueuedTitle:'Video queued for download (click to exclude)', photoQueuedTitle:'Queued for download (click to exclude)', unknown:'unknown', noSamples:'Media probes: no queued samples'
  }
};
globalThis.__UAS_LANG__ = globalThis.__UAS_LANG__ === 'en' ? 'en' : 'ru';
globalThis.uasT = function uasT(key, vars = {}) {
  const lang = globalThis.__UAS_LANG__ === 'en' ? 'en' : 'ru';
  let value = UAS_I18N[lang]?.[key] ?? UAS_I18N.ru?.[key] ?? key;
  return String(value).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
};

if (typeof globalThis.zip === 'undefined') {

  globalThis.zip = Object.create(null);

}

// [zip-ui-settings-v2]

// [bsky-download-fix-v4] Bluesky download URL normalization

// --- Обработка видео на странице одного поста: Rule34.gg ---

function isVideoElement(el, url) {

  if (!el && !url) return false;

  if (el) {

    if (el.tagName === 'VIDEO' || el.closest('video')) return true;

    if (el.classList && (el.classList.contains('webm-thumb') || el.classList.contains('video'))) return true;

    const parent = el.closest?.('.media, .thumb, .grid-card__media');
    if (parent?.querySelector('.webm-thumb, .video-badge') && !/\.(?:gif|png|jpe?g|webp)(?:[?#]|$)/i.test(url)) return true;

  }

  const checkUrl = (url || (el ? (el.currentSrc || el.src || '') : '')).toLowerCase();

  return /\.(?:webm|mov|mp4|m4v|ogv)(?:[?#]|$)|[?&]format=mp4(?:&|$)/i.test(checkUrl);

}

(async () => {

  function isContextValid() {

    try {

      return typeof chrome !== 'undefined' && !!chrome.runtime && !!chrome.runtime.id;

    } catch (e) {

      return false;

    }

  }

  if (!isContextValid()) return;
  const hostname = window.location.hostname;
  const universal=!!globalThis.__uasUniversal;
  globalThis.__uasUniversal=false;
  const manual=!!globalThis.__uasManual71;
  globalThis.__uasManual71=false;
  let siteOptions71={};
  try{
    const map=(await chrome.storage.local.get('uas71_sites')).uas71_sites||{};
    siteOptions71=map[Art71.match(map,hostname)]||{};
  }catch{}
  if(siteOptions71.enabled===false&&!manual&&!universal){globalThis.__uasDisabled71=true;return;}
  if(globalThis.__uasOpen)return;
  const applySite71=rule=>{
    for(const k of ['quality','maxHeight','clean','minSide','workers','layout','naming','sidecar'])if(rule[k]!==undefined)prefs[k]=rule[k];
  };

  // [uas-i18n-v1] Language state for this page.
  let uasLanguage = globalThis.__UAS_LANG__ === 'en' ? 'en' : 'ru';
  const t = (key, vars = {}) => {
    globalThis.__UAS_LANG__ = uasLanguage;
    return globalThis.uasT ? globalThis.uasT(key, vars) : key;
  };

  const isTelegram = /(^|\.)telegram\.org$/i.test(hostname) || /(^|\.)webtelegram\.org$/i.test(hostname);

  const isBluesky = hostname === 'bsky.app' || hostname.endsWith('.bsky.app');

  const isPoipiku = hostname === 'poipiku.com' || hostname.endsWith('.poipiku.com');

  const isEHentai = hostname === 'e-hentai.org' || hostname.endsWith('.e-hentai.org');
  const isWallhaven = hostname === 'wallhaven.cc' || hostname === 'www.wallhaven.cc';
  // --- Определение платформы ---

  const isPixAI = hostname === 'pixai.art' || hostname.endsWith('.pixai.art');

  const isNijiero = hostname === 'nijieroarchive.com' || hostname.endsWith('.nijieroarchive.com');

  const isAIBooru = hostname === 'aibooru.online' || hostname.endsWith('.aibooru.online');

  const isPinterest = hostname.includes('pinterest.');

  const isPixiv = hostname.includes('pixiv.net');

  const isVk = hostname.includes('vk.com') || hostname.includes('vk.ru');

  const isReddit = hostname.includes('reddit.com');

  const isM4ex = hostname === 'm4ex.com' || hostname.endsWith('.m4ex.com');

  const isJoyReactor = hostname.includes('joyreactor.');

  const isMoeimg = hostname === 'moeimg.net' || hostname.endsWith('.moeimg.net');

  const isSituero = hostname === 'situero.com' || hostname.endsWith('.situero.com');

  const isLoveLiveForever = hostname === 'loveliveforever.com' || hostname.endsWith('.loveliveforever.com');

  const isNukigazo = hostname === 'nukigazo.com' || hostname.endsWith('.nukigazo.com');

  const isPttWeb = hostname === 'pttweb.cc' || hostname.endsWith('.pttweb.cc');

  const isMomon = /(^|\.)momon-ga\.la$/i.test(hostname);
  const momonId = isMomon && location.pathname.match(/^\/fanzine\/(mo\d+)\/?$/i)?.[1];
  const isArtmug = /(^|\.)artmug\.kr$/i.test(hostname);
  const gennijiPost = /(^|\.)genniji2\.com$/i.test(hostname) && /^\/post-\d+\/?$/.test(location.pathname);
  const isWykop = hostname === 'wykop.pl' || hostname.endsWith('.wykop.pl');

  const isDoujinHibiki = hostname === 'doujinhibiki.net' || hostname.endsWith('.doujinhibiki.net');

  const isNijifan = hostname === 'nijifan.net' || hostname.endsWith('.nijifan.net');

  const isWarosu = hostname === 'warosu.org' || hostname.endsWith('.warosu.org');

  const isCool18 = hostname === 'cool18.com' || hostname.endsWith('.cool18.com');

  const isPlurk = hostname === 'plurk.com' || hostname.endsWith('.plurk.com');

  const isSkebetter = hostname.includes('skebetter.com');

  const isKonachan = hostname.includes('konachan.');

  const isYandere = hostname === 'yande.re' || hostname.endsWith('.yande.re');

  const isZerochan = hostname === 'zerochan.net' || hostname.endsWith('.zerochan.net');

  const isKurocore = hostname.includes('kurocore.com');

  const isBooruIo = hostname.includes('booru.io');

  const isGelbooru = hostname === 'gelbooru.com' || hostname.endsWith('.gelbooru.com');

  const isSafebooru = hostname.includes('safebooru.org');

  const isDonmai = hostname.includes('donmai') || hostname.includes('donmai.us');

  const isR34App = hostname.includes('r34.app');

  const isRule34Gg = hostname.includes('rule34.gg');

  const isRule34Us = /(^|\.)rule34\.us$/i.test(hostname);

  const isR34 = isR34App || isRule34Gg || isRule34Us || hostname.includes('rule34');

  const isBooru = hostname.includes('booru') || isR34 || isDonmai;

  const isFevian = hostname.includes('fevian.org');

  const isVanlett = /(^|\.)(?:vanlett\.(?:com|net)|vanlett1\.net)$/.test(hostname);
  const isVanlettStream = u => /^https:\/\/video\.twimg\.com\/[^?#]+\.m3u8(?:[?#]|$)/i.test(u||'');
  function vanlettMedia(el) {
    if(el.closest('nav,header,footer,.profile-banner,.avatar,.profile-card-avatar,.card-image,.ads,.advertisement,[data-ad],.promoted'))return null;
    function unwrap(raw){
      if(!raw)return '';
      try{
        const u=new URL(raw,location.href);
        if(u.protocol!=='https:'||u.username||u.password||u.port)return '';
        if(u.hostname==='pbs.twimg.com'||u.hostname==='video.twimg.com')return u.href;
        if(u.origin!==location.origin||!/^\/(?:pic|video)\//.test(u.pathname))return '';
        const path=decodeURIComponent(u.pathname.replace(/^\/(?:pic|video)\/(?:orig\/)?/,''));
        if(/^media\/[\w.-]+(?::\w+)?$/.test(path))return 'https://pbs.twimg.com/'+path+u.search;
        if(/^(?:https?:\/\/)?(?:pbs|video)\.twimg\.com\//.test(path)){
          const real=new URL(path.replace(/^(?:https?:\/\/)?/,'https://'));
          if(!real.search)real.search=u.search;
          if(!real.username&&!real.password&&!real.port)return real.href;
        }
      }catch{}
      return '';
    }
    if(el.tagName==='VIDEO'){
      const urls=[el.currentSrc,el.src,...Array.from(el.querySelectorAll('source'),s=>s.src||s.dataset.src),el.dataset.url,el.dataset.src].map(unwrap).filter(Boolean);
      const direct=urls.filter(u=>/^https:\/\/video\.twimg\.com\/[^?#]+\.(?:mp4|webm)(?:[?#]|$)/i.test(u));
      const px=u=>{const m=u.match(/\/(\d+)x(\d+)\//);return m?m[1]*m[2]:0;};
      return direct.sort((a,b)=>px(b)-px(a))[0]||urls.find(isVanlettStream)||null;
    }
    if(el.closest('.gallery-video, .card-image, .profile-banner, .avatar, .profile-card-avatar, video, nav'))return null;
    const input=[el.closest('a')?.href,el.currentSrc,el.src,el.dataset.src,el.dataset.original,el.dataset.url].map(unwrap).find(u=>/^https:\/\/pbs\.twimg\.com\/media\/[\w-]+(?:\.(?:jpe?g|png|gif|webp))?(?::[\w-]+)?(?:[?#]|$)/i.test(u||''));
    if(!input)return null;
    const file=new URL(input);
    file.pathname=file.pathname.replace(/:[\w-]+$/,'');
    file.searchParams.set('name','orig');
    return file.href;
  }

  const isArchive = hostname.includes('warosu.org') || hostname.includes('palanq.win') || hostname.includes('isla-de-muerta.com');

  const isFanzaHost = hostname.includes('fanza.co.jp') || hostname.includes('dmm.co.jp');

  const isMoeero = hostname === 'xn--r8jwklh769h2mc880dk1o431a.com' || hostname === '二次萌えエロ画像.com';

  const isEroAnigif = hostname === 'ero-anigif.com' || hostname.endsWith('.ero-anigif.com');

  const isHentaiWitch = hostname === 'hentai-witch.com' || hostname.endsWith('.hentai-witch.com');

  const isFemmeDoll = hostname === 'femmedoll.jp' || hostname.endsWith('.femmedoll.jp');

  const isComichara = hostname === 'comichara.com' || hostname.endsWith('.comichara.com');

  const isHentaiAnimeAI = hostname === 'hentaianime-ai.com' || hostname.endsWith('.hentaianime-ai.com');

  const isKyaraBetsuNijiero = hostname === 'kyarabetsunijiero.net' || hostname.endsWith('.kyarabetsunijiero.net');

  const isEromanIDC = hostname === 'eromanidc.com' || hostname.endsWith('.eromanidc.com');

  const isKimootoko = hostname === 'kimootoko.net' || hostname.endsWith('.kimootoko.net');

  const isIchinuke = hostname === 'ichinuke.com' || hostname.endsWith('.ichinuke.com');

  const isErokan = hostname === 'erokan.net' || hostname.endsWith('.erokan.net');

  const isVanillaRock = hostname === 'vanilla-rock.com' || hostname.endsWith('.vanilla-rock.com');

  const isScrolller = hostname === 'scrolller.com' || hostname.endsWith('.scrolller.com');

  const isSotwe = hostname === 'sotwe.com' || hostname.endsWith('.sotwe.com');

  const isTruyenHentai = hostname === 'truyen-hentai.com' || hostname.endsWith('.truyen-hentai.com') || hostname === 'truyen-hentai.co.uk' || hostname.endsWith('.truyen-hentai.co.uk');

  // [hadasirori-v1] Специальный режим hadasirori.blog.jp

  const isErocon = hostname === 'erocon.gger.jp' || hostname.endsWith('.erocon.gger.jp');

  const isHadasirori = hostname === 'hadasirori.blog.jp' || hostname.endsWith('.hadasirori.blog.jp');

  const isNijityeki = hostname === 'nijityeki.blog.jp' || hostname.endsWith('.nijityeki.blog.jp');

  const isIslaDeMuerta = hostname.includes('isla-de-muerta.com') || hostname.includes('palanq.win') || hostname.includes('gollum.space') || hostname.includes('pikaba.monster');

  const jpBlogs = [

    'hadasirori.blog.jp', 'situero.com', 'comichara.com', 'm4ex.com', 'kyarabetsunijiero.net',

    'nijieroarchive.com', 'hentai-witch.com', 'loveliveforever.com', 'hentaianime-ai.com',

    'eromanidc.com', 'nukigazo.com', 'erocon.gger.jp', 'kimootoko.net', 'ichinuke.com',

    'erokan.net', 'moeimg.net', 'nijifan.net', 'xn--r8jwklh769h2mc880dk1o431a.com',

    'ero-anigif.com', 'femmedoll.jp', 'vanilla-rock.com', 'genniji2.com'

  ];

  const isJpBlog = jpBlogs.some(d => hostname.includes(d));

  let siteKey = 'general';

  if (isTelegram) siteKey = 'telegram';

  else if (isBluesky) siteKey = 'bluesky';
  else if (isWallhaven) siteKey = 'wallhaven';

  else if (isPoipiku) siteKey = 'poipiku';
  else if (isEHentai) siteKey = 'ehentai';
  else if (isNijiero) siteKey = 'nijieroarchive';

  else if (isMoeero) siteKey = 'moeero';

  else if (isEroAnigif) siteKey = 'eroanigif';

  else if (isHentaiWitch) siteKey = 'hentaiwitch';

  else if (isFemmeDoll) siteKey = 'femmedoll';

  else if (isPixAI) siteKey = 'pixai';

  else if (isWarosu) siteKey = 'warosu';

  else if (isCool18) siteKey = 'cool18';

  else if (isPlurk) siteKey = 'plurk';

  else if (isAIBooru) siteKey = 'aibooru';

  else if (isPinterest) siteKey = 'pinterest';

  else if (isPixiv) siteKey = 'pixiv';

  else if (isVk) siteKey = 'vk';

  else if (isReddit) siteKey = 'reddit';

  else if (isJoyReactor) siteKey = 'joyreactor';

  else if (isMoeimg) siteKey = 'moeimg';

  else if (isSituero) siteKey = 'situero';

  else if (isLoveLiveForever) siteKey = 'loveliveforever';

  else if (isNukigazo) siteKey = 'nukigazo';

  else if (isPttWeb) siteKey = 'pttweb';

  else if(isMomon) siteKey='momon';
  else if(isArtmug) siteKey='artmug';
  else if (isWykop) siteKey = 'wykop';

  else if (isDoujinHibiki) siteKey = 'doujinhibiki';

  else if (isNijifan) siteKey = 'nijifan';

  else if (isSkebetter) siteKey = 'skebetter';

  else if (isZerochan) siteKey = 'zerochan';

  else if (isYandere) siteKey = 'yandere';

  else if (isKonachan) siteKey = 'konachan';

  else if (isKurocore) siteKey = 'kurocore';

  else if (isBooruIo) siteKey = 'booruio';

  else if (isGelbooru) siteKey = 'gelbooru';

  else if (isSafebooru) siteKey = 'safebooru';

  else if (isDonmai) siteKey = 'donmai';

  else if (isR34App) siteKey = 'r34app';

  else if (isRule34Us) siteKey = 'rule34us';

  else if (isRule34Gg) siteKey = 'rule34gg';

    else if (isR34) siteKey = 'rule34';

  else if (isIslaDeMuerta) siteKey = 'islademuerta';

  else if (isFevian) siteKey = 'fevian';

  else if (isVanlett) siteKey = 'vanlett';

  else if (isBooru) siteKey = 'booru';

  else if (isArchive) siteKey = 'archive';

  else if (isFanzaHost) siteKey = 'fanza';

  else if (isComichara) siteKey = 'comichara';

  else if (isHentaiAnimeAI) siteKey = 'hentaianimeai';

  else if (isKyaraBetsuNijiero) siteKey = 'kyarabetsunijiero';

  else if (isEromanIDC) siteKey = 'eromanidc';

  else if (isKimootoko) siteKey = 'kimootoko';

  else if (isIchinuke) siteKey = 'ichinuke';

  else if (isErokan) siteKey = 'erokan';

  else if (isVanillaRock) siteKey = 'vanillarock';

  else if (isScrolller) siteKey = 'scrolller';

  else if (isSotwe) siteKey = 'sotwe';

  else if (isTruyenHentai) siteKey = 'truyenhentai';

  else if (isErocon) siteKey = 'erocon';

  else if (isHadasirori) siteKey = 'hadasirori';

  else if (isM4ex) siteKey = 'm4ex';

  else if (isNijityeki) siteKey = 'nijityeki';

  else if (isIslaDeMuerta) siteKey = 'islademuerta';

  else siteKey = hostname.replace(/^www\./, '').split('.')[0];

  if(universal)siteKey='web_'+hostname;
  const site72=universal?null:globalThis.ArtSources72?.byHost(hostname);
  if(site72)siteKey=site72.id;
  const queueScope = momonId ? 'momon_'+momonId : siteKey;
  const THEMES = {

    telegram: { name: 'Telegram', icon: '✈️', primary: '#2AABEE', bg: 'rgba(20, 33, 43, 0.96)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px', border: '1px solid rgba(42, 171, 238, 0.28)', panelPad: '12px 14px' },

    bluesky: { name: 'Bluesky', icon: '🦋', primary: '#1185FE', bg: 'rgba(16, 24, 36, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },
    wallhaven: { name: 'Wallhaven', icon: '🖼️', primary: '#4f7cff', bg: 'rgba(20, 24, 34, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    poipiku: { name: 'POIPIKU', icon: '🖼️', primary: '#e66a9f', bg: 'rgba(28, 24, 30, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },
    ehentai: { name: 'E-Hentai', icon: '📚', primary: '#9b59b6', bg: 'rgba(28, 24, 34, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },
    pixai: { name: 'PixAI', icon: '🎨', primary: '#7B61FF', bg: 'rgba(24, 24, 30, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    aibooru: { name: 'AIBooru', icon: '🖼️', primary: '#2a6496', bg: 'rgba(22, 27, 34, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    warosu: { name: 'Warosu', icon: '🗂️', primary: '#667085', bg: 'rgba(25, 25, 25, 0.94)', cardRadius: '10px', btnRadius: '6px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    cool18: { name: 'Cool18', icon: '🖼️', primary: '#e06b2d', bg: 'rgba(30, 25, 22, 0.94)', cardRadius: '10px', btnRadius: '6px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    plurk: { name: 'Plurk', icon: '🧡', primary: '#AA460F', bg: 'rgba(28, 24, 22, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px', border: '1px solid rgba(170, 70, 15, 0.25)', panelPad: '14px 18px' },

    pinterest: { name: 'Pinterest', icon: '📌', primary: '#E60023', bg: 'rgba(23, 23, 23, 0.92)', cardRadius: '28px', btnRadius: '9999px', togglePos: 'bottom: 12px; left: 12px;', toggleRadius: '6px' },

    pixiv: { name: 'pixiv', icon: '🎨', primary: '#0096FA', bg: 'rgba(31, 31, 31, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '6px' },

    reddit: { name: 'Reddit', icon: '🤖', primary: '#FF4500', bg: 'rgba(24, 24, 27, 0.94)', cardRadius: '16px', btnRadius: '9999px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '9999px' },

    vk: { name: 'ВКонтакте', icon: '💬', primary: '#0077FF', bg: 'rgba(34, 34, 34, 0.94)', cardRadius: '16px', btnRadius: '10px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '50%' },

    skebetter: { name: 'Skebetter', icon: '🔞', primary: '#1D9BF0', bg: 'rgba(21, 24, 28, 0.94)', cardRadius: '16px', btnRadius: '9999px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '50%' },

    fanza: { name: 'FANZA', icon: '🎀', primary: '#FF0066', bg: 'rgba(26, 20, 22, 0.94)', cardRadius: '16px', btnRadius: '8px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '6px' },

    konachan: { name: 'Konachan', icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`, primary: '#B82C2C', bg: 'rgba(28, 22, 22, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    kurocore: { name: 'KURO', icon: '🖤', primary: '#337ab7', bg: 'rgba(20, 24, 28, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    booruio: { name: 'booru.io', icon: '🌸', primary: '#568f73', bg: 'rgba(22, 22, 28, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    gelbooru: { name: 'Gelbooru', icon: '🖼️', primary: '#7a9cc6', bg: 'rgba(22, 27, 34, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    safebooru: { name: 'Safebooru', icon: '🖼️', primary: '#2a6496', bg: 'rgba(22, 27, 34, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    donmai: { name: 'Donmai', icon: '🎋', primary: '#0073ff', bg: 'rgba(20, 24, 30, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    r34app: { name: 'R34 App', icon: '🔞', primary: '#22c55e', bg: 'rgba(18, 20, 24, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    rule34gg: { name: 'Rule34.GG', icon: '🔞', primary: '#115cfa', bg: 'rgba(20, 24, 30, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    fevian: { name: 'Fevian', icon: '⚡', primary: '#e53935', bg: 'rgba(26, 22, 22, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    vanlett: { name: 'Vanlett', icon: '🕊️', primary: '#1da1f2', bg: 'rgba(21, 24, 28, 0.94)', cardRadius: '16px', btnRadius: '9999px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '50%' },

    rule34: { name: 'Rule34', icon: '🔞', primary: '#aae5a4', bg: 'rgba(20, 26, 20, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    booru: { name: 'Booru', icon: '🖼️', primary: '#2a6496', bg: 'rgba(22, 27, 34, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    pttweb: { name: 'PTTweb', icon: '🧵', primary: '#4a6a8a', bg: 'rgba(24, 28, 32, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    wykop: { name: 'Wykop', icon: '🟠', primary: '#f58220', bg: 'rgba(28, 26, 24, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 7px; left: 7px;', toggleRadius: '6px' },

    doujinhibiki: { name: '同人響', icon: '📖', primary: '#9a4a72', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    nijifan: { name: 'にじファンタジア', icon: '🖼️', primary: '#8d4fe8', bg: 'rgba(28, 24, 34, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    moeimg: { name: 'Moeimg', icon: '🌸', primary: '#ff5a8a', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    situero: { name: 'Situero', icon: '🌸', primary: '#d65a9e', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    loveliveforever: { name: 'LoveLiveForever', icon: '💗', primary: '#e8228c', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    nukigazo: { name: 'Nukigazo', icon: '🖼️', primary: '#c12a8a', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    comichara: { name: 'ComicHara', icon: '🖼️', primary: '#7d3c98', bg: 'rgba(30, 24, 30, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    hentaianimeai: { name: 'HentaiAnime-AI', icon: '🤖', primary: '#ef6c9a', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    kyarabetsunijiero: { name: 'KyaraBetsuNijiero', icon: '🎭', primary: '#6c63a8', bg: 'rgba(26, 24, 32, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    eromanidc: { name: 'EromanIDC', icon: '🖼️', primary: '#cc527a', bg: 'rgba(30, 24, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    kimootoko: { name: 'Kimootoko', icon: '🖼️', primary: '#b03a5b', bg: 'rgba(30, 25, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    ichinuke: { name: 'Ichinuke', icon: '🖼️', primary: '#3578c4', bg: 'rgba(25, 27, 32, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    erokan: { name: 'Erokan', icon: '🖼️', primary: '#8b3f67', bg: 'rgba(30, 25, 29, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    vanillarock: { name: 'Vanilla-Rock', icon: '🖼️', primary: '#b04a7a', bg: 'rgba(29, 25, 28, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px' },

    truyenhentai: { name: 'TruyenHentai', icon: '🔞', primary: '#10b981', bg: 'rgba(22, 28, 30, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    sotwe: { name: 'Sotwe', icon: '🐦', primary: '#1d9bf0', bg: 'rgba(21, 24, 28, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    scrolller: { name: 'Scrolller', icon: '📜', primary: '#f43f5e', bg: 'rgba(20, 20, 26, 0.94)', cardRadius: '14px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    moeero: { name: '萌えエロ画像', icon: '🖼️', primary: '#8e3c68', bg: 'rgba(30,24,29,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(255,255,255,.08)', panelPad: '14px 18px' },

    eroanigif: { name: 'Ero-Anigif', icon: '🎞️', primary: '#b13f67', bg: 'rgba(30,24,28,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(255,255,255,.08)', panelPad: '14px 18px' },

    hentaiwitch: { name: 'Hentai-Witch', icon: '🧙', primary: '#7e57c2', bg: 'rgba(28,25,34,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(180,150,220,.16)', panelPad: '14px 18px' },

    femmedoll: { name: 'FemmeDoll', icon: '🎎', primary: '#b76e79', bg: 'rgba(29,25,28,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(220,160,175,.16)', panelPad: '14px 18px' },

    nijieroarchive: { name: 'Nijiero Archive', icon: '🖼️', primary: '#8e5a7a', bg: 'rgba(29,25,30,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(220,160,190,.14)', panelPad: '14px 18px' },

    // [hadasirori-v1]

    erocon: { name: 'Erocon', icon: '🔞', primary: '#e74c3c', bg: 'rgba(28, 24, 25, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px', border: '1px solid rgba(231, 76, 60, 0.2)', panelPad: '14px 18px' },

    hadasirori: { name: 'Hadasirori', icon: '🖼️', primary: '#b84d75', bg: 'rgba(30,24,28,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(220,150,175,.14)', panelPad: '14px 18px' },

    nijityeki: { name: 'Nijityeki', icon: '🎀', primary: '#e64980', bg: 'rgba(30,24,28,.94)', cardRadius:'10px', btnRadius:'7px', togglePos:'top:6px;left:6px;', toggleRadius:'4px', border: '1px solid rgba(230,73,128,.18)', panelPad: '14px 18px' },

    m4ex: { name: 'M4ex', icon: '🔞', primary: '#ed7936', bg: 'rgba(28, 26, 24, 0.94)', cardRadius: '10px', btnRadius: '7px', togglePos: 'top: 6px; left: 6px;', toggleRadius: '4px', border: '1px solid rgba(237, 121, 54, 0.2)', panelPad: '14px 18px' },

    islademuerta: { name: 'IslaDeMuerta', icon: '🏴‍☠️', primary: '#00838f', bg: 'rgba(20, 26, 30, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    joyreactor: { name: 'JoyReactor', icon: '☢️', primary: '#f39c12', bg: 'rgba(28, 28, 28, 0.94)', cardRadius: '12px', btnRadius: '8px', togglePos: 'top: 8px; left: 8px;', toggleRadius: '6px' },

    general: { name: hostname.replace(/^www\./, '').replace('xn--r8jwklh769h2mc880dk1o431a', '2次元画像').split('.')[0].toUpperCase(), icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`, primary: '#7C4DFF', bg: 'rgba(28, 28, 30, 0.94)', cardRadius: '18px', btnRadius: '12px', togglePos: 'top: 10px; left: 10px;', toggleRadius: '50%' }

  };

  THEMES.momon={...THEMES.general,name:'Momon-ga',primary:'#ea769d'};
  THEMES.artmug={...THEMES.general,name:'Artmug',primary:'#8b79f5'};
  if(site72)THEMES[siteKey]={...THEMES.general,name:site72.name};
  const currentTheme = THEMES[siteKey] || THEMES.general;

  // [uas-lifecycle-state-v1]
  function uasSetLifecycleState(key, stateName, meta = {}) {
    const cleanKey = String(key || '');
    if (!cleanKey) return;
    state.itemStates.set(cleanKey, { state: String(stateName || 'discovered'), timestamp: new Date().toISOString(), ...meta });
  }
  function uasRefreshLifecycleStates() {
    const now = new Date().toISOString();
    const set = (key, name, meta) => {
      const current = state.itemStates.get(key);
      if (current?.state === name && current.download === meta?.download) return;
      state.itemStates.set(key, { state:name, timestamp:now, ...meta });
    };
    for (const key of state.readyToDownload.keys()) set(key, 'selected');
    for (const key of state.ignoredKeys) set(key, 'ignored');
    for (const key of state.downloadedHistory) set(key, 'downloaded');
    for (const key of state.clearedNewKeys) if (!state.readyToDownload.has(key) && !state.downloadedHistory.has(key) && !state.ignoredKeys.has(key)) set(key, 'discovered-cleared');
    for (const [key, record] of state.downloadStates) if (record?.state) set(key, record.state, { download: record });
  }
  function uasLifecycleSummary() {
    uasRefreshLifecycleStates();
    const counts = {};
    for (const value of state.itemStates.values()) { const k = String(value?.state || 'unknown'); counts[k] = (counts[k] || 0) + 1; }
    return counts;
  }

  const state = {

    readyToDownload: new Map(),

    downloadedHistory: new Set(),

    ignoredKeys: new Set(),

    inProgressKeys: new Set(),

    isScrolling: false,

    scrollInterval: null,

    isMinimized: false,

    // [clear-new-button-v1] Элементы, убранные кнопкой «Очистить новые»,

    // не считаются новыми до ручного повторного выбора. Не являются ignored.

    clearedNewKeys: new Set(),
    itemStates: new Map(),
    downloadStates: new Map()

  };

  const konachanPostMap = new Map();

  const r34AppPostMap = new Map();

  let currentUrl = window.location.href;

  let scanDebounceTimer = null;

  let mediaMode = 'all';
  let gallery = null;
  let progress711={total:0,done:0,found:0,at:0};
  let progressTimer711;
  function track711(promise){
    const now=Date.now();
    if(progress711.page!==location.href||progress711.total===progress711.done&&now-progress711.at>1200){
      progress711={total:0,done:0,found:0,at:now,page:location.href};
    }
    const group=progress711;
    group.total++;
    function notify(){
      clearTimeout(progressTimer711);
      progressTimer711=setTimeout(()=>{
        gallery?.scanProgress();
        if(group.done===group.total)progressTimer711=setTimeout(()=>gallery?.scanProgress(),5100);
      },65);
    }
    notify();
    function finish(ok){
      if(group!==progress711)return;
      group.done++;group.at=Date.now();
      if(ok)group.found++;
      notify();
    }
    promise.then(finish,()=>finish(false));
  }
  let batchActive = false;
  let activeBatchKeys = [];
  const toggleCache = new WeakMap();
  const indexedScripts = new WeakMap();
  const temporarilyOff = new Map();
  let rangeAnchor = null;

  // Per-host options are deliberately separate from the queue and history.
  const prefsKey='uas_options6_'+hostname;
  const defaults6={quality:'best',maxHeight:0,workers:1,partMB:250,layout:'{site}/{folder}',naming:'{name}',sidecar:false,
    similarity:5,mirror:true,crop:false,visualHistory:false,hide:false,clean:true,minSide:0,include:'',exclude:'',idle:16,
    theme:'light',keys:'GSDA',hover:false,notifySuccess:true,notifyThumbs:true};
  let prefs={...defaults6};
  const mediaContext=new Map(),skipStats=new Map(),skipExamples=[],blocked=new Set();
  const postNumbers=new WeakMap();
  let postNumber=0;
  const postSelector='article,[data-post-id],[data-message-id],.post,.Post,.card-white,.Message,.timeline-item,figure';
  function rememberContext(el,key,original){
    const post=el.closest(postSelector.replace(',figure',''))||el.closest('figure');
    if(post&&!postNumbers.has(post))postNumbers.set(post,++postNumber);
    const group=post?postNumbers.get(post):null;
    const source=el.closest('a[href]')?.href;
    const alternatives=[];
    const video=el.matches('video')?el:null;
    const add=(raw,height,role)=>{
      if(!raw)return;
      try{
        const u=new URL(raw,location.href);
        if(!/^https?:$/.test(u.protocol)||u.username||u.password||alternatives.some(x=>x.url===u.href))return;
        alternatives.push({url:u.href,height:Number(height)||0,role});
      }catch{}
    };
    if(video){
      for(const child of video.querySelectorAll('source[src]')){
        if(!/\.(mp4|webm|mov|m4v)([?#]|$)/i.test(child.src))continue;
        add(child.src,child.height||parseInt(child.dataset.quality||child.getAttribute('label'))||
          child.src.match(/(?:x|\/)(\d{3,4})(?:p|\/|\.)/)?.[1],'video');
      }
    }else if(el.matches('img')){
      for(const part of (pictureSet(el)||el.dataset.srcset||el.srcset||'').split(/,\s+(?=\S)|,(?=https?:\/\/|\/)|(?<=[\d][wx]),(?=\S)/i)){
        const m=part.trim().match(/^(\S+)\s+([\d.]+)(w|x)$/);
        if(m)add(m[1],+m[2]*(m[3]==='x'?(el.width||1):1),'size');
      }
    }
    const explicit=[el.dataset.original,el.dataset.fileUrl,el.closest('[data-file-url]')?.dataset.fileUrl,
      source&&/\.(?:png|jpe?g|gif|webp|avif|mp4|webm)([?#]|$)/i.test(source)?source:''].filter(Boolean);
    let confirmed=explicit.some(x=>{try{return new URL(x,location.href).href===original;}catch{return false;}});
    if(isGelbooru&&isValidGelbooruOriginalUrl(original))confirmed=true;
    if(isTruyenHentai&&video&&truyenVideo701.test(original))confirmed=true;
    if(isMomon || (isRule34Us && (booruOriginalCache.get(source)===original||el.closest('.content_push')&&ruleUsFile.test(original))))confirmed=true;
    if(isRule34Gg&&ggMediaUrl(original)&&(el.closest('.media')?.dataset.downloadUrl===original||el.matches('#media')))confirmed=true;
    confirmed ||= /\/(?:originals|img-original|original)\/|[?&]name=orig(?:&|$)/i.test(original);
    const author=isTelegram?'':(post?.getAttribute('data-author')||post?.querySelector('[rel="author"],[itemprop="author"]')?.textContent||'').trim().slice(0,70);
    const tags=isTelegram?'':(post?.dataset.tags||post?.dataset.tagString||'').slice(0,500);
    mediaContext.set(key,{group,confirmed,author,tags,w:el.naturalWidth||el.videoWidth,h:el.naturalHeight||el.videoHeight,alternatives,el:new WeakRef(el),original,manual:alternatives.find(v=>v.url===mediaContext.get(key)?.manual?.url)});
  }
  // The initial src can be a 1px spacer. Its dimensions do not describe the deferred photo.
  const placeholder6=/^(?:about:blank|data:image\/)|\/(?:spinner|loading|placeholder|noimage|blank|spacer)(?:[-_]\d+x\d+)?\.(?:png|svg|gif|webp)(?:[?#]|$)/i;
  function deferredPhoto(el,shown){
    if(el.tagName!=='IMG'||(shown&&!placeholder6.test(shown)&&!(el.naturalWidth===1&&el.naturalHeight===1)))return '';
    for(const src of [el.dataset.original,el.dataset.fileUrl,el.dataset.src,el.dataset.lazySrc,
      el.dataset.heroGateSrc,el.dataset.largeFileUrl,el.dataset.image,bestSrcset(el.dataset.srcset||el.srcset)]){
      if(!src)continue;
      try{
        const u=new URL(src,location.href);
        if(/^https?:$/.test(u.protocol)&&!u.username&&!u.password&&u.href!==shown&&!placeholder6.test(u.href))return u.href;
      }catch{}
    }
    return '';
  }
  function skipReason(el){
    if(!el?.closest)return '';
    if(prefs.exclude&&el.closest(prefs.exclude))return 'Правило сайта';
    if(prefs.include&&!el.closest(prefs.include))return 'Вне области поиска';
    const shown=el.currentSrc||el.src||'';
    const deferred=deferredPhoto(el,shown);
    const minSide=prefs.minSide||(prefs.clean?(universal?96:2):0);
    if(!deferred&&minSide&&el.matches('img')&&el.naturalWidth&&Math.min(el.naturalWidth,el.naturalHeight)<minSide)return 'Мелкие изображения';
    if(!prefs.clean)return '';
    if(siteKey==='nijiimg'&&el.closest('.banner-slider'))return 'Баннеры';
    if(el.closest('[data-ad],[data-ad-data],[data-ad-slot],[data-promo-post-hash],[data-sponsored="true"],.advertisement,.sponsored-post,.adsbygoogle,a[rel~="sponsored"],[data-testid="ad"]'))return 'Реклама';
    if(el.closest('.emoji,.avatar,.sticker,.profile-avatar,.site-logo,[data-testid="avatar"],[role="navigation"]'))return 'Интерфейс';
    const addr=deferred||shown;
    if(/\/(?:avatars?|favicons?|stickers?|emoji|profile_images|ads)\/|\/(?:spinner|loading|placeholder|noimage|logo)\.(?:png|svg|gif)(?:[?#]|$)/i.test(addr))return 'Служебное изображение';

    return '';
  }
  function allowed(el,key){
    const reason=skipReason(el);
    if(reason){
      skipStats.set(reason,(skipStats.get(reason)||0)+1);
      if(skipExamples.length<60)skipExamples.push({reason,ref:new WeakRef(el)});
      if(key&&!state.inProgressKeys.has(key)){
        blocked.add(key);
        if(state.readyToDownload.delete(key)){persistQueue();updateUI();}
        const cached=toggleCache.get(el.parentElement?.tagName==='PICTURE'?el.parentElement:el);
        if(cached?.key===key)cached.button.remove();
        if(universal){
          const overlay=bskyOverlayEntries.get(key);
          if(overlay?.el===el){vkResize?.unobserve(el);overlay.btn.remove();bskyOverlayEntries.delete(key);}
        }
        gallery?.excludeAds(new Set([key]));
      }
      return false;
    }
    blocked.delete(key);return true;
  }
  function pictureSet(el){
    if(el.parentElement?.tagName!=='PICTURE')return '';
    for(const source of el.parentElement.querySelectorAll('source')){
      if(source.media&&!matchMedia(source.media).matches)continue;
      const src=source.dataset.srcset||source.srcset;
      if(src&&bestSrcset(src))return src;
    }
    return '';
  }
  function universalKey(u){
    const id=[];
    for(const [k,v] of u.searchParams){
      if(/^(?:id|img|image|file|media|photo|v|src|pid|image_id|file_id|photo_id|media_id|video_id|page|frame|path|filename)$/i.test(k))
        id.push(encodeURIComponent(k)+'='+encodeURIComponent(v));
    }
    return u.origin+u.pathname+(id.length?'|'+id.sort().join('|'):'');
  }
  const previousMedia=new WeakMap();
  function universalScan(){
    let changed=false;
    const found=new Set();
    const limit=+limitInput.value||0;
    for(const el of document.querySelectorAll('img,video,[style*="background-image"]')){
      if(el.closest('.art-saver-card-toggle,#pin-batch-downloader-host,#uas-diagnostics-overlay'))continue;
      const video=el.matches('video');
      const linked=el.closest('a[href]')?.href||'';
      const fileLink=/\.(?:jpe?g|png|avif|webp|gif|apng|mp4|webm|mov)(?:[?#]|$)/i.test(linked)?linked:'';
      const css=el.style.backgroundImage.match(/^url\(["']?([^"')]+)["']?\)$/)?.[1];
      const raw=video?([...el.querySelectorAll('source')].map(n=>n.src).concat(el.src,el.dataset.src).find(Art71.stream)||extractSrcCustom(el)):el.dataset.original||el.dataset.fileUrl||el.dataset.largeFileUrl||fileLink||
        bestSrcset(pictureSet(el)||el.dataset.srcset||el.srcset)||el.dataset.src||el.dataset.lazySrc||el.currentSrc||el.src||css;
      if(!raw)continue;
      let u;try{u=new URL(raw,location.href);}catch{continue;}
      if(!/^https?:$/.test(u.protocol)||u.username||u.password||(/\.(?:m3u8|mpd|html?)(?:[?#]|$)/i.test(u.href)&&!(video&&Art71.stream(u.href))))continue;
      const key=universalKey(u);
      const current=state.readyToDownload.get(key);
      const old=previousMedia.get(el);
      const upgrade=old&&old!==key&&state.readyToDownload.get(old)?.url===el.src&&
        !found.has(old)&&!state.inProgressKeys.has(old)&&bskyOverlayEntries.get(old)?.el===el;
      if(found.has(key)||(!upgrade&&!current&&limit>0&&state.readyToDownload.size>=limit)||!allowed(el,key))continue;
      if(upgrade){
        state.readyToDownload.delete(old);state.itemStates.delete(old);
        mediaContext.delete(old);changed=true;
      }
      previousMedia.set(el,key);
      found.add(key);
      const previewUrl=(video?el.poster:deferredPhoto(el,el.currentSrc||el.src)||el.currentSrc||el.src)||u.href;
      const context=mediaContext.get(key);
      const variant=video||el.parentElement?.tagName==='PICTURE'||el.srcset||el.dataset.srcset;
      if(variant||context?.original!==u.href||context.el.deref()!==el)rememberContext(el,key,u.href);
      if(!state.ignoredKeys.has(key)&&!state.clearedNewKeys.has(key)&&!state.inProgressKeys.has(key)&&!(historyCheckbox.checked&&state.downloadedHistory.has(key))&&
        (current?.url!==u.href||current.previewUrl!==previewUrl)){
        state.readyToDownload.set(key,{...current,url:u.href,previewUrl,isVideo:video||isVideoElement(el,u.href)});
        changed=true;
      }
      attachBlueskyCheckbox(el,key,u.href,previewUrl);
    }
    for(const [key,entry] of bskyOverlayEntries){
      if(found.has(key))continue;
      vkResize?.unobserve(entry.el);
      entry.btn.remove();bskyOverlayEntries.delete(key);
    }
    scheduleBskyOverlayPosition();
    if(!changed)return;
    gallery?.refreshResolved();
    persistQueue();updateUI();
  }
  function applyPrefs(){
    let css=document.getElementById('uas-hidden-controls');
    if(!css){css=document.createElement('style');css.id='uas-hidden-controls';document.head.append(css);}
    css.textContent=prefs.hide?'.art-saver-card-toggle{clip-path:inset(100%)!important;visibility:hidden!important;pointer-events:none!important;opacity:0!important}':'';
  }
  let resume7='',tgJob7=null;
  async function digestTelegram7(key){
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(key)));
    return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
  }
  async function telegramReceipt7(list){
    const id=resume7||crypto.randomUUID(),name='uas7_job_'+id;
    const prev=resume7?(await chrome.storage.local.get(name))[name]:null;
    const keys=new Map();
    for(const {key} of list)keys.set(key,await digestTelegram7(key));
    const record={id,host:hostname,site:siteKey,zip:false,created:prev?.created||Date.now(),state:'running',left:prev?.left||[...keys.values()],total:prev?.total||keys.size,failed:0};
    const save=()=>chrome.storage.local.set({[name]:{...record,updated:Date.now()}}).catch(()=>{});
    tgJob7={id,async saved(key){
      record.left=record.left.filter(k=>k!==keys.get(key));
      await save();
    },async finish(){record.state=record.left.length?'pending':'done';await save()}};
    await save();
  }
  function outputSettings(){
    const {workers,layout,naming,partMB,sidecar,quality,maxHeight}=prefs;
    return {workers,layout,naming,partMB,sidecar,quality,maxHeight,resume7};
  }
  function prepareItems(list){
    for(const item of list){
      const ctx=mediaContext.get(item.key)||{};
      const direct=ctx.alternatives||[];
      const current=ctx.el?.deref();
      if(current?.isConnected&&!isTelegram&&!isPoipiku&&item.url){
        try{
          const source=universal?(current.dataset.original||current.dataset.fileUrl||current.currentSrc||current.src):resolveOriginalUrl(extractSrcCustom(current),current);
          const fresh=new URL(source,location.href),previous=new URL(item.url);
          if(fresh.search&&fresh.origin===previous.origin&&fresh.pathname===previous.pathname&&fresh.href!==previous.href&&
            !fresh.username&&!fresh.password&&universalKey(fresh)===universalKey(previous)){
            item.url=item.sourceUrl=fresh.href;
            item.candidates=[{url:fresh.href,kind:'primary',priority:600},...(item.candidates||[])];
          }
        }catch{}
      }
      const variants=direct.filter(v=>item.isVideo?v.role==='video':v.role==='size').sort((a,b)=>a.height-b.height);
      const pick=prefs.quality==='strict'?null:(prefs.quality==='manual'&&ctx.manual)||(prefs.quality==='economy'?variants[0]:item.isVideo&&prefs.maxHeight?
        variants.filter(v=>v.height&&v.height<=prefs.maxHeight).at(-1)||variants[0]:item.isVideo&&variants.at(-1)?.height?variants.at(-1):null);
      item.animation=state.readyToDownload.get(item.key)?.animation;
      if((universal||isArtmug||isWykop||isTruyenHentai||isSotwe)&&prefs.quality==='best'&&!item.isVideo&&!item.isAudio&&!item.animation&&variants.length&&
        !/\.(gif|apng|webp)(?:$|[?#])/i.test(item.url)){
        item.variants7=variants.slice().reverse().filter(x=>x.url!==item.url&&x.url!==item.previewUrl).map(v=>v.url).slice(0,2);
      }
      const source=ctx.el?.deref()?.closest('a[href]')?.href;
      const publicPath=raw=>{try{const u=new URL(raw);return u.origin===location.origin&&!/\.(?:webp|avif|png|jpe?g|gif|mp4|webm|mpd|m3u8)$/i.test(u.pathname)&&!/telegram|vk\.com|vk\.ru/.test(u.hostname)?u.origin+u.pathname:''}catch{return ''}};
      item.output={author:ctx.author||'',tags:ctx.tags||'',group:ctx.group||item.publication711,confirmed:!!ctx.confirmed,
        page:siteOptions71.includeLink&&!isTelegram?publicPath(item.publication711)||publicPath(source)||publicPath(location.href):'',resolution:ctx.w&&ctx.h?ctx.w+'x'+ctx.h:''};
      if(site72?.engine==='da'){
        item.output.pinned=true;item.previewUrl='';item.candidates=[{url:item.url,kind:'primary',priority:600}];
      }
      if(pick?.url){
        item.url=item.sourceUrl=pick.url;
        item.candidates=[{url:pick.url,priority:500,kind:'primary'}];
        item.output.pinned=true;
        item.output.confirmed=!!ctx.confirmed&&pick.url===ctx.original;
      }
    }
  }


  function mediaType(item = {}) {
    if(item.animation)return 'gifs';
    if (item.isAudio || item.kind === 'audio') return 'audio';
    if (item.isVideo || item.kind === 'video' || /\.(?:webm|mov|mp4|m4v|ogv)(?:[?#]|$)/i.test(item.url)) return 'videos';
    if (/(?:\.gif(?:[?#]|$)|[?&]format=gif(?:&|$))/i.test(item.url) || /\.gif$/i.test(item.fileName)) return 'gifs';
    return 'photos';
  }

  function publicationOrder(entries) {
    if(!isMomon)return entries;
    return entries.slice().sort((a,b)=>parseInt(a[1].fileName,10)-parseInt(b[1].fileName,10));
  }
  function selectedEntries() {
    const entries = publicationOrder(Array.from(state.readyToDownload));
    return entries.filter(([key, item]) =>
      !state.inProgressKeys.has(key) && (mediaMode === 'all' || mediaType(item) === mediaMode));
  }

  function refreshToggles() {
    document.querySelectorAll('.art-saver-card-toggle').forEach(button => button._updateVisual?.());
  }

  function updateFilter(button, key, fallback) {
    const type = mediaType(state.readyToDownload.get(key) || temporarilyOff.get(key) || fallback);
    const filtered = mediaMode !== 'all' && mediaMode !== type;
    if (button.dataset.media !== type) button.dataset.media = type;
    if (button.dataset.filtered !== String(filtered)) {
      button.dataset.filtered = String(filtered);
      button.style.setProperty('visibility', filtered ? 'hidden' : 'visible', 'important');
      button.style.setProperty('pointer-events', filtered ? 'none' : 'auto', 'important');
    }
    return type;
  }

  function changeRange(event, button) {
    const prev = rangeAnchor;
    rangeAnchor = button;
    if (!event.shiftKey || !prev?.isConnected || prev === button) return false;
    const buttons = [...document.querySelectorAll('.art-saver-card-toggle')].filter(b =>
      b.dataset.filtered !== 'true' && !state.inProgressKeys.has(b.dataset.key));
    const a = buttons.indexOf(prev), b = buttons.indexOf(button);
    if (a < 0 || b < 0) return false;
    const enable = state.readyToDownload.has(prev.dataset.key);
    for (const el of buttons.slice(Math.min(a,b), Math.max(a,b)+1)) {
      const key = el.dataset.key;
      if (enable && !state.readyToDownload.has(key)) {
        const item = temporarilyOff.get(key) || el._uasItem;
        if (!item || (historyCheckbox.checked && state.downloadedHistory.has(key))) continue;
        state.ignoredKeys.delete(key);
        state.clearedNewKeys.delete(key);
        temporarilyOff.delete(key);
        state.readyToDownload.set(key, item);
      } else if (!enable && state.readyToDownload.has(key)) {
        temporarilyOff.set(key, state.readyToDownload.get(key));
        state.readyToDownload.delete(key);
        state.ignoredKeys.add(key);
      }
    }
    chrome.storage.local.set({ [`ignored_${siteKey}`]: [...state.ignoredKeys] }).catch(() => {});
    refreshToggles();
    persistQueue();
    updateUI();
    return true;
  }

  const ggSeen=new WeakMap(),ggPending=new Map(),ggJobs=[];
  let ggActive=0,ggPreparing=false;
  function ggMediaUrl(value){
    if(!value)return '';
    try{
      const u=new URL(value,'https://rule34.gg/');
      if(u.origin!=='https://cdn.rule34.gg'||u.username||u.password||
        !/^\/(?!base\/|profile\/|preview\/)[\w./-]+\.(?:jpe?g|png|gif|webp|avif|mp4|webm|mov)$/i.test(u.pathname))return '';
      u.hash='';
      return u.href;
    }catch{return '';}
  }
  function ggOriginal(html){
    const doc=new DOMParser().parseFromString(html,'text/html');
    for(const node of doc.querySelectorAll('video#media source[src], video#media[src], img#media[src], .media-container video source[src], .media-container img.media[src], meta[property="og:video"], meta[property="og:image"]')){
      const url=ggMediaUrl(node.getAttribute('src')||node.getAttribute('content'));
      if(url)return url;
    }
    return '';
  }
  function pumpGg(){
    while(ggActive<2&&ggJobs.length){
      const job=ggJobs.shift();ggActive++;
      job.fetch().catch(()=>{}).finally(()=>{
        ggPending.delete(job.key);job.finish(job.resolved);
        setTimeout(()=>{ggActive--;pumpGg();},200);
      });
    }
  }
  function scanRule34GgCards(){
    for(const card of document.querySelectorAll('.media')){
      const link=card.querySelector('a[href*="/post?id="]'),img=card.querySelector('img');
      if(!link||!img)continue;
      const id=new URL(link.href).searchParams.get('id'),raw=extractSrcCustom(img);
      if(!/^\d+$/.test(id)||!raw||ggSeen.get(card)===id+'|'+raw)continue;
      const key=getImageKey(raw);
      if(!state.readyToDownload.has(key)||ggPending.has(key))continue;
      ggSeen.set(card,id+'|'+raw);
      const job={key};
      job.done=new Promise(resolve=>{job.finish=resolve;});
      job.fetch=async()=>{
        if(!state.readyToDownload.has(key)||!isContextValid())return;
        const response=await fetch('/post?id='+id,{credentials:'same-origin',signal:AbortSignal.timeout(10000)});
        if(!response.ok)return;
        const exact=ggOriginal(await response.text());
        const current=state.readyToDownload.get(key)||temporarilyOff.get(key);
        if(!exact||!current||current.previewUrl!==raw||!isContextValid())return;
        const video=isVideoElement(null,exact);
        job.resolved=true;
        Object.assign(current,{url:exact,sourceUrl:exact,isVideo:video,kind:video?'video':'image'});
        if(img.isConnected&&ggSeen.get(card)===id+'|'+raw&&extractSrcCustom(img)===raw){
          card.dataset.downloadUrl=exact;
          card.dataset.uasPreview=raw;
          attachCheckbox(img,key,exact,raw);
        }
        persistQueue();updateUI();gallery?.refreshResolved();
      };
      ggJobs.push(job);ggPending.set(key,job);track711(job.done);
    }
    pumpGg();
  }
  async function readyGgSelection(selection){
    if(ggPreparing)return [];
    const keys=new Set(selection.map(([key])=>key));
    const waiting=[...keys].map(key=>ggPending.get(key)?.done).filter(Boolean);
    if(!waiting.length)return selection;
    ggPreparing=true;
    try{
      ggJobs.sort((a,b)=>Number(keys.has(b.key))-Number(keys.has(a.key)));
      info.textContent=(uasLanguage==='ru'?'Проверка публикаций · ':'Checking posts · ')+waiting.length;
      await Promise.all(waiting);
      return isContextValid()?selection.filter(([key])=>state.readyToDownload.has(key)).map(([key])=>[key,state.readyToDownload.get(key)]):[];
    }finally{ggPreparing=false;updateUI();}
  }


    function getCleanFolderName() {
    if (momonId) {
      const title = document.querySelector('meta[property="og:title"]')?.content || document.title || document.querySelector('h1')?.textContent || '';
      const clean = title.split(/\s+[|｜–—]\s+/)[0].replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim().slice(0,90).replace(/[. ]+$/,'');
      return clean || momonId;
    }
    if (isArtmug) {
      const uid=new URLSearchParams(location.search).get('uid');
      return /^\d+$/.test(uid)?'Artmug_'+uid:'Artmug';
    }

    // [telegram-common-folder-v1]

    if (isTelegram) {

      const candidates = [

        document.querySelector('#column-center header [class*="peer-title"]'),

        document.querySelector('#column-center header [class*="title"]'),

        document.querySelector('#column-center [class*="chat-info"] [class*="peer-title"]'),

        document.querySelector('#column-center [class*="chat-info"] [dir="auto"]'),

        document.querySelector('#RightColumn header [dir="auto"]'),

      ];

      let chatTitle = candidates.map(el => el?.textContent?.trim()).find(Boolean) || '';

      if (!chatTitle || /^Telegram$/i.test(chatTitle)) {

        chatTitle = (document.title || '').replace(/\s*[-|]\s*Telegram.*$/i, '').trim() || 'Chat';

      }

      return `Telegram_${chatTitle}`.replace(/[\/:*?"<>|]/g, '_').replace(/\s+/g, ' ').trim().substring(0, 50) || 'Telegram';

    }

    let title = '';

    // [bsky-v1] Понятные подпапки для профиля / поста / поиска.

    if (isBluesky) {

      const path = window.location.pathname.replace(/^\/+|\/+$/g, '');

      const postMatch = path.match(/^profile\/([^/]+)\/post\/([^/]+)/i);

      const profileMatch = path.match(/^profile\/([^/]+)/i);

      const searchQ = new URLSearchParams(window.location.search).get('q') || '';

      if (postMatch) title = `Post_${postMatch[2]}`;

      else if (profileMatch) title = `User_${decodeURIComponent(profileMatch[1])}`;

      else if (searchQ) title = `Search_${searchQ}`;

      else title = 'Feed';

    }

    // [poipiku-support-v2] folder
    if (isPoipiku) {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
      const parts = path.split('/').filter(Boolean);
      const accountId = parts[0] || '';
      const contentId = (parts[1] || '').replace(/\.html$/i, '');
      const tagQ = new URLSearchParams(window.location.search).get('KWD') || '';
      if (accountId && contentId && /^\d+$/.test(contentId)) title = `Post_${contentId}`;
      else if (accountId && /^\d+$/.test(accountId)) title = `User_${accountId}`;
      else if (tagQ) title = `Tag_${tagQ}`;
      else title = 'Feed';
    }

    if (isEHentai) {
      const galleryTitle =
        document.querySelector('#gn')?.textContent?.trim() ||
        document.title?.replace(/\s*[-|]\s*E-Hentai.*$/i, '').trim() ||
        'Gallery';
      const g = window.location.pathname.match(/^\/g\/(\d+)\//i);
      const s = window.location.pathname.match(/^\/s\/[a-f0-9]+\/(\d+)-(\d+)/i);
      title = g
        ? `Gallery_${g[1]}_${galleryTitle}`
        : (s ? `Page_${s[1]}_${s[2]}` : galleryTitle);
    }

    if (isYandere) {

      const urlParams = new URLSearchParams(window.location.search);

      const tags = urlParams.get('tags');

      const postMatch = window.location.pathname.match(/\/post\/show\/(\d+)/i);

      title = postMatch ? `post_${postMatch[1]}` : (tags ? `tags_${tags}` : 'Gallery');

    } else if (isIslaDeMuerta) {

      const searchParam = new URLSearchParams(window.location.search).get('search');

      const tagParam = new URLSearchParams(window.location.search).get('name');

      const postMatch = window.location.pathname.match(/\/post\/(\d+)/i);

      const userMatch = window.location.pathname.match(/\/user\/([^-/]+)/i);

      const communityMatch = window.location.pathname.match(/\/community\/([^-/]+)/i) || (new URLSearchParams(location.search).get('community') ? [null,new URLSearchParams(location.search).get('community')] : null);

      if (postMatch) {

        const postH4 = document.querySelector('.card-white h4, h1')?.textContent?.trim()?.replace(/\s+/g, ' ');

        title = postH4 ? `Post_${postMatch[1]}_${postH4}` : `Post_${postMatch[1]}`;

      } else if (searchParam) {

        title = `Search_${searchParam}`;

      } else if (tagParam) {

        title = `Tag_${tagParam}`;

      } else if (userMatch) {

        title = `User_${userMatch[1]}`;

      } else if (communityMatch) {

        title = `Community_${communityMatch[1]}`;

      } else {

        const h1 = document.querySelector('h1')?.textContent?.trim();

        title = h1 ? h1 : 'Feed';

      }

    } else if (isErocon) {

      const isArticlePage = /^\/archives\//i.test(window.location.pathname);

      title = isArticlePage

        ? (document.querySelector('h1.article-title, .article-title, h1')?.textContent?.trim() || document.title || 'Article')

        : 'Feed';

    } else if (isNijityeki) {

      const isArticlePage = /^\/archives\//i.test(window.location.pathname);

      title = isArticlePage

        ? (document.querySelector('h2.article-title, .article-title, h1')?.textContent?.trim() || document.title || 'Article')

        : 'Feed';

    } else if (isHadasirori) {

      const isArticlePage = /^\/archives\//i.test(window.location.pathname);

      title = isArticlePage

        ? (document.querySelector('h2.article-title.entry-title, h2.article-title, .article-title')?.textContent?.trim() || document.title || 'Article')

        : 'Feed';

    } else if (isNijiero) title = document.querySelector('.entry-title, .entry-card-title, h1')?.textContent?.trim() || document.title || 'Gallery';

    else if (isMoeero) title = document.querySelector('.c-postTitle__ttl, .entry-title, h1')?.textContent?.trim() || document.title || 'Article';

    else if (isEroAnigif) title = document.querySelector('.entry-title, h1')?.textContent?.trim() || document.title || 'Article';

    else if (isHentaiWitch) title = document.querySelector('.entry-title, h1')?.textContent?.trim() || document.title || 'Gallery';

    else if (isFemmeDoll) title = document.querySelector('.c-postTitle__ttl, .entry-title, h1')?.textContent?.trim() || document.title || 'Gallery';

    else if (isR34App) {

      const urlParams = new URLSearchParams(window.location.search);

      const tags = urlParams.get('tags');

      title = tags ? `tags_${tags}` : (window.location.pathname.match(/\/posts\/[^/]+\/([^/]+)/)?.[1] ? `tag_${window.location.pathname.match(/\/posts\/[^/]+\/([^/]+)/)[1]}` : 'Feed');

    } else if (isRule34Gg) {

      const urlParams = new URLSearchParams(window.location.search);

      const tags = urlParams.get('tags');

      title = tags ? `tags_${tags}` : 'Gallery';

    } else if (isFevian) {

      const activeCategory = document.querySelector('nav .menu-cat.current')?.innerText?.trim();

      title = activeCategory ? `Category_${activeCategory}` : 'Feed';

    } else if (isVanlett) {

      const urlParams = new URLSearchParams(window.location.search);

      const q = urlParams.get('q');

      const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');

      title = q ? `Search_${q}` : (pathname && !pathname.includes('/') ? `User_${pathname}` : 'Feed');

    } else if (isKurocore) {

      const urlParams = new URLSearchParams(window.location.search);

      const q = urlParams.get('q');

      const mode = urlParams.get('mode') || document.querySelector('select[name="mode"]')?.value;

      const date = urlParams.get('date') || document.querySelector('input[name="date"]')?.value;

      const path = window.location.pathname;

      if (path.includes('/illust/')) title = `illust_${path.split('/illust/')[1].split('/')[0]}`;

      else if (path.includes('/ranking')) title = `ranking_${mode || 'daily'}${date ? `_${date}` : ''}`;

      else if (q) title = `tag_${q}`;

      else title = 'Gallery';

    } else if (isPixAI) {

      const path = window.location.pathname.replace(/^[/]+|[/]+$/g, '');

      title = (path.startsWith('post/') || path.startsWith('artwork/')) ? `post_${path.split('/')[1] || ''}` : (new URLSearchParams(window.location.search).get('q') ? `search_${new URLSearchParams(window.location.search).get('q')}` : 'Gallery');

    } else if (isAIBooru) {

      const tags = new URLSearchParams(window.location.search).get('tags');

      const postMatch = window.location.pathname.match(/[/]posts[/]([0-9]+)/i);

      title = postMatch ? `post_${postMatch[1]}` : (tags ? `tags_${tags}` : 'Gallery');

    } else if (isWarosu) {

      const board = (window.location.pathname.match(/^\/([^/]+)\//) || [])[1] || 'board';

      const thread = (window.location.pathname.match(/\/thread\/([0-9]+)/) || [])[1];

      title = thread ? `Thread_${board}_${thread}` : `Gallery_${board}`;

    } else if (isCool18) {

      title = document.querySelector('.main-title, h1.main-title')?.textContent?.trim() || document.title || 'Thread';

    } else if (isPlurk) {

      const pid = window.location.pathname.match(/\/p\/([a-z0-9]+)/i)?.[1];

      const user = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];

      title = pid ? `Plurk_${pid}` : (user && user !== 'm' && user !== 'portal' ? `User_${user}` : 'Timeline');

    } else if (isPttWeb) {

      const board = (window.location.pathname.match(/^\/bbs\/([^/]+)/i) || [])[1] || 'board';

      const thread = (window.location.pathname.match(/\/M\.([^/]+)$/i) || [])[1] || 'thread';

      title = `${board}_${thread}`;

    } else if (isWykop) {
      title = location.pathname.match(/^\/tag\/([\w-]+)/i)?.[1]||'Gallery';

    } else if (isDoujinHibiki) {

      title = document.querySelector('h1.kobetsuP_textBox')?.textContent?.trim() || 'Article';

    } else if (isNijifan) {

      title = document.querySelector('.sc7-hero-title-area h1, h1.entry-title, h1')?.textContent?.trim() || 'Article';

    } else if (isDonmai) {

      const tags = new URLSearchParams(window.location.search).get('tags') || document.querySelector('input[name="tags"]')?.value?.trim();

      title = tags ? `tags_${tags}` : (window.location.pathname.match(/\/posts\/(\d+)/)?.[1] ? `post_${window.location.pathname.match(/\/posts\/(\d+)/)[1]}` : 'Feed');

    } else if (isBooruIo) {

      const qMatch = window.location.pathname.match(/\/q\/([^/]+)/);

      const pMatch = window.location.pathname.match(/\/p\/([^/]+)/);

      title = qMatch ? decodeURIComponent(qMatch[1]).replace(/%23/g, '_').replace(/#/g, '_') : (pMatch ? `post_${pMatch[1]}` : (document.querySelector('input[placeholder*="Search"]')?.value?.trim() ? `search_${document.querySelector('input[placeholder*="Search"]').value.trim()}` : 'Home'));

    } else if (isSafebooru || isBooru) {

      const urlParams = new URLSearchParams(window.location.search);

      const currentTags = (urlParams.get('tags') && urlParams.get('tags') !== 'all') ? urlParams.get('tags') : document.querySelector('input[name="tags"]')?.value?.trim();

      title = currentTags ? `tags_${currentTags}` : (urlParams.get('id') ? `post_${urlParams.get('id')}` : 'Gallery');

    } else if (isJoyReactor) {

      const postId = (window.location.pathname.match(/\/post\/([0-9]+)/) || [])[1];

      title = postId ? `Post_${postId}` : 'Feed';

    }

    if (isTruyenHentai) {

      if (document.body?.id === 'page-common_blog_read' || document.body?.classList.contains('site_common_blog_read') || /\/(?:shorts|blog|spotlight)\//.test(window.location.pathname)) {

        const h1 = document.querySelector('.blog-title h1, h1')?.textContent?.replace(/🔥/g, '').replace(/\[\d+\s*hentai\s*pics\]/i, '').trim();

        const slug = window.location.pathname.match(/\/(?:shorts|blog)\/([^/]+)/)?.[1] || '';

        title = h1 ? `Shorts_${h1}` : (slug ? `Shorts_${slug}` : 'Shorts');

      } else if (document.body?.id === 'page-media' || document.body?.classList?.contains('site_media') || window.location.pathname.includes('-porn/')) {

        const titleEl = document.querySelector('.main-media-title');

        const h1 = titleEl?.getAttribute('data-full-title') || titleEl?.textContent?.trim() || document.querySelector('h1')?.textContent?.trim();

        const cat = document.querySelector('.media-tags-wrapper__category a')?.textContent?.trim();

        title = h1 ? (cat ? `${cat}_${h1}` : h1) : 'Post';

      } else if (window.location.pathname.includes('/xxx-category/')) {

        const cat = window.location.pathname.match(/\/xxx-category\/([^/]+)/)?.[1] || '';

        title = `Category_${cat}`;

      } else if (window.location.pathname.includes('/collections/')) {

        const col = window.location.pathname.match(/\/collections\/([^/]+)/)?.[1] || '';

        title = `Collection_${col}`;

      } else {

        const searchQ = new URLSearchParams(window.location.search).get('search_term_string') || new URLSearchParams(window.location.search).get('q');

        title = searchQ ? `Search_${searchQ}` : (window.selected_category && window.selected_category !== 'all' ? `Category_${window.selected_category}` : 'Feed');

      }

    }

    if (isSotwe) {

      const path = window.location.pathname.replace(/^\/+|\/+$/g, '');

      const searchMatch = window.location.pathname.match(/\/search\/(.+)/i);

      const hashtagMatch = window.location.pathname.match(/\/hashtag\/(.+)/i);

      const tweetMatch = window.location.pathname.match(/\/tweet\/([0-9]+)/i);

      if (hashtagMatch) {

        title = `hashtag_${decodeURIComponent(hashtagMatch[1]).replace(/^#/, '')}`;

      } else if (searchMatch) {

        title = `search_${decodeURIComponent(searchMatch[1]).replace(/^#/, 'hash_')}`;

      } else if (tweetMatch) {

        title = `tweet_${tweetMatch[1]}`;

      } else if (path && !['search', 'about', 'privacy-policy', 'terms-of-service', 'pricing', 'login', 'signup'].includes(path.toLowerCase())) {

        const username = path.split('/')[0];

        title = `user_${username}`;

      } else {

        title = document.querySelector('h1')?.textContent?.trim() || document.title || 'Feed';

      }

    }

    if (isRule34Us) {

      const params = new URLSearchParams(window.location.search);

      const q = params.get('q');

      const id = params.get('id');

      title = q ? `q_${q}` : (id ? `post_${id}` : 'Gallery');

    }

    if (isReddit) {

      const subMatch = window.location.pathname.match(/\/(r|user|u)\/([^/]+)/i);

      if (subMatch) title = `${subMatch[1]}_${subMatch[2]}`;

    } else if (isPixiv) {

      const userMatch = window.location.pathname.match(/\/users\/(\d+)/);

      const tagMatch = window.location.pathname.match(/\/tags\/([^/]+)/);

      if (userMatch) title = `User_${userMatch[1]}`;

      else if (tagMatch) title = `Tag_${decodeURIComponent(tagMatch[1])}`;

      else if (window.location.pathname.includes('/artworks/')) title = `Artwork_${window.location.pathname.split('/artworks/')[1].split('/')[0]}`;

    } else if (isVk) {

      const wallMatch = window.location.pathname.match(/\/(wall[-0-9_]+|public\d+|club\d+|id\d+|[a-zA-Z0-9_.]+)/);

      if (wallMatch && wallMatch[1] && wallMatch[1] !== 'feed' && wallMatch[1] !== 'im') title = wallMatch[1];

    }

    if (isWallhaven) {
      const id = wallhavenIdFromUrl(window.location.pathname);
      const q = new URLSearchParams(window.location.search).get('q') || '';
      if (id) title = `Wallpaper_${id}`;
      else if (q) title = `Search_${q}`;
      else title = 'Gallery';
    }

    if (!title) title = document.querySelector('h1')?.innerText?.trim() || document.title;

    title = title.replace(/pikaba monster|pikaba\.monster|isla-de-muerta\.com|isla-de-muerta|gollum\.space|palanq\.win|Rule 34 App|rule34\.gg|フェビアンテナ|\|\s*vanlett|vanlett|\|\s*KURO|KURO|\|\s*booru\.io|booru\.io|\|\s*Donmai|Donmai|\|\s*Pinterest|Pinterest|-\s*pixiv|pixiv|ВКонтакте|\|\s*えろまじょさん|\|\s*ファムドール|\|\s*にじえろアーカイブ|\|\s*Sotwe|Sotwe|\|\s*Truyen-Hentai\.com|Truyen-Hentai\.com/gi, '').trim();

    return `${currentTheme.name}_${title || 'Gallery'}`.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, ' ').trim().substring(0, 50) || 'General';

  }

  function getImageKey(url) {

    if (!url) return '';

    const clean = url.split('?')[0].split('#')[0];

    // [telegram-common-key-v1]

    if (isTelegram) {

      let h = 2166136261;

      const seed = `telegram:${clean}`;

      for (let i = 0; i < seed.length; i++) {

        h ^= seed.charCodeAt(i);

        h = Math.imul(h, 16777619);

      }

      return `tg_${(h >>> 0).toString(16)}`;

    }

    if (isWallhaven) {
      const m = clean.match(/(?:\/(?:w|wallpaper)\/)([A-Za-z0-9]+)/i)
        || clean.match(/wallhaven-([A-Za-z0-9]+)\.(?:jpe?g|png|gif|webp|avif)$/i);
      if (m) return `wh_${m[1]}`;
    }

    // [bsky-v1] CID является стабильным идентификатором медиа Bluesky.

    if (isBluesky) {

      const m = clean.match(/\/img\/(?:feed_fullsize|feed_thumbnail|feed_small)\/plain\/did:[^/]+\/([^/@?#]+)(?:@[^/?#]+)?$/i);

      if (m) return `bsky_${m[1]}`;

    }

    if (isEHentai) {
      const ehPage = clean.match(/\/s\/[a-f0-9]{8,12}\/(\d+)-(\d+)(?:\/\d+)?$/i);
      if (ehPage) return `eh_${ehPage[1]}_${ehPage[2]}`;

      const ehFull = clean.match(/\/fullimg\/(\d+)\/(\d+)\/[^/]+\/([^/?#]+)$/i);
      if (ehFull) return `eh_${ehFull[1]}_${ehFull[2]}`;
    }

    // [poipiku-support-v2] stable key
    if (isPoipiku) {
      const m = clean.match(/\/(\d{9})\/([^/]+?)(?:_\d{2,4}\.jpg)?$/i);
      if (m) return `poipiku_${m[1]}_${m[2]}`;
    }

    if (isZerochan) {

      const m = clean.match(/(?:full\.)?(\d{5,9})\.(?:jpe?g|png|webp|avif|gif)$/i) || clean.match(/\/(\d{5,9})(?:[?#]|$)/);

      if (m) return `zc_${m[1]}`;

    }

    if (isYandere) {

      const mMd5 = clean.match(/([a-f0-9]{32})/i);

      if (mMd5) return `yd_${mMd5[1]}`;

    }

    if (isIslaDeMuerta) {

      const filename = clean.split('/').pop() || '';

      return filename.replace(/\.[a-z0-9]+$/i, '').replace(/_(?:lg|s|fb)$/i, '');

    }

    if (isErocon || isHadasirori || isNijityeki) {

      const m = clean.match(/\/imgs\/[0-9a-f]\/[0-9a-f]\/([^?#]+)\.(?:jpe?g|png|gif|webp)$/i);

      if (m) return m[1].replace(/-(?:s|m|l)$/i, '');

    }

    if(isVanlett){
      const id=clean.match(/video\.twimg\.com\/(?:amplify_video|ext_tw_video|tweet_video)\/([\w-]+)/i);
      if(id)return 'tw_vid_'+id[1];
    }
    if (isSotwe || url.includes('video.twimg.com')) {

      if (url.includes('pbs.twimg.com/media/')) {

        const m = clean.match(/\/media\/([a-zA-Z0-9_-]+)/);

        if (m) return m[1].replace(/\.[a-z0-9]+$/i, '');

      }

      const vidMatch = clean.match(/(?:amplify_video|ext_tw_video)\/(\d+)/i);

      const fileMatch = clean.match(/\/([a-zA-Z0-9_-]+)\.(?:mp4|webm)$/i);

      if (vidMatch && fileMatch) return `tw_vid_${vidMatch[1]}_${fileMatch[1]}`;

      if (vidMatch) return `tw_vid_${vidMatch[1]}`;

      if (fileMatch) return `tw_vid_${fileMatch[1]}`;

    }

    if (url.includes('pbs.twimg.com/media/')) {

      const m = clean.match(/\/media\/([a-zA-Z0-9_-]+)/);

      if (m) return m[1];

    }

    if (isTruyenHentai) {

      const cleanName = clean.split('/').pop() || '';

      return cleanName.replace(/\.[a-z0-9]+$/i, '');

    }

    if (isScrolller) {

      const name = clean.split('/').pop() || '';

      return name

        .replace(/\.[a-z0-9]+$/i, '')

        .replace(/-\d+x\d+$/i, '')

        .replace(/^(?:video_|preview_|thumb_)/i, '');

    }

    if (isWarosu) {

      const filename = clean.split('/').pop() || '';

      return filename.replace(/\.[a-z0-9]+$/i, '').replace(/s$/i, '');

    }

    if (isNijiero || isMoeero || isEroAnigif || isHentaiWitch || isFemmeDoll) {

      const base = clean.split('/').pop() || '';

      const k = base.match(/^(.+?)(?:-\d+x\d+|-scaled|-thumbnail)?(?:\.(?:jpe?g|png|gif))?(?:\.(?:jpe?g|png|gif|webp))$/i);

      if (k) return k[1];

    }

    if (isKimootoko || isIchinuke || isErokan || isVanillaRock || isComichara || isHentaiAnimeAI || isKyaraBetsuNijiero || isEromanIDC) {

      const m = clean.match(/\/([^/]+?)(?:\.jpg\.webp|\.jpeg\.webp|\.png\.webp|\.gif\.webp|\.webp|\.jpe?g|\.png|\.gif)$/i);

      if (m) return m[1].replace(/-(?:\d+x\d+|scaled|thumbnail)$/i, '');

    }

    if (isPttWeb) {

      const m = clean.match(/\/([A-Za-z0-9_-]+)\.(?:jpe?g|png|gif|webp)$/i);

      if (m) return m[1];

    }

    if (isWykop) {

      const m = clean.match(/\/cdn\/[^/]+\/([^/,?]+)(?:,|\.)/i);

      if (m) return m[1];

    }

    if (isDoujinHibiki || isNijifan) {

      const m = clean.match(/\/([^/]+)\.(?:jpe?g|png|gif|webp)$/i);

      if (m) return m[1].replace(/-(?:\d+x\d+|thumbnail|scaled)$/i, '');

    }

    if (isJoyReactor || isCool18 || isPlurk) {

      const name = clean.split('/').pop() || '';

      return name.replace(/\.[a-z0-9]+$/i, '').replace(/^(?:mx_|s_|m_|u_|thumb_|\d+x\d+_|\d+_)/i, '');

    }

    if (isMoeimg) {

      const m = clean.match(/\/archives\d+\/\d+\/([^/]+)\.(?:jpe?g|png|gif|webp)$/i);

      if (m) return m[1];

    }

    if (isSituero || isLoveLiveForever || isNukigazo) {

      const m = clean.match(/\/([^/]+)\.(?:jpe?g|png|gif|webp)(?:\.webp)?$/i);

      if (m) return m[1].replace(/-(?:\d+x\d+|thumbnail|scaled)$/i, '');

    }

    const booruIoMatch = clean.match(/\/data\/([a-zA-Z0-9_-]+)(?:\/|$)/);

    if (booruIoMatch) return booruIoMatch[1];

    const hashMatch = clean.match(/(?:^|\/|_|-)([a-f0-9]{32,40})(?:\.[a-z0-9]+)?$/i);

    if (hashMatch) return hashMatch[1];

    const parts = clean.split('/').filter(Boolean);

    if (parts.length >= 2) {

      const last = parts[parts.length - 1];

      const prev = parts[parts.length - 2];

      if (/^(?:tr\.)?(?:300x|1000x|preview|thumb|thumbnail|sample|original|image|orig)\.[a-z0-9]+$/i.test(last) || /^(?:original|full|large|sample|image)$/i.test(last)) {

        return `${prev}_${last}`;

      }

    }

    return parts.pop() || '';

  }

  const ruleUsFile=/^https:\/\/img\d+\.rule34\.us\/images\/[^?#]+\.(?:png|jpe?g|webp|gif|mp4|webm|mov)(?:[?#]|$)/i;
  const ruleUsThumb=/^https:\/\/img\d+\.rule34\.us\/thumbnails\/[^?#]+\.(?:png|jpe?g|webp|gif)(?:[?#]|$)/i;
  function ruleUsOriginal(doc) {
    for (const el of doc.querySelectorAll('.content_push video, video#image, .tag-list-left a[href*="/images/"], .content_push a[href], .content_push img')){
      const direct = directVideo701(el,ruleUsFile)||mediaAddress(el.getAttribute('href'),ruleUsFile);
      if(direct)return direct;
    }
    return '';
  }
  let rulePauseUntil=0;
  async function fetchRuleUsPost(url) {
    if (Date.now()<rulePauseUntil || !isContextValid())return null;
    const post=new URL(url);
    if(post.origin!==location.origin || post.pathname!=='/index.php'||post.searchParams.get('r')!=='posts/view'||!/^\d+$/.test(post.searchParams.get('id')))return null;
    const res=await fetch(post.href,{signal:AbortSignal.timeout(8500),credentials:'same-origin',redirect:'error'});
    if([403,429,503].includes(res.status))rulePauseUntil=Date.now()+60000;
    if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))return null;
    const doc=new DOMParser().parseFromString(await res.text(),'text/html');
    return ruleUsOriginal(doc);
  }
  const ruleCards=new WeakMap();
  const ruleVisible = isRule34Us && new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target, card=ruleCards.get(el);
      ruleVisible.unobserve(el);
      if(!card||!el.isConnected)continue;
      const {post,key}=card;
      resolveBooruPostCached(post).then(exact=>{
        if(!exact||!isContextValid()||!el.isConnected||el.closest('a')?.href!==post||state.inProgressKeys.has(key))return;
        // Only trust a matching file, even if an unrelated link was present on the page.
        if(getImageKey(exact)!==key)return;
        const item=state.readyToDownload.get(key)||temporarilyOff.get(key);
        if(!item)return;
        const isVideo=/\.(?:mp4|webm|mov)(?:[?#]|$)/i.test(exact);
        Object.assign(item,{url:exact,sourceUrl:exact,isVideo,kind:isVideo?'video':'image'});
        rememberContext(el,key,exact);
        const ctx=mediaContext.get(key);
        if(ctx)ctx.confirmed=true;
        const toggle=el.closest('.thumbail-container,.thumbnail-container')?.querySelector('.art-saver-card-toggle[data-key="'+CSS.escape(key)+'"]');
        if(toggle){toggle._uasItem=item;toggle.dataset.isVideo=String(isVideo);toggle._updateVisual?.();}
        persistQueue();gallery?.refreshResolved();updateUI();
      });
    }
  },{rootMargin:'200px'});
  function scanRuleUs(limit,useHistory) {
    let changed=false;
    const single=new URLSearchParams(location.search).get('r')==='posts/view';
    const exact=single?ruleUsOriginal(document):'';
    const nodes=single?[document.querySelector('.content_push video, video#image')||document.querySelector('.content_push img')]:
      document.querySelectorAll('.thumbail-container a img,.thumbnail-container a img,.content_push img,.content_push video, video#image');
    for(const el of nodes){
      if(!el)continue;
      const raw=el.dataset.src||el.currentSrc||el.src||'';
      const original=exact||resolveOriginalUrl(raw||directVideo701(el,ruleUsFile),el);
      if(!original)continue;
      const key=getImageKey(original);
      if(!key)continue;
      const prev=state.readyToDownload.get(key);
      if(!prev&&limit>0&&state.readyToDownload.size>=limit)continue;
      const isVideo=/\.(?:mp4|webm|mov)(?:[?#]|$)/i.test(original);
      const previewUrl=el.tagName==='VIDEO'?el.poster||'':raw;
      const post=el.closest('a')?.href;
      const cached=post&&booruOriginalCache.get(post);
      const known=cached&&getImageKey(cached)===key?cached:'';
      if(attachCheckbox(el,key,known||original,previewUrl)===false)continue;
      if(state.inProgressKeys.has(key)||state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||(useHistory&&state.downloadedHistory.has(key)))continue;
      if(!prev||(exact&&prev.url!==exact)){
        state.readyToDownload.set(key,{url:original,previewUrl,sourceUrl:original,isVideo,kind:isVideo?'video':'image'});
        changed=true;
      }
      if(post&&!single&&ruleUsThumb.test(raw)&&ruleCards.get(el)?.post!==post){
        ruleCards.set(el,{post,key});
        ruleVisible.observe(el);
      }
    }
    if(changed){persistQueue();updateUI();}
    if(limit>0&&state.readyToDownload.size>=limit&&state.isScrolling)stopAutoScroll();
  }
  function cacheR34AppPosts() {

    if (!isR34App) return;

    try {

      document.querySelectorAll('script[type="application/ld+json"]').forEach(s => {

        const text = s.textContent;

        if (indexedScripts.get(s) === text) return;
        indexedScripts.set(s,text);
        if (text && text.includes('contentUrl')) {

          const parsed = JSON.parse(text);

          const graph = parsed['@graph'] || (Array.isArray(parsed) ? parsed : [parsed]);

          for (const item of graph) {

            if (item && item.contentUrl) {

              const key = getImageKey(item.contentUrl);

              if (key) r34AppPostMap.set(key, item.contentUrl);

            }

          }

        }

      });

    } catch (e) {}

  }

  function normalizeGelbooruOriginalUrl(value) {

    if (!value) return null;

    try {

      const u = new URL(value, window.location.href);

      u.protocol = 'https:';

      u.hash = '';

      u.search = '';

      if (!/^img\d+\.gelbooru\.com$/i.test(u.hostname)) return null;

      const path = u.pathname;

      if (/\/thumbnails\//i.test(path)) {

        u.pathname = path.replace(/\/thumbnails\//i, '/images/').replace(/\/thumbnail_/i, '/');

      } else if (/\/samples\//i.test(path)) {

        u.pathname = path.replace(/\/samples\//i, '/images/').replace(/\/sample_/i, '/');

      }

      if (

        !/\/(?:images|videos|video|media)\//i.test(u.pathname) &&

        !/\.(?:jpe?g|png|gif|webp|webm|mp4)$/i.test(u.pathname)

      ) {

        return null;

      }

      return u.href;

    } catch (e) {

      return null;

    }

  }

  function getGelbooruOriginalUrl(el, fallbackUrl = '') {

    const normalize = (href) => normalizeGelbooruOriginalUrl(href);

    for (const a of Array.from(document.querySelectorAll('a[href]'))) {

      const href = a.getAttribute('href') || a.href || '';

      const text = (a.textContent || '').trim().toLowerCase();

      if (

        normalize(href) &&

        (

          text.includes('original image') ||

          text === 'original' ||

          text.includes('download')

        )

      ) {

        return normalize(href) || a.href;

      }

    }

    const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');

    const ogOriginal = normalize(ogImage);

    if (ogOriginal) return ogOriginal;

    const mainImage = document.querySelector('#image');

    if (mainImage) {

      const source = mainImage.currentSrc || mainImage.src || mainImage.getAttribute('src');

      const normalized = normalize(source);

      if (normalized) return normalized;

    }

    const mainVideo = document.querySelector('video');

    if (mainVideo) {

      const source = mainVideo.querySelector('source[src], source[data-src]');

      const videoUrl = source?.getAttribute('src') ||

                       source?.getAttribute('data-src') ||

                       mainVideo.currentSrc ||

                       mainVideo.src;

      const normalized = normalize(videoUrl);

      if (normalized) return normalized;

    }

    return normalize(fallbackUrl);

  }

  function getBooruOriginalUrl() {

    const linkListA = Array.from(document.querySelectorAll('.link-list a, #post-view a, #post-option-download a, #post-information a'));

    for (const a of linkListA) {

      const text = a.textContent ? a.textContent.trim().toLowerCase() : '';

      if (text.includes('original image') || text.includes('download') || a.parentElement?.id === 'post-option-download') {

        const href = a.getAttribute('href') || a.href;

        if (href && href !== '#') return new URL(href, window.location.href).href;

      }

    }

    const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');

    if (ogImage && (ogImage.includes('/images/') || ogImage.includes('/original/') || ogImage.includes('/posts/'))) {

      return new URL(ogImage, window.location.href).href;

    }

    return null;

  }

  // [gelbooru-v3-exact]

  function isValidGelbooruOriginalUrl(value) {

    if (!value) return false;

    try {

      const u = new URL(value, window.location.href);

      return /^https?:\/\/img\d+\.gelbooru\.com\/(?:images|videos?|media)\/[^?#]+\.(?:jpe?g|png|gif|webp|webm|mp4)(?:[?#]|$)/i.test(u.href);

    } catch (e) {

      return false;

    }

  }

  function getGelbooruOriginalFromDocument(doc, baseUrl) {

    if (!doc) return null;

    // Главное: берём ИМЕННО ссылку, которую Gelbooru помечает как Original image.

    for (const a of Array.from(doc.querySelectorAll('a[href]'))) {

      const label = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();

      if (!label.includes('original image')) continue;

      const href = a.getAttribute('href') || '';

      if (!href) continue;

      try {

        const absolute = new URL(href, baseUrl || window.location.href).href.split('#')[0];

        if (isValidGelbooruOriginalUrl(absolute)) return absolute;

      } catch (e) {}

    }

    // На посте og:image тоже указывает непосредственно на оригинал.

    const og = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');

    if (og) {

      try {

        const absolute = new URL(og, baseUrl || window.location.href).href.split('#')[0];

        if (isValidGelbooruOriginalUrl(absolute)) return absolute;

      } catch (e) {}

    }

    return null;

  }

  function getGelbooruCurrentPageOriginal() {

    return getGelbooruOriginalFromDocument(document, window.location.href);

  }

  async function fetchGelbooruPostOriginal(postUrl) {

    if (!postUrl) return null;

    let absolutePostUrl = '';

    try {

      absolutePostUrl = new URL(postUrl, window.location.href).href;

    } catch (e) {

      return null;

    }

    if (!/^https?:\/\/(?:(?:www|ja)\.)?gelbooru\.com\/index\.php(?:\?|$)/i.test(absolutePostUrl)) {

      return null;

    }

    try {

      const response = await fetch(absolutePostUrl, {
        signal:AbortSignal.timeout(12000),

        method: 'GET',

        credentials: 'same-origin',

        cache: 'no-store',

        headers: { 'Accept': 'text/html,application/xhtml+xml' }

      });

      if (!response.ok) return null;

      const ct = (response.headers.get('content-type') || '').toLowerCase();

      if (ct && !ct.includes('text/html') && !ct.includes('xhtml')) return null;

      const html = await response.text();

      if (!html || html.length < 500) return null;

      const doc = new DOMParser().parseFromString(html, 'text/html');

      return getGelbooruOriginalFromDocument(doc, absolutePostUrl);

    } catch (e) {

      return null;

    }

  }

  const booruOriginalCache = new Map();

  const booruOriginalPending = new Map();

  const booruFetchQueue = [];

  let activeBooruFetches = 0;

  const MAX_BOORU_CONCURRENT = 2;

  function pumpBooruQueue() {

    while (activeBooruFetches < MAX_BOORU_CONCURRENT && booruFetchQueue.length > 0) {

      const task = booruFetchQueue.shift();

      activeBooruFetches++;

      task().finally(() => {

        activeBooruFetches--;

        setTimeout(pumpBooruQueue, 120);

      });

    }

  }

  function resolveBooruPostCached(postUrl) {

    if (!postUrl) return Promise.resolve(null);

    let clean = '';

    try {

      const u = new URL(postUrl, window.location.href);

      u.hash = '';

      clean = u.href;

    } catch (e) {

      return Promise.resolve(null);

    }

    if (booruOriginalCache.has(clean)) {

      return Promise.resolve(booruOriginalCache.get(clean));

    }

    if (booruOriginalPending.has(clean)) {

      return booruOriginalPending.get(clean);

    }

    const promise = new Promise((resolve) => {

      booruFetchQueue.push(() => {

        return (isRule34Us?fetchRuleUsPost(clean):fetchGelbooruPostOriginal(clean))

          .then(original => {

            if (original) {
              if(booruOriginalCache.size>=1000)booruOriginalCache.delete(booruOriginalCache.keys().next().value);
              booruOriginalCache.set(clean,original);
            }

            resolve(original || null);

          })

          .catch(() => {

            resolve(null);

          })

          .finally(() => booruOriginalPending.delete(clean));

      });

      pumpBooruQueue();

    });

    booruOriginalPending.set(clean, promise);
    track711(promise);

    return promise;

  }

    // [zerochan-v1] Кэш и резолвер прямых оригиналов Zerochan

  const zerochanOriginalCache = new Map();

  const zerochanOriginalPending = new Map();

  async function fetchZerochanPostOriginal(postId) {

    const id = String(postId || '').match(/\d{5,9}/)?.[0] || '';

    if (!id) return null;

    const normalize = (value) => {

      if (!value) return null;

      try {

        return new URL(String(value).trim(), 'https://www.zerochan.net/').href;

      } catch (_) {

        return null;

      }

    };

    try {

      const res = await fetch(`https://www.zerochan.net/${id}?json`, {

        headers: { 'Accept': 'application/json' },

        credentials: 'same-origin'

      });

      if (res.ok) {

        const data = await res.json();

        const direct = normalize(data?.full || data?.original || data?.contentUrl);

        if (direct) return direct;

      }

    } catch (_) {}

    try {

      const res = await fetch(`https://www.zerochan.net/${id}`, {

        credentials: 'same-origin'

      });

      if (res.ok) {

        const html = await res.text();

        const candidates = [

          html.match(/<a[^>]*class=["'][^"']*\bpreview\b[^"']*["'][^>]*href=["']([^"']+)["']/i)?.[1],

          html.match(/href=["'](https:\/\/static\.zerochan\.net\/[^"']+\.full\.\d{5,9}\.[a-z0-9]+)["']/i)?.[1],

          html.match(/fullsizeUrl\s*=\s*["']([^"']+)["']/i)?.[1],

          html.match(/"contentUrl"\s*:\s*"([^"]+)"/i)?.[1],

          html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1]

        ];

        for (const candidate of candidates) {

          const direct = normalize(candidate);

          if (direct) return direct;

        }

      }

    } catch (_) {}

    return null;

  }

    function getZerochanCardFullUrl(card, img, postId) {

    if (!card || !img || !postId) return null;

    const tag = card.querySelector('p a')?.textContent?.trim() || img.getAttribute('alt')?.trim() || '';

    const title = img.getAttribute('title') || '';

    const extMatch = title.match(/\b(jpg|jpeg|png|webp|gif|avif)\b/i);

    const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';

    if (tag && postId) {

      const cleanTag = tag.replace(/[\s\/:*?"<>|]+/g, '.').replace(/\.{2,}/g, '.').replace(/^\.+|\.+$/g, '');

      if (cleanTag) return `https://static.zerochan.net/${cleanTag}.full.${postId}.${ext}`;

    }

    return null;

  }

function resolveZerochanPostCached(postId) {

    if (!postId) return Promise.resolve(null);

    if (zerochanOriginalCache.has(postId)) return Promise.resolve(zerochanOriginalCache.get(postId));

    if (zerochanOriginalPending.has(postId)) return zerochanOriginalPending.get(postId);

    const promise = fetchZerochanPostOriginal(postId).then(orig => {

      if (orig) zerochanOriginalCache.set(postId, orig);

      return orig || null;

    }).finally(() => {

      zerochanOriginalPending.delete(postId);

    });

    zerochanOriginalPending.set(postId, promise);
    track711(promise);

    return promise;

  }

  function resolveOriginalUrl(rawUrl, el, pageUrl=location.href) {

    if (isVanlett&&el)return vanlettMedia(el);
    if (!rawUrl) return null;
    let url = rawUrl.trim();
    if(isKurocore && /^\/illust\/\d+\/?$/.test(location.pathname)){
      const id=location.pathname.split('/')[2];
      try{
        const file=new URL(url,location.href);
        if(!/(^|\.)kurocore\.com$/i.test(file.hostname)||!file.pathname.split('/').pop().startsWith(id+'-'))return null;
        return file.href.replace(/\/i\/(?:sm|lg)\//,'/i/ori/');
      }catch{return null;}
    }

    // [poipiku-support-v2] resolver
    // Poipiku thumbnails: /<user>/<name>.png_640.jpg or _360.jpg.
    // Removing the final _NNN.jpg exposes the original extension/file.
    if (isPoipiku) {
      const inMedia = !!el?.closest?.('.IllustItem, .IllustThumb, .IllustItemThumb, .IllustThumbImg');
      if (!inMedia) return null;
      let u;
      try { u = new URL(url, window.location.href); } catch (_) { return null; }
      if (u.hostname !== 'cdn.poipiku.com') return null;
      if (!/^\/\d{9}\/[^?#]+$/i.test(u.pathname)) return null;
      if (!/\.(?:jpe?g|png|gif|webp|avif)$/i.test(u.pathname)) return null;
      const file = u.pathname.split('/').pop() || '';
      if (/^(?:profile|default_user|logo|banner|apple-|poipiku_icon)/i.test(file)) return null;
      u.pathname = u.pathname.replace(/_\d{2,4}\.jpg$/i, '');
      u.search = '';
      u.hash = '';
      return u.href;
    }

    // [bsky-v1] Bluesky: принимаем только изображения поста из CDN feed_*.

    if (isBluesky) {

      const postHost = el?.closest?.('article, [role="article"], [data-testid*="feedItem"], [data-testid*="post"]');

      const inDialog = !!el?.closest?.('[role="dialog"], [aria-modal="true"]');

      if (!postHost && !inDialog) return null;

      // Внешние website-card thumbnails не считаем медиа поста.

      const mediaLink = el?.closest?.('a[href]');

      if (mediaLink) {

        try {

          const linkUrl = new URL(mediaLink.href, window.location.href);

          if (linkUrl.hostname && !/(^|\.)bsky\.app$/i.test(linkUrl.hostname)) return null;

        } catch (_) {}

      }

      let u;

      try {

        u = new URL(url, window.location.href);

      } catch (_) {

        return null;

      }

      if (u.hostname !== 'cdn.bsky.app') return null;

      const m = u.pathname.match(/^\/img\/(feed_fullsize|feed_thumbnail|feed_small)\/plain\/(did:[^/]+)\/([^/]+)$/i);

      if (!m) return null;

      // Аватары/баннеры имеют другие preset и сюда не проходят.

      u.pathname = `/img/feed_fullsize/plain/${m[2]}/${m[3]}`;

      u.search = '';

      u.hash = '';

      return u.href;

    }

    if (isScrolller) {
      let absolute;
      try { absolute = new URL(url, location.href).href; } catch (_) { return null; }
      if (/^(?:data:|blob:)/i.test(absolute)) return null;
      if (!/^https?:\/\/(?:images|helios)\.scrolller\.com\//i.test(absolute)) return null;
      let candidate = absolute;
      if (/^https?:\/\/images\.scrolller\.com\/helios\//i.test(candidate)) {
        candidate = candidate.replace('https://images.scrolller.com/helios/', 'https://helios.scrolller.com/');
      }
      if (/\/preview_[^/?#]+\.(?:mp4|webm)(?:[?#]|$)/i.test(candidate)) {
        candidate = candidate.replace('/preview_', '/video_');
      }
      return candidate;
    }

    if (isTruyenHentai) {

      if (el?.closest('header, footer, nav, aside, #comments, .comments-wrapper, .authorblock, .didyouknow-wrapper, .homepage-profile-banner, .bottom-site-description, .media-error, .media-error__surface, .media-error__recommendations, .popexcldrclass, .grid-recommendation-ad, .grid-item--recommendation-ad, .grid-item--content-card-ad, .grid-item--text-card, .content-not-public, .popular-categories, .collections_grid, [class*="ad_"], [class*="eas6a97888e"], #vastnode, #modal, #brottynode, #share-popup-wrapper')) {

        return null;

      }

      const isSinglePost = document.body?.id === 'page-media' || document.body?.classList?.contains('site_media') || window.location.pathname.includes('-porn/');

      if (isSinglePost && !el?.closest('.media-wrapper, #standalone-media-swap-wrapper')) {

        return null;

      }

      const isShorts = document.body?.id === 'page-common_blog_read' || document.body?.classList?.contains('site_common_blog_read') || /\/(?:shorts|blog|spotlight)\//.test(window.location.pathname);

      if (isShorts) {

        if (el?.closest('.blogpost-wrapper, .section-hide-container')) return null;

        if (!el?.closest('.blog-wrapper, .blog-gallery')) return null;

        if (el?.classList?.contains('blog-random-media') && document.querySelector('.blog-gallery ul li')) return null;

      }

      if (!isSinglePost && !isShorts) {

        if (el?.closest('.toprated-wrapper, .fp-shorts, .popular-categories, .collections_grid')) return null;

        if (!el?.closest('#wall, .grid-item--media-card, .grid')) return null;

        if (el?.closest('.grid-card__media--unavailable') || el?.closest('.grid-card')?.querySelector('.grid-card__media--unavailable')) return null;

      }

      if (url.includes('/logo') || url.includes('/favicons/') || url.includes('dicebear.com') || url.includes('rta2.png') || url.includes('imagenotfound.png') || url.startsWith('data:')) {

        return null;

      }

      if(truyenVideo701.test(url)||el?.tagName==='VIDEO'&&Art71.stream(url))return url;
      let candidate = el?.getAttribute('data-cover-fallback-src') ||

                      el?.getAttribute('data-fallback-src') ||

                      el?.getAttribute('data-src') ||

                      el?.closest('a[data-src]')?.getAttribute('data-src') ||

                      url;

      if (candidate.includes('cdn.truyen-hentai.com') && candidate.includes('url=')) {

        try {

          const parsed = new URL(candidate, window.location.href);

          const emb = parsed.searchParams.get('url');

          if (emb) candidate = emb;

        } catch (e) {

          const m = candidate.match(/[?&]url=([^&]+)/i);

          if (m) return null;

        }

      }

      try {
        const u=new URL(candidate,location.href);
        if(!/^https?:$/.test(u.protocol)||u.username||u.password)return null;
        if(u.hostname==='s3.truyen-hentai.com')return u.href;
        candidate=u.href;
      }catch{return null;}
      const candidateClean = candidate.split('?')[0].split('#')[0];

      if (candidateClean.includes('preview.redd.it')) {

        return candidateClean.replace('preview.redd.it', 'i.redd.it');

      }

      if (candidateClean.includes('i.redd.it') || candidateClean.includes('s3.truyen-hentai.com')) {

        return candidateClean;

      }

      if (candidateClean.includes('imgur.com')) {

        return candidateClean.replace(/i\.imgur\.com\/([a-zA-Z0-9]+)[lsmbh]\./i, 'i.imgur.com/$1.');

      }

      if (candidate.includes('redgifs.com') || candidate.includes('.mp4') || candidate.includes('.webm')) {

        return candidate;

      }

      return candidate;

    }

    if (isZerochan) {
      try {
        const image = new URL(url, location.href);
        if (!/^https?:$/.test(image.protocol) || !/(^|\.)zerochan\.net$/i.test(image.hostname)) return null;
        return /\.(?:jpe?g|png|webp|avif|gif)$/i.test(image.pathname) ? image.href : null;
      } catch (_) { return null; }
    }

    if (isYandere) {

      // Отсекаем логотип, шапку, звездочки статуса, иконки directlink, сайдбары и рекламу

      if (

        el?.closest('#header, #site-title, #sidebar, .sidebar, #footer, #paginator, #subnavbar, .directlink-info, #news-ticker, [class*="directlink"]') ||

        el?.classList?.contains('directlink-icon') ||

        el?.classList?.contains('parent-display') ||

        el?.classList?.contains('child-display') ||

        el?.classList?.contains('flagged-display') ||

        el?.classList?.contains('pending-display') ||

        el?.id === 'logo' ||

        url.includes('/assets/') ||

        url.includes('logo_') ||

        url.includes('blank-') ||

        url.includes('post-star-') ||

        url.includes('ddl')

      ) {

        return null;

      }

      // Страница одного поста (/post/show/<id>)

      if (window.location.pathname.includes('/post/show') || el?.id === 'image') {

        const direct = document.getElementById('png')?.href ||

                       document.getElementById('highres')?.href ||

                       document.getElementById('highres-show')?.href;

        if (direct) return direct;

        const pagePostId = window.location.pathname.match(/\/post\/show\/(\d+)/i)?.[1];

        if (pagePostId && konachanPostMap.has(pagePostId)) {

          return konachanPostMap.get(pagePostId);

        }

      }

      // Каталог постов (/post)

      const postLi = el?.closest('li[id^="p"]');

      if (postLi) {

        const postId = postLi.id.replace('p', '');

        if (konachanPostMap.has(postId)) return konachanPostMap.get(postId);

        const directLink = postLi.querySelector('a.directlink');

        if (directLink && directLink.href) return directLink.href;

      }

      if (url.includes('files.yande.re')) return url;

      return null;

    }

    if (isIslaDeMuerta) {

      if (el?.closest('.avatar, a[href*="/user/"], a[href*="/community/"], nav, header, footer, #footer, #rtb, .jumbotron, .navbar, .page, #version') || el?.classList?.contains('avatar')) {

        return null;

      }

      if (el?.closest('a[title="Открыть пост"]')) return null;

      if (url.includes('/avatars/') || url.includes('/img/icons8/') || url.includes('/img/avatar.png') || url.includes('/images/community/') || url.includes('/img/spinner') || url.includes('image-deleted.svg') || url.includes('monster-face.png') || url.includes('dots-loading')) {

        return null;

      }

      if (!el?.closest('.card-white, #page-1, .page-content') || el.closest('.js-gallery-open, .sr-only, .nsfw-overlay')) return null;
      if (el.tagName==='VIDEO')return /^https?:\/\/.+\.(?:mp4|mov|webm)(?:[?#]|$)/i.test(url)?url:null;

      let candidate = el?.getAttribute?.('data-scramble-large') ||

                      el?.getAttribute?.('data-link') ||

                      el?.getAttribute?.('data-fallback') ||

                      url;

      const parentA = el?.closest?.('a[href]');

      const parentHref = parentA?.href;

      if (parentHref && /\.(?:jpe?g|png|gif|webp)$/i.test(parentHref.split('?')[0]) && !parentHref.includes('/img/') && !parentA.classList?.contains('sr-only')) {

        candidate = parentHref;

      }

      let absolute = '';

      try { absolute = new URL(candidate, window.location.href).href; } catch (e) { absolute = candidate; }

      if (!/^https?:\/\/.+\.(?:png|jpe?g|gif|webp|avif)(?:[?#]|$)/i.test(absolute) || /\/img\//i.test(absolute))return null;
      if (absolute.includes('/post_img/') && !absolute.includes('/post_img/big/')) {

        absolute = absolute.replace('/post_img/', '/post_img/big/');

      }

      if (/\/s\/.*_[a-z0-9]+\.(jpe?g|png|gif|webp)$/i.test(absolute)) {

        absolute = absolute.replace(/_[a-z0-9]+(?=\.[a-z0-9]+$)/i, '_lg');

      }

      return absolute;

    }

    if (isSotwe) {

      if (el?.closest('#toolbar, header, footer, nav, .menu, .v-avatar, .tweet-profile, [class*="avatar"], .user-verified--icon, .tweet-stats, .tweet-actions, .see-more-button, [class*="admaven"], [data-fetch-key*="UserList"]')) {

        return null;

      }

      const direct=mediaAddress(url,/^https:\/\/video\.twimg\.com\/[^?#]+\.(?:mp4|webm)(?:[?#]|$)/i);
      if(direct)return direct;
      const photo=mediaAddress(url,/^https:\/\/pbs\.twimg\.com\/media\/[\w-]+(?:\.(?:jpe?g|png|webp|gif))?(?::[\w-]+)?(?:[?#]|$)/i);
      if(!photo)return null;
      const u=new URL(photo);
      u.pathname=u.pathname.replace(/:[\w-]+$/,'');
      u.searchParams.set('name','orig');
      return u.href;
    }

                // M4EX: строгая фильтрация рекламы, баннеров и выбор оригиналов

    if (isM4ex) {

      if (!el?.closest('#the-content')) return null;

      if (el?.closest('.inmaincmframe, aside, #sidebar, #header, #footer, #related-entries, [class*="widget"], [class*="ad"], .ninja-recommend-block, [class*="ranking"]')) return null;

      if (url.includes('dmm.co.jp') || url.includes('fanza.') || url.includes('/layout/') || url.includes('info-osusume') || url.includes('counter') || url.includes('shinobi')) return null;

      const parentA = el?.closest('a[href]');

      const candidate = parentA ? parentA.href : url;

      let absolute = '';

      try { absolute = new URL(candidate, window.location.href).href; } catch(e) { absolute = candidate; }

      if (/^https?:\/\/(?:www\.)?(?:m4ex\.com|m4ex\.net)\/m4ex_box\/(?:lead-off|division\d+|[0-9]{6})\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) {

        return absolute;

      }

      return null;

    }

    // 1. PLURK

    if (isPlurk) {

      if (el?.closest('#top_bar, #layout_top, #dashboard_holder, .avatar, .plurk-avatar, .user_avatar, .profile-pic, .emoticon, .emoticon_my, [class*="emoticon"], [class*="badge"], .p_img, .td_img, #updater, .updater')) return null;

      let sourceHost;
      try { sourceHost = new URL(url, location.href).hostname; } catch { return null; }
      if (['avatars.plurk.com','emos.plurk.com','s.plurk.com'].includes(sourceHost) || url.includes('favicon')) return null;

      const parentA = el?.closest('a[href*="images.plurk.com"], a[href*="imgs.plurk.com"], a[href*="pbs.twimg.com"], a[href*="imgur.com"], a.pictureservices');

      const targetUrl = parentA?.href || (el?.tagName === 'A' ? el.href : url);

      if (!targetUrl) return null;

      const absolute = (() => { try { return new URL(targetUrl, window.location.href).href; } catch (e) { return targetUrl; } })();

      if (absolute.includes('pbs.twimg.com/media/')) {

        let tw = absolute.replace(/:[a-z0-9_-]+$/i, '');

        tw = tw.replace(/([?&])name=[^&]*/i, '$1name=orig');

        if (!tw.includes('name=orig')) tw += (tw.includes('?') ? '&' : '?') + 'name=orig';

        return tw;

      }

      if (absolute.includes('imgur.com')) return absolute.replace(/^http:\/\//i, 'https://');

      if (/^https?:\/\/(?:images|imgs)\.plurk\.com\/[^?#]+\.(?:jpg|jpeg|png|gif|webp)(?:[?#].*)?$/i.test(absolute)) {

        return absolute.split('?')[0].split('#')[0].replace(/\/(?:mx_|s_|m_|u_|thumb_|\d+x\d+_|\d+_)(?=[^/]+$)/i, '/');

      }

      return null;

    }

    // 2. REDDIT (отсекаем иконки сабреддитов, эмодзи, аватары, blur-фильтры и рекламу)

    if (isReddit) {

      if (!el?.closest('shreddit-post, article, .Post, div[data-testid="post-container"], .entry, .media-lightbox-img, zoomable-img')) return null;

      if (el?.closest('shreddit-post[promoted], [data-promoted="true"], .promotedlink, [data-ad]')) return null;

      if (el?.closest('reddit-header-large, #left-sidebar-container, #right-sidebar-container, flex-left-nav-container, rpl-hovercard, [data-testid="community-status-trigger"], .community-status-icon, #user-drawer-content, recent-posts, .feed-header-placeholder, rpl-tooltip, faceplate-hovercard')) return null;

      if (el?.classList?.contains('post-background-image-filter') || el?.getAttribute('role') === 'presentation') return null;

      if (url.includes('styles.redditmedia.com') || url.includes('emoji.redditmedia.com') || url.includes('redditstatic.com') || url.includes('rlcdn.com') || url.includes('snoovatar') || url.includes('avatar') || url.includes('headshot')) return null;

      try {
        const media=new URL(url,location.href);
        if(/(^|\.)external-preview\.redd\.it$/i.test(media.hostname))return media.href;
        if(/(^|\.)preview\.redd\.it$/i.test(media.hostname)){
          const post=el.closest('shreddit-post');
          const direct=post?.getAttribute('content-href')||'';
          if(!el.closest('gallery-carousel, shreddit-gallery, [slot="gallery"]')&&/^https:\/\/i\.redd\.it\/[\w-]+\.\w+(\?|$)/i.test(direct))return direct;
          const file=media.pathname.match(/(?:-v\d+-|\/)([a-z0-9]{6,}\.(?:png|jpe?g|gif|webp))$/i);
          return file?'https://i.redd.it/'+file[1]:media.href;
        }
      } catch {return null;}

      if (url.includes('i.redd.it') || url.includes('external-preview.redd.it') || url.includes('i.imgur.com')) return url.split('?')[0];

      return null;

    }

    // 3. VK (отсекаем реальные аватары, меню, истории, клипы и реакции)

    if (isVk) {

      if (el?.closest('#page_header, #page_header_cont, #layout_sidebar, .LeftMenu__root, [data-testid="leftmenu"], [data-testid="rightmenu"], .StoriesBlock, [class*="StoriesBlock"], [class*="Story"], [data-testid*="story"], aside, .TopNavigation, footer, .vkitInternalGroupCard[data-testid="rightmenu"]')) return null;

      if (el?.closest('.Avatar, .vkuiAvatar__host, [data-testid="post-header-avatar"], .PostHeader, [class*="PostHeader"], [class*="author"], .PostAuthor')) return null;

      if (vkAd(el) || el?.closest('[class*="ads_"], [class*="Ads"], [data-video]'))return null;

      if (url.includes('vk.com/reaction/') || url.includes('mradx.net') || url.includes('mail.ru') || url.includes('okcdn.ru') || url.includes('videoPreview') || url.includes('ads_light') || url.includes('favicons') || url.includes('/icons/')) return null;

      if (url.includes('size=50x50') || url.includes('size=40x40') || url.includes('size=32x32') || url.includes('size=100x100')) return null;

      if (url.includes('/stickers/') || url.includes('/emoji/')) return null;

      // Реальные прикрепления постов на userapi и vkuserphoto

      if (url.includes('userapi.com') || url.includes('vkuserphoto') || url.includes('vk-cdn') || url.includes('vk.me')) {

        return url; // Keep signed VK query parameters intact.

      }

      return null;

    }

    // 4. PIXIV (оставляем только арты/мангу, убираем иконки сервисов и аватары)

    if (isPixiv || url.includes('pximg.net')) {

      if (el?.closest('#page_header, nav, header, footer, aside, .__top_side_menu_root, [data-testid="leftmenu"]')) return null;

      if (url.includes('no_profile') || url.includes('/common/images/') || url.includes('/soy/') || url.includes('/_static/') || url.includes('/services/')) return null;

      if (!url.includes('/img-master/') && !url.includes('/img-original/') && !url.includes('/custom-thumb/')) return null;

      return url.replace(/\/c\/[^\/]+\//, '/').replace('/img-master/', '/img-original/').replace('/custom-thumb/', '/img-original/').replace(/_(?:master|square|custom)1200\.[a-z]+$/i, '.jpg');

    }

    // 5. JOYREACTOR

    if (isJoyReactor) {

      if(el?.tagName==='VIDEO'){
        const src=new URL(url,location.href);
        return /(^|\.)joyreactor\.(cc|com)$/i.test(src.hostname)&&/^\/pics\/post\/.+\.(webm|mp4)$/i.test(src.pathname)&&!el.closest('aside, .sidebar, [class*="comment"]')?src.href:null;
      }
      const parentHref = el?.closest('a[href*="/pics/post/"]')?.href;

      if (parentHref && /\.(?:jpg|jpeg|png|gif|webp)$/i.test(parentHref.split('?')[0])) {

        return new URL(parentHref, window.location.href).href;

      }

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/\/pics\/post\/(?!static\/|webm\/)[^?#]+\.(?:jpg|jpeg|png|gif|webp)$/i.test(absolute)) return null;

      if (el?.closest('header, nav, footer, aside, .sidebar, [class*="avatar"], [class*="comment"]')) return null;

      return absolute;

    }

    // 6. WAROSU

    if (isWarosu) {

      const parentHref = el?.closest('a[href*="/data/"]')?.href || el?.closest('a')?.href;

      if (parentHref && /^https?:\/\/i\.warosu\.org\/data\/[^?#]+\/img\/[^?#]+\.(?:jpg|jpeg|png|gif|webp)$/i.test(parentHref)) {

        return parentHref;

      }

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (absolute.includes('i.warosu.org/data/')) {

        let orig = absolute.replace(/\/thumb\//i, '/img/');

        orig = orig.replace(/s(?=\.[a-z0-9]+$)/i, '');

        return orig;

      }

      return null;

    }

    // PixAI

    if (isPixAI) {
      if (!el?.closest('article, [data-slot="card-media"], a[href*="/artwork/"], a[href*="/post/"], main')) return null;
      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/images-ng\.pixai\.art\/images\/(?:orig|thumb)\/[a-f0-9-]+$/i.test(absolute)) return null;

      if (el?.closest('header, nav, footer, aside, [role="dialog"], [aria-modal="true"]')) return null;

      return absolute.replace('/images/thumb/', '/images/orig/');

    }

    if (isGelbooru) {

      // [gelbooru-url-guard-v2] URL самой страницы поста запрещён.

      if (/^https?:\/\/(?:(?:www|ja)\.)?gelbooru\.com\/index\.php(?:[?#]|$)/i.test(url)) {

        const directGelbooru = getGelbooruOriginalUrl(el, url);

        if (directGelbooru) return directGelbooru;

        return null;

      }

      if (el?.closest('header, nav, footer, aside, #sidebar, .pagination, #post-comments, [data-nosnippet]')) return null;

      if (url.includes('favicon') || url.includes('logo.svg') || url.includes('/layout/')) return null;

      const absolute = (() => {

        try { return new URL(url, window.location.href).href; }

        catch (e) { return url; }

      })();

      const isSinglePost = /[?&]s=view(?:&|$)/i.test(window.location.search);

      if (isSinglePost) {

        const direct = getGelbooruOriginalUrl(el, absolute);

        if (direct) return direct;

      }

      const normalized = normalizeGelbooruOriginalUrl(absolute);

      if (normalized) return normalized;

      return null;

    }

    // AIBooru

    if (isAIBooru) {

      const inPostTile = !!el?.closest('article.post-preview');
      const isMainPostImage = el?.id === 'image' || !!el?.closest('#post-view, #a-show');
      if (!inPostTile && !isMainPostImage) return null;
      if (el?.closest('header, nav, footer, aside, #sidebar, #notice, .post-comments, [data-nosnippet]')) return null;

      // На странице поста AIBooru уже отдаёт точную ссылку Original/Download.
      // Берём её первой, чтобы не зависеть от имени расширения файла thumbnail.
      if (isMainPostImage) {
        const directLink = document.querySelector('#post-option-view-original a[href], #post-option-download a[href]')?.href || '';
        if (directLink && /^https?:\/\/cdn\.aibooru\.download\/original\//i.test(directLink)) return directLink;
        const og = document.querySelector('meta[property="og:image"]')?.content || '';
        if (og && /^https?:\/\/cdn\.aibooru\.download\/original\//i.test(og)) return og;
      }

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();
      if (!/^https?:\/\/cdn\.aibooru\.download\/(?:180x180|360x360|original|sample|720x720|fit|preview)\/[a-z0-9._/-]+$/i.test(absolute)) return null;
      return absolute.replace(/\/(?:180x180|360x360|720x720|fit|preview|sample)\//i, '/original/');

    }
    if (isCool18) {

      if (!el?.closest('#content-section, .content-section, .post-content')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/img\.xwbo\.com\/images\/[^?#]+\.(?:jpg|jpeg|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isPttWeb) {
      const cached = url.match(/^https:\/\/cache\.pttweb\.cc\/imgur\/([A-Za-z0-9]+)\//i);
      if (cached && !el?.closest('header, nav, footer, aside, .ad')) return `https://i.imgur.com/${cached[1]}.jpg`;
      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/i\.imgur\.com\/[A-Za-z0-9_-]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      if (el?.closest('header, nav, footer, aside, .sidebar, .ad, [class*="avatar"]')) return null;

      return absolute;

    }

    if (isWykop) {

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?wykop\.pl\/cdn\/[^?#]+\/[^?#,]+(?:,[^?#]+)?\.(?:jpe?g|png|gif|webp)(?:[?#]|$)/i.test(absolute)) return null;

      if (el?.closest('header, nav, footer, aside, .sidebar, .avatar, .user-avatar, [class*="avatar"]')) return null;

      return absolute.replace(/,(?:q\d+,)?w\d+(?:h\d+)?(?=\.[a-z0-9]+(?:[?#]|$))/i,'');
    }

    if (isDoujinHibiki) {

      if (!el?.closest('.content_main')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?doujinhibiki\.net\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isNijifan) {

      if (!el?.closest('.td-post-content')) return null;

      if (el?.closest('.custom-banner-item, .sc7-top-ad, .sc7-top-ad-pc, .sc7-top-ad-sp, .fanza-ad-container, .fanza-grid, .custom-card-wrapper, .dmm-side-item, .cigt-card, aside, .td_block_template_1, .related, [class*="related"]')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?nijifan\.net\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isMoeimg) {

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      const postId = (new URL(pageUrl,location.href).pathname.match(/\/(\d+)\.html$/i) || [])[1];

      if (!postId) return null;

      if (!/^https?:\/\/(?:www\.)?moeimg\.net\/wp-content\/uploads\/archives\d+\/\d+\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      if (new URL(absolute).pathname.split('/').at(-2) !== postId) return null;

      if (!el?.closest('.post-single')) return null;

      if (!el?.classList?.contains('thumbnail_image')) return null;

      return absolute;

    }

    if (isSituero || isLoveLiveForever || isNukigazo) {

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?(?:situero\.com|loveliveforever\.com|nukigazo\.com)\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)(?:\.webp)?$/i.test(absolute)) return null;

      if (!el?.closest('#the-content.entry-content, .entry-content')) return null;

      if (el?.closest('aside, .related-entry-thumbnail, .sidebar, footer, header')) return null;

      return absolute;

    }

    if (isComichara) {

      if (!el?.closest('#the-content')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?comichara\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)(?:\.webp)?$/i.test(absolute)) return null;

      return absolute.replace(/\.(jpe?g|png|gif|webp)\.webp$/i, '.$1');

    }

    if (isHentaiAnimeAI) {

      if (!el?.closest('article .entry-content')) return null;

      if (el?.closest('.under-entry-content, .sidebar, aside, .related-list, .popular-list, .carousel-content')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?hentaianime-ai\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)(?:\.webp)?$/i.test(absolute)) return null;

      return absolute.replace(/\.(jpe?g|png|gif|webp)\.webp$/i, '.$1');

    }

    if (isKyaraBetsuNijiero) {

      if (!el?.closest('#the-content')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?kyarabetsunijiero\.net\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      if (el?.closest('header, nav, footer, aside, .sidebar, .related, [class*="related"]')) return null;

      return absolute;

    }

    if (isEromanIDC) {

      if (!el?.closest('article.l-mainContent__inner .post_content')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?eromanidc\.com\/wp-content\/uploads\/chara\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isKimootoko) {

      if (!el?.closest('.post_content, .l-mainContent__inner')) return null;

      if (el?.closest('.pickup-nashi-kiji, .p-postList, .p-relatedPosts, .sidebar, aside, nav, header, footer')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?kimootoko\.net\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isIchinuke) {

      if (!el?.closest('.post_content')) return null;

      if (el?.closest('.swing_03_wrap, .sidebar, aside, header, footer, .p-postList')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?ichinuke\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute.replace(/-(?:\d+x\d+|scaled)(?=\.[a-z0-9]+$)/i, '');

    }

    if (isErokan) {

      if (!el?.closest('.entry-content')) return null;

      if (el?.closest('.master-post-advert, .sidebar, aside, nav, header, footer, .yarpp-related, .related-posts')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?erokan\.net\/wp\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute) &&

          !/^https?:\/\/img\.erokan\.net\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      if (el?.classList?.contains('wp-post-image')) return null;

      return absolute;

    }

    if (isVanillaRock) {

      if (!el?.closest('.entry-content .img-box .main-img')) return null;

      const absolute = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?vanilla-rock\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(absolute)) return null;

      return absolute;

    }

    if (isMoeero) {

      if (!el?.closest('#main_content .post_content, .post_content')) return null;

      if (el?.closest('.kankiji, .c-balloon__icon, .moe-top-news-pickup, .morepickup, aside, header, footer, nav, .sidebar')) return null;

      const ah = el?.closest('a[href]')?.href || '';

      if (/^https?:\/\/(?:www\.)?xn--r8jwklh769h2mc880dk1o431a\.com\/wp-content\/asakura\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(ah)) return ah;

      const u = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?xn--r8jwklh769h2mc880dk1o431a\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u)) return null;

      return u;

    }

    if (isEroAnigif) {

      if (!el?.closest('.entry-content')) return null;

      if (el?.closest('.wpInsertInPostAd, .rss-antenna, .yarpp-thumbnails-horizontal, .related-posts, aside, header, footer, nav, .yarpp-thumbnail')) return null;

      if (el?.classList?.contains('wp-post-image')) return null;

      const u = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?ero-anigif\.com\/wp-content\/uploads\/[^?#]+\.(?:gif|jpe?g|png|webp)$/i.test(u)) return null;

      return u.replace(/-(?:120|150|250|300)x(?:120|150|250|300)(?=\.[a-z0-9]+$)/i, '');

    }

    if (isNijiero) {

      if (el?.closest('header, nav, footer, aside, .sidebar, #sidebar, .widget, .ad-area, [class*="ad-"]')) return null;

      if (!el?.closest('.entry-content, .post_content, .eye-catch, .eye-catch-wrap, .entry-card-wrap, .entry-card, .navi-entry-card, .popular-entry-card, .new-entry-card')) return null;

      const u = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?nijieroarchive\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u)) return null;

      if (u.includes('/cropped-') || u.includes('/logo') || u.includes('favicon')) return null;

      let clean = u.split('?')[0];

      clean = clean.replace(/-(?:\d+x\d+|scaled|thumbnail)(?=\.[a-z0-9]+(?:\.webp)?$)/i, '');

      if (/\.(?:jpe?g|png|gif)\.webp$/i.test(clean)) {

        clean = clean.replace(/\.webp$/i, '');

      }

      return clean;

    }

    if (isHentaiWitch) {

      if (el?.closest('header, nav, footer, aside, .sidebar, #sidebar, .widget, .ad-area, [class*="ad-"]')) return null;

      if (!el?.closest('.entry-content, .post_content, .eye-catch, .eye-catch-wrap, .entry-card-wrap, .entry-card, .navi-entry-card, .popular-entry-card, .new-entry-card')) return null;

      const u = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?hentai-witch\.com\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u)) return null;

      if (u.includes('/site-logo') || u.includes('/logo') || u.includes('favicon')) return null;

      let clean = u.split('?')[0];

      clean = clean.replace(/-(?:\d+x\d+|scaled|thumbnail)(?=\.[a-z0-9]+$)/i, '');

      return clean;

    }

    if (isFemmeDoll) {

      if (el?.closest('header, nav, footer, aside, .l-sidebar, #sidebar, .w-beforeFooter, .fd-ext-board, .fd-manual-rec, .fd-mrec-rss, .fdtg-auto-related-wrap, .widget, .c-widget, [class*="ad-"]')) return null;

      if (!el?.closest('.post_content, .p-articleThumb, .p-postList__item, .wp-block-image, .wp-block-gallery')) return null;

      const u = (() => { try { return new URL(url, window.location.href).href; } catch (e) { return url; } })();

      if (!/^https?:\/\/(?:www\.)?femmedoll\.jp\/wp-content\/uploads\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u)) return null;

      if (u.includes('/cropped-') || u.includes('/siteguard/') || u.includes('/femme-doll-') || u.includes('favicon')) return null;

      let clean = u.split('?')[0];

      clean = clean.replace(/-(?:\d+x\d+|scaled|thumbnail)(?=\.[a-z0-9]+$)/i, '');

      return clean;

    }

    if (isRule34Us) {
      if(!el || el.closest('.header-nav, #userNotice, .pagination, #comment_form, .g-recaptcha, footer, nav, script, style'))return null;
      const file=directVideo701(el,ruleUsFile)||mediaAddress(el.closest('a')?.dataset.fileUrl,ruleUsFile)||mediaAddress(url,ruleUsFile);
      if(file)return file;
      const thumb=mediaAddress(url,ruleUsThumb);
      if(!thumb||!el.closest('.thumbail-container a,.thumbnail-container a'))return null;
      const u=new URL(thumb);
      u.pathname=u.pathname.replace('/thumbnails/','/images/').replace('/thumbnail_','/');
      const ext=el.closest('.webm-thumb, .webm, .video')?'webm':el.closest('.gif-thumb')?'gif':'';
      if(ext)u.pathname=u.pathname.replace(/\.\w+$/,'.'+ext);
      return u.href;
    }

    if (isR34App) {
      if (url.includes('/img/featured/')) return null;
      if (el?.closest('nav, header, footer, button, figcaption button, [data-testid="domain-selector"], #navbar-actions') || url.includes('google.com/s2/favicons') || url.includes('/icon.svg') || url.includes('social.jpg')) return null;

      const rawKey = getImageKey(url);

      if (rawKey && r34AppPostMap.has(rawKey)) return r34AppPostMap.get(rawKey);

      if (url.includes('imgproxy') && url.includes('/insecure/')) {

        try {

          const afterInsecure = url.split('/insecure/')[1];

          const b64 = afterInsecure.split('/').pop();

          const decoded = atob(b64.replace(/-/g, '+').replace(/_/g, '/'));

          const match = decoded.match(/url=([^&]+)/);

          if (match) return decodeURIComponent(match[1]).replace('/samples/', '/images/').replace('sample_', '');

        } catch (e) {}

      }

      if (url.includes('api-cdn.rule34.xxx/samples/')) return url.replace('/samples/', '/images/').replace('sample_', '');

    }

    if (isRule34Gg) {

      if (el?.closest('#navbar, .auth-btn-container, .offcanvas, #cookieNotice, .ad, ins, footer, .tag-search-form, #settingsDropdown') || url.includes('/base/') || url.includes('favicon') || url.includes('a.magsrv.com')) return null;

      const mediaCard = el?.closest('.media, .media-container');

          if (mediaCard && mediaCard.dataset.downloadUrl && (!mediaCard.dataset.uasPreview || mediaCard.dataset.uasPreview === url)) return mediaCard.dataset.downloadUrl;

          if (/^https?:\/\/cdn\.rule34\.gg\/(?!preview\/|base\/)[^?#]+\.(?:jpe?g|png|gif|webp|mp4|webm|mov)(?:[?#].*)?$/i.test(url)) return url;

          if (url.includes('cdn.rule34.gg/preview/')) return url.replace('/preview/', '/');

    }

    if (isFevian) {

      if (el?.closest('header, nav, footer, #footer, .about_box, .footbox, script, a[href*="al.fanza.co.jp"], a[href*="dmm.co.jp"]') || url.includes('noimage.png') || url.includes('favicon') || url.includes('sepian.org') || url.includes('doujin-assets')) return null;

    }

    if (isKurocore) {


      if (el?.closest('nav.navbar, #logo-section, #search-box-section, #hot-tags-section, .ad-b1, [data-cl-spot], #top-banner, #bottom-ad, #footer, .pagination, .modal, .member, .illust-detail') || el?.classList.contains('member-icon') || url.includes('/asset/') || url.includes('loading.gif') || url.includes('/u/sm/') || url.includes('/u/') || url.includes('favicon') || url.includes('K.png')) return null;

      if (url.includes('/i/sm/')) return url.replace('/i/sm/', '/i/ori/');

    }

    if (isDonmai) {

      if (el?.closest('#top, header, #nav, nav, #sidebar, aside, #page-footer, footer, #notice, #tooltips, #blacklist-box, #saved-searches-nav, .popup-menu-content, #artist-commentary, #original-artist-commentary') || url.includes('danbooru-logo') || url.includes('/packs/') || url.includes('favicon') || url.includes('/static/')) return null;

    }

    // [gelbooru-v3-resolve-first]

    // Только точный <a>Original image</a>. Thumbnail/sample/page URL запрещены.

    if (isGelbooru) {

      return getGelbooruCurrentPageOriginal();

    }

    if ((isBooru || isBooruIo) && !isAIBooru) {

      if (el?.closest('#header, #navbar, #subnavbar, .sidebar, #sidebar, #paginator, #footer, #edit-form, #post-comments, [data-nosnippet]') || url.includes('p.png') || url.includes('/images/p.png') || url.includes('favicon') || url.includes('juicyads') || url.includes('a.magsrv.com')) return null;

    }

    if(isSkebetter && (/^https?:\/\/[^/]*\.dmm\.com\//i.test(url)||el?.closest('[class*="AdManagerBanner"],.horizontal-list-item')))return null;
    if ((!isFanzaHost && (url.includes('dmm.co.jp') || url.includes('fanza.co.jp') || url.includes('doujin-assets'))) || url.includes('lmadps.jp') || url.includes('ademon.net') || url.includes('xaid.jp') || url.includes('/ads/') || el?.closest('[class*="AdManagerBanner"]') || el?.closest('a[rel*="sponsored"]')) {

      return null;

    }

    if (url.includes('profile_images') || url.includes('_normal.') || url.includes('/user-profile/') || url.includes('no_profile') || url.includes('ava=1') || url.includes('/avatar') || el?.classList.contains('rounded-full') || el?.closest('.w-11.h-11')) {

      return null;

    }

    if (url.startsWith('data:') || url.endsWith('.svg') || url.includes('/favicon') || url.includes('/stickers/') || url.includes('/emoji/')) {

      return null;

    }

    // [erocon-v1] Очистка мусора и получение оригиналов для erocon.gger.jp

    if (isErocon) {

      if (el?.closest('header, footer, aside, nav, .left-container, .right-container, .listWithImage, .topboxnoline, .containerimg, .rss-blogroll, .ad, .ads, .advertisement, [data-ad], [class^="ad-"], .ucontainerbox, .pager, .article-sub-category, .article-sub-popular, .article-option, #blog-header, #blog-footer, .sidebar')) {

        return null;

      }

      if (!el?.closest('.imgbox, .article-body, .article-body-inner, .article')) return null;

      const normalizeEroconImage = (value) => {

        if (!value) return null;

        try {

          const u = new URL(value, window.location.href);

          if (/^resize\.blogsys\.jp$/i.test(u.hostname)) {

            const emb = decodeURIComponent(u.href).match(/(https?:\/\/livedoor\.blogimg\.jp\/eroga0721-1vsaopad\/imgs\/[^?#]+)/i);

            if (emb) return normalizeEroconImage(emb[1]);

          }

          if (!/^livedoor\.blogimg\.jp$/i.test(u.hostname)) return null;

          if (!/^\/eroga0721-1vsaopad\/imgs\/[0-9a-f]\/[0-9a-f]\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u.pathname)) return null;

          u.protocol = 'https:';

          u.search = '';

          u.hash = '';

          u.pathname = u.pathname.replace(/-(?:s|m|l)(?=\.[a-z0-9]+$)/i, '');

          return u.href;

        } catch (e) {

          return null;

        }

      };

      const parentHref = el?.closest('a[href]')?.href;

      const parentOriginal = normalizeEroconImage(parentHref)||normalizeEroconImage(el.dataset.original)||normalizeEroconImage(el.dataset.src)||normalizeEroconImage(el.dataset.lazySrc);

      if (parentOriginal) return parentOriginal;

      const direct = normalizeEroconImage(url);

      if (direct) return direct;

      return null;

    }

    // [nijityeki-v1] Обработка оригиналов для nijityeki.blog.jp

    if (isNijityeki) {

      const inArticle = !!el?.closest('#container .article-body, #container article.article, .article-body-inner');

      if (!inArticle) return null;

      if (el?.closest('header, footer, aside, nav, #sidebar, .sidebar-wrap, .plugin-link, .plugin-popular_articles, .plugin-memo, .ldb_menu, [class*="ad"], [class*="banner"]')) return null;

      if (url.includes('parts.blog.livedoor.jp') || url.includes('livedoor.png') || url.includes('favicon')) return null;

      const normalizeNijityekiImage = (value) => {

        if (!value) return null;

        try {

          const u = new URL(value, window.location.href);

          if (/^resize\.blogsys\.jp$/i.test(u.hostname)) {

            const embedded = u.href.match(/(https?:\/\/livedoor\.blogimg\.jp\/nijityeki\/imgs\/[^?#]+)/i);

            if (embedded) return normalizeNijityekiImage(embedded[1]);

          }

          if (!/^livedoor\.blogimg\.jp$/i.test(u.hostname)) return null;

          if (!/^\/nijityeki\/imgs\/[0-9a-f]\/([0-9a-f])\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u.pathname)) return null;

          u.protocol = 'https:';

          u.search = '';

          u.hash = '';

          u.pathname = u.pathname.replace(/-(?:s|m|l)(?=\.[a-z0-9]+$)/i, '');

          return u.href;

        } catch (e) {

          return null;

        }

      };

      const parentHref = el?.closest('a[href]')?.href;

      const parentOriginal = normalizeNijityekiImage(parentHref);

      if (parentOriginal) return parentOriginal;

      const direct = normalizeNijityekiImage(url);

      if (direct) return direct;

      return null;

    }

    if (isHadasirori) {

      const inArticle = !!el?.closest('#container .article-outer.hentry .article-body.entry-content, #container .article-body.entry-content');

      if (!inArticle) return null;

      if (el?.closest('header, footer, aside, nav, .side, .sidewrapper, .plugin-recent_articles_image, .ninja-recommend-block, [class*="ad"], [class*="banner"]')) return null;

      if (url.includes('doujin-assets.dmm.co.jp') || url.includes('pics.dmm.co.jp') || url.includes('ebook-assets.dmm.co.jp')) return null;

      const normalizeHadasiroriImage = (value) => {

        if (!value) return null;

        try {

          const u = new URL(value, window.location.href);

          if (/^resize\.blogsys\.jp$/i.test(u.hostname)) {

            const embedded = u.href.match(/(https?:\/\/livedoor\.blogimg\.jp\/iegamon\/imgs\/[^?#]+)/i);

            if (embedded) return normalizeHadasiroriImage(embedded[1]);

          }

          if (!/^livedoor\.blogimg\.jp$/i.test(u.hostname)) return null;

          if (!/^\/iegamon\/imgs\/[0-9a-f]\/([0-9a-f])\/[^?#]+\.(?:jpe?g|png|gif|webp)$/i.test(u.pathname)) return null;

          u.protocol = 'https:';

          u.search = '';

          u.hash = '';

          u.pathname = u.pathname.replace(/-(?:s|m|l)(?=\.[a-z0-9]+$)/i, '');

          return u.href;

        } catch (e) {

          return null;

        }

      };

      const parentHref = el?.closest('a[href]')?.href;

      const parentOriginal = normalizeHadasiroriImage(parentHref);

      if (parentOriginal) return parentOriginal;

      const direct = normalizeHadasiroriImage(url);

      if (direct) return direct;

      return null;

    }

    const isJpBlogImage = jpBlogs.some(d => url.includes(d)) || url.includes('livedoor') || url.includes('blog.jp') || url.includes('gger.jp');

    if (isJpBlog || isFevian || isJpBlogImage) {

      if (isJpBlog && el?.closest('header, footer, aside, .sidebar, #sidebar, .widget, .related-posts, .crp_related, .post-navigation, .toc_container, [class*="banner"]')) return null;

      if (url.includes('/logo') || url.includes('banner') || url.includes('gravatar') || el?.classList.contains('thumbnail-entry-thumb-image')) return null;

      if (url.includes('.blog.jp') || url.includes('.gger.jp') || url.includes('livedoor')) {

        url = url.replace(/-[sm]\.(jpg|jpeg|png|gif|webp)$/i, '.$1');

      } else {

        url = url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1');

        url = url.replace(/-s-\d+x\d+(\.[a-z0-9]+)$/i, '$1');

      }

      return url.split('?')[0];

    }

    if (isFanzaHost && url.includes('pics.dmm.co.jp')) {

      if (url.match(/p[a-z]\.jpg$/i)) return url.replace(/p[a-z]\.jpg$/i, 'pl.jpg');

    }

    if (isKonachan || url.includes('konachan.')) {

      if (el?.closest('#header, #sidebar, .sidebar, #footer, #paginator, #subnavbar, .directlink-info, #news-ticker') || url.includes('/assets/') || url.includes('logo_') || url.includes('blank-') || url.includes('post-star-') || url.includes('ddl')) return null;

      if (window.location.pathname.includes('/post/show')) {

        const pngLink = document.getElementById('png') || document.getElementById('highres');

        if (pngLink && pngLink.href) return pngLink.href;

      }

      const postLi = el?.closest('li[id^="p"]');

      if (postLi) {

        const postId = postLi.id.replace('p', '');

        if (konachanPostMap.has(postId)) return konachanPostMap.get(postId);

        const directLink = postLi.querySelector('a.directlink');

        if (directLink && directLink.href) return directLink.href;

      }

      if (url.includes('/data/preview/')) return url.replace('/data/preview/', '/image/').replace(/\/[a-f0-9]{2}\/[a-f0-9]{2}\//, '/');

    }

    if (url.includes('pbs.twimg.com/media/')) {

      let clean = url.replace(/:[a-z0-9_-]+$/i, '');

      const parentMedia = el?.closest('a.still-image')?.href || el?.closest('a[href*="pbs.twimg.com/media/"]')?.href;

      if (parentMedia) clean = parentMedia.split('?')[0];

      clean = clean.replace(/([?&])format=webp(&|$)/i, '$1').replace(/&$/, '').replace(/\?$/, '');

      if (clean.includes('?')) {

        clean = clean.replace(/([?&])name=[^&]*/i, '$1name=orig');

        if (!clean.includes('name=orig')) clean += '&name=orig';

      } else {

        clean += '?name=orig';

      }

      return clean;

    }

    if (isPinterest && (!/^https?:\/\/(?:[\w-]+\.)*pinimg\.com\//i.test(url) || /\/(?:avatars|user|profile_images|75x75_RS|30x30_RS)\//i.test(url))) return null;
    if (isPinterest || url.includes('pinimg.com')) return url.replace(/\/(?:[0-9]+x[0-9]*|[0-9]+x)\//, '/originals/');

    if (isBooruIo) {
      // Booru.io's current app uses /p/<id> as the page locator; the actual
      // media URL is resolved in background.js via /api/legacy/entity/<id>.
      const postLink = el?.closest?.('a[href*="/p/"]')?.href || '';
      const pageMatch = window.location.pathname.match(/^\/p\/([\w-]+)/i);
      const locator = postLink || (pageMatch ? window.location.href : '');
      if (locator && /\/p\/[\w-]+/i.test(locator)) return locator;
      if (/\/api\/legacy\/data\//i.test(url)) {
        return new URL(url, window.location.href).href.replace(/\/(?:tr\.)?(?:300x|1000x)\.[a-z0-9]+$/i, '/original');
      }
      return null;
    }

    if (url.includes('/api/legacy/data/')) {
      return new URL(url, window.location.href).href.replace(/\/(?:tr\.)?(?:300x|1000x)\.[a-z0-9]+$/i, '/original');
    }

    if (isDonmai || url.includes('cdn.donmai.us')) {

      const fileUrlAttr = el?.getAttribute('data-file-url') || el?.closest('[data-file-url]')?.getAttribute('data-file-url');

      if (fileUrlAttr) return new URL(fileUrlAttr, window.location.href).href;

      if (window.location.pathname.includes('/posts/') && !window.location.pathname.endsWith('/posts/')) {

        const directOriginal = getBooruOriginalUrl();

        if (directOriginal) return directOriginal;

      }

      return new URL(url, window.location.href).href

        .replace(/\/sample\/([^/]+\/[^/]+\/)sample-/i, '/original/$1')

        .replace(/\/(?:180x180|360x360|720x720|sample|\d+x\d+)\//i, '/original/');

    }

    if (isBooru) {
      if (/(^|\.)rule34\.xxx$/i.test(hostname)){
        if(!el?.closest('.thumb, #image, #image-container, #video-id, .content video, #post-view video, a[href*="s=view"]'))return null;
        if(el.matches('img.webm-thumb'))url=url.replace(/\.jpg(?=[?#]|$)/i,'.webm');
      }
      if (isSafebooru && !el?.closest('.thumb, #image, #image-container, #post-view video, a[href*="s=view"]')) return null;
      // [gelbooru-html-guard-v2]

      // Gelbooru допускает только подтверждённый CDN media URL.

      if (isGelbooru) {

        const directGelbooru = getGelbooruOriginalUrl(el, url);

        if (directGelbooru) return directGelbooru;

        return null;

      }

      if (el?.getAttribute('data-file-url')) return el.getAttribute('data-file-url');

      if (el?.getAttribute('data-large-file-url')) return el.getAttribute('data-large-file-url');

      if (window.location.search.includes('s=view') || el?.id === 'image' || document.getElementById('image')) {

        const directOriginal = getBooruOriginalUrl();

        if (directOriginal) return directOriginal;

      }

      const booruUrl = url

        .replace('/thumbnails/', '/images/')

        .replace('/samples/', '/images/')

        .replace('/preview/', '/images/')

        .replace('/sample/sample-', '/images/')

        .replace('thumbnail_', '')

        .replace('sample_', '');

      return new URL(booruUrl, window.location.href).href;

    }

    const parentLink = el?.closest('a');

    if (parentLink && parentLink.href && !isSkebetter) {

      const href = parentLink.href.split('?')[0];

      if (/\.(jpg|jpeg|png|webp|gif)$/i.test(href) && !href.includes('/thumb') && !href.includes('/preview') && !href.includes('loading.gif')) return parentLink.href;

    }

    if (url.includes('?image_process=') || url.includes('?width=') || url.includes('&width=') || url.includes('?size=')) return url.split('?')[0];

    return url;

  }

  function bestSrcset(value) {
    if (!value) return '';
    let best = '', score = -1;
    for (const part of value.split(/,\s+(?=\S)|,(?=https?:\/\/|\/)|(?<=[\d][wx]),(?=\S)/i)) {
      const [url, descriptor] = part.trim().split(/\s+/);
      if (!url || /^(?:blob:|data:)/i.test(url)) continue;
      const rank = parseFloat(descriptor) || 1;
      if (rank <= score) continue;
      try {
        const candidate = new URL(url, location.href);
        if (/^https?:$/.test(candidate.protocol)) { best=candidate.href; score=rank; }
      } catch (_) {}
    }
    return best;
  }

  function extractSrcCustom(el) {

  if (!el) return null;
  if(isWykop){
    const pattern=/^https:\/\/(?:www\.)?wykop\.pl\/cdn\/[^?#]+\.(?:png|webp|jpe?g|gif)(?:[?#]|$)/i;
    return [el.dataset.original,bestSrcset(el.dataset.srcset||el.srcset),el.dataset.src,el.currentSrc,el.src].map(v=>mediaAddress(v,pattern)).find(Boolean)||'';
  }
  // [bsky-v1] Берём только CDN feed_* изображения Bluesky. Видео/HLS не подхватываем.

  if (isBluesky) {

    const candidates = [

      el.getAttribute?.('data-src'),

      el.currentSrc,

      el.src,

      el.getAttribute?.('src'),

    ];

    const srcset = el.getAttribute?.('data-srcset') || el.getAttribute?.('srcset') || '';

    if (srcset) candidates.push(...srcset.split(',').map(s => s.trim().split(/\s+/)[0]).filter(Boolean));

    for (const candidate of candidates) {

      if (typeof candidate !== 'string' || !candidate) continue;

      if (/^https?:\/\/cdn\.bsky\.app\/img\/(?:feed_fullsize|feed_thumbnail|feed_small)\/plain\/did:[^/]+\/[^/?#]+/i.test(candidate)) {

        // [bsky-download-fix-v4] В очередь кладём максимальный feed-размер.

        return candidate

          .replace('/img/feed_thumbnail/', '/img/feed_fullsize/')

          .replace('/img/feed_small/', '/img/feed_fullsize/');

      }

    }

    return null;

  }

  // [telegram-common-extract-v2]

    if (isTelegram) {

    const candidate = el.getAttribute?.('data-uas-telegram-url') || el.currentSrc || el.src || el.audio?.currentSrc || el.audio?.src || '';

    return /^(?:https?:)?\/\//i.test(candidate) || /^blob:https?:\/\/[^/]+\//i.test(candidate) ? candidate : null;

  }

  if (isIslaDeMuerta) {

    if (el.closest?.('.avatar, a[href*="/user/"], a[href*="/community/"], nav, header, footer, #footer, #rtb, .jumbotron, .navbar, .page, #version') || el.classList?.contains('avatar')) {

      return null;

    }

    const scrambleLarge = el.getAttribute?.('data-scramble-large');

    if (scrambleLarge && !scrambleLarge.startsWith('data:') && !scrambleLarge.includes('spinner')) {

      return scrambleLarge;

    }

    const dataLink = el.getAttribute?.('data-link');

    if (dataLink && !dataLink.startsWith('data:') && !dataLink.includes('spinner')) {

      return dataLink;

    }

    const dataFallback = el.getAttribute?.('data-fallback');

    if (dataFallback && !dataFallback.startsWith('data:') && !dataFallback.includes('spinner') && !dataFallback.includes('image-deleted')) {

      return dataFallback;

    }

    const parentA = el.closest?.('a[href]');

    if (parentA && parentA.href && /\.(jpe?g|png|gif|webp)(?:\?.*)?$/i.test(parentA.href) && !parentA.href.includes('spinner') && !parentA.classList?.contains('sr-only')) {

      return parentA.href;

    }

  }

  if (isTruyenHentai) {

    if(el.tagName==='IMG'&&directVideo701(el.closest('.grid-item--media-card')?.querySelector('video'),truyenVideo701))return null;
    if(el.tagName!=='VIDEO' && el.closest('#hostedvideo')?.querySelector('video'))return null;
    const thSrc = truyenSource(el);
    if(el.tagName==='VIDEO')return thSrc;
    if (thSrc && !thSrc.startsWith('data:') && !thSrc.includes('loading.gif') && !thSrc.includes('imagenotfound.png')) {

      return thSrc;

    }

  }

  const parentA = el.closest('a[href]');

  if (el.tagName!=='VIDEO' && parentA && parentA.href && /\.(jpe?g|png|gif|webp)(?:\?.*)?$/i.test(parentA.href) && !parentA.href.includes('loading.gif')) {

      return parentA.href;

  }

  if (el.tagName === 'FIGURE' || el.tagName === 'DIV' || el.tagName === 'SPAN') {

    const bg = el.style?.backgroundImage || window.getComputedStyle(el)?.backgroundImage;

    if (bg && bg.includes('url(')) {

      const m = bg.match(/url\(["']?([^"')]+)["']?\)/i);

      if (m && m[1] && !m[1].startsWith('data:')) return m[1];

    }

  }

  if (el.tagName === 'VIDEO') {

    const sources = Array.from(el.querySelectorAll('source'));

    if (sources.length > 0) {

      let best = '', score = -1;
      for (const source of sources) {
        const candidate = source.src || source.getAttribute('data-src') || '';
        if (!candidate || /^(?:blob:|data:)/i.test(candidate)) continue;
        if (/\.(?:m3u8|mpd)(?:[?#]|$)/i.test(candidate)||/mpegurl|dash\+xml/i.test(source.type))continue;
        const dims = candidate.match(/(?:^|[\/_-])(\d{2,5})x(\d{2,5})(?:[\/_.-]|$)/i);
        const height = Number(source.getAttribute('height')) || parseInt(source.dataset.quality || source.getAttribute('label'),10)
          || Number(candidate.match(/(?:^|[\/_-])(\d{3,4})p\b/i)?.[1]) || 0;
        const pixels = dims ? Number(dims[1])*Number(dims[2]) : height*height*16/9;
        const rank = pixels*2 + Number(/\.mp4(?:[?#]|$)/i.test(candidate) || source.type === 'video/mp4');
        if (rank > score) { score=rank; best=candidate; }
      }
      if (best) return new URL(best, location.href).href;
    }

    const v = el.currentSrc || el.src || el.getAttribute('data-src');

    if (v && !v.startsWith('blob:') && !v.startsWith('data:') && !/\.(?:m3u8|mpd)(?:[?#]|$)/i.test(v)) return v;

  }

  if (el.tagName === 'SOURCE') {

    const s = el.src || el.getAttribute('src');

    if (s && !s.startsWith('blob:') && !s.startsWith('data:')) return s;

  }

  if (el.parentElement?.tagName === 'PICTURE' && !el.dataset.original && !el.dataset.fileUrl) {
    const best=bestSrcset(pictureSet(el));
    if(best)return best;
  }

  const dataSrc = el.getAttribute?.('data-original') || el.getAttribute?.('data-hero-gate-src') || el.getAttribute?.('data-file-url') || el.getAttribute?.('data-large-file-url') || el.getAttribute?.('data-src') || el.getAttribute?.('data-lazy-src') || el.getAttribute?.('data-image');

  if(dataSrc && !dataSrc.includes('loading.gif')){
    try{
      const dataUrl=new URL(dataSrc,document.baseURI);
      if(/^https?:$/.test(dataUrl.protocol)&&!dataUrl.username&&!dataUrl.password)return dataUrl.href;
    }catch{}
  }

  const responsive = bestSrcset(el.getAttribute('data-srcset') || el.getAttribute('srcset'));
  if (responsive) return responsive;
  if (el.tagName === 'IMG') {
    for (const candidate of [el.currentSrc, el.src]) {
      if (candidate && !/^(?:data:|about:)/i.test(candidate) && !candidate.includes('loading.gif')) return candidate;
    }
  }

  const style = el.getAttribute?.('style') || '';

  if (style.includes('url(')) {

    const match = style.match(/url\(["']?([^"')]+)["']?\)/i);

    if (match && match[1] && !match[1].startsWith('data:')) return match[1];

  }

  return null;

}

  function isOpenedImage(targetElement, isViewerModal) {

    if (isViewerModal) return true;

    if (isPixiv && (window.location.pathname.includes('/artworks/') || targetElement.closest('.gtm-expand-full-size-illust'))) return true;

    if (isBooru && (targetElement.id === 'image' || targetElement.closest('#image-container, .image-container'))) return true;

    try {

      const cs = window.getComputedStyle(targetElement);

      if (cs.position === 'absolute' || cs.position === 'fixed') {

        if (cs.top.includes('50%') || cs.left.includes('50%') || targetElement.style.top === '50%' || targetElement.style.left === '50%') return true;

        if (cs.transform && cs.transform !== 'none' && (cs.transform.includes('matrix') || cs.transform.includes('translate'))) return true;

      }

      const r = targetElement.getBoundingClientRect();

      if (r.width > window.innerWidth * 0.5 && r.height > window.innerHeight * 0.35) return true;

    } catch (e) {}

    return false;

  }

  function applyTogglePosition(btn, posStr) {

    const isBottom = posStr.includes('bottom');

    const isRight = posStr.includes('right');

    const vProp = isBottom ? 'bottom' : 'top';

    const vOther = isBottom ? 'top' : 'bottom';

    const hProp = isRight ? 'right' : 'left';

    const hOther = isRight ? 'left' : 'right';

    const vMatch = posStr.match(/(?:top|bottom):\s*([^;]+)/i);

    const hMatch = posStr.match(/(?:left|right):\s*([^;]+)/i);

    const vVal = vMatch ? vMatch[1].trim() : (isBottom ? '12px' : '10px');

    const hVal = hMatch ? hMatch[1].trim() : '10px';

    btn.style.removeProperty('inset');

    btn.style.setProperty(vProp, vVal, 'important');

    btn.style.setProperty(vOther, 'auto', 'important');

    btn.style.setProperty(hProp, hVal, 'important');

    btn.style.setProperty(hOther, 'auto', 'important');

  }

  // [bsky-overlay-fix-v3]

  // Bluesky не терпит изменения layout-структуры media-контейнера.

  // Поэтому кнопка для Bluesky живёт в отдельном fixed overlay и никогда

  // не вставляется внутрь IMG/Picture/Figure/поста.

  // The VK photo component owns its entire subtree and its loading styles.
  // Position independent controls in document.body without touching the posts.
  const vkPromoSelector = [
    '[data-ad]', '[data-ad-data]', '[data-ad-marker]', '[data-ad-id]', '[data-promo-post-hash]',
    '[data-is-ad="true"]','[data-is-ad="1"]','[data-promoted="true"]',
    '[data-testid="ad"]','[data-testid^="ads_"]','[data-testid*="advert"]',
    '[data-testid*="post_promo"]','[data-testid*="post-promo"]',
    '.vkuiIcon--logo_vk_ads_12','[class*="LeftAds__"]','.ads_ad_box','.wall_marked_as_ads',
    '[aria-label="Реклама"]','[aria-label="Sponsored"]'
  ].join(',');
  function vkAd(el){
    if(!el)return false;
    if(el.closest(vkPromoSelector))return true;
    const post=el.closest('[data-post-id],[data-testid="post"],.wall_item,.post,article,.feed_row');
    if(!post)return false;
    return Array.from(post.querySelectorAll(vkPromoSelector)).some(marker=>
      marker.closest('[data-post-id],[data-testid="post"],.wall_item,.post,article,.feed_row')===post);
  }
  const bskyOverlayEntries = new Map();
  const separateToggles = !!site72||isVk||isBluesky||isMomon||isArtmug||isWykop||isSotwe;
  const vkResize = (separateToggles||universal) ? new ResizeObserver(()=>scheduleBskyOverlayPosition()) : null;
  if(vkResize){
    vkResize.observe(document.body);
    document.addEventListener('load',e=>{if(e.target?.tagName==='IMG')scheduleBskyOverlayPosition();},true);
  }
  function scanVkPhotos(selector,limit,useHistory){
    const valid=new Map(), ads=new Set();
    let changed=false;
    for(const el of document.querySelectorAll(selector)){
      const raw=extractSrcCustom(el);
      if(vkAd(el)){
        for(const candidate of [raw,el.currentSrc,el.src,el.dataset.src]){
          if(candidate && /^https?:\/\//i.test(candidate))ads.add(getImageKey(candidate));
        }
        continue;
      }
      if(el.closest('[data-video],a[href^="/video"],[data-testid*="video-thumb"]'))continue;
      const original=resolveOriginalUrl(raw,el);
      if(!original)continue;
      const key=getImageKey(original);
      if(key&&!valid.has(key))valid.set(key,{el,original,raw});
    }
    for(const [key,entry] of bskyOverlayEntries){
      if(entry.el.isConnected&&vkAd(entry.el))ads.add(key);
      if(valid.get(key)?.el===entry.el && valid.get(key)?.original===entry.btn._uasItem.url)continue;
      vkResize.unobserve(entry.el);
      entry.btn.remove();
      bskyOverlayEntries.delete(key);
    }
    // A genuine post may share the same photo. Only discard confirmed ads.
    for(const key of valid.keys())ads.delete(key);
    if(ads.size)gallery?.excludeAds(ads);
    for(const key of ads){
      if(!key||valid.has(key)||state.inProgressKeys.has(key))continue;
      if(state.readyToDownload.delete(key))changed=true;
      temporarilyOff.delete(key);
    }
    for(const [key,{el,original,raw}] of valid){
      const previous=state.readyToDownload.get(key);
      if(!previous&&limit>0&&state.readyToDownload.size>=limit)continue;
      if(!state.inProgressKeys.has(key)&&!state.ignoredKeys.has(key)&&!state.clearedNewKeys.has(key)&&
         (!useHistory||!state.downloadedHistory.has(key))&&previous?.url!==original){
        state.readyToDownload.set(key,{url:original,previewUrl:raw,isVideo:false});
        changed=true;
      }
      rememberContext(el,key,original);
      if(!allowed(el,key))continue;
      attachBlueskyCheckbox(el,key,original,raw);

    }
    scheduleBskyOverlayPosition();
    if(changed){persistQueue();updateUI();}
    if(limit>0&&state.readyToDownload.size>=limit&&state.isScrolling)stopAutoScroll();
  }

  let bskyOverlayRaf = 0;

  function scheduleBskyOverlayPosition() {

    if (bskyOverlayRaf) return;

    bskyOverlayRaf = requestAnimationFrame(() => {

      bskyOverlayRaf = 0;

      const moves=[];
      const width=innerWidth,height=innerHeight;
      for(const [key,entry] of bskyOverlayEntries){
        const {el,btn}=entry;
        if(!el?.isConnected||!btn?.isConnected){
          if(el)vkResize?.unobserve(el);
          moves.push([entry,null]);bskyOverlayEntries.delete(key);continue;
        }
        const rect=el.getBoundingClientRect(), margin=isBluesky?8:6;
        const x=Math.round(rect.left+margin),y=Math.round(rect.top+margin);
        const visible=rect.width>=35&&rect.height>=35&&x>=0&&y>=0&&
          x+26<=width&&y+26<=height&&getComputedStyle(el).visibility!=='hidden';
        const position=visible?x+','+y:'hidden';
        if(position!==entry.position) moves.push([entry,position,x,y]);
      }
      for(const [entry,pos,x,y] of moves){
        const btn=entry.btn;
        if(pos===null){btn.remove();continue;}
        entry.position=pos;
        const show=pos!=='hidden';
        btn.style.setProperty('display',show?'flex':'none','important');
        if(show){
          btn.style.setProperty('left',x+'px','important');
          btn.style.setProperty('top',y+'px','important');
        }
      }
    });
  }

  if ((separateToggles || universal) && !window.__UAS_BSKY_OVERLAY_LISTENERS__) {

    window.__UAS_BSKY_OVERLAY_LISTENERS__ = true;

    window.addEventListener('scroll', scheduleBskyOverlayPosition, { passive: true, capture: true });

    window.addEventListener('resize', scheduleBskyOverlayPosition, { passive: true });

  }

  function attachBlueskyCheckbox(el, key, original, rawSrc) {

    if (!el || !key || !original) return;

    let entry = bskyOverlayEntries.get(key);

    if (entry && entry.el !== el) {

      vkResize?.unobserve(entry.el);
      try { entry.btn.remove(); } catch (_) {}

      bskyOverlayEntries.delete(key);

      entry = null;

    }

    if (entry && entry.btn?.isConnected) {

      entry.el = el;

      if(entry.btn._uasItem.url!==original||entry.btn._uasItem.previewUrl!==rawSrc) {
        entry.btn._uasItem={url:original,previewUrl:rawSrc,isVideo:(site72||universal||isBluesky||isSotwe)&&isVideoElement(el,original)};
        entry.btn.dataset.isVideo=String(entry.btn._uasItem.isVideo);
      }

      if(isBluesky&&!universal)entry.btn.dataset.url = original;

      if (typeof entry.btn._updateVisual === 'function') entry.btn._updateVisual();

      scheduleBskyOverlayPosition();

      return;

    }


    const toggleBtn = document.createElement('div');

    toggleBtn.className = 'art-saver-card-toggle art-saver-bsky-overlay';

    toggleBtn.dataset.key = key;

    if(isBluesky&&!universal)toggleBtn.dataset.url = original;
    toggleBtn.dataset.isVideo = String((site72||universal||isBluesky||isSotwe)&&isVideoElement(el,original));
    toggleBtn._uasItem = { url: original, previewUrl: rawSrc, isVideo: (site72||universal||isBluesky||isSotwe)&&isVideoElement(el,original) };

    toggleBtn.title = t('queuedTitle');

    toggleBtn.style.cssText = `

      position: fixed !important;

      z-index: 2147483647 !important;

      width: 32px !important;

      height: 32px !important;

      border-radius: 8px !important;

      display: flex !important;

      align-items: center !important;

      justify-content: center !important;

      cursor: pointer !important;

      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5) !important;

      backdrop-filter: blur(8px) !important;

      -webkit-backdrop-filter: blur(8px) !important;

      pointer-events: auto !important;

      user-select: none !important;

      box-sizing: border-box !important;

      margin: 0 !important;

      padding: 0 !important;

      line-height: 1 !important;

      transform: none !important;

      float: none !important;

      clear: none !important;

      touch-action: manipulation !important;

    `;

    function updateToggleVisual() {
      updateFilter(toggleBtn, key, toggleBtn._uasItem);

      {
        const signature=[uasLanguage,historyCheckbox.checked,state.ignoredKeys.has(key),state.inProgressKeys.has(key),state.clearedNewKeys.has(key),state.downloadedHistory.has(key),state.readyToDownload.has(key)].join('|');
        if(toggleBtn._signature===signature)return;
        toggleBtn._signature=signature;
      }
      const isIgnored = state.ignoredKeys.has(key);
      const isDownloaded = state.downloadedHistory.has(key);

      const isQueued = state.readyToDownload.has(key);

      const isClearedNew = state.clearedNewKeys.has(key);

      const isInProgress = state.inProgressKeys.has(key);

      let background = currentTheme.primary;

      let icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

      let title = t('photoQueuedTitle');

      if (isIgnored) {

        background = 'rgba(18,18,18,0.82)';

        icon = '';

        title = t('ignoredTitle');

      } else if (isInProgress) {

        background = '#f39c12';

        icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

        title = t('downloadingTitle');

      } else if (isClearedNew && !isQueued) {

        background = 'rgba(110,110,110,0.80)';

        icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="12" x2="18" y2="12"/><line x1="12" y1="6" x2="12" y2="18"/></svg>`;

        title = t('clearedTitle');

      } else if (isDownloaded && !isQueued && historyCheckbox?.checked) {

        background = '#27ae60';

        icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

        title = t('downloadedTitle');

      }

      toggleBtn.dataset.status = isIgnored ? 'ignored' : (isInProgress ? 'downloading' : (isClearedNew && !isQueued ? 'cleared-new' : (isDownloaded && !isQueued ? 'downloaded' : 'active')));

      toggleBtn.title = title;

      toggleBtn.style.setProperty('background', background, 'important');

      toggleBtn.style.setProperty('border', isIgnored ? '2px solid rgba(255,255,255,0.5)' : 'none', 'important');

      toggleBtn.innerHTML = icon;

    }

    toggleBtn._updateVisual = updateToggleVisual;

    ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'click'].forEach(evt => {

      toggleBtn.addEventListener(evt, e => {

        e.stopPropagation();

        if (evt === 'mousedown' || evt === 'pointerdown') e.preventDefault();

      }, { passive: false });

    });

    toggleBtn.addEventListener('click', async (e) => {

      e.preventDefault();

      e.stopPropagation();

      if (!isContextValid()) return;
      if (state.inProgressKeys.has(key) || changeRange(e, toggleBtn)) return;
      if (state.readyToDownload.has(key)) temporarilyOff.set(key, state.readyToDownload.get(key));

      const isIgnored = state.ignoredKeys.has(key);

      const isQueued = state.readyToDownload.has(key);

      const isClearedNew = state.clearedNewKeys.has(key);

      if (isClearedNew) {

        state.clearedNewKeys.delete(key);

        state.ignoredKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || toggleBtn._uasItem);

      } else if (isIgnored) {

        state.ignoredKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || toggleBtn._uasItem);

      } else if (isQueued) {

        state.readyToDownload.delete(key);

        state.ignoredKeys.add(key);

      } else {

        state.ignoredKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || toggleBtn._uasItem);

      }

      updateToggleVisual();

      try {

        if (state.readyToDownload.has(key)) temporarilyOff.delete(key);
        refreshToggles();
        await chrome.storage.local.set({ [`ignored_${siteKey}`]: Array.from(state.ignoredKeys) });

      } catch (_) {}

      persistQueue();

      updateUI();

    });

    if(!isBluesky||universal){
      toggleBtn.classList.replace('art-saver-bsky-overlay','art-saver-vk-overlay');
      toggleBtn.style.setProperty('display','none','important');
      toggleBtn.style.setProperty('width','26px','important');
      toggleBtn.style.setProperty('height','26px','important');
      toggleBtn.style.setProperty('z-index','99','important');
    }
    document.body.appendChild(toggleBtn);

    entry = { el, btn: toggleBtn };

    bskyOverlayEntries.set(key, entry);
    vkResize?.observe(el);

    updateToggleVisual();

    scheduleBskyOverlayPosition();

  }

  function attachCheckbox(el, key, original, rawSrc) {

    if (!el || !key) return;

    if(!isTelegram&&!allowed(el,key))return false;
    rememberContext(el,key,original);
    // [bsky-overlay-fix-v3] Никогда не трогаем DOM/стили медиа Bluesky.

    if (separateToggles) {

      attachBlueskyCheckbox(el, key, original, rawSrc);

      return;

    }

    let targetElement = el;

    if (el.parentElement && el.parentElement.tagName === 'PICTURE') {

      targetElement = el.parentElement;

    }

    const cached = toggleCache.get(targetElement);
    if (cached?.button.isConnected && cached.parent === targetElement.parentElement &&
        cached.key === key && cached.url === original && cached.path === location.href &&
        (cached.viewer || cached.host.contains(targetElement))) {
      cached.button._updateVisual();
      return;
    }
    if (cached) { cached.button.remove(); toggleCache.delete(targetElement); }

    const isViewerModal = isTelegram

      ? !!targetElement.closest('#MediaViewer, .media-viewer-whole, #StoryViewer, #stories-viewer')

      : !!(

          targetElement.closest('[role="dialog"], [aria-modal="true"], .pswp, .lightbox, [class*="lightbox"], [class*="viewer"], [class*="modal"], [id*="modal"], [id*="viewer"], [id*="lightbox"], #pv_box, #pv_photo, zoomable-img, .media-lightbox-img') ||

      targetElement.classList.contains('media-lightbox-img') ||

      (isPixiv && (targetElement.closest('.gtm-expand-full-size-illust') || window.location.pathname.includes('/artworks/'))) ||

      (isBooru && (targetElement.id === 'image' || targetElement.closest('#image-container, .image-container')))

    );

    const isViewer = isViewerModal || (!targetElement.closest('article, li, figure, .grid-card__media, .post-single, .entry-content, #the-content, .post_content, .article-body, .wp-block-image, .thumb, .gallery, .lg-thumb, .sm-thumb') && isOpenedImage(targetElement, false));

    let host = null;

    let insertAnchor = null;

    if (isViewer) {

      host = document.body;

    // [telegram-common-host-v1]

    } else

    if (isTelegram) {

      host = targetElement.closest('.album-item, .media-grid-item, .media-inner, .bubble-media, .bubble-content-media, .attachment-media, [data-uas-telegram-media-host]') || targetElement.parentElement;

      if (host && (host.tagName === 'IMG' || host.tagName === 'VIDEO' || host.tagName === 'AUDIO')) {

        host = host.parentElement;

      }

    } else if (isEHentai) {
      host =
        targetElement.closest('#gdt a[href*="/s/"], #i3') ||
        targetElement.parentElement;
    } else if (isBluesky) {

      // [bsky-layout-fix-v2]

      // Не меняем DOM-структуру картинки Bluesky: особенно важно не

      // вставлять DIV внутрь <picture>, иначе браузер может перестать

      // отображать само изображение.

      const bskyFigure = targetElement.closest('figure');

      if (bskyFigure && bskyFigure.querySelectorAll('img').length <= 1) {

        host = bskyFigure;

      } else {

        let bskyHost = targetElement.parentElement;

        // <picture> допускает source/img, но не произвольную DIV-обёртку.

        // Поэтому переносим host на контейнер СНАРУЖИ picture.

        if (bskyHost?.tagName === 'PICTURE') {

          bskyHost = bskyHost.parentElement;

        }

        if (!bskyHost || bskyHost.tagName === 'IMG') {

          bskyHost = bskyHost?.parentElement || null;

        }

        host = bskyHost;

      }

      // Главное правило: для Bluesky никакого generic wrapper вокруг IMG.

      if (!host) host = targetElement.parentElement;

    } else if (isTruyenHentai) {

      host = targetElement.closest('.grid-card__media, .media-wrapper figure, .blog-gallery ul li') || targetElement.parentElement;

    } else if (isSotwe) {

      host = targetElement.closest('.media-carousel-image, .video-player-container, .v-carousel__item, .v-window-item') ||

             targetElement.closest('.tweet-card') ||

             targetElement.parentElement;

    } else if (isIslaDeMuerta) {

      host = targetElement.closest('a[href], .art-saver-card-wrap') || targetElement.parentElement;

    } else if (isM4ex) {

      host = targetElement.closest('a[href*="m4ex_box"]') || targetElement.parentElement;

    } else if (isErocon) {

      host = targetElement.closest('a[href*="livedoor.blogimg.jp"]') || targetElement.closest('.imgbox') || targetElement.parentElement;

    } else if (isScrolller) {

      host = targetElement.closest('[class*="picture"], [class*="media"], [class*="card"], [class*="item"], [class*="container"]') ||

             (targetElement.parentElement?.tagName !== 'PICTURE' ? targetElement.parentElement : targetElement.parentElement.parentElement);

    } else if (isNijiero) {

      host = targetElement.closest('figure.wp-block-image, .wp-block-image, figure.eye-catch, .eye-catch, .entry-card-wrap .entry-card-thumb, .entry-card-thumb, .entry-card-wrap') || targetElement.parentElement;

    } else if (isHentaiWitch) {

      host = targetElement.closest('figure.wp-block-image, .wp-block-image, figure.eye-catch, .eye-catch, .entry-card-thumb, .navi-entry-card-thumb, .popular-entry-card-thumb, .new-entry-card-thumb, .entry-card-wrap') || targetElement.parentElement;

    } else if (isFemmeDoll) {

      host = targetElement.closest('figure.wp-block-image, .wp-block-image, figure.p-articleThumb, .p-articleThumb, .p-postList__item, .p-postList__thumb, .c-postThumb') || targetElement.parentElement;

    } else if (isPixAI) {

      host = targetElement.closest('a[href*="/post/"], a[href*="/artwork/"]') || targetElement.closest('article');

    } else if (isWallhaven) {

      // Wallhaven's native card is already a correctly positioned figure.thumb.
      // Never create art-saver-card-wrap around its image.
      host = targetElement.closest('figure.thumb[data-wallpaper-id], figure.thumb') || targetElement.parentElement;

    } else if (isAIBooru) {

      host = targetElement.closest('article.post-preview') || targetElement.closest('#post-view');

    } else if (isPixiv) {

      host = targetElement.closest('.group.relative, [class*="BaseThumbnailFlex"]') ||

             targetElement.closest('a[href*="/artworks/"]')?.parentElement ||

             targetElement.parentElement;

    } else if (isReddit) {

      const redditPost = targetElement.closest('shreddit-post, article, .Post, .post, [data-testid="post-container"]');

      const redditActionRow = redditPost?.querySelector?.('[data-testid="action-row"], [slot="action-row"], shreddit-post-action-bar, rpl-action-bar') ||

                              redditPost?.shadowRoot?.querySelector?.('[data-testid="action-row"], shreddit-post-action-bar, rpl-action-bar') ||

                              redditPost?.querySelector?.('div.shreddit-post-container[aria-label*="Actions"]');

      if (redditActionRow) {

        host = redditActionRow;

        insertAnchor = redditActionRow.querySelector('.ms-auto') ||

                       redditActionRow.querySelector('slot[name="action-row-whitespace"]') ||

                       null;

      } else {

        host = targetElement.closest('[slot="post-media-container"]') || targetElement.parentElement;

      }

    } else if (isPlurk) {

      const plurkBox = targetElement.closest('.plurk, .plurk_cnt');

      if (plurkBox) {

        let plurkBadgeWrap = plurkBox.querySelector('.art-saver-plurk-badges');

        if (!plurkBadgeWrap) {

          plurkBadgeWrap = document.createElement('div');

          plurkBadgeWrap.className = 'art-saver-plurk-badges';

          plurkBadgeWrap.style.cssText = 'position: absolute !important; top: -8px !important; right: -6px !important; z-index: 2147483647 !important; display: flex !important; flex-direction: row !important; gap: 4px !important; pointer-events: auto !important;';

          plurkBox.appendChild(plurkBadgeWrap);

        }

        host = plurkBadgeWrap;

      } else {

        host = targetElement.parentElement;

      }

    } else if (isZerochan) {

      host = targetElement.closest('li[data-id] > div') || targetElement.closest('li[data-id]') || targetElement.parentElement;

    } else if (isKonachan || isYandere) {

      host = targetElement.closest('.inner') || targetElement.closest('li[id^="p"] .inner') || targetElement.parentElement;

    } else if (isRule34Us) {

      host = targetElement.closest('.thumbail-container > div,.thumbnail-container > div') || targetElement.closest('.content_push');

    } else if (isR34App) {

      host = targetElement.closest('figure') || targetElement.closest('li[data-virtual-key]');

    } else if (isJoyReactor) {

      host = targetElement.closest('.image-zoom-unzoomed, .image.zoomed-image, .image, .post-content, .post_content') || targetElement.parentElement;

    } else if (isRule34Gg) {

      host = targetElement.closest('.media');

    } else if (isGelbooru) {

      host = targetElement.closest('article.thumbnail-preview') ||

             targetElement.closest('#post-view') ||

             targetElement.parentElement;

    } else if (isFevian) {

      host = targetElement.closest('.trim');

    } else if (isVanlett) {

      host = targetElement.closest('.attachment, .still-image, .photo-rail-grid a') || targetElement.parentElement;

    } else if (isKurocore) {

      host = targetElement.closest('.illust-image');

    } else if (isDonmai) {

      host = targetElement.closest('.post-preview-container, article.post-preview');

    } else if (isBooruIo) {

      host = targetElement.closest('.card');

    } else if (isSafebooru || isBooru) {

      host = targetElement.closest('.thumb, span.thumb');

    } else if (isPinterest) {

      const pin = targetElement.closest('[data-test-id="pin"], [data-test-id="pinrep"], [data-grid-item="true"], div[role="listitem"]');

      const moreBtn = pin?.querySelector('[data-test-id="more-actions-button"]') ||

                      pin?.querySelector('button[aria-label*="действия"], button[aria-label*="actions"], button[aria-label*="More"]') ||

                      pin?.querySelector('svg path[d*="M2.5 9.5"]')?.closest('button');

      if (moreBtn) {

        insertAnchor = moreBtn.closest('.nnftW_') || moreBtn.closest('[aria-label]') || moreBtn;

        host = insertAnchor.parentElement || pin;

      } else {

        host = pin?.querySelector('[data-test-id="pinrep-footer"]') ||

               pin?.querySelector('[data-test-id="contentLayer"]') ||

               pin;

      }

    }

    const isSpecialHost = isJoyReactor || (isWallhaven && !!host) ||



                          (isReddit && !!host && host !== targetElement.parentElement) ||

                          isPlurk || isPixiv || isPinterest || isViewer || isSotwe || isTruyenHentai || isTelegram || isEHentai;

    const isMultiImageContainer = !isSpecialHost && host && (

      host.querySelectorAll('img').length > 1 ||

      host.classList.contains('post') ||

      host.classList.contains('post_content') ||

      host.classList.contains('entry-content') ||

      host.classList.contains('content_main') ||

      host.id === 'the-content' ||

      host.id === 'content-section'

    );

    if (!host || (!isBluesky && isMultiImageContainer) || (host === document.body && !isViewer) ||

        (!isBluesky && (host.tagName === 'IMG' || host.tagName === 'PICTURE' || host.tagName === 'VIDEO' || host.tagName === 'AUDIO'))) {

      let wrapper = targetElement.parentElement;

      if (!wrapper || !wrapper.classList.contains('art-saver-card-wrap')) {

        wrapper = document.createElement('div');

        wrapper.className = 'art-saver-card-wrap';

        wrapper.style.cssText = 'position: relative !important; display: inline-block !important; line-height: 0 !important; max-width: 100% !important; vertical-align: middle !important;';

        targetElement.parentNode.insertBefore(wrapper, targetElement);

        wrapper.appendChild(targetElement);

      }

      host = wrapper;

    }

    if (!host) return;

    const keySelector = (typeof CSS !== 'undefined' && CSS.escape)

      ? `.art-saver-card-toggle[data-key="${CSS.escape(key)}"]`

      : `.art-saver-card-toggle[data-key="${key}"]`;

    const existingScope = (isPinterest ? targetElement.closest('[data-test-id="pin"], [data-test-id="pinrep"], [data-grid-item="true"]') : null) || host;

    const existingSameKey = existingScope?.querySelector(keySelector);

    if (existingSameKey && (!isViewer || existingSameKey._uasTarget === targetElement)) {

      if (existingSameKey.parentElement === host) {

        if (typeof existingSameKey._updateVisual === 'function') {

          existingSameKey._updateVisual();

        }

        return;

      }

      existingSameKey.remove();

    }

    if (host && !host.classList.contains('art-saver-plurk-badges')) {

      const otherToggle = !isViewer && host.querySelector(':scope > .art-saver-card-toggle');

      if (otherToggle && otherToggle.dataset.key !== key && !isBluesky) otherToggle.remove();

    }

    try {

      const cs = window.getComputedStyle(host);

      if (cs.position === 'static') host.style.setProperty('position', 'relative', 'important');

      if (cs.display === 'inline' && !isPixiv) host.style.setProperty('display', 'inline-block', 'important');

    } catch (e) {}

    const isVid = (typeof isVideoElement === 'function' && isVideoElement(targetElement, original));

    const toggleBtn = document.createElement('div');

    toggleBtn.className = 'art-saver-card-toggle';

    toggleBtn.dataset.key = key;

    toggleBtn.dataset.isVideo = isVid ? 'true' : 'false';
    toggleBtn._uasItem = { url: original, previewUrl: rawSrc, isVideo: isVid };

    function updateToggleVisual() {
      const media = updateFilter(toggleBtn, key, toggleBtn._uasItem);
      const signature = [uasLanguage, media, historyCheckbox.checked, state.ignoredKeys.has(key),
        state.inProgressKeys.has(key), state.clearedNewKeys.has(key), state.downloadedHistory.has(key),
        state.readyToDownload.has(key)].join('|');
      if (toggleBtn._signature === signature) return;
      toggleBtn._signature = signature;

      const isIgnored = state.ignoredKeys.has(key);

      const isDownloaded = state.downloadedHistory.has(key);

      const isQueued = state.readyToDownload.has(key);

      const isClearedNew = state.clearedNewKeys.has(key);

      const isInProgress = state.inProgressKeys.has(key);

      const useHistory = historyCheckbox ? historyCheckbox.checked : true;

      if(isTruyenHentai&&!isQueued&&!isIgnored&&!isDownloaded&&!isInProgress&&!isClearedNew&&
          !isVid&&el.closest('.grid-item--media-card')?.querySelector('.grid-card__format--video')){
        toggleBtn.dataset.status='cover';
        toggleBtn.title=uasLanguage==='en'?'Select cover only':'Выбрать только обложку';
        toggleBtn.style.setProperty('background','rgba(18,18,18,0.75)','important');
        toggleBtn.style.setProperty('border','2px solid rgba(255,255,255,0.65)','important');
        toggleBtn.textContent='';
        return;
      }
      if (!isJoyReactor) targetElement.style.transition = 'opacity 0.2s ease, filter 0.2s ease';

      if (isIgnored) {

        toggleBtn.dataset.status = 'ignored';

        toggleBtn.title = t('ignoredTitle');

        toggleBtn.style.setProperty('background', 'rgba(18, 18, 18, 0.75)', 'important');

        toggleBtn.style.setProperty('border', '2px solid rgba(255, 255, 255, 0.5)', 'important');

        toggleBtn.innerHTML = '';

        if (!isJoyReactor) targetElement.style.opacity = '0.35';

        if (!isJoyReactor) targetElement.style.filter = 'grayscale(100%)';

      } else if (isInProgress) {

        toggleBtn.dataset.status = 'downloading';

        toggleBtn.title = t('downloadingTitle');

        toggleBtn.style.setProperty('background', '#f39c12', 'important');

        toggleBtn.style.setProperty('border', 'none', 'important');

        toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:block!important;margin:0!important;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

        if (!isJoyReactor) targetElement.style.opacity = '1';

        if (!isJoyReactor) targetElement.style.filter = 'none';

      } else if (isClearedNew && !isQueued) {

        toggleBtn.dataset.status = 'cleared-new';

        toggleBtn.title = t('clearedTitle');

        toggleBtn.style.setProperty('background', 'rgba(110, 110, 110, 0.72)', 'important');

        toggleBtn.style.setProperty('border', '2px solid rgba(255, 255, 255, 0.25)', 'important');

        toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="12" x2="18" y2="12"></line><line x1="12" y1="6" x2="12" y2="18"></line></svg>`;

        if (!isJoyReactor) targetElement.style.opacity = '0.72';

        if (!isJoyReactor) targetElement.style.filter = 'grayscale(35%)';

      } else if (isDownloaded && !isQueued && useHistory) {

        toggleBtn.dataset.status = 'downloaded';

        toggleBtn.title = t('downloadedTitle');

        toggleBtn.style.setProperty('background', '#27ae60', 'important');

        toggleBtn.style.setProperty('border', 'none', 'important');

        toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="display:block!important;margin:0!important;padding:0!important;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

        if (!isJoyReactor) targetElement.style.opacity = '0.85';

        if (!isJoyReactor) targetElement.style.filter = 'none';

      } else {

        toggleBtn.dataset.status = 'active';

        toggleBtn.title = isVid ? t('videoQueuedTitle') : t('photoQueuedTitle');

        const bgActive = isVid ? '#8e44ad' : currentTheme.primary;

        toggleBtn.style.setProperty('background', bgActive, 'important');

        toggleBtn.style.setProperty('border', 'none', 'important');

        const iconSvg = isVid

          ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="white" style="display:block!important;margin:0!important;padding:0!important;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`

          : `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="display:block!important;margin:0!important;padding:0!important;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

        toggleBtn.innerHTML = iconSvg;

        if (!isJoyReactor) targetElement.style.opacity = '1';

        if (!isJoyReactor) targetElement.style.filter = 'none';

      }

    }

    toggleBtn._updateVisual = updateToggleVisual;

    toggleBtn.style.cssText = `

      position: absolute !important;

      z-index: 2147483647 !important;

      width: 26px !important;

      height: 26px !important;

      border-radius: ${currentTheme.toggleRadius || '6px'} !important;

      display: flex !important;

      align-items: center !important;

      justify-content: center !important;

      cursor: pointer !important;

      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5) !important;

      backdrop-filter: blur(8px) !important;

      pointer-events: auto !important;

      user-select: none !important;

      box-sizing: border-box !important;

      margin: 0 !important;

      padding: 0 !important;

      line-height: 1 !important;

      transform: none !important;

      float: none !important;

      clear: none !important;

      touch-action: manipulation !important;

    `;

    if (isViewer) {

      const updateViewerTogglePos = () => {

        if (!targetElement.isConnected || !toggleBtn.isConnected && toggleBtn._mounted) {

          toggleBtn.remove();

          window.removeEventListener('scroll', updateViewerTogglePos);

          window.removeEventListener('resize', updateViewerTogglePos);

          return;

        }

        const r = targetElement.getBoundingClientRect();

        if (r.width > 0 && r.height > 0) {

          const topPos = Math.max(16, Math.round(r.top + 16));

          const leftPos = Math.max(16, Math.round(r.left + 16));

          toggleBtn.style.setProperty('position', 'fixed', 'important');

          toggleBtn.style.setProperty('top', `${topPos}px`, 'important');

          toggleBtn.style.setProperty('left', `${leftPos}px`, 'important');

          toggleBtn.style.setProperty('right', 'auto', 'important');

          toggleBtn.style.setProperty('bottom', 'auto', 'important');

          toggleBtn.style.setProperty('width', '30px', 'important');

          toggleBtn.style.setProperty('height', '30px', 'important');

          toggleBtn.style.setProperty('border-radius', '8px', 'important');

        }

      };

      updateViewerTogglePos();

      window.addEventListener('scroll', updateViewerTogglePos, { passive: true });

      window.addEventListener('resize', updateViewerTogglePos, { passive: true });

    } else if (isReddit && host !== targetElement.parentElement) {

      toggleBtn.style.setProperty('position', 'relative', 'important');

      toggleBtn.style.setProperty('top', 'auto', 'important');

      toggleBtn.style.setProperty('bottom', 'auto', 'important');

      toggleBtn.style.setProperty('left', 'auto', 'important');

      toggleBtn.style.setProperty('right', 'auto', 'important');

      toggleBtn.style.setProperty('align-self', 'center', 'important');

      toggleBtn.style.setProperty('flex-shrink', '0', 'important');

      toggleBtn.style.setProperty('width', '32px', 'important');

      toggleBtn.style.setProperty('height', '32px', 'important');

      toggleBtn.style.setProperty('border-radius', '9999px', 'important');

      toggleBtn.style.setProperty('margin', '0 4px', 'important');

      toggleBtn.style.setProperty('box-shadow', '0 2px 6px rgba(0, 0, 0, 0.25)', 'important');

    } else if (isPinterest && insertAnchor) {

      toggleBtn.style.setProperty('position', 'relative', 'important');

      toggleBtn.style.setProperty('top', 'auto', 'important');

      toggleBtn.style.setProperty('bottom', 'auto', 'important');

      toggleBtn.style.setProperty('left', 'auto', 'important');

      toggleBtn.style.setProperty('right', 'auto', 'important');

      toggleBtn.style.setProperty('margin-right', '6px', 'important');

      toggleBtn.style.setProperty('width', '24px', 'important');

      toggleBtn.style.setProperty('height', '24px', 'important');

      toggleBtn.style.setProperty('flex-shrink', '0', 'important');

      toggleBtn.style.setProperty('align-self', 'center', 'important');

      toggleBtn.style.setProperty('box-shadow', '0 2px 6px rgba(0, 0, 0, 0.25)', 'important');

    } else if (isPlurk && host.classList.contains('art-saver-plurk-badges')) {

      toggleBtn.style.setProperty('position', 'relative', 'important');

      toggleBtn.style.setProperty('top', 'auto', 'important');

      toggleBtn.style.setProperty('bottom', 'auto', 'important');

      toggleBtn.style.setProperty('left', 'auto', 'important');

      toggleBtn.style.setProperty('right', 'auto', 'important');

      toggleBtn.style.setProperty('width', '22px', 'important');

      toggleBtn.style.setProperty('height', '22px', 'important');

      toggleBtn.style.setProperty('border-radius', '6px', 'important');

      toggleBtn.style.setProperty('box-shadow', '0 2px 8px rgba(0, 0, 0, 0.4)', 'important');

    } else {

      applyTogglePosition(toggleBtn, currentTheme.togglePos || 'top: 8px; left: 8px;');

    }

    updateToggleVisual();

    ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend'].forEach(evt => {

      toggleBtn.addEventListener(evt, e => {

        e.stopPropagation();

        if (evt === 'mousedown' || evt === 'pointerdown') e.preventDefault();

      }, { passive: false });

    });

    toggleBtn.addEventListener('click', async (e) => {

      e.stopPropagation();

      e.preventDefault();

      if (!isContextValid()) return;
      if (state.inProgressKeys.has(key) || changeRange(e, toggleBtn)) return;
      if (state.readyToDownload.has(key)) temporarilyOff.set(key, state.readyToDownload.get(key));

      const isIgnored = state.ignoredKeys.has(key);

      const isDownloaded = state.downloadedHistory.has(key);

      const isQueued = state.readyToDownload.has(key);

      const isClearedNew = state.clearedNewKeys.has(key);

      // [telegram-toggle-preserve-v4]

      // Telegram album items use tg-album://message/<id>. The common generic

      // toggle used to strip telegramMessageId/lazyAlbum, making a manually

      // re-selected album item impossible to resolve later.

      // [telegram-silent-key-v6]

      // telegram.js now gives every Telegram message a stable key derived from data-message-id.

      const getTelegramQueueItem = () => {

        if (!isTelegram) return null;

        try {

          const canonical = window.__UAS_TELEGRAM_BRIDGE__?.getItemByKey?.(key);

          if (canonical) {

            return {

              url: canonical.url || original,

              previewUrl: canonical.previewUrl || rawSrc,

              isVideo: !!canonical.isVideo,

              isAudio: !!canonical.isAudio,

              kind: canonical.kind || (canonical.isAudio ? 'audio' : (canonical.isVideo ? 'video' : 'image')),

              fileName: canonical.fileName || '',

              telegramMessageId: canonical.telegramMessageId || '',

              lazyAlbum: !!canonical.lazyAlbum,

            };

          }

        } catch (_) {}

        return {

          url: original,

          previewUrl: rawSrc,

          isVideo: isVid,

          isAudio: false,

          kind: isVid ? 'video' : 'image',

          fileName: '',

          telegramMessageId: targetElement?.closest?.('.album-item')?.querySelector?.('[id^="album-media-message-"]')?.id?.replace(/^album-media-message-/, '') || '',

          lazyAlbum: String(original || '').startsWith('tg-album://'),

        };

      };

      const telegramQueueItem = getTelegramQueueItem();

      if (isClearedNew) {

        state.clearedNewKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || telegramQueueItem || { url: original, previewUrl: rawSrc, isVideo: isVid });

      } else if (isIgnored) {

        state.ignoredKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || telegramQueueItem || { url: original, previewUrl: rawSrc, isVideo: isVid });

      } else if (isQueued) {

        state.readyToDownload.delete(key);

        state.ignoredKeys.add(key);

      } else {

        state.ignoredKeys.delete(key);

        state.readyToDownload.set(key, temporarilyOff.get(key) || telegramQueueItem || { url: original, previewUrl: rawSrc, isVideo: isVid });

      }

      updateToggleVisual();

      try {

        if (state.readyToDownload.has(key)) temporarilyOff.delete(key);
        refreshToggles();
        await chrome.storage.local.set({ [`ignored_${siteKey}`]: Array.from(state.ignoredKeys) });

      } catch (err) {}

      persistQueue();

      updateUI();

    });

    if (insertAnchor && insertAnchor.parentNode === host) {

      host.insertBefore(toggleBtn, insertAnchor);

    } else {

      host.appendChild(toggleBtn);

    }

    if (isViewer) toggleBtn._uasTarget = targetElement;
    toggleBtn._mounted = true;
    toggleCache.set(targetElement, { button: toggleBtn, parent: targetElement.parentElement, key, url: original, viewer: isViewer, host, path: location.href });

  }

  function cacheKonachanPosts() {

    if (!isKonachan && !isYandere) return;

    document.querySelectorAll('script:not([src])').forEach(s => {

      const text = s.textContent;
      if (indexedScripts.get(s) === text) return;
      indexedScripts.set(s,text);

      if (text && (text.includes('file_url') || text.includes('Post.register'))) {

        const matches = text.matchAll(/"id":\s*(\d+)[^}]*?"file_url":\s*"([^"]+)"/g);

        for (const m of matches) konachanPostMap.set(String(m[1]), m[2].replace(/\\\//g, '/'));

      }

    });

  }

  let persistQueueTimer = null;

  // Signed Sankaku file addresses expire. Keep these selections in the active tab only.
  function persistableSource72(item){
    if(site72?.engine==='da')return !item?.daEndpoint&&![item?.url,item?.previewUrl].some(v=>v?.includes('?'));
    if(site72?.engine!=='sankaku')return true;
    return ![item?.url,item?.previewUrl].some(v=>/[?&](?:m|e|expires|token|signature)=/i.test(v||''));
  }
  function flushQueue() {
    clearTimeout(persistQueueTimer);
    persistQueueTimer = null;
    if (!isContextValid()) return;
    uasRefreshLifecycleStates();
    return chrome.storage.local.set({
      ['uas_trash6_'+queueScope]:isTelegram?[]:[...temporarilyOff].filter(([k,v])=>persistableSource72(v)&&state.ignoredKeys.has(k)&&!blocked.has(k)&&/^https?:/.test(v.url)&&!/[?&](?:token|signature|key|auth|access_token|x-amz-)/i.test(v.url)).slice(-500).map(([k,v])=>[k,{url:v.url,previewUrl:/[?]/.test(v.previewUrl)?'':v.previewUrl,isVideo:v.isVideo,fileName:v.fileName,kind:v.kind,coverOnly:v.coverOnly}]),
      [`ready_${queueScope}`]: [...state.readyToDownload].filter(([,item])=>persistableSource72(item)),
      [`lifecycle_${siteKey}`]: [...state.itemStates]
    }).catch(() => {});
  }

  function persistQueue() {
    for(const k of blocked)state.readyToDownload.delete(k);
    if (isContextValid() && persistQueueTimer === null) persistQueueTimer = setTimeout(flushQueue, 220);
  }
  window.addEventListener('pagehide', () => { if (persistQueueTimer !== null) flushQueue(); });

  async function loadSettings() {

    if (!isContextValid()) return;

    try {

      const data = await chrome.storage.local.get([

        `downloaded_${siteKey}`,

        `ignored_${siteKey}`,

        `ready_${queueScope}`,
        `lifecycle_${siteKey}`,

        appearanceKeys.thumbs,appearanceKeys.round,prefsKey, 'uas_trash6_'+queueScope,
        'allow_fallback',

        'save_to_history',

        'uas_zip_auto',

        'uas_zip_threshold',

        'uas_language'

      ]);

      if (Array.isArray(data[`downloaded_${siteKey}`])) state.downloadedHistory = new Set(data[`downloaded_${siteKey}`]);

      if (Array.isArray(data[`ignored_${siteKey}`])) state.ignoredKeys = new Set(data[`ignored_${siteKey}`]);

      showThumbs.checked=data[appearanceKeys.thumbs]===true;roundMode.checked=data[appearanceKeys.round]===true;
      if (typeof data.allow_fallback === 'boolean') fallbackCheckbox.checked = data.allow_fallback;

      if (typeof data.save_to_history === 'boolean') historyCheckbox.checked = data.save_to_history;

      if (typeof data.uas_zip_auto === 'boolean') zipAutoCheckbox.checked = data.uas_zip_auto;

      if (data.uas_language === 'en' || data.uas_language === 'ru') {
        uasLanguage = data.uas_language;
        globalThis.__UAS_LANG__ = uasLanguage;
      }
      applyLanguage();

      if (Number.isFinite(Number(data.uas_zip_threshold))) {

        zipThresholdInput.value = String(Math.max(2, Math.min(5000, Number(data.uas_zip_threshold))));

      }

      if(data[prefsKey])prefs={...defaults6,...data[prefsKey]};
      applySite71(siteOptions71);
      if(!isTelegram)for(const [k,v] of data['uas_trash6_'+queueScope]||[]){
        if(v?.url&&state.ignoredKeys.has(k))temporarilyOff.set(k,v);
      }
      applyPrefs();
      // Восстановление очереди картинок из памяти при перезапуске расширения

      if (Array.isArray(data[`lifecycle_${siteKey}`])) {
        for (const [k, val] of data[`lifecycle_${siteKey}`]) if (k) state.itemStates.set(String(k), val || { state: 'discovered' });
      }

      if (Array.isArray(data[`ready_${queueScope}`])) {

        for (const [k, val] of data[`ready_${queueScope}`]) {
          if(!persistableSource72(val))continue;

          // [telegram-stale-queue-v6]

          if (isTelegram && !/^tg_(?:msg|album)_/i.test(String(k))) continue;

          if (!state.downloadedHistory.has(k) && !state.ignoredKeys.has(k)) {

            if(val?.publication711)mediaContext.set(k,sourceContext72(val));
            state.readyToDownload.set(k, val);

          }

        }

      }

    } catch (e) {}

  }

  try {

    chrome.storage.onChanged.addListener((changes, area) => {

      if(area==='local'&&(changes[appearanceKeys.thumbs]||changes[appearanceKeys.round])){
        if(changes[appearanceKeys.thumbs])showThumbs.checked=changes[appearanceKeys.thumbs].newValue===true;
        if(changes[appearanceKeys.round])roundMode.checked=changes[appearanceKeys.round].newValue===true;
        updateUI();
      }
      if (area === 'local' && changes[`downloaded_${siteKey}`]) {

        const val = changes[`downloaded_${siteKey}`].newValue;

        if (Array.isArray(val)) {

          for (const k of val) {

            state.downloadedHistory.add(k);

            state.readyToDownload.delete(k);

          }

          document.querySelectorAll('.art-saver-card-toggle').forEach(t => {

            if (typeof t._updateVisual === 'function') t._updateVisual();

          });

          updateUI();

        }

      }

    });

  } catch(e) {}

  // [poipiku-original-fix-v4]
  // POIPIKU original URLs are signed and are obtained through the site's
  // own AJAX handlers. The public thumbnail itself is NOT the original URL.
  const poipikuSignedCache = new Map();
  const poipikuSignedPending = new Map();
  const poipikuElementByKey = new Map();

  function poipikuExtractIds(element) {
    const root = element?.closest?.('.IllustItem') || element;
    const thumb = element?.closest?.('.IllustItemThumb') ||
                  root?.querySelector?.('.IllustItemThumb');
    const onclick = thumb?.getAttribute?.('onclick') ||
                    root?.querySelector?.('.IllustItemThumb')?.getAttribute?.('onclick') || '';
    const match = onclick.match(/showIllustDetail\(\s*(\d+)\s*,\s*(\d+)\s*,/i);
    if (match) return { userId: match[1], postId: match[2] };

    const rootMatch = String(root?.id || '').match(/^IllustItem_(\d+)$/i);
    const userHref = root?.querySelector?.('.IllustItemUserName a[href^="/"]')?.getAttribute?.('href') || '';
    const userMatch = userHref.match(/^\/(\d+)\/?$/);
    if (rootMatch && userMatch) {
      return { userId: userMatch[1], postId: rootMatch[1] };
    }
    return null;
  }

  function poipikuIsSignedUrl(value) {
    try {
      const u = new URL(value, window.location.href);
      if (u.hostname !== 'cdn.poipiku.com') return false;
      return u.searchParams.has('Expires') ||
             u.searchParams.has('Signature') ||
             u.searchParams.has('Key-Pair-Id') ||
             u.searchParams.has('Policy');
    } catch (_) {
      return false;
    }
  }

  function poipikuPickSignedUrl(html, thumbUrl) {
    if (!html) return null;

    // POIPIKU штатно отдаёт full-size изображение в
    // .DetailIllustItemImage. Наличие Signature в URL НЕ является
    // обязательным: query может добавляться/обрабатываться самим CDN.
    const doc = new DOMParser().parseFromString(String(html), 'text/html');

    const normalize = (value) => {
      try {
        const u = new URL(String(value || ''), window.location.href);
        if (u.hostname !== 'cdn.poipiku.com') return null;
        return u;
      } catch (_) {
        return null;
      }
    };

    const fileName = (value) => {
      const u = normalize(value);
      return u ? (u.pathname.split('/').pop() || '') : '';
    };

    const stem = (value) => {
      const file = fileName(value);
      return file
        .replace(/_(?:360|480|640|720|1000|1200|1600|2400)\.jpg$/i, '')
        .replace(/\.[a-z0-9]+$/i, '')
        .toLowerCase();
    };

    const targetStem = stem(thumbUrl);
    const candidates = [];

    const push = (value, score = 0, fromDetail = false) => {
      const u = normalize(value);
      if (!u) return;

      const file = u.pathname.split('/').pop() || '';
      if (!/\.(?:jpe?g|png|gif|webp|avif)$/i.test(file)) return;

      // Не допускаем UI/emoji/preview-картинки как full-size result.
      if (/^(?:profile|default_user|logo|banner|apple-|poipiku_icon|warning)/i.test(file)) return;

      const candidateStem = stem(u.href);
      let finalScore = score;

      if (fromDetail) finalScore += 20000;
      if (targetStem && candidateStem === targetStem) finalScore += 5000;
      if (targetStem && candidateStem.startsWith(targetStem)) finalScore += 2500;

      // Preview *_360.jpg / *_640.jpg должен проигрывать оригиналу.
      if (/_\d+\.jpg$/i.test(file)) finalScore -= 15000;

      if (
        u.searchParams.has('Expires') ||
        u.searchParams.has('Signature') ||
        u.searchParams.has('Key-Pair-Id') ||
        u.searchParams.has('Policy')
      ) {
        finalScore += 1000;
      }

      candidates.push({ url: u.href, score: finalScore });
    };

    // ИСТОЧНИК №1: штатный полноразмерный элемент POIPIKU.
    doc.querySelectorAll(
      '.DetailIllustItemImage[src], ' +
      '.DetailIllustItemImage[data-src], ' +
      'img.DetailIllustItemImage'
    ).forEach(img => {
      push(
        img.getAttribute('src') ||
        img.getAttribute('data-src') ||
        img.getAttribute('data-original') ||
        '',
        1000,
        true
      );
    });

    // ИСТОЧНИК №2: полноразмерный img из detail/expand.
    doc.querySelectorAll(
      '.IllustItemExpand img[src], ' +
      '.IllustItemThubExpand img[src], ' +
      '[class*="DetailIllust"] img[src]'
    ).forEach(img => {
      push(img.getAttribute('src') || '', 500, true);
    });

    // ИСТОЧНИК №3: fallback — CDN images из ответа, но только
    // если это НЕ preview и совпадает по имени с исходным asset.
    doc.querySelectorAll('img[src], img[data-src]').forEach(img => {
      const value =
        img.getAttribute('src') ||
        img.getAttribute('data-src') ||
        img.getAttribute('data-original') ||
        '';
      push(value, 0, false);
    });

    // Также ловим URL, если POIPIKU вернул его не в атрибуте img.
    const htmlText = String(html);
    const urlRe = /(?:https?:)?\/\/cdn\.poipiku\.com\/[^"'\\<>\s]+/gi;
    let match;
    while ((match = urlRe.exec(htmlText))) {
      push(
        match[0]
          .replace(/\\u0026/g, '&')
          .replace(/&amp;/g, '&'),
        0,
        false
      );
    }

    if (!candidates.length) return null;

    candidates.sort((a, b) => b.score - a.score);

    // Запрещаем вернуть явно preview даже если он единственный.
    const original = candidates.find(item => {
      const file = fileName(item.url);
      return !/_\d+\.jpg$/i.test(file);
    });

    return original?.url || null;
  }

  async function poipikuAjaxJson(path, data) {
    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(data || {})) {
      body.set(key, String(value ?? ''));
    }

    const response = await fetch(path, {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: body.toString()
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    if (!text) throw new Error('empty response');

    try {
      return JSON.parse(text);
    } catch (_) {
      return null;
    }
  }

  async function poipikuResolveSignedOriginal(element, thumbUrl) {
    if (!isPoipiku || !element) return null;
    if (poipikuIsSignedUrl(thumbUrl)) return thumbUrl;

    const ids = poipikuExtractIds(element);
    if (!ids) return null;

    const cacheKey = `${ids.userId}:${ids.postId}`;
    if (poipikuSignedCache.has(cacheKey)) return poipikuSignedCache.get(cacheKey);
    if (poipikuSignedPending.has(cacheKey)) return poipikuSignedPending.get(cacheKey);

    const promise = (async () => {
      try {
        const data = await poipikuAjaxJson('/f/ShowIllustDetailF.jsp', {
          ID: ids.userId,
          TD: ids.postId,
          AD: '-1',
          PAS: ''
        });
        const signed = poipikuPickSignedUrl(String(data?.html || ''), thumbUrl);
        if (signed) return signed;
      } catch (_) {}

      try {
        const data = await poipikuAjaxJson('/f/ShowAppendFileF.jsp', {
          UID: ids.userId,
          IID: ids.postId,
          PAS: '',
          MD: '0',
          TWF: '-1'
        });
        const signed = poipikuPickSignedUrl(String(data?.html || ''), thumbUrl);
        if (signed) return signed;
      } catch (_) {}

      return null;
    })().then((signed) => {
      if (signed) poipikuSignedCache.set(cacheKey, signed);
      return signed;
    }).finally(() => {
      poipikuSignedPending.delete(cacheKey);
    });

    poipikuSignedPending.set(cacheKey, promise);
    return promise;
  }

  function poipikuRememberElement(key, element) {
    if (isPoipiku && key && element) poipikuElementByKey.set(key, new WeakRef(element));
  }

  async function poipikuPrepareSignedDownloadListLegacy(list) {
    if (!isPoipiku || !Array.isArray(list)) return list;

    const prepared = [];
    for (const item of list) {
      let signed = poipikuIsSignedUrl(item?.url) ? item.url : null;

      if (!signed) {
        const pending = poipikuSignedPending.get(item.key);
        if (pending) {
          try { signed = await pending; } catch (_) {}
        }
      }

      if (!signed) {
        const element = poipikuElementByKey.get(item.key)?.deref();
        if (element) {
          try {
            signed = await poipikuResolveSignedOriginal(
              element,
              item.previewUrl || item.url
            );
          } catch (_) {}
        }
      }

      // Для POIPIKU запрещаем fallback на thumbnail:
      // если оригинал не найден, этот элемент не передаём в downloader.
      // Иначе CDN возвращает XML для guessed original.
      if (!signed) continue;

      prepared.push({
        ...item,
        url: signed
      });
    }
    return prepared;
  }

  // [poipiku-fullscreen-original-v1]
  // POIPIKU: фактический оригинал выдаётся после открытия полноэкранного
  // просмотра. Мы вызываем тот же click/showIllustDetail и берём URL
  // уже открытого full-size изображения.
  const poipikuFullscreenPending = new Map();

  function poipikuGetThumbAnchor(element) {
    if (!element) return null;
    return element.closest?.('.IllustItemThumb, .IllustThumbImg') ||
           element.querySelector?.('.IllustItemThumb, .IllustThumbImg') ||
           null;
  }

  function poipikuGetFullNameStem(url) {
    try {
      const u = new URL(String(url || ''), window.location.href);
      const file = (u.pathname.split('/').pop() || '').toLowerCase();
      return file.replace(/_(?:360|480|640|720|1000|1200|1600|2400)\.jpg$/i, '');
    } catch (_) {
      return '';
    }
  }

  function poipikuIsCdnImage(url) {
    try {
      const u = new URL(String(url || ''), window.location.href);
      if (u.hostname !== 'cdn.poipiku.com') return false;
      return /\.(?:jpe?g|png|gif|webp|avif)$/i.test(u.pathname);
    } catch (_) {
      return false;
    }
  }

  function poipikuIsUiImage(img) {
    if (!img) return true;
    const cls = String(img.className || '');
    const alt = String(img.alt || '');
    const src = String(img.currentSrc || img.src || img.getAttribute?.('src') || '');
    if (/Twemoji|avatar|profile|emoji|icon|logo|banner|apple-touch|HeaderImg/i.test(cls + ' ' + alt + ' ' + src)) return true;
    return false;
  }

  function poipikuGetCandidateImages(root, thumbUrl) {
    const targetStem = poipikuGetFullNameStem(thumbUrl);
    const source = root || document;
    const result = [];

    for (const img of Array.from(source.querySelectorAll?.('img[src], img[data-src]') || [])) {
      if (poipikuIsUiImage(img)) continue;

      const url = img.currentSrc || img.src || img.getAttribute('data-src') || '';
      if (!poipikuIsCdnImage(url)) continue;

      let score = 0;
      const file = (() => {
        try { return (new URL(url, window.location.href).pathname.split('/').pop() || '').toLowerCase(); }
        catch (_) { return ''; }
      })();
      const stem = file.replace(/\.[a-z0-9]+$/i, '');

      // В первую очередь берём тот же asset, который соответствует preview.
      if (targetStem && stem === targetStem) score += 1000;
      if (targetStem && stem.startsWith(targetStem)) score += 500;

      // Полноэкранная картинка обычно имеет naturalWidth/Height заметно больше
      // превью. Но это только дополнительный признак, не обязательный.
      const w = Number(img.naturalWidth || 0);
      const h = Number(img.naturalHeight || 0);
      if (w >= 1000 || h >= 1000) score += 250;
      if (w >= 1800 || h >= 1800) score += 100;

      // Signed CDN URL — самый надёжный признак, что это реально выданный
      // сервером full-size ресурс.
      try {
        const u = new URL(url, window.location.href);
        if (u.searchParams.has('Expires') || u.searchParams.has('Signature') ||
            u.searchParams.has('Key-Pair-Id') || u.searchParams.has('Policy')) {
          score += 600;
        }
      } catch (_) {}

      result.push({ img, url, score, w, h });
    }

    result.sort((a, b) => b.score - a.score);
    return result;
  }

  function poipikuWaitForFullscreenImageLegacy(element, thumbUrl, beforeUrls, timeoutMs = 7000) {
    return new Promise(resolve => {
      const started = Date.now();
      let observer = null;
      let timer = null;
      let settled = false;

      const finish = value => {
        if (settled) return;
        settled = true;
        try { observer?.disconnect(); } catch (_) {}
        if (timer) clearInterval(timer);
        resolve(value || null);
      };

      const find = () => {
        const root = element?.closest?.('.IllustItem') || null;

        // Сначала ищем внутри места, которое POIPIKU резервирует под раскрытие.
        const preferredRoots = [
          root?.querySelector?.('.IllustItemExpand'),
          root?.querySelector?.('.IllustItemThubExpand'),
          document.querySelector?.('.IllustItemExpand'),
          document.querySelector?.('.IllustItemThubExpand')
        ].filter(Boolean);

        const candidates = [];
        for (const preferred of preferredRoots) {
          for (const candidate of poipikuGetCandidateImages(preferred, thumbUrl)) {
            candidate.score += 2000;
            candidates.push(candidate);
          }
        }

        // Затем весь документ — на случай, если fullscreen viewer создан
        // в body вне исходной карточки.
        for (const candidate of poipikuGetCandidateImages(document, thumbUrl)) {
          const currentUrl = String(candidate.url || '');
          if (beforeUrls.has(currentUrl)) candidate.score -= 250;
          candidates.push(candidate);
        }

        candidates.sort((a, b) => b.score - a.score);
        const best = candidates.find(candidate => {
          const value = String(candidate.url || '');
          return value && poipikuIsCdnImage(value);
        });

        if (best) return best.url;

        if (Date.now() - started >= timeoutMs) return null;
        return undefined;
      };

      const initial = find();
      if (initial) return finish(initial);

      observer = new MutationObserver(() => {
        const value = find();
        if (value) finish(value);
      });

      try {
        observer.observe(document.documentElement || document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['src', 'style', 'class']
        });
      } catch (_) {}

      timer = setInterval(() => {
        const value = find();
        if (value) finish(value);
        else if (Date.now() - started >= timeoutMs) finish(null);
      }, 100);
    });
  }

  // [poipiku-fullscreen-original-v2]
  // Fullscreen viewer POIPIKU: сначала .DetailIllustItemImage,
  // затем расширенный поиск только среди новых/крупных ресурсов.
  function poipikuFindFullscreenCandidatesV2(thumbUrl, beforeUrls) {
    const targetStem = poipikuGetFullNameStem(thumbUrl);
    const result = [];

    const add = (img, baseScore = 0) => {
      if (!img) return;

      const url =
        img.currentSrc ||
        img.src ||
        img.getAttribute?.('data-src') ||
        img.getAttribute?.('data-original') ||
        '';

      if (!poipikuIsCdnImage(url)) return;

      try {
        const u = new URL(url, window.location.href);
        const file = (u.pathname.split('/').pop() || '').toLowerCase();
        const stem = file.replace(/\.[a-z0-9]+$/i, '');
        const cls = String(img.className || '');
        let score = baseScore;

        if (/\bDetailIllustItemImage\b/i.test(cls)) score += 20000;

        if (img.closest?.(
          '.IllustItemExpand, .IllustItemThubExpand, ' +
          '[role="dialog"], [aria-modal="true"], ' +
          '[id*="IllustDetail"], [class*="IllustDetail"]'
        )) {
          score += 7000;
        }

        const w = Number(img.naturalWidth || 0);
        const h = Number(img.naturalHeight || 0);
        if (w >= 1000 || h >= 1000) score += 2000;
        if (w >= 1800 || h >= 1800) score += 3000;

        if (
          u.searchParams.has('Expires') ||
          u.searchParams.has('Signature') ||
          u.searchParams.has('Key-Pair-Id') ||
          u.searchParams.has('Policy')
        ) {
          score += 3000;
        }

        if (targetStem) {
          const target = targetStem.replace(/\.[a-z0-9]+$/i, '');
          if (stem === target) score += 1500;
          else if (stem.startsWith(target)) score += 800;
        }

        if (beforeUrls?.has(url) && !/\bDetailIllustItemImage\b/i.test(cls)) {
          score -= 20000;
        }

        result.push({ img, url, score, w, h, cls });
      } catch (_) {}
    };

    // Самый важный селектор: именно full-size image из ответа POIPIKU.
    document.querySelectorAll(
      '.DetailIllustItemImage[src], ' +
      '.DetailIllustItemImage[data-src], ' +
      '.IllustItemExpand img, ' +
      '.IllustItemThubExpand img'
    ).forEach(img => add(img, 12000));

    // Если viewer вынесен в body/dialog.
    document.querySelectorAll(
      '[role="dialog"] img, ' +
      '[aria-modal="true"] img, ' +
      '[id*="IllustDetail"] img, ' +
      '[class*="IllustDetail"] img'
    ).forEach(img => add(img, 9000));

    // Последний fallback — весь документ.
    for (const img of Array.from(document.images || [])) {
      add(img, 0);
    }

    result.sort((a, b) => b.score - a.score);
    return result;
  }

  function poipikuWaitForFullscreenImageV2(
    element,
    thumbUrl,
    beforeUrls,
    timeoutMs = 9000
  ) {
    return new Promise(resolve => {
      const started = Date.now();
      let observer = null;
      let timer = null;
      let settled = false;

      const finish = value => {
        if (settled) return;
        settled = true;
        try { observer?.disconnect(); } catch (_) {}
        if (timer) clearInterval(timer);
        resolve(value || null);
      };

      const find = () => {
        const candidates = poipikuFindFullscreenCandidatesV2(
          thumbUrl,
          beforeUrls
        );

        const best = candidates.find(candidate => {
          const isDetail = /\bDetailIllustItemImage\b/i.test(candidate.cls);
          const isNew = !beforeUrls.has(candidate.url);
          const isLarge = candidate.w >= 1000 || candidate.h >= 1000;
          return isDetail || isNew || isLarge;
        });

        if (best) return best.url;
        if (Date.now() - started >= timeoutMs) return null;
        return undefined;
      };

      // Даём POIPIKU время выполнить AJAX и создать viewer.
      setTimeout(() => {
        const initial = find();
        if (initial) {
          finish(initial);
          return;
        }

        try {
          observer = new MutationObserver(() => {
            const value = find();
            if (value) finish(value);
          });

          observer.observe(
            document.documentElement || document.body,
            {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: [
                'src',
                'data-src',
                'data-original',
                'class',
                'style'
              ]
            }
          );
        } catch (_) {}

        timer = setInterval(() => {
          const value = find();
          if (value) finish(value);
          else if (Date.now() - started >= timeoutMs) finish(null);
        }, 100);
      }, 300);
    });
  }

  async function poipikuFetchFullscreenOriginalV2(element) {
    try {
      const anchor = poipikuGetThumbAnchor(element);
      if (!anchor) return null;

      const onclick = anchor.getAttribute('onclick') || '';
      const match = onclick.match(
        /showIllustDetail\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+)\s*\)/i
      );
      if (!match) return null;

      const data = await poipikuAjaxJson(
        '/f/ShowIllustDetailF.jsp',
        {
          ID: match[1],
          TD: match[2],
          AD: match[3],
          PAS: ''
        }
      );

      const html = String(data?.html || '');
      if (!html) return null;

      const doc = new DOMParser().parseFromString(html, 'text/html');
      const images = Array.from(
        doc.querySelectorAll(
          '.DetailIllustItemImage[src], ' +
          '.DetailIllustItemImage[data-src], ' +
          'img.DetailIllustItemImage'
        )
      );

      for (const img of images) {
        const src =
          img.getAttribute('src') ||
          img.getAttribute('data-src') ||
          '';
        if (src && poipikuIsCdnImage(src)) {
          return new URL(src, window.location.href).href;
        }
      }
    } catch (_) {}
    return null;
  }

  async function poipikuOpenFullscreenAndGetOriginal(element, thumbUrl) {
    if (!isPoipiku || !element || !thumbUrl) return null;

    const anchor = poipikuGetThumbAnchor(element);
    if (!anchor) return null;

    const existing = poipikuFullscreenPending.get(anchor);
    if (existing) return existing;

    const promise = (async () => {
      const beforeUrls = new Set(
        Array.from(document.images || [])
          .map(img => img.currentSrc || img.src || '')
          .filter(Boolean)
      );

      // Реально выполняем то же действие, которое указано в HTML:
      // showIllustDetail(UID, IID, -1). Сначала пытаемся вызвать функцию
      // сайта напрямую, иначе обычный click() по ссылке.
      let invoked = false;
      try {
        const onclick = anchor.getAttribute('onclick') || '';
        const m = onclick.match(/showIllustDetail\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+)\s*\)/i);
        if (m && typeof window.showIllustDetail === 'function') {
          window.showIllustDetail(
            Number(m[1]),
            Number(m[2]),
            Number(m[3])
          );
          invoked = true;
        }
      } catch (_) {}

      if (!invoked) {
        try {
          anchor.click();
          invoked = true;
        } catch (_) {}
      }

      if (!invoked) return null;

      const original = await poipikuWaitForFullscreenImageV2(
        element,
        thumbUrl,
        beforeUrls
      );

      // Закрываем раскрытие клавишей Escape, как обычный просмотр.
      try {
        document.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Escape',
          code: 'Escape',
          keyCode: 27,
          which: 27,
          bubbles: true,
          cancelable: true
        }));
      } catch (_) {}

      return original;
    })().finally(() => {
      poipikuFullscreenPending.delete(anchor);
    });

    poipikuFullscreenPending.set(anchor, promise);
    return promise;
  }

  async function poipikuPrepareFullscreenDownloadListLegacy(list) {
    if (!isPoipiku || !Array.isArray(list)) return list;

    const prepared = [];

    for (const item of list) {
      let fullUrl = null;
      try {
        const element = poipikuElementByKey.get(item.key)?.deref();
        if (element) {
          fullUrl = await poipikuOpenFullscreenAndGetOriginal(
            element,
            item.previewUrl || item.url || ''
          );
        }
      } catch (_) {}

      // Если fullscreen не удалось открыть, используем прежнюю signed-логика.
      if (!fullUrl) {
        try {
          const legacy = await poipikuPrepareSignedDownloadListLegacy([item]);
          fullUrl = legacy?.[0]?.url || null;
        } catch (_) {}
      }

      prepared.push({
        ...item,
        url: fullUrl || item.previewUrl || item.url || ''
      });
    }

    return prepared;
  }

  // [poipiku-direct-original-v7]
  // POIPIKU: direct original resolver, без открытия fullscreen.
  const poipikuDirectPending = new Map();
  const poipikuDirectCache = new Map();

  function poipikuDirectGetIds(element) {
    const root = element?.closest?.('.IllustItem') || element || null;
    const anchor =
      element?.closest?.('.IllustItemThumb, .IllustThumbImg') ||
      root?.querySelector?.('.IllustItemThumb, .IllustThumbImg') ||
      null;

    const onclick =
      anchor?.getAttribute?.('onclick') ||
      root?.querySelector?.(
        '.IllustItemThumb[onclick], .IllustThumbImg[onclick]'
      )?.getAttribute?.('onclick') ||
      '';

    const match = String(onclick).match(
      /showIllustDetail\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+)\s*\)/i
    );

    if (match) {
      return { userId: match[1], postId: match[2], ad: match[3] };
    }

    const href = anchor?.getAttribute?.('href') || '';
    const h = String(href).match(
      /\/(\d+)\/(\d+)\.html(?:$|[?#])/i
    );

    return h
      ? { userId: h[1], postId: h[2], ad: '-1' }
      : null;
  }

  function poipikuDirectAbsolute(value) {
    try {
      const u = new URL(String(value || ''), window.location.href);
      if (u.hostname !== 'cdn.poipiku.com') return '';
      const file = u.pathname.split('/').pop() || '';
      if (!/\.(?:jpe?g|png|gif|webp|avif)$/i.test(file)) return '';
      return u.href;
    } catch (_) {
      return '';
    }
  }

  function poipikuDirectIsThumbnail(value) {
    try {
      const u = new URL(String(value || ''), window.location.href);
      const file = u.pathname.split('/').pop() || '';
      return /_(?:360|480|640|720|1000|1200|1600|2400)\.jpg$/i.test(file);
    } catch (_) {
      return false;
    }
  }

  function poipikuDirectPickOriginal(html) {
    if (!html) return '';

    const doc = new DOMParser().parseFromString(String(html), 'text/html');

    // Для авторизованного пользователя POIPIKU возвращает оригиналы
    // через .DetailIllustItemImage.
    for (const img of Array.from(
      doc.querySelectorAll(
        '.DetailIllustItemImage[src], .DetailIllustItemImage[data-src]'
      )
    )) {
      const raw =
        img.getAttribute?.('src') ||
        img.getAttribute?.('data-src') ||
        img.getAttribute?.('data-original') ||
        '';

      const url = poipikuDirectAbsolute(raw);
      if (url && !poipikuDirectIsThumbnail(url)) return url;
    }

    // Fallback: image из detail response, но не emoji/avatar/UI
    // и не *_360.jpg / *_640.jpg thumbnail.
    for (const img of Array.from(
      doc.querySelectorAll('img[src], img[data-src]')
    )) {
      const cls = String(img.className || '');
      const alt = String(img.alt || '');

      if (/Twemoji|avatar|profile|emoji|icon|logo|banner|HeaderImg/i.test(`${cls} ${alt}`)) {
        continue;
      }

      const raw =
        img.getAttribute?.('src') ||
        img.getAttribute?.('data-src') ||
        img.getAttribute?.('data-original') ||
        '';

      const url = poipikuDirectAbsolute(raw);
      if (url && !poipikuDirectIsThumbnail(url)) return url;
    }

    return '';
  }

  async function poipikuDirectAjax(values) {
    const body = new URLSearchParams();

    for (const [key, value] of Object.entries(values || {})) {
      body.set(key, String(value ?? ''));
    }

    const response = await fetch('/f/ShowIllustDetailF.jsp', {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: body.toString()
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const text = await response.text();
    if (!text) throw new Error('empty response');

    try {
      return JSON.parse(text);
    } catch (_) {
      return null;
    }
  }

  async function poipikuDirectGetOriginal(element) {
    if (!isPoipiku) return '';

    const ids = poipikuDirectGetIds(element);
    if (!ids) return '';

    const cacheKey = `${ids.userId}:${ids.postId}`;

    if (poipikuDirectCache.has(cacheKey)) {
      return poipikuDirectCache.get(cacheKey);
    }

    if (poipikuDirectPending.has(cacheKey)) {
      return poipikuDirectPending.get(cacheKey);
    }

    const promise = (async () => {
      try {
        const payload = await poipikuDirectAjax({
          ID: ids.userId,
          TD: ids.postId,
          AD: ids.ad || '-1',
          PAS: ''
        });

        const original = poipikuDirectPickOriginal(payload?.html);
        if (original) return original;

        // Запасной серверный endpoint для append-файлов.
        try {
          const append = await poipikuDirectAjax({
            UID: ids.userId,
            IID: ids.postId,
            PAS: '',
            MD: '0',
            TWF: '-1'
          });

          const appendOriginal = poipikuDirectPickOriginal(append?.html);
          if (appendOriginal) return appendOriginal;
        } catch (_) {}
      } catch (_) {}

      return '';
    })()
      .then(url => {
        if (url) poipikuDirectCache.set(cacheKey, url);
        return url;
      })
      .finally(() => {
        poipikuDirectPending.delete(cacheKey);
      });

    poipikuDirectPending.set(cacheKey, promise);
    return promise;
  }

  async function poipikuPrepareDownloadListDirect(list) {
    if (!isPoipiku || !Array.isArray(list)) return list;

    const prepared = [];

    // Последовательно, чтобы группа из 20+ картинок не создавала
    // одновременно десятки AJAX-запросов к POIPIKU.
    for (const item of list) {
      const element = poipikuElementByKey.get(item.key)?.deref();
      if (!element) continue;

      let original = '';
      try {
        original = await poipikuDirectGetOriginal(element);
      } catch (_) {}

      // Ни preview, ни guessed original здесь не используем.
      // Иначе CDN может вернуть XML.
      if (!original) continue;

      prepared.push({ ...item, url: original });
    }

    return prepared;
  }

  async function poipikuPrepareDownloadList(list) {
    if (!isPoipiku || !Array.isArray(list)) return list;
    return await poipikuPrepareDownloadListDirect(list);
  }

  // [ehentai-support-v1]
  // E-Hentai gallery: the visible #gdt tiles are CSS background sprites.
  // We resolve each /s/ viewer page and extract its original-download URL.
  const ehentaiOriginalCache = new Map();
  const ehentaiOriginalPending = new Map();

  function ehentaiIsGalleryPage() {
    return /^\/g\/\d+\/[a-f0-9]{10}\/?$/i.test(window.location.pathname);
  }

  function ehentaiIsImagePage() {
    return /^\/s\/[a-f0-9]{8,12}\/\d+-\d+(?:\/\d+-\d+)?\/?$/i.test(window.location.pathname);
  }

  function ehentaiViewerKey(viewerUrl) {
    try {
      const u = new URL(viewerUrl, window.location.href);
      const m = u.pathname.match(/\/s\/[a-f0-9]{8,12}\/(\d+)-(\d+)/i);
      if (m) return `eh_${m[1]}_${m[2]}`;
    } catch (_) {}
    return '';
  }

  function ehentaiAbsolute(value, baseUrl = window.location.href) {
    try {
      const u = new URL(String(value || ''), baseUrl);
      if (!/^https?:$/i.test(u.protocol)) return '';
      return u.href;
    } catch (_) {
      return '';
    }
  }

  function ehentaiPreviewFromTile(anchor) {
    const box = anchor?.querySelector?.('div[style*="background"], div') || anchor;
    const style = box?.getAttribute?.('style') || '';
    const m = style.match(/background(?:-image)?\s*:[^;]*url\(\s*(['"]?)(.*?)\1\s*\)/i);
    if (!m?.[2]) return '';
    return ehentaiAbsolute(m[2], window.location.href);
  }

  function ehentaiExtractOriginalFromDocument(doc, baseUrl) {
    if (!doc) return '';

    const anchors = Array.from(
      doc.querySelectorAll('#i6 a[href], #i3 a[href], a[href*="/fullimg/"], a[href*="/fullimg.php"]')
    );

    const candidate =
      anchors.find(a => /\/fullimg(?:\/|\.php)/i.test(a.getAttribute('href') || a.href || '')) ||
      anchors.find(a => /download\s+original/i.test((a.textContent || '').trim()));

    if (!candidate) return '';

    const href = ehentaiAbsolute(
      candidate.getAttribute('href') || candidate.href,
      baseUrl
    );

    return href && /\/fullimg(?:\/|\.php)/i.test(href) ? href : '';
  }

  function ehentaiExtractDisplayFromDocument(doc, baseUrl) {
    const img = doc?.querySelector?.('#img');
    if (!img) return '';
    return ehentaiAbsolute(
      img.getAttribute('src') || img.currentSrc || img.getAttribute('data-src') || '',
      baseUrl
    );
  }

  function ehentaiExtractFilename(url, doc) {
    try {
      const u = new URL(String(url || ''), window.location.href);
      let file = decodeURIComponent(u.pathname.split('/').pop() || '');

      if (!file || /^fullimg(?:\.php)?$/i.test(file) || !/\.[a-z0-9]{2,6}$/i.test(file)) {
        const img = doc?.querySelector?.('#img');
        const src = img?.getAttribute?.('src') || '';
        if (src) {
          const su = new URL(src, window.location.href);
          const sf = decodeURIComponent(su.pathname.split('/').pop() || '');
          if (/\.[a-z0-9]{2,6}$/i.test(sf)) file = sf;
        }
      }

      return file.replace(/[\\/:*?"<>|]/g, '_').trim();
    } catch (_) {
      return '';
    }
  }

  async function ehentaiFetchViewer(viewerUrl) {
    if (!viewerUrl) return null;
    const clean = String(viewerUrl);

    if (ehentaiOriginalCache.has(clean)) return ehentaiOriginalCache.get(clean);
    if (ehentaiOriginalPending.has(clean)) return ehentaiOriginalPending.get(clean);

    const promise = (async () => {
      try {
        const response = await fetch(clean, {
          method: 'GET',
          credentials: 'include',
          cache: 'no-store',
          headers: { 'Accept': 'text/html,application/xhtml+xml' }
        });
        if (!response.ok) return null;

        const html = await response.text();
        if (!html) return null;

        const doc = new DOMParser().parseFromString(html, 'text/html');
        const originalUrl = ehentaiExtractOriginalFromDocument(doc, clean);
        const displayUrl = ehentaiExtractDisplayFromDocument(doc, clean);
        const fileName = ehentaiExtractFilename(originalUrl || displayUrl, doc);

        if (!originalUrl && !displayUrl) return null;

        return {
          viewerUrl: clean,
          originalUrl,
          displayUrl,
          fileName
        };
      } catch (_) {
        return null;
      }
    })().finally(() => {
      ehentaiOriginalPending.delete(clean);
    });

    ehentaiOriginalPending.set(clean, promise);
    return promise;
  }

  async function ehentaiPrepareDownloadListLegacy(list) {
    if (!isEHentai || !Array.isArray(list)) return list;

    const prepared = [];
    for (const item of list) {
      const viewerUrl = item.ehViewerUrl || item.url || '';
      const resolved = await ehentaiFetchViewer(viewerUrl);
      if (!resolved) continue;

      const finalUrl = resolved.originalUrl || '';
      if (!finalUrl) continue;

      prepared.push({
        ...item,
        url: finalUrl,
        previewUrl: resolved.displayUrl || item.previewUrl || '',
        fileName: item.fileName || resolved.fileName || ''
      });
    }
    return prepared;
  }

  // [ehentai-background-original-v2]
  // Не загружаем /s/ страницу из content script. Она только locator.
  async function ehentaiPrepareDownloadList(list) {
    if (!isEHentai || !Array.isArray(list)) return list;

    return list.map(item => ({
      ...item,
      url: item.ehViewerUrl || item.url || '',
      ehViewerUrl: item.ehViewerUrl || item.url || ''
    })).filter(item => !!item.url);
  }

  async function scanEHentai() {
    if (!isEHentai || !isContextValid()) return;

    const useHistory = historyCheckbox.checked;
    const limit = parseInt(limitInput.value, 10) || 0;
    let added = 0;

    // Single image viewer page.
    if (ehentaiIsImagePage()) {
      const img = document.querySelector('#img');
      const originalUrl = ehentaiExtractOriginalFromDocument(document, window.location.href);
      const displayUrl = ehentaiExtractDisplayFromDocument(document, window.location.href);
      const viewerUrl = window.location.href.split('#')[0];
      const key = ehentaiViewerKey(viewerUrl) || getImageKey(originalUrl || displayUrl);

      if (img && key && (originalUrl || displayUrl)) {
        const bestUrl = originalUrl || displayUrl;
        const fileName = ehentaiExtractFilename(bestUrl, document);

        attachCheckbox(img, key, bestUrl, displayUrl || bestUrl);

        if (
          !state.inProgressKeys.has(key) &&
          !state.ignoredKeys.has(key) &&
          (!useHistory || !state.downloadedHistory.has(key)) &&
          !state.readyToDownload.has(key) &&
          !state.clearedNewKeys.has(key)
        ) {
          state.readyToDownload.set(key, {
            url: bestUrl,
            previewUrl: displayUrl || bestUrl,
            isVideo: false,
            fileName,
            ehViewerUrl: viewerUrl
          });
          added++;
        }
      }

      if (added) {
        persistQueue();
        updateUI();
      }
      return;
    }

    // Gallery page: each #gdt tile links to one viewer page.
    if (!ehentaiIsGalleryPage()) return;

    const links = Array.from(document.querySelectorAll('#gdt a[href*="/s/"]'));

    for (const anchor of links) {
      if (limit > 0 && state.readyToDownload.size >= limit) break;

      const viewerUrl = ehentaiAbsolute(
        anchor.getAttribute('href') || anchor.href,
        window.location.href
      );
      if (!viewerUrl) continue;

      const key = ehentaiViewerKey(viewerUrl);
      if (!key) continue;

      const previewUrl = ehentaiPreviewFromTile(anchor);
      const visual = anchor.querySelector('div') || anchor;

      // The visible tile is a CSS sprite. The viewer URL is only a locator.
      attachCheckbox(visual, key, viewerUrl, previewUrl);

      if (
        state.inProgressKeys.has(key) ||
        state.ignoredKeys.has(key) ||
        (useHistory && state.downloadedHistory.has(key)) ||
        state.readyToDownload.has(key) ||
        state.clearedNewKeys.has(key)
      ) {
        continue;
      }

      // Не запрашиваем viewer-страницы при сканировании галереи.
      // Оригиналы разрешаются только при реальном Download/ZIP.
      const tileStyle=visual.style;
      const sprite={w:parseInt(tileStyle.width,10),h:parseInt(tileStyle.height,10),
        x:-parseInt(tileStyle.backgroundPositionX||'0',10),y:-parseInt(tileStyle.backgroundPositionY||'0',10)};
      const title = visual.getAttribute('title') || '';
      const titleMatch = title.match(/^Page\s+\d+:\s*(.+)$/i);
      const fileName = titleMatch ? titleMatch[1].trim() : '';

      state.readyToDownload.set(key, {
        // Viewer URL здесь только locator. На этапе Download/ZIP он
        // будет заменён на настоящий /fullimg/ оригинал.
        url: viewerUrl,
        previewUrl: previewUrl || '',
        isVideo: false,
        fileName, sprite,
        ehViewerUrl: viewerUrl
      });
      added++;

    }

    if (added) {
      persistQueue();
      updateUI();
    }
  }

// [uas-media-content-v1.2]
// [uas-media-content-v1]
function uasContentNormalizeCandidates(item = {}) {
  const list = [];
  const seen = new Set();
  const add = (value, priority = 0, kind = 'candidate') => {
    const raw = typeof value === 'string' ? value : value?.url;
    if (!raw) return;
    let url = '';
    try { url = new URL(String(raw), window.location.href).href; }
    catch (_) { url = String(raw); }
    if (!url || seen.has(url)) return;
    seen.add(url);
    const obj = typeof value === 'object' ? value : {};
    list.push({
      url,
      priority: Number.isFinite(Number(obj.priority ?? priority)) ? Number(obj.priority ?? priority) : 0,
      kind: String(obj.kind || kind),
      referer: String(obj.referer || ''),
      headers: obj.headers && typeof obj.headers === 'object' ? obj.headers : undefined
    });
  };
  if (Array.isArray(item.candidates)) item.candidates.forEach(c => add(c, c?.priority ?? 0, c?.kind || 'candidate'));
  add(item.url, 100, 'primary');
  add(item.previewUrl, 10, 'preview');
  list.sort((a, b) => b.priority - a.priority);
  return list;
}

function uasContentAttachMediaInfo(item = {}, key = '') {
  const kind = String(item.kind || (item.isAudio ? 'audio' : (item.isVideo ? 'video' : 'image')));
  return {
    version: '1.4.0',
    key: String(key || item.key || ''),
    site: String(siteKey || 'general'),
    pageUrl: String(item.pageUrl || window.location.href),
    sourceUrl: String(item.sourceUrl || item.url || ''),
    candidates: uasContentNormalizeCandidates(item),
    fileName: String(item.fileName || ''),
    kind,
    isVideo: !!item.isVideo,
    isAudio: !!item.isAudio,
    metadata: item.metadata && typeof item.metadata === 'object' ? item.metadata : {}
  };
}

function buildWallhavenCandidates(id, extraUrl = '') {
  const clean = String(id || '').trim();
  if (!clean) return [];
  const prefix = clean.slice(0, 2);
  const result = [];
  const add = (url, priority, kind) => result.push({
    url, priority, kind, referer: 'https://wallhaven.cc/'
  });
  if (extraUrl) {
    const extra = String(extraUrl);
    const priority = /^https?:\/\/w\.wallhaven\.cc\//i.test(extra) && !/\bth\.wallhaven\.cc\b/i.test(extra) ? 120 : 30;
    add(extra, priority, priority < 100 ? 'preview' : 'page-source');
  }
  add(`https://w.wallhaven.cc/full/${prefix}/wallhaven-${clean}.jpg`, 110, 'derived-jpg');
  add(`https://w.wallhaven.cc/full/${prefix}/wallhaven-${clean}.png`, 105, 'derived-png');
  add(`https://w.wallhaven.cc/full/${prefix}/wallhaven-${clean}.gif`, 100, 'derived-gif');
  add(`https://w.wallhaven.cc/full/${prefix}/wallhaven-${clean}.webp`, 98, 'derived-webp');
  add(`https://w.wallhaven.cc/full/${prefix}/wallhaven-${clean}.avif`, 97, 'derived-avif');
  add(`https://w.wallhaven.cc/${prefix}/wallhaven-${clean}.jpg`, 95, 'api-path-style-jpg');
  add(`https://w.wallhaven.cc/${prefix}/wallhaven-${clean}.png`, 90, 'api-path-style-png');
  return uasContentNormalizeCandidates({ candidates: result });
}

function wallhavenIdFromUrl(url = '') {
  const raw = String(url || '');
  const m = raw.match(/(?:\/w\/|\/wallpaper\/)([A-Za-z0-9]+)/i)
    || raw.match(/wallhaven-([A-Za-z0-9]+)\.(?:jpe?g|png|gif|webp|avif)$/i);
  return m ? m[1] : '';
}

function queueWallhavenMedia(key, item) {
  if (!key || !item?.url) return 0;
  if (state.inProgressKeys.has(key) || state.ignoredKeys.has(key)) return 0;
  if (historyCheckbox.checked && state.downloadedHistory.has(key)) return 0;
  if (state.readyToDownload.has(key) || state.clearedNewKeys.has(key)) return 0;
  state.readyToDownload.set(key, item);
  return 1;
}

function scanWallhaven() {
  if (!isWallhaven || !isContextValid()) return;
  const limit = parseInt(limitInput.value, 10) || 0;
  let added = 0;

  const pathId = wallhavenIdFromUrl(window.location.pathname);
  if (pathId) {
    const image = document.querySelector(
      'img#wallpaper, img.wallpaper, .scrollbox img, img[data-wallpaper-id], img[src*="wallhaven-"], img[data-src*="wallhaven-"]'
    );
    const og = document.querySelector('meta[property="og:image"]')?.content || '';
    const raw = image
      ? String(image.getAttribute('data-src') || image.getAttribute('data-original') || image.currentSrc || image.src || '').trim()
      : '';
    const candidates = buildWallhavenCandidates(pathId, raw || og);
    const original = candidates[0]?.url || raw || og;
    if (original) {
      const key = `wh_${pathId}`;
      const item = {
        url: original,
        previewUrl: raw || og || original,
        candidates,
        pageUrl: window.location.href,
        sourceUrl: window.location.href,
        isVideo: false,
        kind: 'image',
        metadata: { wallhavenId: pathId, previewUrl: raw || og || '' }
      };
      if (image) attachCheckbox(image, key, original, raw || og || original);
      if (limit === 0 || state.readyToDownload.size < limit) added += queueWallhavenMedia(key, item);
    }
    if (added > 0) {
      persistQueue();
      updateUI();
    }
    return;
  }

  // Wallhaven catalog/search markup: figure > [img + a.preview] are siblings.
  const cards = Array.from(document.querySelectorAll(
    'figure.thumb[data-wallpaper-id], li > figure.thumb, .sm-thumb:has(a[href*="/w/"]), .lg-thumb:has(a[href*="/w/"])'
  ));

  for (const card of cards) {
    if (limit > 0 && state.readyToDownload.size >= limit) break;
    const id = String(
      card.getAttribute('data-wallpaper-id') ||
      wallhavenIdFromUrl(card.querySelector('a[href*="/w/"], a[href*="/wallpaper/"]')?.href || '') || ''
    ).trim();
    if (!id) continue;

    const image = card.querySelector('img.lazyload[data-src], img[data-src], img[data-original], img.lazyload, img');
    if (!image) continue;
    const raw = String(
      image.getAttribute('data-src') || image.getAttribute('data-original') || image.currentSrc || image.src || ''
    ).trim();
    if (!raw || /^(?:about:blank|data:)/i.test(raw)) continue;

    const previewLink = card.querySelector('a.preview[href], a[href*="/w/"], a[href*="/wallpaper/"]');
    const sourceUrl = previewLink?.href || `https://wallhaven.cc/w/${encodeURIComponent(id)}`;
    const candidates = buildWallhavenCandidates(id, raw);
    const original = candidates[0]?.url || raw;
    const key = `wh_${id}`;

    const resolution = card.querySelector('.wall-res, [class*="wall-res"], [class*="resolution"]')?.textContent?.trim() || '';
    const typeHint = card.querySelector('.png, .jpg, .jpeg, .gif, .webp, .avif')?.textContent?.trim() || '';
    const title = image.getAttribute('alt') || image.getAttribute('title') || card.getAttribute('title') || '';

    attachCheckbox(image, key, original, raw);
    added += queueWallhavenMedia(key, {
      url: original,
      previewUrl: raw,
      candidates,
      pageUrl: window.location.href,
      sourceUrl,
      isVideo: false,
      kind: 'image',
      metadata: { wallhavenId: id, resolution, formatHint: typeHint, title, previewUrl: raw }
    });
  }

  if (added > 0) {
    persistQueue();
    updateUI();
  }
}


let lastSweep=0;
  // Restrict gallery sources to actual post assets. Never rewrite the page's media.
  function mediaAddress(value, pattern) {
    if (!value) return '';
    try {
      const u = new URL(value, location.href);
      return !u.username && !u.password && pattern.test(u.href) ? u.href : '';
    } catch { return ''; }
  }
  function directVideo701(el, pattern) {
    if (!el) return '';
    const candidates = [el.dataset.videoUrl, el.dataset.videoSrc, el.dataset.fileUrl, el.dataset.src, el.src, el.currentSrc];
    for (const src of el.querySelectorAll('source')) candidates.push(src.src,src.dataset.src);
    const height = u => Number(u.match(/\/\d+x(\d+)\//)?.[1]||0);
    const urls = candidates.map(v=>mediaAddress(v,pattern)).filter(Boolean).sort((a,b)=>height(b)-height(a));
    return urls.find(v=>!prefs.maxHeight||height(v)<=prefs.maxHeight)||urls.at(-1)||'';
  }
  const truyenVideo701 = /^https:\/\/(?:[\w-]+\.)*(?:truyen-hentai\.com|truyen-hentai\.co\.uk|redgifs\.com|imgur\.com|redd\.it)\/[^?#]+\.(?:mp4|webm)(?:[?#]|$)/i;
  function truyenSource(el) {
    if (el.tagName==='VIDEO') {
      const direct=directVideo701(el,truyenVideo701)||[el.src,el.dataset.src,...Array.from(el.querySelectorAll('source'),x=>x.src)].find(Art71.stream);
      if(direct)return direct;
      // The main hosted player may initially have only a blob or a poster.
      // Never use page metadata for another player in the recommendations.
      if(el!==document.querySelector('article.blog-wrapper #hostedvideo video, article.blog-wrapper .blog-content--shorts video, .media-wrapper video'))return '';
      for(const meta of document.querySelectorAll('meta[property="og:video:secure_url"],meta[property="og:video:url"],meta[property="og:video"]')){
        const file=mediaAddress(meta.content,truyenVideo701);
        if(file)return file;
      }
      return '';
    }
    const card = el.closest('.grid-item--media-card');
    const parent = el.closest('a');
    return directVideo701(el,truyenVideo701) || mediaAddress(parent?.href,truyenVideo701)
      || mediaAddress(parent?.dataset.src,truyenVideo701) || (card && directVideo701(card,truyenVideo701))
      || el.dataset.coverFallbackSrc || el.dataset.fallbackSrc || el.dataset.src || parent?.dataset.src || '';
  }
  const scanPublication=globalThis.createPublications71({isMomon,isArtmug,isSotwe,momonId,bestSrcset,mediaAddress,directVideo701,
    resolveOriginalUrl,getImageKey,state,attachCheckbox,bskyOverlayEntries,temporarilyOff,persistQueue,updateUI,stopAutoScroll});
let deferScan71=false;
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&deferScan71){deferScan71=false;scanImages();}
});

  function sourceContext72(item){
    const [w,h]=String(item.metadata?.resolution||'').split('x').map(Number);
    return {group:item.publication711,tags:item.tags72?.join(' ')||'',confirmed:!!item.explicit711,
      original:item.url,alternatives:[],w,h};
  }
  const reader72=site72&&globalThis.createDiscovery72(site72,{
    L:(ru,en)=>uasLanguage==='en'?en:ru,valid:isContextValid,
    full:()=>Number(limitInput.value)>0&&state.readyToDownload.size>=Number(limitInput.value),
    skip(key){
      return blocked.has(key)||state.readyToDownload.has(key)||state.inProgressKeys.has(key)||
        state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||temporarilyOff.has(key)||
        historyCheckbox.checked&&state.downloadedHistory.has(key);
    },
    commit({key,item,img}){
      if(blocked.has(key))return false;
      if(img?.isConnected&&img.ownerDocument===document){
        const prev=bskyOverlayEntries.get(key);
        if(prev?.el===img&&prev.btn?.isConnected&&prev.btn._uasItem?.url===item.url&&this.skip(key)&&!skipReason(img))return false;
        if(attachCheckbox(img,key,item.url,item.previewUrl)===false)return false;
        const overlay=bskyOverlayEntries.get(key);
        if(overlay)overlay.btn._uasItem=item;
        if(state.readyToDownload.has(key)&&!state.inProgressKeys.has(key)){
          const old=state.readyToDownload.get(key);
          const changed=old.url!==item.url||old.previewUrl!==item.previewUrl||old.rating72!==item.rating72||
            old.fileSize!==item.fileSize||old.metadata?.resolution!==item.metadata?.resolution||old.tags72?.join(' ')!==item.tags72.join(' ');
          if(changed)state.readyToDownload.set(key,{...old,...item});
          mediaContext.set(key,sourceContext72(item));
          return changed;
        }
      }
      if(this.skip(key)||this.full())return false;
      mediaContext.set(key,sourceContext72(item));
      state.readyToDownload.set(key,item);
      return true;
    },
    changed(){persistQueue();updateUI();gallery?.refreshResolved()},
    refresh(){gallery?.refresh72()}
  });

function scanImages(telegramItems) {
  if(document.hidden&&!state.isScrolling&&!isTelegram&&!telegramItems){deferScan71=true;return;}
  if(performance.now()-lastSweep>15000){
    lastSweep=performance.now();
    for(const [k,ctx] of mediaContext){
      if(!state.readyToDownload.has(k)&&!state.inProgressKeys.has(k)&&!temporarilyOff.has(k)&&!ctx.el?.deref()?.isConnected)mediaContext.delete(k);
    }
    for(const [k,ref] of poipikuElementByKey)if(!ref.deref())poipikuElementByKey.delete(k);
  }
  skipStats.clear();skipExamples.length=0;if(reader72){reader72.scan();return;}if(universal){universalScan();return;}
  if (isWallhaven) { scanWallhaven(); return; }
  if (isEHentai) {
    scanEHentai().catch(() => {});
    return;
  }

    if (!isContextValid()) return;
    cacheKonachanPosts();

    try { if(typeof cacheR34AppPosts === 'function') cacheR34AppPosts(); } catch(e) {}

    const useHistory = historyCheckbox.checked;

    const limit = parseInt(limitInput.value, 10) || 0;

    let added = 0;

    if(isMomon||isArtmug||isSotwe){scanPublication(limit,useHistory);return;}
    // [zerochan-v1-scan]

    if (isZerochan) {

      const isSinglePost = /^\/\d+$/i.test(window.location.pathname) && !!document.querySelector('#large');

      if (isSinglePost) {

        const mainImg = document.querySelector('#large a.preview img, #large img');

        const previewA = document.querySelector('#large a.preview');

        const exact = previewA?.href || document.querySelector('meta[property="og:image"]')?.content;

        if (mainImg && exact) {

          const raw = mainImg.currentSrc || mainImg.src || exact;

          const key = getImageKey(exact) || `zc_${window.location.pathname.replace(/^\//, '')}`;

          if (key) {

            attachCheckbox(mainImg, key, exact, raw);

            if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

              state.readyToDownload.set(key, { url: exact, previewUrl: raw, isVideo: false });

              added++;

            }

          }

        }

        if (added > 0) {

          persistQueue();

          updateUI();

        }

        return;

      }

      // Каталог / теги / поиск

      const cards = Array.from(document.querySelectorAll('#thumbs2 li[data-id], #thumbs li[data-id], .medium-thumbs li[data-id], li[data-id]'));

      cards.forEach(card => {

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const postId = card.getAttribute('data-id');

        const img = card.querySelector('a.thumb img, img');

        if (!postId || !img) return;

        const raw = img.getAttribute('data-src') || img.currentSrc || img.src || '';

        if(!/^\d{5,9}$/.test(postId))return;
        const full=card.querySelector('a[href*=".full."]')?.href||'';
        const guessedUrl = /^https:\/\/static\.zerochan\.net\//i.test(full)?full:getZerochanCardFullUrl(card, img, postId);

        const applyZerochanMedia = (exactUrl) => {

          if (!exactUrl || !isContextValid()) return;

          const key = getImageKey(exactUrl) || `zc_${postId}`;

          attachCheckbox(img, key, exactUrl, raw);

          if (state.inProgressKeys.has(key) || state.ignoredKeys.has(key)) return;

          if (useHistory && state.downloadedHistory.has(key)) {

            state.readyToDownload.delete(key);

            return;

          }

          if (state.readyToDownload.has(key) || state.clearedNewKeys.has(key)) return;

          if (limit > 0 && state.readyToDownload.size >= limit) return;

          state.readyToDownload.set(key, { url: exactUrl, previewUrl: raw, isVideo: false });

          added++;

          persistQueue();

        };

        // Resolve missing filenames on download, without a burst of requests for the whole grid.
        applyZerochanMedia(guessedUrl || 'https://www.zerochan.net/'+postId);
      });

      if (added > 0) {

        persistQueue();

        updateUI();

      }

      return;

    }

    // [telegram-common-scan-v3]

    if (isTelegram) {

      const bridge = window.__UAS_TELEGRAM_BRIDGE__;

      if (!bridge || typeof bridge.collectMedia !== 'function') return;

      const mediaItems = Array.isArray(telegramItems) ? telegramItems : bridge.collectMedia();

      mediaItems.forEach(item => {

        if (!item?.url || !item?.key) return;

        if (limit > 0 && state.readyToDownload.size >= limit && !state.readyToDownload.has(item.key)) return;

        const target = item.element || item.host;

        if (!target) return;

        attachCheckbox(target, item.key, item.url, item.previewUrl || item.url);

        if (state.inProgressKeys.has(item.key) || state.ignoredKeys.has(item.key)) return;

        if (useHistory && state.downloadedHistory.has(item.key)) {

          state.readyToDownload.delete(item.key);

          return;

        }

        if (state.clearedNewKeys.has(item.key)) return;
        const previous = state.readyToDownload.get(item.key);
        if (previous && (previous.url === item.url || (!previous.lazyAlbum && item.lazyAlbum))) return;

        state.readyToDownload.set(item.key, {

          url: item.url,

          previewUrl: item.previewUrl || item.url,

          isVideo: !!item.isVideo,

          isAudio: !!item.isAudio,

          kind: item.kind || (item.isAudio ? 'audio' : (item.isVideo ? 'video' : 'image')),

          fileName: item.fileName || '',

          telegramMessageId: item.telegramMessageId || '',

          lazyAlbum: !!item.lazyAlbum,

        });

        added++;

      });

      if (added > 0) {

        persistQueue();

        updateUI();

      }

      return;

    }

    // [gelbooru-v3-scan]

    if (isGelbooru) {

      const params = new URLSearchParams(window.location.search);

      const isSinglePost = params.get('page') === 'post' && params.get('s') === 'view';

      // ---------------------------------------------------------------

      // Одна картинка: current page -> <a>Original image</a>

      // ---------------------------------------------------------------

      if (isSinglePost) {

        const exact = getGelbooruCurrentPageOriginal();

        const main = document.querySelector('#image');

        if (exact) {

          const raw = main ? (main.currentSrc || main.src || '') : exact;

          const key = getImageKey(exact);

          if (key) {

            attachCheckbox(main || document.body, key, exact, raw);

            if (

              !state.ignoredKeys.has(key) &&

              (!useHistory || !state.downloadedHistory.has(key)) &&

              !state.readyToDownload.has(key) &&

              !state.clearedNewKeys.has(key)

            ) {

              state.readyToDownload.set(key, {

                url: exact,

                previewUrl: raw,

                isVideo: /\.(?:webm|mp4)(?:[?#]|$)/i.test(exact)

              });

              added++;

            }

          }

        }

        if (added > 0) { persistQueue(); updateUI(); }

        return;

      }

      // ---------------------------------------------------------------

      // Страница со множеством картинок:

      //   <a id="p14902683" href="...post...">

      //       <img src="...thumbnail...">

      //   </a>

      //        |

      //        +--> GET href страницы поста

      //        +--> найти <a>Original image</a>

      //        +--> exact CDN URL

      // ---------------------------------------------------------------

      const cards = Array.from(document.querySelectorAll(

        'a[id^="p"][href*="page=post"][href*="s=view"][href*="id="] > img,' +

        'a[href*="page=post"][href*="s=view"][href*="id="] > img'

      ));

      cards.forEach(img => {

        if (!img || !isContextValid()) return;

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const card = img.closest('a[href]');

        if (!card) return;

        let postUrl = '';

        try {

          postUrl = new URL(card.getAttribute('href') || card.href, window.location.href).href;

        } catch (e) {

          return;

        }

        if (!/^https?:\/\/(?:(?:www|ja)\.)?gelbooru\.com\/index\.php/i.test(postUrl)) return;

        if (!/[?&]s=view(?:&|$)/i.test(postUrl)) return;

        if (!/[?&]id=\d+/i.test(postUrl)) return;

        resolveBooruPostCached(postUrl).then(exact => {

          if (!exact || !isContextValid()) return;

          const key = getImageKey(exact);

          if (!key) return;

          const raw = img.currentSrc || img.src || '';

          if(!img.isConnected||card.href!==postUrl||attachCheckbox(img,key,exact,raw)===false)return;

          if (!img.isConnected || state.inProgressKeys.has(key) || state.ignoredKeys.has(key)) return;

          if (historyCheckbox.checked && state.downloadedHistory.has(key)) return;

          if (state.readyToDownload.has(key) || state.clearedNewKeys.has(key)) return;

          if (limit > 0 && state.readyToDownload.size >= limit) return;

          state.readyToDownload.set(key, {

            url: exact,

            previewUrl: raw,

            isVideo: /\.(?:webm|mp4)(?:[?#]|$)/i.test(exact)

          });
          persistQueue();
          gallery?.refreshResolved();
          updateUI();

          if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

            stopAutoScroll();

            info.textContent = t('limitReached', { count: limit });

          }

        }).catch(() => {});

      });

      return;

    }

    if (isIslaDeMuerta) {

      const targets = document.querySelectorAll(
        '.safe-content img, .nsfw-content img, .card-white video, .safe-content video, .nsfw-content video, img.lightboxed'
      );
      targets.forEach(el => {

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        if(el.closest('.js-gallery-open, .sr-only, .nsfw-overlay, .lightboxed--cached_content'))return;
        const rawSrc = extractSrcCustom(el);

        const original = resolveOriginalUrl(rawSrc, el);

        if (!original) return;

        const key = getImageKey(original);

        if (!key) return;

        const isVid = isVideoElement(el, original);

        const imgPreview=el.tagName==='VIDEO'?el.poster:el.currentSrc||el.src;
        const preview=/^https?:\/\//i.test(imgPreview)&&!imgPreview.includes('/img/')?imgPreview:rawSrc;
        attachCheckbox(el, key, original, preview);

        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

          state.readyToDownload.set(key, { url: original, previewUrl: preview, isVideo: isVid });

          added++;

        }

      });

      if (added > 0) { persistQueue(); updateUI(); }

      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

        stopAutoScroll();

        info.textContent = t('limitReached', { count: limit });

      }

      return;

    }


    if (isErocon) {

      const isArticlePage = /^\/archives\//i.test(window.location.pathname);

      const selector = isArticlePage

        ? '.article-body img, .article-body-inner img, #more .imgbox img, #more .img_box img'

        : '.autopagerize_page_element .article .imgbox img, .article .imgbox img, .imgbox img';

      document.querySelectorAll(selector).forEach(el => {

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const rawSrc = extractSrcCustom(el);

        const original = resolveOriginalUrl(rawSrc, el);

        if (!original) return;

        const key = getImageKey(original);

        if (!key) return;

        attachCheckbox(el, key, original, rawSrc);

        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

          state.readyToDownload.set(key, { url: original, previewUrl: rawSrc });

          added++;

        }

      });

      if (added > 0) { persistQueue(); updateUI(); }

      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

        stopAutoScroll();

        info.textContent = t('limitReached', { count: limit });

      }

      return;

    }

    if (isNijityeki) {

      const selector = '#container .article-body img, #container article.article .article-body-inner img';

      document.querySelectorAll(selector).forEach(el => {

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const rawSrc = extractSrcCustom(el);

        const original = resolveOriginalUrl(rawSrc, el);

        if (!original) return;

        const key = getImageKey(original);

        if (!key) return;

        attachCheckbox(el, key, original, rawSrc);

        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

          state.readyToDownload.set(key, { url: original, previewUrl: rawSrc });

          added++;

        }

      });

      if (added > 0) { persistQueue(); updateUI(); }

      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

        stopAutoScroll();

        info.textContent = t('limitReached', { count: limit });

      }

      return;

    }

    if (isHadasirori) {

      const selector = '#container .article-outer.hentry .article-body.entry-content img';

      document.querySelectorAll(selector).forEach(el => {

        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const rawSrc = extractSrcCustom(el);

        const original = resolveOriginalUrl(rawSrc, el);

        if (!original) return;

        const key = getImageKey(original);

        if (!key) return;

        attachCheckbox(el, key, original, rawSrc);

        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

          state.readyToDownload.set(key, { url: original, previewUrl: rawSrc });

          added++;

        }

      });

      if (added > 0) { persistQueue(); updateUI(); }

      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

        stopAutoScroll();

        info.textContent = t('limitReached', { count: limit });

      }

      return;

    }

    // [uas-site-repairs-v3] Ero-Anigif: RedGifs iframe is the real media source.
    // Local article GIFs continue through the existing resolver.
    if (isEroAnigif) {
      const targets = Array.from(document.querySelectorAll(
        '.entry-content iframe[src*="redgifs.com/ifr/"], .entry-content iframe[src*="redgifs.com/watch/"], .entry-content img'
      ));
      targets.forEach(el => {
        if (limit > 0 && state.readyToDownload.size >= limit) return;
        if (el.closest('.wpInsertInPostAd, .rss-antenna, .yarpp-thumbnails-horizontal, .related-posts, aside, header, footer, nav, .yarpp-thumbnail')) return;

        const isRedGifs = el.tagName === 'IFRAME' && /(^|\.)redgifs\.com\/(?:ifr|watch)\//i.test(String(el.getAttribute('src') || ''));
        let rawSrc = '';
        let original = '';

        if (isRedGifs) {
          rawSrc = String(el.getAttribute('src') || el.getAttribute('data-src') || '').trim();
          const m = rawSrc.match(/redgifs\.com\/(?:ifr|watch)\/([A-Za-z0-9_-]+)/i);
          if (!m) return;
          original = `https://www.redgifs.com/watch/${m[1]}`;
        } else {
          rawSrc = extractSrcCustom(el);
          original = resolveOriginalUrl(rawSrc, el);
        }

        if (!original) return;
        const redId = original.match(/redgifs\.com\/(?:ifr|watch)\/([A-Za-z0-9_-]+)/i)?.[1] || '';
        const key = redId ? `redgifs_${redId.toLowerCase()}` : getImageKey(original);
        if (!key) return;

        attachCheckbox(el, key, original, rawSrc || original);
        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {
          state.readyToDownload.set(key, {
            url: original,
            previewUrl: rawSrc || original,
            sourceUrl: original,
            pageUrl: window.location.href,
            isVideo: !!redId,
            kind: redId ? 'media' : 'image',
            metadata: redId ? { redgifsId: redId, redgifsUrl: original } : {}
          });
          added++;
        }
      });

      if (added > 0) {
        persistQueue();
        updateUI();
      }
      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {
        stopAutoScroll();
        info.textContent = t('limitReached', { count: limit });
      }
      return;
    }

    // [uas-aibooru-scan-v4] AIBooru homepage:
    // queue the post URL, not the resized thumbnail URL.
    if (isAIBooru) {
      const targets = document.querySelectorAll(
        'article.post-preview img.post-preview-image, #post-view img#image, #image'
      );

      targets.forEach(el => {
        if (limit > 0 && state.readyToDownload.size >= limit) return;

        const rawSrc = String(
          el.currentSrc || el.src || el.getAttribute('data-src') || el.getAttribute('data-original') || ''
        ).trim();
        if (!rawSrc) return;

        const link = el.closest('a[href*="/posts/"]')?.href || '';
        const currentPost = window.location.href.match(/\/posts\/(\d+)/i)?.[1] || '';
        const linkId = link.match(/\/posts\/(\d+)/i)?.[1] || currentPost;
        const sourceUrl = link || (currentPost ? `https://aibooru.online/posts/${currentPost}` : '');
        if (!sourceUrl) return;

        const key = `aibooru_${linkId || getImageKey(rawSrc)}`;
        attachCheckbox(el, key, sourceUrl, rawSrc);

        if (
          !state.inProgressKeys.has(key) &&
          !state.ignoredKeys.has(key) &&
          (!useHistory || !state.downloadedHistory.has(key)) &&
          !state.readyToDownload.has(key) &&
          !state.clearedNewKeys.has(key)
        ) {
          state.readyToDownload.set(key, {
            url: sourceUrl,
            previewUrl: rawSrc,
            sourceUrl,
            pageUrl: window.location.href,
            isVideo: false,
            kind: 'image',
            metadata: { aibooruPostId: linkId || currentPost, previewUrl: rawSrc }
          });
          added++;
        }
      });

      if (added > 0) {
        persistQueue();
        updateUI();
      }

      if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {
        stopAutoScroll();
        info.textContent = t('limitReached', { count: limit });
      }
      return;
    }

    const scanSelector = (isYandere || isKonachan)

      ? '#post-list-posts li[id^="p"] .inner img, #post-list-posts a.thumb img, #image'

      : isBluesky

      ? 'img[src*="cdn.bsky.app/img/"], img[data-src*="cdn.bsky.app/img/"], img[src*="/img/feed_"], img[data-src*="/img/feed_"]'

      : isPoipiku
      ? '.IllustItemThumbImg, .IllustThumbImgPic, .IllustItemThumb img, .IllustThumbImg img'
      : isPixiv

      ? 'a[href*="/artworks/"] img, a[href*="/illustrations/"] img, a[data-gtm-value] img, .gtm-expand-full-size-illust img, img[src*="pximg.net"], img[data-src*="pximg.net"]'

      : isReddit

        ? 'shreddit-post img[data-post-media-primary], shreddit-post div[slot="post-media-container"] img, shreddit-post img, .media-lightbox-img, zoomable-img img, .Post img, .entry img'

      : isVk

        ? 'a[data-photo-id] img, img[data-vkit-primary-attachment-image], img[data-testid="primary-attachment-image-content"], [data-testid="primary-attachment-photo"] img, .attachmentCarousel img, .MediaGrid__imageWrap img, [data-testid="media-grid"] img, .wall_post_cont img, .page_post_sized_thumbs img, .photos_container img, a.photo_row img, a[href^="/photo"] img, a[href*="z=photo"] img, #pv_photo img'

      : isPlurk

        ? '.plurk_content .plurk .text_holder a.pictureservices[href] img, .plurk_cnt a.pictureservices img, .plurk_cnt .text_holder img, .plurk_cnt img[src*="images.plurk.com"], .plurk_cnt img[src*="imgs.plurk.com"], .plurk_cnt img[src*="pbs.twimg.com"]'

      : isPixAI

        ? 'img, figure, [style*="background-image"]'

      : isAIBooru

        ? 'article.post-preview img.post-preview-image, #image, #post-view img'

      : isJoyReactor

        ? 'video:has(source[src*="/pics/post/"]), video[src*="/pics/post/"], .post_content img, .post_content picture img, .image img, .image-zoom-unzoomed img, .zoomed-image img, img[src*="/pics/post/"], img[data-src*="/pics/post/"]'

      : isWarosu

        ? '.post_file a[href*="/img/"], a.thread_image_link img, img.thumb, .thumb, a[href*="i.warosu.org/data/"] img'

      : isCool18

        ? '#content-section img, .content-section img, .post-content img'

      : isPttWeb

        ? 'img[src*="i.imgur.com"], img[data-src*="i.imgur.com"], img[src*="cache.pttweb.cc/imgur/"], img[data-src*="cache.pttweb.cc/imgur/"]'

      : gennijiPost && document.querySelector('figure.wp-block-image.size-full img')
        ? 'figure.wp-block-image.size-full img:not(.related-link-item img,aside img,footer img,.related-posts img)'
      : isWykop && document.querySelector('.multimedia .photos img')
        ? '.multimedia .photos img'
      : isWykop

        ? 'img[src*="wykop.pl/cdn/"], img[data-src*="wykop.pl/cdn/"]'

      : isM4ex

        ? '#the-content a[href*="m4ex_box"] img, #the-content img[data-src*="m4ex_box"], #the-content img[src*="m4ex_box"]'

      : isDoujinHibiki

        ? '.content_main img, .content_main [data-src], .content_main [data-lazy-src]'

      : isNijifan

        ? '.td-post-content figure.wp-block-image img, .td-post-content figure.wp-block-image [data-src], .td-post-content figure.wp-block-image [data-lazy-src]'

      : isMoeimg

        ? '.post-single img.thumbnail_image, #the-content img'

      : (isSituero || isLoveLiveForever || isNukigazo)

        ? '#the-content.entry-content img, .entry-content img'

      : isComichara

        ? '#the-content img'

      : isHentaiAnimeAI

        ? 'article .entry-content figure.wp-block-image img, article .entry-content figure.wp-block-image noscript img, .entry-content img[data-src], .entry-content img[data-lazy-src]'

      : isKyaraBetsuNijiero

        ? '#the-content figure img, #the-content img[data-src], #the-content img[data-lazy-src]'

      : isTruyenHentai

        ? ((document.body?.id === 'page-media' || document.body?.classList?.contains('site_media') || window.location.pathname.includes('-porn/'))

            ? '.media-wrapper figure img:not(.media-error img), .media-wrapper picture img:not(.media-error img), .media-wrapper video, .media-wrapper .main-media-element'

            : (document.body?.id === 'page-common_blog_read' || document.body?.classList?.contains('site_common_blog_read') || /\/(?:shorts|blog|spotlight)\//.test(window.location.pathname))

              ? 'article.blog-wrapper #hostedvideo video, article.blog-wrapper .blog-content--shorts video, .blog-gallery ul li video, .blog-gallery ul li img, .blog-gallery ul li a[data-src], article.blog-wrapper figure.blog-random-media-wrapper img, article.blog-wrapper [data-src]:not(source), article.blog-wrapper [data-original]:not(source)'

              : '#wall .grid-item--media-card .grid-card__media img, #wall .grid-item--media-card .grid-card__media video, .grid-item--media-card .grid-card__media img, .grid-item--media-card .grid-card__media video')

      : isEromanIDC

        ? 'article.l-mainContent__inner .post_content figure img'

      : `img, article video, #image-container video, #post-view video, video#image, .media video, .entry-content video, .MediaGrid__imageWrap, .thumb_item, [style*="url("], figure, a[href*="/photo"], a[href*="z=photo"], [data-file-url], [data-original], [data-testid="primary-attachment-image-content"]`;

    if(isRule34Us){scanRuleUs(limit,useHistory);return;}
    // [uas-site-repairs-21-72-media-scan]
    if (isRule34Gg) {
      const targets = document.querySelectorAll(
        'video#media, .media-container video, .media-container img, .row-container .media img, .row-container .media video, .media img, .media video'
      );
      targets.forEach(el => {
        if (limit > 0 && state.readyToDownload.size >= limit) return;
        const rawSrc = extractSrcCustom(el);
        const original = resolveOriginalUrl(rawSrc, el);
        if (!original) return;
        const key = getImageKey(rawSrc || original);
        if (!key) return;
        const isVid = isVideoElement(el, original);
        attachCheckbox(el, key, original, rawSrc);
        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.clearedNewKeys.has(key)) {
          const current = state.readyToDownload.get(key) || {};
          if (current.url === original && current.isVideo === isVid) return;
          added++;
          state.readyToDownload.set(key, {
            ...current,
            url: original,
            previewUrl: rawSrc,
            sourceUrl: original,
            isVideo: isVid,
            kind: isVid ? 'video' : 'image'
          });
        }
      });
      if (added) { persistQueue(); updateUI(); }
      scanRule34GgCards();

      return;
    }

    // [uas-site-repairs-21-72-scrolller-scan]
    if (isScrolller) {
      const targets = document.querySelectorAll('img[src*="images.scrolller.com/"], img[src*="helios.scrolller.com/"], img[data-src*="images.scrolller.com/"], img[data-src*="helios.scrolller.com/"], video, source[src*="images.scrolller.com/"], source[src*="helios.scrolller.com/"]');
      let addedScrolller = false;
      targets.forEach(el => {
        if (limit > 0 && state.readyToDownload.size >= limit) return;
        const rawSrc = extractSrcCustom(el);
        const original = resolveOriginalUrl(rawSrc, el);
        if (!original) return;
        const key = getImageKey(original);
        if (!key) return;
        const isVid = isVideoElement(el, original);
        attachCheckbox(el, key, original, rawSrc);
        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {
          state.readyToDownload.set(key, { url: original, previewUrl: rawSrc, sourceUrl: original, isVideo: isVid, kind: isVid ? 'video' : 'image' });
          addedScrolller = true;
        }
      });
      if (addedScrolller) {
        persistQueue();
        updateUI();
      }
      return;
    }

    if(isReddit||isBluesky){
      for(const el of document.querySelectorAll('video')){
        if(el.closest('[promoted],[data-promoted="true"],.promotedlink,aside,nav,header,[data-ad]'))continue;
        if(!el.closest('article,[role="article"],[role="dialog"],[data-testid*="feedItem"],[data-testid*="post"],shreddit-post,.Post,.entry,shreddit-player'))continue;
        const valid=u=>isBluesky?/^https:\/\/video\.bsky\.app\/[^?#]+\.(mp4|m3u8|webm)([?#]|$)/i.test(u):/^https:\/\/v\.redd\.it\/[^?#]+\.(mp4|webm|m3u8|mpd)([?#]|$)/i.test(u);
        const all=[...el.querySelectorAll('source')].map(n=>n.src).concat(el.src,el.currentSrc,el.dataset.src).filter(valid);
        const height=u=>Number(u.match(/(?:DASH_|x|\/)(\d{3,4})(?:p|\.)/)?.[1]||0);
        const direct=all.filter(u=>!Art71.stream(u)).sort((a,b)=>height(b)-height(a));
        const original=direct.find(u=>!prefs.maxHeight||height(u)<=prefs.maxHeight)||direct.at(-1)||all[0];
        if(!original)continue;
        const key='postvideo_'+new URL(original).pathname.replace(/\/DASH_\d+\.mp4$/,'');
        if(!state.readyToDownload.has(key)&&limit>0&&state.readyToDownload.size>=limit)continue;
        if(attachCheckbox(el,key,original,el.poster||'')===false)continue;
        if(state.inProgressKeys.has(key)||state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||useHistory&&state.downloadedHistory.has(key))continue;
        if(state.readyToDownload.get(key)?.url!==original){
          state.readyToDownload.set(key,{url:original,previewUrl:el.poster||'',kind:'video',isVideo:true});added++;
        }
      }
      if(added){persistQueue();updateUI();}
    }
    if(isVanlett){
      for(const el of document.querySelectorAll('.gallery-video video, .attachments video, video[data-url], .attachment img, .attachments img, .photo-rail-grid img, a.still-image img, img[data-src*="pbs.twimg.com/media/"], img[src*="pbs.twimg.com/media/"]')){
        const original=vanlettMedia(el);
        if(!original)continue;
        const key=getImageKey(original),isVideo=el.tagName==='VIDEO';
        if(!key)continue;
        const previewUrl=(isVideo?el.poster:el.currentSrc||el.src)||'';
        attachCheckbox(el,key,original,previewUrl);
        if(state.inProgressKeys.has(key)||state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||(useHistory&&state.downloadedHistory.has(key)))continue;
        const prev=state.readyToDownload.get(key);
        if(prev){
          if(!isVanlettStream(prev.url)&&isVanlettStream(original))continue;
          if(prev.url===original&&prev.previewUrl===previewUrl)continue;
          if(!isVanlettStream(prev.url)&&!isVanlettStream(original)){
            const area=u=>{const m=u.match(/\/(\d+)x(\d+)\//);return m?m[1]*m[2]:0;};
            if(area(prev.url)>area(original))continue;
          }
        }
        if(!prev&&limit>0&&state.readyToDownload.size>=limit)continue;
        state.readyToDownload.set(key,{url:original,previewUrl,isVideo,kind:isVideo?'video':'image',fileName:isVideo?key:''});
        added++;
      }
      if(added){persistQueue();updateUI();}
      if(limit>0&&state.readyToDownload.size>=limit&&state.isScrolling)stopAutoScroll();
      return;
    }
    if(isVk){scanVkPhotos(scanSelector,limit,useHistory);return;}
    for (const el of document.querySelectorAll(scanSelector)) {

      if (limit > 0 && state.readyToDownload.size >= limit) break;

      const rawSrc = extractSrcCustom(el);

      const original = resolveOriginalUrl(rawSrc, el);

      if (original) {

        const key = getImageKey(original);

        const hostedVideo=isTruyenHentai&&el.tagName==='VIDEO';
        const previewUrl=hostedVideo?mediaAddress(el.poster,/^https:\/\/(?:[\w-]+\.)*(?:truyen-hentai\.com|truyen-hentai\.co\.uk|redgifs\.com|imgur\.com|redd\.it)\/[^?#]+\.(?:jpe?g|webp|png|avif)(?:[?#]|$)/i):rawSrc;
        if (!key || attachCheckbox(el, key, original, previewUrl)===false) continue;
        const queued=state.readyToDownload.get(key);
        if(hostedVideo){
          if(state.inProgressKeys.has(key)||state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||(useHistory&&state.downloadedHistory.has(key)))continue;
          if(!queued||!queued.isVideo||queued.url!==original||queued.previewUrl!==previewUrl){
            state.readyToDownload.set(key,{url:original,previewUrl,kind:'video',isVideo:true});
            added++;
          }
          continue;
        }
        if(isTruyenHentai&&!isVideoElement(el,original)&&el.closest('.grid-item--media-card')?.querySelector('.grid-card__format--video')){
          if(queued)queued.coverOnly=true;
          else if(!state.clearedNewKeys.has(key)&&!state.downloadedHistory.has(key)){
            temporarilyOff.set(key,{url:original,previewUrl:rawSrc,isVideo:false,coverOnly:true});
          }
          continue;
        }
        if(queued&&!state.inProgressKeys.has(key)&&queued.url!==original&&queued.url?.split('?')[0]===original.split('?')[0]&&original.includes('?')){
          queued.url=original;queued.previewUrl=rawSrc;added++;
        }
        if (!state.inProgressKeys.has(key) && !state.ignoredKeys.has(key) && (!useHistory || !state.downloadedHistory.has(key)) && !state.readyToDownload.has(key) && !state.clearedNewKeys.has(key)) {

          state.readyToDownload.set(key, { url: original, previewUrl: rawSrc, isVideo: isVideoElement(el, original) });

          if (isPoipiku) {
            poipikuRememberElement(key, el);
            poipikuResolveSignedOriginal(el, rawSrc).then((signed) => {
              if (!signed || !isContextValid()) return;
              const current = state.readyToDownload.get(key);
              if (!current) return;
              current.url = signed;
              current.previewUrl = rawSrc;
              state.readyToDownload.set(key, current);
              const toggle = document.querySelector(
                `.art-saver-card-toggle[data-key="${CSS.escape(key)}"]`
              );
              if (toggle) toggle.dataset.url = signed;
              persistQueue();
              updateUI();
            }).catch(() => {});
          }

          added++;

        }

      }

    }

    if (added > 0) {

      persistQueue();

      updateUI();

    }

    if (limit > 0 && state.readyToDownload.size >= limit && state.isScrolling) {

      stopAutoScroll();

      info.textContent = t('limitReached', { count: limit });

    }

  }

  function startAutoScroll() {

    state.isScrolling = true;

    setScrollButton();



    let lastSize=state.readyToDownload.size,lastNew=Date.now();
    let noChangeCount = 0;

    let lastHeight = document.body.scrollHeight;

    state.scrollInterval = setInterval(() => {

      if (!isContextValid()) {

        stopAutoScroll();

        return;

      }

      if (!state.isScrolling) return;

      if(lastSize!==state.readyToDownload.size){lastSize=state.readyToDownload.size;lastNew=Date.now();}
      if(prefs.idle&&Date.now()-lastNew>=prefs.idle*1000){stopAutoScroll();info.textContent=t('pageEndDone');return;}
      // [telegram-common-scroll-v1]

    if (isTelegram) {

        const scroller = document.querySelector('.messages-container, .MessageList, #column-center .scrollable, #column-center [class*="scrollable"]');

        if (scroller) {

          const before = scroller.scrollTop;

          scroller.scrollTop = Math.max(0, scroller.scrollTop - 900);

          scanImages();

          const after = scroller.scrollTop;

          if (after === before && after <= 4) {

            noChangeCount++;

            if (noChangeCount >= 4) {

              stopAutoScroll();

              info.textContent = t('chatStartDone');

            }

          } else {

            noChangeCount = 0;

          }

        } else {

          window.scrollBy({ top: -850, behavior: 'smooth' });

          scanImages();

        }

        return;

      }

      if (isPlurk) {

        const tHolder = document.getElementById('timeline_holder') || document.querySelector('.timeline_control');

        if (tHolder) {

          tHolder.scrollLeft += 900;

        } else {

          window.scrollBy({ left: 900, behavior: 'smooth' });

        }

      } else {

        window.scrollBy({ top: 850, behavior: 'smooth' });

      }

      if (isTruyenHentai) {

        const showMoreBtn = document.querySelector('.show-more:not(.hide)');

        if (showMoreBtn && !showMoreBtn.disabled && showMoreBtn.offsetParent !== null) {

          showMoreBtn.click();

        }

      }

      scanImages();

      const currentHeight = document.body.scrollHeight;

      if (window.innerHeight + window.scrollY >= currentHeight - 350) {

        if (currentHeight === lastHeight) {

          noChangeCount++;

          if (noChangeCount >= 2) window.scrollBy(0, -200);

          if (noChangeCount >= 6) {

            stopAutoScroll();

            info.textContent = t('pageEndDone');

          }

        } else {

          noChangeCount = 0;

          lastHeight = currentHeight;

        }

      }

    }, 1200);

  }

  function stopAutoScroll() {

    state.isScrolling = false;

    clearInterval(state.scrollInterval);

    setScrollButton();



  }

  // --- UI В SHADOW DOM: СТРОГАЯ 2-СТРОЧНАЯ ПАНЕЛЬ И ЕДИНЫЙ СТИЛЬ ---

  const host = document.createElement('div');

  host.id = 'pin-batch-downloader-host';

  host.style.cssText = 'all: initial !important; position: fixed !important; bottom: 24px !important; right: 24px !important; z-index: 2147483647 !important; display: block !important; width: auto !important; height: auto !important;';

  const shadow=host.attachShadow({mode:'open'});
  const styleTag=document.createElement('style');
  styleTag.textContent=`
    *,*::before,*::after{box-sizing:border-box}
    .panel{--ink:#202035;--accent:#6948ed;--muted:#66657a;--soft:#eeeaff;--edge:#e4e3ef;
      color-scheme:light;direction:ltr;isolation:isolate;width:min(390px,calc(100vw - 24px));
      max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;
      padding:15px 16px 14px;border:1px solid #e8e7f2;border-radius:18px;
      color:var(--ink);background:linear-gradient(white,#f8f8ff);box-shadow:0 12px 35px #25203e30,0 3px 8px #35287512;
      font:14px/1.35 "Segoe UI",sans-serif;user-select:none;scrollbar-width:thin;scrollbar-color:#bbb5db transparent}
    [hidden],.panel.minimized>:not(.mini),.panel:not(.minimized)>.mini,.settings-panel:not(.open),.panel.configuring>.main,.notice:empty{display:none!important}
    button,select,input{font:inherit;color:inherit;margin:0}
    button{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;cursor:pointer;border:none;padding:0;
      font-weight:600;background:transparent;border-radius:10px;transition:box-shadow .15s,transform .15s}
    button:hover:enabled{box-shadow:inset 0 0 0 50px #7162bf12}
    button:active:enabled{transform:scale(.97)}
    button:disabled{opacity:.5;cursor:default}
    :focus-visible{outline:2px solid #896ff6;outline-offset:1px}
    svg{display:block;width:18px;height:18px;flex-shrink:0;pointer-events:none}
    .head,.brand,.headActions,.mini,.miniMain,.actions,.summary,.split,.segment,.settings-actions,.options,.setting,.limit-wrap,.zip-threshold-wrap,.chk-label,.seg-group{display:flex;align-items:center}
    .head{position:sticky;top:-15px;z-index:2;justify-content:space-between;gap:8px;cursor:grab;touch-action:none;background:#fff}
    .configuring .head{padding:9px 0;margin:-9px 0;background:#fff}
    .head:active,.miniMain:active{cursor:grabbing}
    .brand{gap:9px;min-width:0;font-size:15px;letter-spacing:-.4px;font-weight:700;white-space:nowrap}
    .logo{color:var(--accent);width:27px;height:27px}
    .site{border-left:1px solid var(--edge);margin-left:3px;padding-left:12px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:normal;color:var(--muted);font-size:12px;font-weight:400}
    .headActions{gap:4px;flex:none}
    .btn-icon{height:28px;width:28px;color:#6b6d84;border-radius:8px}
    .configuring .gear{color:#5235d3;background:var(--soft)}
    .seg-group{margin:11px 0 15px;gap:8px;border-bottom:1px solid var(--edge)}
    .seg-btn{height:37px;flex:1;min-width:0;border-bottom:2px solid transparent;position:relative;top:1px;border-radius:0;
      font-size:13px;font-weight:500;gap:5px;color:#606077}
    .seg-btn:last-child{flex:1.13}
    .seg-btn b{font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}
    .seg-btn.active{color:var(--accent);border-color:var(--accent);font-weight:700}
    .seg-btn.active b{color:#fff;background:var(--accent);border-radius:6px;padding:1px 5px}
    .seg-btn.active:hover{box-shadow:none}
    .actions{gap:7px}
    .actions>button,.split,.zip-btn,#uasMore{height:39px;border-radius:11px}
    .actions>button,#uasMore{background:var(--soft);color:#553bce}
    .actions .uas-gallery-button{flex:.86}
    .actions .scroll{width:40px}
    .actions .scroll.playing{color:white;background:#5838cb}
    .split,.zip-btn,.quick{background:var(--accent);color:white}
    .split{flex:1.16;min-width:0;overflow:hidden}
    .split button{font-weight:650;height:100%;border-radius:0}
    .split button:hover:enabled,.zip-btn:hover:enabled,.mini .quick:hover:enabled{background:#5c3dda}
    .split button:focus-visible{outline-offset:-3px;outline-color:white}
    .split .download{flex:1;min-width:0;font-size:14px}
    .split .download.busy{font-size:12px}
    .split .download.busy svg{display:none}
    .split .arrow{position:relative;width:36px}
    .arrow::before{content:"";position:absolute;left:0;height:20px;border-left:1px solid #ffffff50}
    .arrow svg,.summary svg{width:15px;height:15px}
    .arrow[aria-expanded=true] svg{transform:rotate(180deg)}
    .summary{justify-content:center;gap:5px;font-weight:400;color:var(--muted);font-size:12px;padding:2px 6px;margin:10px auto 0}
    .summary svg{color:var(--accent)}
    .summary b{font-size:13px;letter-spacing:0;font-weight:650;color:var(--ink)}
    .notice{font-size:12px;margin:9px auto 0;text-align:center;overflow-wrap:anywhere;color:#484762}
    .track{border-radius:3px;background:#ded9fa;margin-top:8px;height:4px;overflow:hidden}
    .fill{height:100%;background:var(--accent);transition:width .2s}
    .menu{display:flex;gap:6px;padding:6px;border-radius:12px;border:1px solid var(--edge);background:white;margin-top:8px}
    .menu button{flex:1;font-size:13px;height:33px;color:#503bc4}
    .strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;border-radius:10px;overflow:hidden;width:100%;margin-bottom:13px}
    .thumb{background:#edebfa;color:#644bd0;position:relative;display:grid;place-items:center;overflow:hidden;aspect-ratio:1.18}
    .thumb img,.thumb canvas{position:absolute;width:100%;height:100%;object-fit:cover!important;inset:0}
    .thumb em{position:absolute;inset:0;display:grid;place-items:center;font-size:16px;font-weight:650;background:#1f19399e;color:white;font-style:normal}
    .thumb .tag{position:absolute;right:4px;bottom:4px;padding:2px 5px;border-radius:5px;background:#1f1939ba;font-size:10px;color:white}
    .panel.minimized{width:max-content;padding:5px 6px 5px 12px;overflow:hidden;border-radius:15px}
    .mini{gap:7px}.mini button{height:34px;min-width:33px;font-size:15px}
    .mini .logo{width:20px;height:20px}
    .miniMain{cursor:pointer;touch-action:none}
    .mini .divider{height:18px;border-left:1px solid var(--edge);margin:0 3px 0 6px}
    .panel.minimized.round{border-radius:50%;padding:0;width:62px;height:62px}
    .round .mini>*:not(.miniMain){display:none}
    .round .miniMain{width:60px;height:60px;position:relative;flex-direction:column;gap:1px;border-radius:50%;font-size:13px;line-height:1.1}
    .round .miniMain::before{content:"";position:absolute;inset:4px;border:2px solid var(--accent);border-radius:50%;pointer-events:none}
    .round .miniMain.big{font-size:11px}
    .settings-panel{display:grid;gap:11px;margin-top:14px;font-size:13px}
    .settings-title{font-size:14px;font-weight:650}
    .setting,.limit-wrap,.zip-threshold-wrap{justify-content:space-between;gap:7px}
    .setting,.limit-wrap,.chk-label{cursor:pointer}
    .options,.settings-actions{gap:7px;justify-content:space-between;flex-wrap:wrap}
    .settings-actions{border-top:1px solid var(--edge);padding-top:10px}
    .settings-actions .btn-icon{background:#eeeefa;width:36px;height:32px}
    .chk-label{gap:7px}
    .zip-options{display:grid;gap:9px;padding-top:12px;border-top:1px solid var(--edge)}
    .settings-hint,.history{color:var(--muted);font-size:12px}
    .history{display:flex;flex-wrap:wrap;gap:5px 22px;overflow:hidden}
    .history>span,.summary .weight{position:relative;white-space:nowrap;font-variant-numeric:tabular-nums}
    .summary .weight{margin-left:17px}
    .history>span+span::before,.summary .weight::before{
      content:"";position:absolute;left:-12px;top:50%;transform:translateY(-50%);
      width:2px;height:12px;border-radius:2px;background:var(--accent);opacity:.36}
    input[type=checkbox]{accent-color:var(--accent);width:16px;height:16px;flex:none;cursor:pointer}
    .switch{appearance:none;position:relative;background:#b7b7c8;border:0;border-radius:20px;transition:background .15s}
    .setting .switch{width:36px;height:21px}
    .switch::after{content:"";position:absolute;width:15px;height:15px;top:3px;left:3px;background:white;border-radius:50%;transition:transform .15s}
    .switch:checked{background:var(--accent)}
    .switch:checked::after{transform:translateX(15px)}
    input[type=number],select{border-radius:8px;border:1px solid #cecedf;background:white;padding:5px 7px;font-size:13px}
    input[type=number]{width:75px}
    .zip-btn,#uasMore{width:100%;font-size:13px}
    @media(max-width:415px){
      .panel{padding:12px}.head{top:-12px}.seg-group{gap:3px}.seg-btn,.seg-btn b{font-size:12px;gap:3px}
      .split .arrow{width:28px}.actions>button,.split .download{font-size:13px}.actions .scroll{width:34px}
    }
    @media(max-width:365px){
      .seg-btn,.seg-btn b{font-size:11px}.actions .uas-gallery-button svg,.download svg{display:none}
      .seg-btn.active b{padding:1px 2px}.split .arrow{width:24px}.actions{gap:5px}.actions .scroll{width:32px}
      .site{padding-left:6px}.menu button{font-size:12px}
    }
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  `;
  shadow.appendChild(styleTag);
  // Panel controls share the existing queue, media filters and download handlers.
  const panelText=(ru,en)=>uasLanguage==='en'?en:ru;
  const panelPaths={
    logo:'<path fill="currentColor" stroke="none" d="M12 1 23.5 7.4 12 14 .5 7.4z"/><path stroke-width="2.4" d="m2 12 10 5.6L22 12M2 16.7l10 5.6 10-5.6"/>',
    grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13" width="7.5" height="7.5" rx="1.8"/><rect x="13" y="13" width="7.5" height="7.5" rx="1.8"/>',
    play:'<path d="M6 4.7a1 1 0 0 1 1.5-.85l12 7.3a1 1 0 0 1 0 1.7l-12 7.3A1 1 0 0 1 6 19.3Z"/>',
    pause:'<path stroke-width="3" d="M8 5v14m8-14v14"/>',
    down:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-4"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    empty:'<circle cx="12" cy="12" r="9"/>',
    arrow:'<path d="m6 9 6 6 6-6"/>',
    picture:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-4 3 2 4-5 5 6"/>',
    health:'<path d="M2 12h5l3-9 4 18 3-9h5"/>',
    zip:'<path d="M5 3h14v18H5zM10 6h2m0 3h2m-4 3h2m0 3h2"/>',
    audio:'<path d="M9 17V5l11-2v12"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>'
  };
  function panelIcon(name){
    return '<svg aria-hidden="true" width="18" height="18" class="'+name+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+panelPaths[name]+'</svg>';
  }
  function panelNode(tag,cls,markup=''){
    const el=document.createElement(tag);
    el.className=cls;
    if(tag==='button')el.type='button';
    if(markup)el.innerHTML=markup;
    return el;
  }
  function panelLabel(button,label){
    button.title=label;
    button.setAttribute('aria-label',label);
  }
  function setPanelText(el,value){
    if(el.textContent!==value)el.textContent=value;
  }
  function setScrollButton(){
    const playing=state.isScrolling;
    scrollBtn.classList.toggle('playing',playing);
    scrollBtn.setAttribute('aria-pressed',String(playing));
    panelLabel(scrollBtn,(playing?t('pause'):panelText('Автопрокрутка','Auto-scroll'))+' · Alt+'+prefs.keys[1]);
    scrollBtn.innerHTML=panelIcon(playing?'pause':'play');
  }
  const appearanceKeys={thumbs:'uas_panel_thumbs',round:'uas_panel_round'};
  const panel = document.createElement('div');

  panel.className = 'panel';

  // Header and settings

  // [uas-i18n-v1] Compact persistent language selector.
  const languageRow = document.createElement('div');

  const languageLabel = document.createElement('span');

  const languageSelect = document.createElement('select');

  languageSelect.innerHTML = '<option value="ru">Русский</option><option value="en">English</option>';
  languageSelect.value = uasLanguage;
  languageRow.appendChild(languageLabel);
  languageRow.appendChild(languageSelect);

  function applyLanguage() {
    globalThis.__UAS_LANG__ = uasLanguage;
    if (languageSelect) languageSelect.value = uasLanguage;
    if (languageLabel) languageLabel.textContent = t('language');
    panelLanguage();
    if (limitWrap?.querySelector('span')) limitWrap.querySelector('span').textContent = t('limit');
    if (historyLabel) { historyLabel.title = t('noRepeatsTitle'); if (historyLabel.lastChild) historyLabel.lastChild.textContent = t('noRepeats'); }
    fallbackLabel.title=t('previewTitle');
    fallbackLabel.lastChild.textContent=panelText('Разрешить скачивание превью','Allow preview fallback');
    if(!downloadBtn.disabled)downloadBtn.innerHTML=panelIcon('down')+t('download');
    if (exportHistoryBtn) exportHistoryBtn.title = t('exportHistoryTitle');
    if (diagnosticBtn) diagnosticBtn.title = t('diagnosticsTitle');
    if (clearNewBtn) clearNewBtn.title = t('clearNewTitle');
    if (clearBtn) clearBtn.title = t('clearHistoryTitle');
    if (zipHint) zipHint.textContent = t('zipHint');
    if (zipThresholdWrap) { zipThresholdWrap.title = t('autoZipThresholdTitle'); const z = zipThresholdWrap.querySelector('span'); if (z) z.textContent = t('autoZipFrom'); }
    if (zipThresholdInput) zipThresholdInput.setAttribute('aria-label', t('autoZipAria'));
    if (zipAutoLabel) { zipAutoLabel.title = t('autoZipLabelTitle'); if (zipAutoLabel.lastChild) zipAutoLabel.lastChild.textContent = t('autoZipLabel'); }
    zipBtn.innerHTML=panelIcon('zip')+t('zipDownload');zipBtn.title=t('zipDownloadTitle');
    document.querySelectorAll('.art-saver-card-toggle').forEach(el => { try { if (typeof el._updateVisual === 'function') el._updateVisual(); } catch (_) {} });
    updateUI();
  }

  languageSelect.addEventListener('change', async () => {
    uasLanguage = languageSelect.value === 'en' ? 'en' : 'ru';
    globalThis.__UAS_LANG__ = uasLanguage;
    try { await chrome.storage.local.set({ uas_language: uasLanguage }); } catch (_) {}
    applyLanguage();
  });

  const topRow = document.createElement('div');



  const titleBadge = document.createElement('div');



  titleBadge.className='brand';
  titleBadge.innerHTML=panelIcon('logo')+'Art Saver<span class="site"></span>';
  titleBadge.lastElementChild.textContent=currentTheme.name;
  titleBadge.lastElementChild.title=hostname;
  topRow.className='head';
  languageRow.className='setting';
  languageSelect.setAttribute('aria-label','Язык / Language');

  const info = document.createElement('span');



  info.className='notice';
  info.setAttribute('role','status');
  const minBtn = document.createElement('button');

  minBtn.className = 'btn-action btn-icon';



  minBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>`;

  const settingsBtn = document.createElement('button');

  settingsBtn.className='btn-action btn-icon gear';



  settingsBtn.title = t('settings');

  settingsBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.06.06-1.7 1.7-.06-.06a1.8 1.8 0 0 0-1.98-.36 1.8 1.8 0 0 0-1.08 1.65V20h-2.4v-.09a1.8 1.8 0 0 0-1.08-1.65 1.8 1.8 0 0 0-1.98.36l-.06.06-1.7-1.7.06-.06A1.8 1.8 0 0 0 8.2 15a1.8 1.8 0 0 0-1.65-1.08H6v-2.4h.55A1.8 1.8 0 0 0 8.2 10a1.8 1.8 0 0 0-.36-1.98l-.06-.06 1.7-1.7.06.06a1.8 1.8 0 0 0 1.98.36A1.8 1.8 0 0 0 12.6 5V4.5H15V5a1.8 1.8 0 0 0 1.65 1.68 1.8 1.8 0 0 0 1.98-.36l.06-.06 1.7 1.7-.06.06A1.8 1.8 0 0 0 20 10a1.8 1.8 0 0 0 1.65 1.08H22v2.4h-.35A1.8 1.8 0 0 0 19.4 15Z"></path></svg>`;

  const topButtons=panelNode('div','headActions');
  topButtons.appendChild(settingsBtn);

  topButtons.appendChild(minBtn);

  topRow.appendChild(titleBadge);

  topRow.appendChild(topButtons);

  panel.appendChild(topRow);

  // [UI] Полоса прогресса

  const progressBarTrack = document.createElement('div');

  progressBarTrack.className='track main';progressBarTrack.style.display='none';

  const progressBarFill = document.createElement('div');

  progressBarFill.className='fill';progressBarFill.style.width='0%';

  progressBarTrack.appendChild(progressBarFill);

  // [zip-ui-settings-v2] Только указанные функции живут в ⚙.

  const settingsPanel = document.createElement('div');

  settingsPanel.className = 'settings-panel';

  const settingsTitle = document.createElement('div');

  settingsTitle.className = 'settings-title';

  settingsTitle.textContent=t('settings');

  settingsPanel.appendChild(settingsTitle);
  settingsPanel.appendChild(languageRow);

  // Type filters

  const optionsToolbar = document.createElement('div');

  optionsToolbar.className='toolbar-row main';

  // Сегментированный переключатель Все / Фото / Видео

  const segGroup = document.createElement('div');

  segGroup.className = 'seg-group';

  for(const key of ['all','photos','gifs','videos']){
    const b=panelNode('button','seg-btn','<span></span><b>0</b>');
    b.dataset.mode=key;b.classList.toggle('active',key==='all');segGroup.append(b);
  }
  segGroup.addEventListener('click', (e) => {

    const btn = e.target.closest('button,select');

    if (!btn) return;

    segGroup.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));

    btn.classList.add('active');

    mediaMode = btn.dataset.mode;
    rangeAnchor = null;
    refreshToggles();
    updateUI();
  });

  // Лимит

  const limitWrap = document.createElement('div');

  limitWrap.className = 'limit-wrap';

  limitWrap.innerHTML = `<span>${t('limit')}</span>`;

  const limitInput = document.createElement('input');

  limitInput.type = 'number';

  limitInput.min = '0';

  limitInput.placeholder = '∞';

  limitWrap.appendChild(limitInput);

  // Без повторов

  const historyLabel = document.createElement('label');

  historyLabel.className = 'chk-label';

  historyLabel.title = t('noRepeatsTitle');

  const historyCheckbox = document.createElement('input');

  historyCheckbox.type = 'checkbox';

  historyCheckbox.checked = true;

  historyLabel.appendChild(historyCheckbox);

  historyLabel.appendChild(document.createTextNode(t('noRepeats')));

  // Превью

  const fallbackLabel = document.createElement('label');

  fallbackLabel.className = 'chk-label';

  fallbackLabel.title = t('previewTitle');

  const fallbackCheckbox = document.createElement('input');

  fallbackCheckbox.type = 'checkbox';

  fallbackCheckbox.checked = false;

  fallbackLabel.appendChild(fallbackCheckbox);

  fallbackLabel.appendChild(document.createTextNode(t('preview')));

  optionsToolbar.appendChild(segGroup);
  panel.appendChild(optionsToolbar);

  const settingsOptionsRow = document.createElement('div');

  settingsOptionsRow.className='options';

  settingsOptionsRow.appendChild(historyLabel);

  settingsOptionsRow.appendChild(fallbackLabel);

  settingsPanel.appendChild(settingsOptionsRow);

  // Compact action row

  const btnRow = document.createElement('div');



  const scrollBtn = document.createElement('button');

  scrollBtn.className='scroll';btnRow.className='actions main';



  setScrollButton();

  const downloadBtn = document.createElement('button');

  downloadBtn.className='btn-action btn-primary download';



  downloadBtn.innerHTML=panelIcon('down')+t('download');

  const deselectAllBtn = document.createElement('button');

  deselectAllBtn.className='summary main';

  deselectAllBtn.title = t('deselectAll');



  deselectAllBtn.addEventListener('click', async () => {

    if (!isContextValid()) return;

    const selection = selectedEntries();
    if (selection.length) {
      for (const [key,item] of selection) {
        temporarilyOff.set(key,item);
        state.ignoredKeys.add(key);
        state.readyToDownload.delete(key);
      }
    } else {
      for (const [key,item] of temporarilyOff) {
        if (mediaMode !== 'all' && mediaType(item) !== mediaMode) continue;
        if (!historyCheckbox.checked || !state.downloadedHistory.has(key)) state.readyToDownload.set(key,item);
        temporarilyOff.delete(key);
        state.ignoredKeys.delete(key);
      }
      for (const el of document.querySelectorAll('.art-saver-card-toggle')) {
        if (el.dataset.filtered === 'true') continue;
        state.ignoredKeys.delete(el.dataset.key);
        state.clearedNewKeys.delete(el.dataset.key);
      }
      scanImages();
    }
    refreshToggles();

    try {

      await chrome.storage.local.set({ [`ignored_${siteKey}`]: Array.from(state.ignoredKeys) });

    } catch (e) {}

    persistQueue();

    updateUI();

  });

  const exportHistoryBtn = document.createElement('button');

  exportHistoryBtn.className = 'btn-action btn-icon';

  exportHistoryBtn.title = t('exportHistoryTitle');

  exportHistoryBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`;

  exportHistoryBtn.addEventListener('click', () => {

    if (!isContextValid()) return;

    try {

      chrome.runtime.sendMessage({ action: 'export_history_file', site: siteKey });

    } catch (e) {}

  });

  const diagnosticBtn = document.createElement('button');
  diagnosticBtn.className = 'btn-action btn-icon';
  diagnosticBtn.title = t('diagnosticsTitle');
  diagnosticBtn.innerHTML=panelIcon('health');
  diagnosticBtn.id='uasDiagnostics';
  diagnosticBtn.addEventListener('click',()=>gallery.feedback.show());

  const clearNewBtn = document.createElement('button');

  clearNewBtn.id='uasClearSelection';
  clearNewBtn.className = 'btn-action btn-icon';

  clearNewBtn.title = t('clearNewTitle');

  clearNewBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12"></path><path d="M18 6L6 18"></path><circle cx="12" cy="12" r="9"></circle></svg>`;

  // [clear-new-button-v1]

  clearNewBtn.addEventListener('click', async () => {

    if (!isContextValid()) return;

    const keys = selectedEntries().map(([key]) => key);

    if (keys.length === 0) return;

    if(!await gallery.feedback.askToClear(false,keys.length))return;
    const removed=[];
    for(const key of keys){
      const item=state.readyToDownload.get(key);
      if(!item||state.inProgressKeys.has(key))continue;
      removed.push([key,item]);state.clearedNewKeys.add(key);state.readyToDownload.delete(key);
    }
    if(!removed.length)return;
    persistQueue();refreshToggles();updateUI();
    gallery.feedback.undoNotice(panelText('Убрано из очереди','Removed from queue')+' — '+removed.length,()=>{
      let count=0;
      for(const [key,item] of removed){
        if(!state.clearedNewKeys.has(key)||blocked.has(key)||state.ignoredKeys.has(key)||state.inProgressKeys.has(key)||
           state.readyToDownload.has(key)||historyCheckbox.checked&&state.downloadedHistory.has(key))continue;
        state.clearedNewKeys.delete(key);state.readyToDownload.set(key,item);count++;
      }
      persistQueue();refreshToggles();updateUI();
      gallery.feedback.notify('info',panelText('Восстановлено','Restored')+' — '+count);
    });
  });

  const clearBtn = document.createElement('button');

  clearBtn.id='uasClearHistory';
  clearBtn.className = 'btn-action btn-icon';

  clearBtn.title = t('clearHistoryTitle');

  clearBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;

  // The gallery launcher is attached when the gallery is initialized.

  btnRow.appendChild(scrollBtn);



  const settingsActionRow = document.createElement('div');



  settingsActionRow.className='settings-actions';
  settingsActionRow.appendChild(exportHistoryBtn);

  settingsActionRow.appendChild(clearNewBtn);
  settingsActionRow.appendChild(diagnosticBtn);

  settingsActionRow.appendChild(clearBtn);

  const zipOptions = document.createElement('div');

  zipOptions.className = 'zip-options';

  const zipHint = document.createElement('div');

  zipHint.className = 'settings-hint';

  zipHint.textContent = t('zipHint');

  zipOptions.appendChild(zipHint);

  const zipThresholdWrap = document.createElement('label');

  zipThresholdWrap.className = 'zip-threshold-wrap';

  zipThresholdWrap.title = t('autoZipThresholdTitle');

  zipThresholdWrap.innerHTML = `<span>${t('autoZipFrom')}</span>`;

  const zipThresholdInput = document.createElement('input');

  zipThresholdInput.type = 'number';

  zipThresholdInput.min = '2';

  zipThresholdInput.max = '5000';

  zipThresholdInput.value = '25';

  zipThresholdInput.setAttribute('aria-label', t('autoZipAria'));

  zipThresholdWrap.appendChild(zipThresholdInput);

  zipOptions.appendChild(zipThresholdWrap);

  const zipAutoLabel = document.createElement('label');

  zipAutoLabel.className = 'chk-label';

  zipAutoLabel.title = t('autoZipLabelTitle');

  const zipAutoCheckbox = document.createElement('input');

  zipAutoCheckbox.type = 'checkbox';

  zipAutoLabel.appendChild(zipAutoCheckbox);

  zipAutoLabel.appendChild(document.createTextNode(t('autoZipLabel')));

  zipOptions.appendChild(zipAutoLabel);

  const zipBtn = document.createElement('button');

  zipBtn.className = 'btn-action btn-primary zip-btn';

  zipBtn.innerHTML=panelIcon('zip')+t('zipDownload');

  zipBtn.title = t('zipDownloadTitle');

  zipOptions.appendChild(zipBtn);

  settingsPanel.appendChild(settingsActionRow);

  settingsPanel.appendChild(zipOptions);

  panel.appendChild(settingsPanel);

  panel.appendChild(btnRow);

  // Appearance is global, independent of gallery profiles and site-specific options.
  const thumbOption=panelNode('label','setting','<span></span><input id="uasThumbs" class="switch" type="checkbox">');
  const roundOption=panelNode('label','setting','<span></span><input id="uasRound" class="switch" type="checkbox">');
  const showThumbs=thumbOption.lastElementChild,roundMode=roundOption.lastElementChild;
  const historySummary=panelNode('div','history');
  const newStat=panelNode('span'),downloadedStat=panelNode('span'),excludedStat=panelNode('span');
  historySummary.append(newStat,downloadedStat,excludedStat);
  settingsTitle.after(thumbOption,roundOption);
  settingsOptionsRow.after(historySummary);
  settingsActionRow.append(limitWrap);
  const strip=panelNode('button','strip main');
  strip.id='uasStrip';
  strip.hidden=true;
  const mini=panelNode('div','mini');
  const expandPanel=panelNode('button','miniMain',panelIcon('logo')+'<span></span>');
  const quickGallery=panelNode('button','miniGallery',panelIcon('grid'));
  const quickSave=panelNode('button','quick',panelIcon('down'));
  mini.append(expandPanel,panelNode('i','divider'),quickGallery,quickSave);
  const split=panelNode('div','split');
  const moreDownloads=panelNode('button','arrow',panelIcon('arrow'));
  const menu=panelNode('div','menu main');
  menu.id='uasDownloadMenu';
  menu.hidden=true;
  moreDownloads.hidden=isTelegram;
  moreDownloads.setAttribute('aria-controls',menu.id);
  moreDownloads.setAttribute('aria-expanded','false');
  const fileChoice=panelNode('button','fileChoice');
  const zipChoice=panelNode('button','zipChoice');
  menu.append(fileChoice,zipChoice);
  split.append(downloadBtn,moreDownloads);
  btnRow.append(split);
  const countMark=panelNode('span','mark',panelIcon('check'));
  const countText=panelNode('span','label');
  const countNumber=panelNode('b','qty');
  const countSize=panelNode('span','weight');
  deselectAllBtn.replaceChildren(countMark,countText,countNumber,countSize);
  panel.insertBefore(strip,btnRow);
  panel.append(menu,deselectAllBtn,progressBarTrack,info,mini);
  const updateCount=(value)=>value>=10000?(value/1000).toFixed(value>=100000?0:1)+'k':String(value);
  let stripSignature='';
  function panelThumbs(items,total){
    const show=items.length>0&&showThumbs.checked&&!state.isMinimized&&!settingsPanel.classList.contains('open');
    strip.hidden=!show;
    if(!show){
      if(stripSignature){strip.replaceChildren();stripSignature='';}
      return;
    }
    const signature=JSON.stringify([total,...items.map(([key,item])=>[key,item.previewUrl,item.url,mediaType(item)])]);
    if(stripSignature===signature)return;
    stripSignature=signature;
    const nodes=items.map(([key,item],i)=>{
      const kind=mediaType(item),motion=kind==='videos'||kind==='audio';
      const cell=panelNode('span','thumb',panelIcon(motion?(kind==='audio'?'audio':'play'):'picture'));
      const canvas=gallery?.telegramPreview({key,item});
      const preview=gallery?.previewUrl(item.previewUrl||(!motion?item.url:''));
      if(canvas)cell.append(canvas);
      else if(preview&&!(motion&&preview===item.url)&&!/\.(?:m4v|mp4|mov|webm|ogg|mp3|wav|m4a|opus|ts|ogv)(?:[?#]|$)/i.test(preview)){
        const img=new Image();
        img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';
        img.onerror=()=>img.remove();
        if(item.sprite)img.onload=()=>gallery?.cropSprite({item},img);
        img.src=preview;
        cell.append(img);
      }
      if(i===3&&total>4)cell.append(panelNode('em','rest','+'+(total-3)));
      else if(kind!=='photos')cell.append(panelNode('span','tag',kind==='gifs'?'GIF':kind==='audio'?'♫':'▶'));
      return cell;
    });
    strip.replaceChildren(...nodes);
  }
  function panelLanguage(){
    settingsTitle.textContent=t('settings');
    panelLabel(minBtn,panelText('Свернуть','Minimize'));
    panelLabel(settingsBtn,settingsPanel.classList.contains('open')?t('closeSettings'):t('settings'));
    panelLabel(quickGallery,panelText('Галерея','Gallery'));
    panelLabel(quickSave,t('download'));
    panelLabel(moreDownloads,panelText('Варианты скачивания','Download options'));
    panelLabel(strip,panelText('Открыть выборку в галерее','View selection in gallery'));
    fileChoice.innerHTML=panelIcon('down')+panelText('Отдельные файлы','Separate files');
    zipChoice.innerHTML=panelIcon('zip')+panelText('В ZIP','Save ZIP');
    thumbOption.firstElementChild.textContent=panelText('Показывать миниатюры','Show thumbnails');
    roundOption.firstElementChild.textContent=panelText('Круглая кнопка при сворачивании','Round button when minimized');
    const more=shadow.getElementById('uasMore');
    if(more)more.textContent=panelText('Загрузки и настройки','Downloads and settings');
    for(const button of [clearBtn,clearNewBtn,diagnosticBtn,exportHistoryBtn])panelLabel(button,button.title);
    setScrollButton();
  }
  for(const [key,input] of [[appearanceKeys.thumbs,showThumbs],[appearanceKeys.round,roundMode]]){
    input.onchange=async()=>{
      const next=input.checked;
      updateUI();
      try{await chrome.storage.local.set({[key]:next});}
      catch{
        if(input.checked===next)input.checked=!next;
        updateUI();
        info.textContent=panelText('Не удалось сохранить настройку','Could not save setting');
      }
    };
  }
  function showMenu(show){
    menu.hidden=!show;
    moreDownloads.setAttribute('aria-expanded',String(show));
  }
  moreDownloads.onclick=()=>showMenu(menu.hidden);
  fileChoice.onclick=()=>{showMenu(false);startRegular(undefined,true);};
  zipChoice.onclick=()=>{showMenu(false);zipBtn.click();};
  strip.onclick=()=>{showMenu(false);gallery?.openSelected();};
  quickGallery.onclick=()=>gallery?.open();
  quickSave.onclick=()=>downloadBtn.click();
  expandPanel.onclick=()=>setPanelMini(false);
  shadow.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!gallery?.isOpen()){
      if(!menu.hidden){showMenu(false);moreDownloads.focus();}
      else if(settingsPanel.classList.contains('open')){togglePanelSettings(false);settingsBtn.focus();}
      else return;
      e.stopPropagation();
    }
  });
  document.addEventListener('pointerdown',e=>{
    if(!menu.hidden&&!e.composedPath().includes(menu)&&!e.composedPath().includes(moreDownloads))showMenu(false);
  },true);
  function togglePanelSettings(show){
    showMenu(false);
    settingsPanel.classList.toggle('open',show);
    panel.classList.toggle('configuring',show);
    settingsBtn.setAttribute('aria-expanded',String(show));
    panelLabel(settingsBtn,show?t('closeSettings'):t('settings'));
    panel.scrollTop=0;
    updateUI();
  }
  function setPanelMini(value){
    state.isMinimized=value;
    panel.classList.toggle('minimized',value);
    togglePanelSettings(false);
  }
  function updateUI(){
    gallery?.sync();
    const counts={all:0,photos:0,gifs:0,videos:0,audio:0},items=[];
    let bytes=0,known=0;
    const needStrip=showThumbs.checked&&!state.isMinimized&&!settingsPanel.classList.contains('open');
    for(const [key,item] of state.readyToDownload){
      if(state.inProgressKeys.has(key))continue;
      const type=mediaType(item);
      counts.all++;counts[type]++;
      if(mediaMode!=='all'&&mediaMode!==type)continue;
      if(needStrip&&items.length<4)items.push([key,item]);
      const n=gallery?.measuredBytes(key,item);
      if(n>0){known++;bytes+=n;}
    }
    const n=counts[mediaMode];
    for(const tab of segGroup.children){
      const mode=tab.dataset.mode,qty=counts[mode];
      setPanelText(tab.firstElementChild,mode==='gifs'?'GIF':t(mode));
      setPanelText(tab.lastElementChild,updateCount(qty));
      tab.setAttribute('aria-pressed',String(mode===mediaMode));
      tab.title=tab.firstElementChild.textContent+' · '+qty;
    }
    setPanelText(countNumber,String(n));
    setPanelText(countText,panelText('Выбрано','Selected'));
    const amount=bytes?gallery.size(bytes).replace('.0 ',' '):'';
    const units=uasLanguage==='ru'?amount.replace(' MB',' МБ').replace(' KB',' КБ').replace('.',','):amount;
    setPanelText(countSize,bytes?(known<n?'≥ ':'')+units:'');
    countSize.hidden=!bytes;
    const symbol=n?'check':'empty';
    if(countMark.firstElementChild.classList[0]!==symbol)countMark.innerHTML=panelIcon(symbol);
    panelLabel(deselectAllBtn,t(n?'deselectOnly':'selectAll').replace('Alt + A','Alt + '+prefs.keys[3]));
    setPanelText(newStat,t('news',{count:n}));
    setPanelText(downloadedStat,t('downloaded',{count:state.downloadedHistory.size}));
    setPanelText(excludedStat,t('excluded',{count:state.ignoredKeys.size}));
    setPanelText(expandPanel.lastElementChild,updateCount(n));
    expandPanel.classList.toggle('big',n>999);
    panelLabel(expandPanel,panelText('Развернуть','Expand')+' · '+n);
    panel.classList.toggle('round',roundMode.checked);
    panelThumbs(items,n);
    clearNewBtn.disabled=!n;
    zipBtn.disabled=zipChoice.disabled=!!(batchActive||isTelegram||!n||state.inProgressKeys.size);
    moreDownloads.disabled=fileChoice.disabled=quickSave.disabled=!!(batchActive||!n||state.inProgressKeys.size);
    if(moreDownloads.disabled)showMenu(false);
    deselectAllBtn.disabled=batchActive;
    downloadBtn.classList.toggle('busy',batchActive);
    if(!batchActive&&!downloadBtn.disabled)downloadBtn.title=t('download')+' · Alt+'+prefs.keys[2];
    if(!batchActive)info.textContent='';
  }
  shadow.appendChild(panel);

  document.documentElement.appendChild(host);

  // [uas-panel-stable-v2] VK can rebuild <body>; keep the panel outside it.
  const uasPanelEnsureAttached = () => {
    try {
      if (!isContextValid()) return false;
    } catch (_) { return false; }
    if (host.isConnected) return true;
    try {
      if (!document.documentElement) return false;
      document.documentElement.appendChild(host);
      return true;
    } catch (_) { return false; }
  };

  uasPanelEnsureAttached();

  try {
    const uasPanelObserver = new MutationObserver(() => {
      try {
        if (!isContextValid()) {
          uasPanelObserver.disconnect();
          return;
        }
        if (!host.isConnected) uasPanelEnsureAttached();
      } catch (_) {}
    });
    uasPanelObserver.observe(document.documentElement, { childList: true });
  } catch (_) {}

  // Keep the nearest corner stable as the panel changes size.
  let panelAnchor=null, panelDrag=null;
  function placePanel(){
    if(panelDrag)return;
    const rect=host.getBoundingClientRect();
    const w=innerWidth,h=innerHeight,m=8;
    const x=panelAnchor?(panelAnchor.right?w-panelAnchor.x-rect.width:panelAnchor.x):w-rect.width-24;
    const y=panelAnchor?(panelAnchor.bottom?h-panelAnchor.y-rect.height:panelAnchor.y):h-rect.height-24;
    host.style.setProperty('left',Math.max(m,Math.min(x,w-rect.width-m))+'px','important');
    host.style.setProperty('top',Math.max(m,Math.min(y,h-rect.height-m))+'px','important');
    host.style.setProperty('bottom','auto','important');
    host.style.setProperty('right','auto','important');
  }
  function rememberAnchor(rect){
    const right=rect.left+rect.width/2>innerWidth/2,bottom=rect.top+rect.height/2>innerHeight/2;
    panelAnchor={right,bottom,x:right?innerWidth-rect.right:rect.left,y:bottom?innerHeight-rect.bottom:rect.top};
  }
  const posKey='uas_position_'+hostname;
  chrome.storage.local.get([posKey,'as_panel_pos']).then(data=>{
    if(panelDrag||panelAnchor)return;
    const pos=data[posKey],old=data.as_panel_pos;
    if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.y))panelAnchor=pos;
    else if(Number.isFinite(old?.left)&&Number.isFinite(old?.top)){
      const rect=host.getBoundingClientRect();rect.x=old.left;rect.y=old.top;
      rememberAnchor(rect);
    }
    placePanel();
  }).catch(()=>{});
  const panelObserver=new ResizeObserver(placePanel);
  panelObserver.observe(panel);
  window.addEventListener('resize',placePanel);
  for(const handle of [topRow,expandPanel]){
    let dragged=false;
    handle.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||handle===topRow&&e.target.closest('button'))return;
      const rect=host.getBoundingClientRect();
      dragged=false;
      panelDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:rect.left,top:rect.top};
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove',e=>{
      if(panelDrag?.id!==e.pointerId)return;
      const dx=e.clientX-panelDrag.x,dy=e.clientY-panelDrag.y;
      if(!dragged&&Math.abs(dx)+Math.abs(dy)<5)return;
      dragged=true;
      host.style.setProperty('left',Math.max(8,Math.min(innerWidth-host.offsetWidth-8,panelDrag.left+dx))+'px','important');
      host.style.setProperty('top',Math.max(8,Math.min(innerHeight-host.offsetHeight-8,panelDrag.top+dy))+'px','important');
    });
    handle.addEventListener('lostpointercapture',e=>{
      if(panelDrag?.id!==e.pointerId)return;
      panelDrag=null;
      if(dragged){
        rememberAnchor(host.getBoundingClientRect());
        chrome.storage.local.set({[posKey]:panelAnchor}).catch(()=>{});
      }
      placePanel();
    });
    handle.addEventListener('click',e=>{
      if(dragged&&e.detail){dragged=false;e.preventDefault();e.stopImmediatePropagation();}
    },true);
  }
  minBtn.onclick=()=>setPanelMini(true);
  scrollBtn.addEventListener('click', () => state.isScrolling ? stopAutoScroll() : startAutoScroll());

  historyCheckbox.addEventListener('change', () => {

    // [persistent-new-counter-v2] Не обнуляем накопленные новые при

    // переключении режима истории. После пересканирования уже скачанные

    // всё равно не попадут в счётчик «Новых».

    try {

      chrome.storage.local.set({ save_to_history: historyCheckbox.checked });

    } catch (e) {}

    scanImages();

    document.querySelectorAll('.art-saver-card-toggle').forEach(t => {

      if (typeof t._updateVisual === 'function') t._updateVisual();

    });

    updateUI();

  });

  fallbackCheckbox.addEventListener('change', () => {

    if (isContextValid()) {

      chrome.storage.local.set({ allow_fallback: fallbackCheckbox.checked }).catch(() => {});

    }

  });

  settingsBtn.onclick=()=>togglePanelSettings(!settingsPanel.classList.contains('open'));
  zipThresholdInput.addEventListener('change', () => {

    const value = Math.max(2, Math.min(5000, parseInt(zipThresholdInput.value, 10) || 25));

    zipThresholdInput.value = String(value);

    try { chrome.storage.local.set({ uas_zip_threshold: value }); } catch (_) {}

  });

  zipAutoCheckbox.addEventListener('change', () => {

    try { chrome.storage.local.set({ uas_zip_auto: !!zipAutoCheckbox.checked }); } catch (_) {}

  });

  function getZipDownloadList(selection=selectedEntries()) {

    return selection.map(([key, item]) => ({

      key,

      url: item.url,

      previewUrl: item.previewUrl || item.url,

      isVideo: !!item.isVideo,

      isAudio: !!item.isAudio,

      kind: item.kind || (item.isAudio ? 'audio' : (item.isVideo ? 'video' : 'image')),

      fileName: item.fileName || '',

      candidates: uasContentNormalizeCandidates(item),

      pageUrl: item.pageUrl || window.location.href,

      sourceUrl: item.sourceUrl || item.url || '',

      mediaInfo: uasContentAttachMediaInfo(item, key)

    }));

  }

  async function startZipDownload(selection=selectedEntries()) {
    if (batchActive) return;

    if (!isContextValid()) {

      gallery.feedback.notify('error',t('extensionUpdated'));

      return;

    }

    if (isTelegram) {

      gallery.feedback.notify('error',t('telegramZipUnsupported'));

      return;

    }

    if(isRule34Gg){
      selection=await readyGgSelection(selection);
      if(!selection?.length||batchActive)return;
    }
    let list = getZipDownloadList(publicationOrder(selection));

    if (!list.length) {

      gallery.feedback.notify('error',t('noImagesForZip'));

      return;

    }

    if (isPoipiku) {
      list = await poipikuPrepareDownloadList(list);
    }

    if (isEHentai) {
      list = await ehentaiPrepareDownloadList(list);
      if (!list.length) {
        gallery.feedback.notify('error',t('ehentaiOriginalFailed'));
        return;
      }
    }

    if (state.isScrolling) stopAutoScroll();

    downloadBtn.disabled = true;

    downloadBtn.style.setProperty('opacity', '0.7', 'important');

    state.inProgressKeys = new Set(list.map(i => i.key));

    activeBatchKeys = list.map(item => item.key);
    batchActive = true;
    prepareItems(list);
    gallery?.begin(list,true);
    refreshToggles();

    persistQueue();

    updateUI();

    try {

      await flushQueue();
      const ack = await chrome.runtime.sendMessage({

        action: 'download_zip_batch',

        items: list, options:outputSettings(),

        folderName: getCleanFolderName(),

        saveToHistory: historyCheckbox.checked,

        allowFallback: fallbackCheckbox.checked,

        site: siteKey

      });
      if(ack?.ok===false)throw Error('busy');

    } catch (_) {

      state.inProgressKeys.clear();

      batchActive = false;
      gallery?.event({action:'download_batch_complete'});

      downloadBtn.disabled = false;

      downloadBtn.style.setProperty('opacity', '1', 'important');

      updateUI();

      gallery.feedback.notify('error',t('zipStartFailed'));

    }

  }

  zipBtn.addEventListener('click', () => startZipDownload());

  async function startRegular(selection, forceFiles=false) {
    if(batchActive)return;

    if (!isContextValid()) {

      gallery.feedback.notify('error',t('extensionUpdated'));

      return;

    }

    if (state.isScrolling) stopAutoScroll();

    if (batchActive) return;
    let selected = selection ? publicationOrder(selection) : selectedEntries();
    if (selected.length === 0) return gallery.feedback.notify('error',t('noImages'));

    const zipThreshold = Math.max(2, parseInt(zipThresholdInput.value, 10) || 25);

    if (!forceFiles && !isTelegram && zipAutoCheckbox.checked && selected.length >= zipThreshold) {

      startZipDownload(selected);

      return;

    }

    if(isRule34Gg){
      selected=await readyGgSelection(selected);
      if(!selected?.length||batchActive)return;
    }
    // [telegram-common-download-payload-v2]

    // [telegram-queue-normalize-v4]

    let list = selected.map(([key, item]) => {

    if (isTelegram) {

        try {

          const canonical = window.__UAS_TELEGRAM_BRIDGE__?.getItemByKey?.(key);

          if (canonical) {

            return {

              key,

              url: canonical.url || item.url,

              previewUrl: canonical.previewUrl || item.previewUrl,

              isVideo: !!canonical.isVideo,

              isAudio: !!canonical.isAudio,

              kind: canonical.kind || item.kind || (canonical.isAudio ? 'audio' : (canonical.isVideo ? 'video' : 'image')),

              fileName: canonical.fileName || item.fileName || '',

              telegramMessageId: canonical.telegramMessageId || item.telegramMessageId || '',

              lazyAlbum: !!(canonical.lazyAlbum || item.lazyAlbum),

            };

          }

        } catch (_) {}

      }

      // [uas-wallhaven-catalog-download-fix-v1]
      // The normal download payload used to discard sourceUrl/candidates/metadata.
      // On Wallhaven catalog pages url is a thumbnail, while sourceUrl is /w/<id>.
      // Preserve the complete Wallhaven queue item so background.js can resolve
      // the exact wallpaper just like it does on a direct /w/<id> page.
      if (isWallhaven) {
        return {
          ...item,
          key,
          url: item.url,
          previewUrl: item.previewUrl,
          isVideo: !!item.isVideo,
          isAudio: !!item.isAudio,
          kind: item.kind || (item.isAudio ? 'audio' : (item.isVideo ? 'video' : 'image')),
          fileName: item.fileName || '',
          telegramMessageId: item.telegramMessageId || '',
          lazyAlbum: !!item.lazyAlbum,
          candidates: Array.isArray(item.candidates) ? item.candidates : [],
          pageUrl: item.pageUrl || window.location.href,
          sourceUrl: item.sourceUrl || item.url || '',
          metadata: item.metadata && typeof item.metadata === 'object' ? item.metadata : {}
        };
      }

      return {
        key,
        sourceUrl:item.sourceUrl||item.url,
        pageUrl:item.pageUrl||location.href,
        candidates:uasContentNormalizeCandidates(item),
        metadata:item.metadata||{},
        url: item.url,
        previewUrl: item.previewUrl,
        isVideo: !!item.isVideo,
        isAudio: !!item.isAudio,
        kind: item.kind || (item.isAudio ? 'audio' : (item.isVideo ? 'video' : 'image')),
        fileName: item.fileName || '',
        telegramMessageId: item.telegramMessageId || '',
        lazyAlbum: !!item.lazyAlbum,
      };

    });

    list = list.map(item => ({
      ...item,
      candidates: uasContentNormalizeCandidates(item),
      pageUrl: item.pageUrl || window.location.href,
      sourceUrl: item.sourceUrl || item.url || '',
      mediaInfo: uasContentAttachMediaInfo(item, item.key)
    }));

    if (isPoipiku) {
      list = await poipikuPrepareDownloadList(list);
      if (!list.length) {
        gallery.feedback.notify('error',t('noImages'));
        return;
      }
    }

    if (isEHentai) {
      list = await ehentaiPrepareDownloadList(list);
      if (!list.length) {
        gallery.feedback.notify('error',t('ehentaiOriginalFailed'));
        return;
      }
    }

    downloadBtn.disabled = true;

    downloadBtn.style.setProperty('opacity', '0.7', 'important');

    state.inProgressKeys = new Set(list.map(i => i.key));

    activeBatchKeys = list.map(item => item.key);
    batchActive = true;
    if(!isTelegram)prepareItems(list);
    gallery?.begin(list,false);
    refreshToggles();

    // [telegram-common-download-v2]

    if (isTelegram) {

      const bridge = window.__UAS_TELEGRAM_BRIDGE__;

      if (!bridge || typeof bridge.downloadBatch !== 'function') {

        gallery.feedback.notify('error',t('telegramNotReady'));

        state.inProgressKeys.clear();

      batchActive = false;
      gallery?.event({action:'download_batch_complete'});

        downloadBtn.disabled = false;

        downloadBtn.style.setProperty('opacity', '1', 'important');

        updateUI();

        return;

      }

      try{await telegramReceipt7(list)}catch{tgJob7=null;}
      // [telegram-silent-batch-await-v6]

      Promise.resolve(bridge.downloadBatch(list, {

        folderName: getCleanFolderName(),

        saveToHistory: historyCheckbox.checked,

        allowFallback: fallbackCheckbox.checked,

      })).then(ok=>{if(ok===false&&batchActive)window.__UAS_TELEGRAM_COMMON__.onTelegramBatchComplete();}).catch(() => {if(batchActive)window.__UAS_TELEGRAM_COMMON__.onTelegramBatchComplete();});

      updateUI();

      return;

    }

    document.querySelectorAll('.art-saver-card-toggle').forEach(t => {

      if (typeof t._updateVisual === 'function') t._updateVisual();

    });

    try {

      await flushQueue();
      const ack = await chrome.runtime.sendMessage({

        action: 'download_batch',

        items: list, options:outputSettings(),

        folderName: getCleanFolderName(),

        saveToHistory: historyCheckbox.checked,

        allowFallback: fallbackCheckbox.checked,

        site: siteKey

      });
      if(ack?.ok===false)throw Error('busy');

    } catch (e) {

      gallery.feedback.notify('error',t('requestFailed'));

      state.inProgressKeys.clear();
      batchActive = false;
      gallery?.event({action:'download_batch_complete'});

      downloadBtn.disabled = false;

      downloadBtn.style.setProperty('opacity', '1', 'important');

      return;

    }

    updateUI();

  }
  downloadBtn.addEventListener('click', () => startRegular());

  // [telegram-common-bridge-v2]

  window.__UAS_TELEGRAM_COMMON__ = {

    getFolderName: () => getCleanFolderName(),

    rescan: items => scanImages(items),

    beforeNext: () => gallery?.beforeNext(),
    onTelegramBatchStart: (total) => {

      progressBarTrack.style.setProperty('display', 'block', 'important');

      progressBarFill.style.setProperty('width', '0%', 'important');

      downloadBtn.disabled = true;

      downloadBtn.style.setProperty('opacity', '0.7', 'important');

      downloadBtn.innerHTML = `<span>0/${total} (0%)</span>`;

    },

    onTelegramItemStart: key=>gallery?.event({action:'download_state',state:'downloading',key}),
    onTelegramBatchProgress: (current, total) => {
      gallery?.event({action:'download_progress',current});

      const pct = total > 0 ? Math.min(100, Math.round((current * 100) / total)) : 0;

      progressBarTrack.style.setProperty('display', 'block', 'important');

      progressBarFill.style.setProperty('width', `${pct}%`, 'important');

      downloadBtn.innerHTML = `<span>${current}/${total} (${pct}%)</span>`;

    },

    onTelegramMediaProgress: (key, received, total, fileName, status) => {

      if (!total) return;

      const pct = Math.min(100, Math.round((received * 100) / total));

      progressBarTrack.style.setProperty('display', 'block', 'important');

      progressBarFill.style.setProperty('width', `${pct}%`, 'important');

    },

    onTelegramItemSuccess: async (meta, options = {}) => {
      await tgJob7?.saved(meta?.key);
      gallery?.event({action:'item_download_success',key:meta?.key});

      const key = meta?.key;

      if (!key) return;

      state.inProgressKeys.delete(key);

      state.readyToDownload.delete(key);

      const saveHistory = options.saveToHistory !== undefined ? !!options.saveToHistory : historyCheckbox.checked;

      if (saveHistory) {

        state.downloadedHistory.add(key);

        try {

          const data = await chrome.storage.local.get([`downloaded_${siteKey}`, `history_meta_${siteKey}`]);

          const currentDownloaded = new Set(data[`downloaded_${siteKey}`] || []);

          currentDownloaded.add(key);

          for (const k of state.downloadedHistory) currentDownloaded.add(k);

          state.downloadedHistory = currentDownloaded;

          const metaMap = data[`history_meta_${siteKey}`] || {};

          metaMap[key] = {

            url: meta.url || '',

            filename: meta.fileName || '',

            date: meta.date || new Date().toISOString(),

            kind: meta.kind || 'image'

          };

          await chrome.storage.local.set({

            [`downloaded_${siteKey}`]: Array.from(currentDownloaded),

            [`history_meta_${siteKey}`]: metaMap

          });

        } catch (e) {}

      }

      const keySelector = (typeof CSS !== 'undefined' && CSS.escape)

        ? `.art-saver-card-toggle[data-key="${CSS.escape(key)}"]`

        : `.art-saver-card-toggle[data-key="${key}"]`;

      document.querySelectorAll(keySelector).forEach(t => {

        if (typeof t._updateVisual === 'function') t._updateVisual();

      });

      persistQueue();

      updateUI();

    },

    // [telegram-quality-v7]

    onTelegramItemError: (meta) => {
      gallery?.event({action:'download_state',state:'failed',key:meta?.key});

      const key = meta?.key;

      if (!key) return;

      state.inProgressKeys.delete(key);

      // Keep the canonical Telegram item so a failed lazy-album download can be

      // retried manually without losing telegramMessageId / lazyAlbum / element.

      let canonical = null;

      try {

        canonical = window.__UAS_TELEGRAM_BRIDGE__?.getItemByKey?.(key) || null;

      } catch (_) {}

      if (!state.ignoredKeys.has(key)) {

        const item = canonical || meta;

        state.readyToDownload.set(key, {

          url: item.url || meta.url || '',

          previewUrl: item.previewUrl || item.url || meta.url || '',

          isVideo: !!item.isVideo || item.kind === 'video' || meta.kind === 'video',

          isAudio: !!item.isAudio || item.kind === 'audio' || meta.kind === 'audio',

          kind: item.kind || meta.kind || 'image',

          fileName: item.fileName || meta.fileName || '',

          telegramMessageId: item.telegramMessageId || meta.telegramMessageId || '',

          lazyAlbum: !!(item.lazyAlbum || meta.lazyAlbum),

        });

      }

      persistQueue();

      updateUI();

    },

    onTelegramBatchComplete: async () => {
      await tgJob7?.finish();tgJob7=null;
      batchActive=false;activeBatchKeys=[];
      gallery?.event({action:'download_batch_complete'});

      state.inProgressKeys.clear();

      for (const k of state.downloadedHistory) {

        state.readyToDownload.delete(k);

      }

      try {

        const data = await chrome.storage.local.get(`downloaded_${siteKey}`);

        const merged = new Set([...(data[`downloaded_${siteKey}`] || []), ...state.downloadedHistory]);

        state.downloadedHistory = merged;

        await chrome.storage.local.set({ [`downloaded_${siteKey}`]: Array.from(merged) });

        if (historyCheckbox.checked) await chrome.runtime.sendMessage({action:'export_history_file',site:siteKey});

      } catch (e) {}

      persistQueue();

      progressBarFill.style.setProperty('width', '100%', 'important');

      downloadBtn.innerHTML = `<span>${t('done')}</span>`;

      setTimeout(() => {

        progressBarTrack.style.setProperty('display', 'none', 'important');

        progressBarFill.style.setProperty('width', '0%', 'important');

        downloadBtn.innerHTML=panelIcon('down')+t('download');

        downloadBtn.disabled = false;

        downloadBtn.style.setProperty('opacity', '1', 'important');

        updateUI();

      }, 1000);

    }

  };

  const dirtyToggles=new Set();
  let repaintTimer=null;
  function scheduleDownloadPaint(key){
    dirtyToggles.add(key);
    if(repaintTimer!==null)return;
    repaintTimer=setTimeout(()=>{
      repaintTimer=null;
      if(!isContextValid()){dirtyToggles.clear();return;}
      for(const button of document.querySelectorAll('.art-saver-card-toggle')){
        if(dirtyToggles.has(button.dataset.key))button._updateVisual?.();
      }
      dirtyToggles.clear();updateUI();
    },60);
  }
  chrome.runtime.onMessage.addListener((msg) => {
    gallery?.event(msg);
    if (msg.action === 'zip_batch_error' || msg.action === 'batch_error') {
      info.textContent = msg.error || t('requestFailed');
      return;
    }
    if (msg.action === 'download_state' && msg.key) {
      state.downloadStates.set(msg.key, msg);
      uasSetLifecycleState(msg.key, msg.state || 'unknown', { download: msg });
      if (msg.state === 'skipped-duplicate' && !msg.zip) {state.readyToDownload.delete(msg.key);state.inProgressKeys.delete(msg.key);}
      if (msg.state === 'failed' || msg.state === 'completed' || msg.state === 'saved') state.inProgressKeys.delete(msg.key);
      persistQueue();
      scheduleDownloadPaint(msg.key);
      return;
    }

    if (msg.action === 'download_progress') {

      const pct = Math.min(100, Math.round((msg.current / msg.total) * 100));

      progressBarTrack.style.setProperty('display', 'block', 'important');

      progressBarFill.style.setProperty('width', `${pct}%`, 'important');

      downloadBtn.textContent=msg.current+'/'+msg.total+' ('+pct+'%)';

      // A progress update marks the start of an item, not the end of the batch.

    } else if (msg.action === 'item_download_success' && msg.key) {

      state.inProgressKeys.delete(msg.key);

      state.downloadedHistory.add(msg.key);
      state.downloadStates.set(msg.key, { key: msg.key, state: 'downloaded', timestamp: new Date().toISOString(), identity: msg.identity || '' });
      uasSetLifecycleState(msg.key, 'downloaded');

      state.readyToDownload.delete(msg.key);

      persistQueue();

      scheduleDownloadPaint(msg.key);

    } else if (msg.action === 'download_batch_complete') {

      state.inProgressKeys.clear();
      for (const key of msg.savedKeys || []) state.readyToDownload.delete(key);
      const remaining = activeBatchKeys.filter(k=>state.readyToDownload.has(k)).length;
      activeBatchKeys = [];

      if (Array.isArray(msg.downloadedKeys)) state.downloadedHistory = new Set(msg.downloadedKeys);
      for (const k of state.downloadedHistory) uasSetLifecycleState(k, 'downloaded');
      batchActive = false;
      progressBarTrack.style.setProperty('display', 'none', 'important');
      progressBarFill.style.setProperty('width', '0%', 'important');
      downloadBtn.disabled = false;
      downloadBtn.style.setProperty('opacity', '1', 'important');
      applyLanguage();
      if (remaining > 0) {
        info.textContent = (uasLanguage === 'en' ? 'Retry available: ' : 'К повтору: ') + remaining;
      }
      persistQueue();
    }
  });

  clearBtn.addEventListener('click', async () => {

    if (!isContextValid()) return;

    if(batchActive)return gallery.feedback.notify('info',panelText('Дождитесь окончания загрузки','Wait for the download to finish'));
    if (await gallery.feedback.askToClear(true)) {
      if(batchActive)return;
      clearTimeout(persistQueueTimer);persistQueueTimer=null;

      try {

        await chrome.storage.local.remove(['lifecycle_'+siteKey,'uas_trash6_'+queueScope,'uas_visual6_'+siteKey,`downloaded_${siteKey}`, `ignored_${siteKey}`, `ready_${queueScope}`, `history_meta_${siteKey}`]);

        if(isTelegram)chrome.runtime.sendMessage({ action: 'clear_download_cache', site: siteKey }).catch(()=>{});
      } catch {
        persistQueue();return gallery.feedback.notify('error',panelText('Не удалось очистить историю','Could not clear history'));
      }
      state.itemStates.clear();state.downloadStates.clear();
      state.downloadedHistory.clear();

      state.ignoredKeys.clear();

      state.readyToDownload.clear();
      temporarilyOff.clear();gallery?.resetHistory();

      state.clearedNewKeys.clear();

      document.querySelectorAll('.art-saver-card-toggle').forEach(btn => btn.remove());

      for (const entry of bskyOverlayEntries.values()) { vkResize?.unobserve(entry.el);try { entry.btn.remove(); } catch (_) {} }

      bskyOverlayEntries.clear();
      if(vkResize){vkResize.disconnect();vkResize.observe(document.body);}

      scanImages();
      updateUI();
      gallery.feedback.notify('ok',panelText('История очищена','History cleared'));
    }
  });

  // Selection gallery. Keep the queue as the single source of selection state.
  gallery = (() => {
    const L = (ru,en) => uasLanguage === 'en' ? en : ru;
    const mount = document.createElement('div');
    mount.id = 'uas-gallery';
    shadow.append(mount);
    const root = mount.attachShadow({mode:'open'});
    const $ = id => root.getElementById(id);
    const make = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text != null) node.textContent = text;
      return node;
    };

    const launcher = make('button','uas-gallery-button');
    btnRow.prepend(launcher);
    launcher.innerHTML=panelIcon('grid')+'<span></span>';
    const kinds = ['all','photos','gifs','videos','audio'];
    const types = () => [L('Все','All'), L('Фото','Images'),'GIF', L('Видео','Video'), L('Аудио','Audio')];
    const fields = ['width','height','minMB','maxMB','minSec','maxSec'];
    const profileKey = 'uas_gallery_'+location.hostname;
    let defaults = {},rows = [], visible = [], page = 0, mode = 'all', anchor, viewer, job, busy = false, measuring = false, revision = 0, timer, drag, lang;
    const details = new Map(), perPage = 60;
    const picked = row => state.readyToDownload.has(row.key);
    const size = n => !n ? '—' : n >= 1048576 ? (n/1048576).toFixed(1)+' MB' : Math.ceil(n/1024)+' KB';
    const duration = n => Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
    const url = raw => {
      try {
        if (!raw || /^(?:zc_|tg-album:)/i.test(raw)) return '';
        const u = new URL(raw,location.href);
        if (/(^|\.)zerochan\.net$/.test(u.hostname)&&/^\/\d+\/?$/.test(u.pathname))return '';
        if (u.protocol==='blob:' && u.origin===location.origin) return u.href;
        if (!/^https?:$/.test(u.protocol) || u.username || u.password || /\.(?:m3u8|mpd|html?|php)(?:$|[?#])/i.test(u.href)) return '';
        if (/^\/(?:posts|s|g|w|illust|artworks|post\/show)\/[^.]+$/.test(u.pathname) && !u.searchParams.has('format')) return '';
        return u.href;
      } catch {return '';}
    };
    let trash=false,undoStack=[],past=[],selectedRule=false;
    const history6='uas_visual6_'+siteKey;
    const number=(id,fallback)=>Math.max(1,Math.floor(+$(id).value||fallback));
    const statusNames={queued:'В очереди',resolving:'Поиск файла',validated:'Проверено',downloading:'Загрузка',saved:'Сохранено',history:'Сохранено',completed:'Готово',failed:'Ошибка','skipped-duplicate':'Повтор'};
    function changeSet(list,how,record=true){
      const changes=[];
      for(const row of list){
        const {key,item}=row;
        if(blocked.has(key)||state.inProgressKeys.has(key)||job?.saved.has(key)&&!job.finished)continue;
        const old=picked(row),next=how(row);
        if(next===old||next&&historyCheckbox.checked&&state.downloadedHistory.has(key))continue;
        changes.push([row,old]);
        if(next){
          state.ignoredKeys.delete(key);state.clearedNewKeys.delete(key);temporarilyOff.delete(key);
          state.readyToDownload.set(key,item);
        }else{
          temporarilyOff.set(key,state.readyToDownload.get(key));
          state.readyToDownload.delete(key);state.ignoredKeys.add(key);
        }
      }
      if(record&&changes.length){
        undoStack.push(changes);if(undoStack.length>20)undoStack.shift();
        if(changes.length>1)feedback.undoNotice(L('Изменено отметок','Selection changes')+' — '+changes.length,()=>{
          if(undoStack.at(-1)===changes)undoSelection();
          else feedback.notify('info',L('Выбор уже изменился','Selection has changed'));
        });
      }
      chrome.storage.local.set({['ignored_'+siteKey]:[...state.ignoredKeys]}).catch(()=>{});
      refreshToggles();persistQueue();updateUI();
      if((trash||$('selected').checked)&&!viewer)render();else counts();
    }
    function undoSelection(){
      const last=undoStack.pop();if(!last)return;
      const map=new Map(last);
      changeSet([...map.keys()],row=>map.get(row),false);
      note(L('Действие отменено','Selection undone'));
    }
    function bindBulk(){
      $('bulk').onclick=()=>{
        $('ranges').hidden=!$('ranges').hidden;
        $('bulk').classList.toggle('active',!$('ranges').hidden);
        $('bulk').setAttribute('aria-expanded',String(!$('ranges').hidden));
        if(!$('ranges').hidden)$('tools').scrollTop=$('tools').scrollHeight;
      };
      $('undo').onclick=undoSelection;
      $('trash').onclick=()=>{
        trash=!trash; $('selected').checked=false;
        $('trash').classList.toggle('active',trash);
        $('restore').hidden=!trash;
        resetPage();
      };
      $('restore').onclick=()=>choose(visible,true);
      $('applyRange').onclick=()=>{
        const first=number('fromN',1),last=number('toN',visible.length),step=number('stepN',1);
        let list=visible.filter((r,i)=>i+1>=first&&i+1<=last&&(i+1-first)%step===0);
        if($('byPost').checked){
          const groups=new Set(list.map(r=>mediaContext.get(r.key)?.group).filter(Boolean));
          if(!groups.size){note(L('Границы публикаций не найдены','No post boundaries detected'));return;}
          list=visible.filter(r=>groups.has(mediaContext.get(r.key)?.group));
        }
        if(!list.length){note(L('Пустой диапазон','Empty range'));return;}
        const action=$('operation').value,match=new Set(list);
        if(action==='only')changeSet(visible,r=>match.has(r));
        else choose(list,action==='add');
        note(L('В диапазоне ','In range ')+list.length);
      };
      $('tasks').onclick=()=>showSettings(true);
      $('prior').onchange=resetPage;
      $('short').onchange=resetPage;
    }

    function normalizePrefs(input){
      const next={};
      for(const [k,def] of Object.entries(defaults6)){
        const el=$('p_'+k);
        let v=input[k]??def;
        if(typeof def==='boolean')v=v===true;
        else if(typeof def==='number')v=el.tagName==='SELECT'?Number(v):Math.max(+el.min,Math.min(+el.max,Math.round(Number(v)||0)));
        else v=String(v).trim().slice(0,250);
        if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===String(v)))throw Error('Недопустимое значение');
        if((k==='exclude'||k==='include')&&v)document.createElement('div').matches(v);
        next[k]=v;
      }
      next.keys=next.keys.toUpperCase();
      if(!/^[A-Z]{4}$/.test(next.keys)||new Set(next.keys).size!==4)throw Error('Укажите четыре разные латинские буквы');
      return next;
    }
    function style6(){
      prefs.theme=(!config7.theme||config7.theme==='site')?siteTheme7:config7.theme;
      appearance7();
      const light=(prefs.theme==='pearl'||prefs.theme==='light')||prefs.theme==='auto'&&matchMedia('(prefers-color-scheme:light)').matches;
      for(const el of [$('modal'),$('prefs')])el.classList.toggle('light6',light);
      applyPrefs();
    }
    async function saveOptions(input){
      try{
        const next=normalizePrefs(input);
        await chrome.storage.local.set({[prefsKey]:next});
        prefs=next;siteTheme7=next.theme;style6();sync();setScrollButton();feedback.putDock();
        for(const [key,c] of mediaContext){
          const el=c.el?.deref();if(!el?.isConnected)continue;
          if(!allowed(el,key)){
            temporarilyOff.delete(key);
            document.querySelectorAll('.art-saver-card-toggle').forEach(b=>{if(b.dataset.key===key)b.remove();});
          }
        }
        scanImages();updateUI();$('prefs').close();
        if(isOpen()){collect();groupPhotos();render();}
        feedback.notify('ok',L('Настройки сохранены','Settings saved'));
      }catch(e){$('notice6').textContent='Проверьте настройки и CSS-селекторы. '+e.message.slice(0,90);}
    }
    function bindPrefs(){
      $('close6').onclick=()=>$('prefs').close();
      setupManager6();
      $('prefs').onkeydown=e=>e.stopPropagation();
      $('pause6').onclick=()=>control(job.paused?'resume':'pause');
      $('cancel6').onclick=()=>control('cancel');
      $('retry6').onclick=()=>{if(!isOpen())openAfterPrefs();$('prefs').close();$('retry').click();};
      function openAfterPrefs(){$('prefs').close();open();}
      $('save6').onclick=()=>{
        const data={};for(const k of Object.keys(defaults6)){
          const el=$('p_'+k);data[k]=el.type==='checkbox'?el.checked:el.value;
        }
        saveOptions(data);
      };
      $('export6').onclick=()=>{
        const a=make('a');a.download='ArtSaver-settings.json';
        a.href=URL.createObjectURL(new Blob([JSON.stringify(prefs,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
      };
      $('import6').onclick=()=>$('input6').click();
      $('input6').onchange=async e=>{
        try{
          const file=e.target.files[0];if(!file||file.size>16384)throw Error();
          const values=normalizePrefs(JSON.parse(await file.text()));
          for(const [k,v] of Object.entries(values)){const el=$('p_'+k);if(el.type==='checkbox')el.checked=v;else el.value=v;}
          $('notice6').textContent='Проверьте значения и нажмите «Сохранить»';
        }catch{$('notice6').textContent='Неверный файл настроек';}
        e.target.value='';
      };
      $('include7').onclick=()=>pick7(true);
      $('rule6').onclick=()=>pick7(false);
      $('sample7').onclick=()=>{
        try{
          const include=$('p_include').value.trim(),exclude=$('p_exclude').value.trim();
          const list=[...document.querySelectorAll('img,video')].filter(n=>(!include||n.closest(include))&&(!exclude||!n.closest(exclude)));
          $('notice6').textContent='Подходящих элементов до проверки адресов — '+list.length;
          for(const n of list.slice(0,80))n.animate([{outline:'3px solid #6849eb'},{outline:'3px solid transparent'}],2000);
        }catch{$('notice6').textContent='Проверьте CSS-селекторы';}
      };
      function pick7(including){
        $('prefs').close();if(isOpen())close();
        info.textContent='Выберите картинку · Esc для отмены';
        function stop(){window.removeEventListener('click',pick,true);window.removeEventListener('keydown',cancel,true);updateUI();}
        function cancel(e){if(e.key==='Escape'){e.preventDefault();stop();showSettings(false,true);}}
        function pick(e){
          e.preventDefault();e.stopImmediatePropagation();stop();showSettings(false,true);
          const el=e.target.closest('img,video')||e.target.querySelector('img,video');
          if(!el)return;
          let selector='';
          for(let n=el;n&&n!==document.body;n=n.parentElement){
            const cls=[...n.classList].find(c=>!c.startsWith('art-saver-')&&c.length<=70&&!/\d{5}/.test(c));
            if(n.dataset.testid||cls){
              selector=n.dataset.testid?'[data-testid="'+CSS.escape(n.dataset.testid)+'"]':n.localName+'.'+CSS.escape(cls);
              if(including&&n!==el)selector+=' '+el.localName;
              break;
            }
            if(n.matches('article,figure')){selector=n.localName+' '+el.localName;break;}
          }
          if(!selector){$('notice6').textContent='Нет устойчивого признака. Укажите CSS-селектор вручную.';return;}
          const target=$(including?'p_include':'p_exclude');
          target.value=[target.value,selector].filter(Boolean).join(', ');
          $('notice6').textContent='Совпадений — '+document.querySelectorAll(selector).length+'. Проверьте правило перед сохранением.';
          target.focus();
        }
        window.addEventListener('click',pick,true);window.addEventListener('keydown',cancel,true);
      };
    }


    // Layout is shared across sites. Per-site filter profiles never override it.
    const viewKeys={collapsed:'uas_gallery_rail',mosaic:'uas_gallery_mosaic',labels:'uas_gallery_labels',scale:'uas_gallery_scale'};
    const layout={collapsed:false,mosaic:false,labels:true,scale:200};
    const narrow=matchMedia('(max-width:820px)');
    let railOpen=false,resizeGrid,layoutFrame=0;
    const glyphs={
      fold:'M3 4h18v16H3zM10 4v16m7-11-3 3 3 3',unfold:'M3 4h18v16H3zM10 4v16m4-11 3 3-3 3',
      mosaic:'M3 3h10v10H3zM17 3h4v10h-4zM3 17h4v4H3zM11 17h10v4H11z',
      labels:'M3 4h18v11H3zM4 19h16',filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
      bin:'M3 6h18M6 6l1 14h10l1-14M9 6V3h6v3m-5 4v6m4-6v6',stack:'M4 15V5a2 2 0 0 1 2-2h10M8 9a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM11 14l2 2 5-5',
      film:'M3 5h18v14H3zM10 9l5 3-5 3z',loop:'M4 8a9 9 0 0 1 15-2l2 3M21 4v5h-5M20 16a9 9 0 0 1-15 2l-2-3m0 5v-5h5',
      undo:'M9 4 3 10l6 6M3 10h11q7 0 7 9',scan:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M8 12l3 3 5-6',
      range:'M8 4H4v16h4m8 0h4V4h-4M7 12h10M10 9l-3 3 3 3m4-6 3 3-3 3',
      close:'M6 6l12 12M6 18 18 6',swap:'M3 8h17l-4-4M21 16H4l4 4',expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
      setup:'M4 5h7m4 0h5M4 12h2m4 0h10M4 19h10m4 0h2M11 3h4v4h-4zM6 10h4v4H6zM14 17h4v4h-4z'
    };
    function glyph(k){
      if(!glyphs[k])return panelIcon(k);
      return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>';
    }
    function decorate(el,k,label,iconOnly=false,n){
      el.innerHTML=glyph(k);
      el.title=label;el.setAttribute('aria-label',label);
      if(!iconOnly)el.append(make('span','label',label));
      if(n!=null)el.append(make('span','num',n));
    }
    function setBadge(id,n){
      const b=$(id);
      setPanelText(b.lastElementChild,String(n));
      b.title=b.querySelector('.label').textContent+' ('+n+')';b.setAttribute('aria-label',b.title);
    }
    function measureLabel(){
      decorate($('measure'),measuring?'pause':'scan',measuring?L('Стоп','Stop'):L('Проверить файлы','Inspect files'));
    }
    function resizeTiles(){
      if(!isOpen())return;
      const g=$('grid'),cs=getComputedStyle(g),gap=parseFloat(cs.columnGap);
      const width=g.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      if(width<=0)return;
      const cols=Math.max(1,Math.min(Math.floor((width+gap)/(122+gap)),Math.round((width+gap)/(layout.scale+gap))));
      const ratio=layout.mosaic&&cols>1 ? .77 : .65;
      const row=Math.round(((width+gap)/cols-gap)*ratio)+(layout.labels?39:0);
      g.style.setProperty('--cols',cols);
      g.style.setProperty('--cell',row+'px');
      g.classList.toggle('mosaic',layout.mosaic&&cols>1&&g.childElementCount>1);
    }
    function scheduleLayout(){
      if(!layoutFrame)layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;resizeTiles();});
    }
    function appearance(){
      const compact=narrow.matches?!railOpen:layout.collapsed;
      const m=$('modal');
      m.classList.toggle('compact',compact);
      m.classList.toggle('noLabels',!layout.labels);
      decorate($('collapse'),compact?'unfold':'fold',compact?L('Развернуть меню','Expand menu'):L('Свернуть меню','Collapse menu'),true);
      $('collapse').setAttribute('aria-expanded',String(!compact));
      $('thumbScale').value=layout.scale;
      $('thumbScale').title=L('Размер миниатюр','Thumbnail size')+' ('+layout.scale+' px)';
      for(const [id,on] of [['gridView',!layout.mosaic],['mosaicView',layout.mosaic],['labels',layout.labels]]){
        $(id).classList.toggle('active',on);
        $(id).setAttribute('aria-pressed',String(on));
      }
      scheduleLayout();
    }
    function saveLayout(key,value){
      layout[key]=value;appearance();
      chrome.storage.local.set({[viewKeys[key]]:value}).catch(()=>note(L('Не удалось сохранить вид','Layout could not be saved')));
    }
    function readLayout(data){
      for(const [key,name] of Object.entries(viewKeys)){
        const v=data?.[name];
        if(key==='scale'){
          if(Number.isInteger(v)&&v>=128&&v<=312)layout.scale=v;
        }else if(typeof v==='boolean')layout[key]=v;
      }
      appearance();
    }
    narrow.addEventListener('change',()=>{railOpen=false;appearance();});
    function bindLayout(){
      for(const [id,k,ru,en] of [
        ['gridView','grid','Сетка','Grid'],['mosaicView','mosaic','Мозаика','Mosaic'],['labels','labels','Подписи под миниатюрами','Thumbnail details'],
        ['close','close','Закрыть','Close'],['all','check','Выбрать все','Select all'],['none','empty','Снять выбор','Deselect'],['invert','swap','Инверсия','Invert']
      ])decorate($(id),k,L(ru,en),true);
      for(const [id,k,ru,en] of [
        ['mass','stack','Массовый выбор','Bulk selection'],['bulk','range','Диапазон','Range'],['undo','undo','Отменить','Undo'],
        ['restore','undo','Вернуть все','Restore all'],['filter','filter','Фильтры','Filters'],['settingsGallery','setup','Настройки','Settings'],
        ['files','down','Скачать выбранное','Download selected'],['zip','zip','ZIP','ZIP']
      ])decorate($(id),k,L(ru,en));
      $('mass').insertAdjacentHTML('beforeend',glyph('arrow'));
      $('mass').setAttribute('aria-expanded','true');
      $('mass').onclick=()=>{
        $('massActions').hidden=!$('massActions').hidden;
        $('mass').setAttribute('aria-expanded',String(!$('massActions').hidden));
      };
      decorate($('pickedOnly'),'check',L('Выбранные','Selected'),false,0);
      decorate($('trash'),'bin',L('Корзина','Bin'),false,0);
      measureLabel();
      $('pickedOnly').onclick=()=>{
        trash=false;$('restore').hidden=true;
        $('selected').checked=!$('selected').checked;resetPage();
      };
      $('selected').onchange=()=>{
        if($('selected').checked){trash=false;$('restore').hidden=true;}
        resetPage();
      };
      $('settingsGallery').onclick=()=>showSettings();
      feedback.bind();
      $('collapse').onclick=()=>{
        if(narrow.matches){railOpen=!railOpen;appearance();}
        else saveLayout('collapsed',!layout.collapsed);
      };
      $('railBody').addEventListener('click',e=>{
        if(railOpen&&e.target.closest('button:not(#mass)')){railOpen=false;appearance();}
      });
      $('workspace').addEventListener('click',e=>{
        if(!railOpen)return;
        railOpen=false;appearance();e.stopPropagation();e.preventDefault();
      },true);
      $('gridView').onclick=()=>saveLayout('mosaic',false);
      $('mosaicView').onclick=()=>saveLayout('mosaic',true);
      $('labels').onclick=()=>saveLayout('labels',!layout.labels);
      const slider=$('thumbScale');
      slider.setAttribute('aria-label',L('Размер миниатюр','Thumbnail size'));
      slider.oninput=()=>{layout.scale=+slider.value;slider.title=L('Размер миниатюр','Thumbnail size')+' ('+layout.scale+' px)';scheduleLayout();};
      slider.onchange=()=>saveLayout('scale',+slider.value);
      resizeGrid?.disconnect();
      resizeGrid=new ResizeObserver(scheduleLayout);
      resizeGrid.observe($('grid'));
      appearance();
    }
    function updateDetails(r,node){
      const m=r.m;
      const fingerprint=[m.codec,m.bitrate,m.w,m.h,m.bytes,m.sec,m.group,m.prior,m.animation,m.fps,m.sound,m.unavailable,mediaContext.get(r.key)?.confirmed,r.kind].join('|');
      if(node.detailsKey===fingerprint)return;
      node.detailsKey=fingerprint;
      const detail=node.querySelector('small');
      const text=caption(r);
      const value=m.bytes?localSize(m.bytes):'';
      const resolution=m.w&&m.h?m.w+'×'+m.h:'';
      const data=[resolution,m.codec,m.group?'≈ '+m.group:'',m.prior?L('История','History'):'',m.animation||''].filter(Boolean).join('  ');
      const fallback=r.item.fileName||text.split(' · ')[0];
      setPanelText(detail,data||fallback);
      setPanelText(node.querySelector('.weight'),value);
      const tag=node.querySelector('.tag');
      let badge=r.item.coverOnly?L('Обложка','Cover'):m.unavailable?(r.stream?qualityLabel(r):m.http?'HTTP '+m.http:L('Недоступно','Unavailable')):r.stream?qualityLabel(r):r.kind==='gifs'?'GIF':r.kind==='videos'||r.kind==='audio'?(m.sec!=null?duration(m.sec):types()[kinds.indexOf(r.kind)]):mediaContext.get(r.key)?.confirmed?L('Оригинал','Original'):m.w>=1600?'HQ':'';
      const quality=qualityLabel(r);
      if(m.unavailable)tag.dataset.q='error';
      else if(!r.item.coverOnly&&!r.stream&&r.kind==='photos'){
        const original=mediaContext.get(r.key)?.confirmed;
        const preview=quality===L('Превью','Preview');
        const hi=Math.max(m.w||0,m.h||0)>=3840&&Math.min(m.w||0,m.h||0)>=2160;
        tag.dataset.q=preview?'preview':hi?'4k':original?'original':'';
        badge=preview?quality:hi?'4K':badge;
      }else if(r.stream)badge=/\.mpd(?:[?#]|$)/i.test(r.src)?'DASH':'HLS';
      setPanelText(tag,badge);tag.hidden=!badge;tag.classList.toggle('repeat',badge===node.querySelector('.format').textContent);
      const info=node.dataset.name+' — '+text+(m.codec?' · '+m.codec:'')+(m.bitrate?' · '+m.bitrate+' kbps':'')+(m.unavailable&&!r.stream?' — '+badge:'');
      const why=m.unavailable?({403:'Сервер отклонил доступ',404:'Источник удалён',410:'Ссылка устарела',429:'Сайт ограничивает частоту запросов'}[m.http]||'Источник не отвечает или формат не поддерживается'):
        quality===L('Превью','Preview')?'На странице найден только уменьшенный вариант':'';
      node.title=info+(why?' — '+why:'');node.setAttribute('aria-label',node.title);
      node.classList.toggle('unavailable',!!m.unavailable);
    }
    function localSize(n){
      const amount=size(n).replace('.0 ',' ');
      return L(amount.replace(' MB',' МБ').replace(' KB',' КБ').replace('.',','),amount);
    }
    const pages6=[
      ['downloads6','down','Загрузки'],['historyTab6','clock','История'],
      ['qualityTab6','health','Качество и загрузки'],['foldersTab6','folder','Папки и файлы'],
      ['similarTab6','copy','Похожие фото'],['rulesTab6','filter','Правила сайта'],['uiTab6','screen','Интерфейс']
    ];
    const view6={small:false,thumbs:true,full:false,drawer:false,tab:2,group:2,filter:'all',queuePage:0,histPage:0};
    const tabNames6={all:'Все',active:'Загрузка',waiting:'В очереди',done:'Готово',failed:'Ошибки',cancelled:'Отменено'};
    const pageSize6=50;
    const date6=new Intl.DateTimeFormat('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
    const storageHistory6='history_meta_'+siteKey,storageIds6='downloaded_'+siteKey;
    let savedRows6=[],historyRead6=0,historyTimer6,paintTimer6,layoutStamp6=0;
    function name6(raw,fallback){
      const s=String(raw||'').split(/[?#]/)[0].split(/[\\/]/).pop();
      if(!s||/^(blob|data):/i.test(String(raw)))return fallback;
      try{return decodeURIComponent(s).slice(0,240);}catch{return s.slice(0,240);}
    }
    function paging6(id,items,page){
      const max=Math.max(0,Math.ceil(items.length/pageSize6)-1);
      const p=Math.max(0,Math.min(max,page));
      $('page'+id+'6').parentElement.hidden=!max;
      $('prev'+id+'6').disabled=!p;$('next'+id+'6').disabled=p===max;
      setPanelText($('page'+id+'6'),(p+1)+' / '+(max+1));
      return p;
    }
    function layout6(){
      const compact=narrow.matches?!view6.drawer:view6.small;
      const dialog=$('prefs');
      dialog.classList.toggle('small6',compact);
      dialog.classList.toggle('full6',view6.full);
      $('thumbs6').checked=view6.thumbs;
      decorate($('fold6'),compact?'unfold':'fold',compact?'Развернуть меню':'Свернуть меню',true);
      $('fold6').setAttribute('aria-expanded',String(!compact));
      decorate($('full6'),view6.full?'shrink':'expand',view6.full?'Вернуть размер окна':'На весь экран',true);
      $('full6').setAttribute('aria-pressed',String(view6.full));
    }
    function persistLayout6(key,value){
      view6[key]=value;layoutStamp6++;layout6();
      chrome.storage.local.set({['uas_manager_'+key]:value}).catch(()=>setPanelText($('notice6'),'Не удалось сохранить вид'));
    }
    function go6(tab){
      if(view6.tab!==tab)setPanelText($('notice6'),'');
      view6.tab=tab;
      if(tab>=2)view6.group=tab;
      view6.drawer=false;layout6();
      for(const [i,[id]] of pages6.entries()){
        $(id).classList.toggle('active',i===tab);
        $(id).setAttribute('aria-pressed',String(i===tab));
      }
      setPanelText($('title6'),pages6[tab][2]);
      $('tasks6').hidden=$('queueActions6').hidden=tab!==0;
      $('history6').hidden=$('historyHint6').hidden=tab!==1;
      $('form6').hidden=$('settingsActions6').hidden=tab<2;
      [...$('form6').children].forEach((el,i)=>el.hidden=i+2!==tab);
      $('inside6').scrollTop=0;
      if(tab===1)readHistory6();
      else{historyRead6++;savedRows6=[];$('saved6').replaceChildren();}
      if(tab!==0)$('log6').replaceChildren();
      refreshTasks(true);
    }
    async function readHistory6(){
      const seq=++historyRead6;
      try{
        const data=await chrome.storage.local.get([storageHistory6,storageIds6]);
        if(seq!==historyRead6||!$('prefs').open||view6.tab!==1)return;
        const meta=data[storageHistory6]||{};
        const ids=Array.isArray(data[storageIds6])?data[storageIds6]:Object.keys(meta);
        savedRows6=ids.map((key,i)=>{
          const x=Object.hasOwn(meta,key)?meta[key]||{}:{};
          const name=name6(x.filename||x.name||x.url,'Файл '+(i+1));
          const when=Date.parse(x.date)||0;
          return {name,when,kind:mediaType({kind:x.kind,fileName:name,url:name})};
        }).reverse().sort((a,b)=>b.when-a.when);
        showHistory6();
      }catch{
        if(seq===historyRead6){$('saved6').textContent='Не удалось прочитать историю';$('found6').textContent='';}
      }
    }
    function showHistory6(){
      const term=$('search6').value.trim().toLowerCase();
      const items=term?savedRows6.filter(x=>x.name.toLowerCase().includes(term)):savedRows6;
      setPanelText($('found6'),items.length+' / '+savedRows6.length);
      const p=view6.histPage=paging6('Hist',items,view6.histPage);
      const nodes=items.slice(p*pageSize6,(p+1)*pageSize6).map(x=>{
        const row=make('div','line savedRow6'),name=make('span','file6',x.name);
        name.title=x.name;
        row.append(mediaIcon6(x.kind),name,make('small','',x.when?date6.format(x.when):'Дата неизвестна'));
        return row;
      });
      if(!items.length)nodes.push(make('div','empty6',term?'Совпадений нет':'История этого сайта пока пуста'));
      $('saved6').replaceChildren(...nodes);
    }
    function mediaIcon6(kind){
      const icon=make('span','type6');
      icon.innerHTML=glyph(({videos:'film',audio:'audio',gifs:'loop'})[kind]||'picture');
      return icon;
    }
    function showSample6(row,entry){
      const cell=mediaIcon6(entry.kind);
      row.prepend(cell);
      if(!view6.thumbs)return;
      const canvas=telegramPreview(entry);
      if(canvas){cell.append(canvas);return;}
      const el=mediaContext.get(entry.key)?.el?.deref();
      const local=el?.localName==='img'&&el.complete&&el.naturalWidth?el.currentSrc:el?.poster;
      const src=url(entry.thumb||local);
      if(!src||/\.(mp4|m4v|mov|webm|ogg|mp3|wav|m4a|opus|ts|ogv)([?#]|$)/i.test(src))return;
      const img=make('img');
      img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
      img.onerror=()=>img.remove();
      if(entry.item.sprite)img.onload=()=>cropSprite(entry,img);
      img.src=src;cell.append(img);
    }
    function summaryNumbers6(el,values){
      const next=values.filter(Boolean);
      const stamp=JSON.stringify(next);
      if(el.stamp===stamp)return;
      el.stamp=stamp;
      el.replaceChildren(...next.map(s=>make('span','',s)));
    }
    function jobStats6(j){
      const n=j.keys.length,closed=j.finished||j.cancelled;
      const processed=Math.min(n,Math.max(j.saved.size+j.failed.size,j.zip&&!closed?j.done:0));
      const elapsed=Math.max(.1,((j.ended||j.pauseAt||Date.now())-j.start)/1000);
      const pct=n?Math.floor(processed*100/n):0;
      const rate=!j.finished&&activeSpeed71(j)?localSize(activeSpeed71(j))+'/с':j.bytes?localSize(j.bytes/elapsed)+'/с':processed?(processed/elapsed).toLocaleString('ru-RU',{maximumSignificantDigits:3})+' шт/с':'';
      const eta=!closed&&!j.paused&&processed&&processed<n?duration(Math.ceil(elapsed*(n-processed)/processed)):'';
      const label=j.cancelled?'Отменено':j.finished?'Завершено':j.paused?'Пауза':j.zip&&processed===n?'Сохранение':'Загрузка';
      return {n,processed,pct,rate,eta,label};
    }
    function bucket6(j,key){
      if(j.failed.has(key))return 'failed';
      if(j.saved.has(key))return 'done';
      if(j.cancelled)return 'cancelled';
      const st=j.states.get(key)?.state;
      return !st||st==='queued'?'waiting':'active';
    }
    const errors6={'resolver-failed':'Нет доступного файла нужного качества','download-failed':'Браузер прервал загрузку','zip-item-failed':'Файл недоступен или превышен лимит','zip-download-failed':'Архив не сохранён','strict-quality':'Нет подтверждённого оригинала'};
    function drawLog6(j){
      const groups={all:[],active:[],waiting:[],done:[],failed:[],cancelled:[]};
      for(const x of j.entries6)groups[bucket6(j,x.key)].push(x);
      groups.all=[...groups.failed,...groups.active,...groups.waiting,...groups.done,...groups.cancelled];
      for(const k of Object.keys(groups)){
        const b=$('tab6_'+k);
        b.hidden=k==='cancelled'&&!j.cancelled;
        setPanelText(b.lastElementChild,String(groups[k].length));
        b.classList.toggle('active',view6.filter===k);
        b.setAttribute('aria-pressed',String(view6.filter===k));
      }
      const items=groups[view6.filter],host=$('log6');
      const p=view6.queuePage=paging6('Log',items,view6.queuePage);
      const existing=new Map([...host.children].map(node=>[node.entry6,node]));
      let at=host.firstElementChild;
      for(const x of items.slice(p*pageSize6,(p+1)*pageSize6)){
        const kind=bucket6(j,x.key),m=j.states.get(x.key)||{};
        let row=existing.get(x);
        if(!row){
          row=make('div','line');row.entry6=x;
          showSample6(row,x);
          const title=make('span','file6',x.name);title.title=x.name;
          const desc=make('div','desc6');desc.append(title,make('small','reason6'));
          row.append(desc,make('small','size6'),make('span','state6'));
        }
        if(row!==at)host.insertBefore(row,at);else at=at.nextElementSibling;
        const reason=kind==='failed'?errors6[m.error]||'Файл не сохранён':'';
        const label=kind==='failed'?'Ошибка':kind==='done'?(m.state==='skipped-duplicate'?'Повтор':'Готово'):kind==='active'?
          (j.zip&&m.state==='downloading'?'В архиве':statusNames[m.state]||'Загрузка'):tabNames6[kind];
        const chip=row.lastElementChild;
        if(chip.textContent!==label){
          chip.innerHTML=glyph(({active:'down',done:'check',waiting:'clock',failed:'warn',cancelled:'close'})[kind]);
          chip.append(document.createTextNode(label));row.dataset.status=kind;
        }
        setPanelText(row.querySelector('.reason6'),reason);
        setPanelText(row.querySelector('.size6'),x.bytes?localSize(x.bytes):'');
        transferRow71(row,x,j,kind);
      }
      while(at){const next=at.nextElementSibling;at.remove();at=next;}
      if(!items.length)host.append(make('div','empty6','В этой категории нет файлов'));
    }
    function refreshTasks(force=false){
      if(!$('prefs')?.open)return;
      const j=job;
      $('preview6').hidden=!j||!view6.tab;
      $('blank6').hidden=!!j;$('batch6').hidden=!j;
      $('downloads6').lastElementChild.hidden=!j;
      if(!j)return;
      const now=Date.now();
      if(!force&&!j.finished&&now-j.lastPaint<150){
        if(!paintTimer6)paintTimer6=setTimeout(()=>{paintTimer6=null;refreshTasks(true);},155);
        return;
      }
      j.lastPaint=now;
      const {n,processed,pct,rate,eta,label}=jobStats6(j);
      const numbers=processed+' из '+n;
      setPanelText($('downloads6').lastElementChild,String(n));
      $('prefs').style.setProperty('--pct6',pct+'%');
      setPanelText($('miniStatus6'),label);setPanelText($('miniPct6'),pct+'%');
      setPanelText($('miniCount6'),numbers);
      if(view6.tab!==0)return;
      setPanelText($('ring6').firstElementChild,pct+'%');
      $('ring6').setAttribute('aria-valuenow',String(pct));
      setPanelText($('summary6'),(j.zip?'ZIP · ':'')+label+' — '+numbers);
      summaryNumbers6($('totals6'),['Готово '+j.saved.size,'Ошибок '+j.failed.size,j.bytes?localSize(j.bytes):'']);
      summaryNumbers6($('estimate6'),[rate?'В среднем '+rate:j.finished||j.cancelled?'':'Оценка скорости…',eta?'Осталось ≈ '+eta:'']);
      $('pause6').hidden=$('cancel6').hidden=j.finished||j.cancelled;
      $('retry6').hidden=!j.finished||!j.failed.size;
      if($('pause6').dataset.paused!==String(j.paused)){
        decorate($('pause6'),j.paused?'play':'pause',j.paused?'Продолжить':'Пауза');
        $('pause6').dataset.paused=String(j.paused);
      }
      if(force||j.logDirty6){drawLog6(j);j.logDirty6=false;}
    }
    function showSettings(tasks=false,restoreDraft=false){
      const dlg=$('prefs');
      if(!dlg.open){
        $('notice6').textContent='';
        $('domain6').textContent=(universal?'Универсальный режим · ':'')+hostname;
        $('stats6').textContent='Последнее сканирование — '+([...skipStats].map(([k,n])=>k+' '+n).join(', ')||'0');
        if(!restoreDraft)for(const key of Object.keys(defaults6)){
          const el=$('p_'+key);
          if(el.type==='checkbox')el.checked=prefs[key];else el.value=prefs[key];
        }
        dlg.showModal();
      }
      go6(restoreDraft?5:tasks||job&&!job.finished?0:view6.group);
    }

    function setupManager6(){
      Object.assign(glyphs,{
        shrink:'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
        clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
        folder:'M3 19V5h7l2 3h9v11z',screen:'M3 4h18v13H3zM8 21h8m-4-4v4',
        stop:'M5 5h14v14H5z',warn:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5m0 4v.2',
        copy:'M9 9h12v12H9zM15 5V3H3v12h2',up:'M12 16V3L7 8m5-5 5 5M4 16v4h16v-4',
        save:'M5 12l5 5L20 6',minus:'M5 12h14',plus:'M5 12h14m-7-7v14'
      });
      pages6.forEach(([id,k,title],i)=>{
        decorate($(id),k,title,false,i===0?0:undefined);
        $(id).onclick=()=>go6(i);
      });
      decorate($('close6'),'close','Закрыть',true);
      decorate($('cancel6'),'stop','Отменить загрузку',true);
      decorate($('retry6'),'loop','Повторить ошибки');
      decorate($('more6'),'setup','Настройки');
      decorate($('save6'),'save','Сохранить');
      decorate($('import6'),'down','Импорт');
      decorate($('export6'),'up','Экспорт');
      $('preview6').onclick=()=>go6(0);
      $('more6').onclick=()=>go6(view6.group);
      $('fold6').onclick=()=>{
        if(narrow.matches){view6.drawer=!view6.drawer;layout6();}
        else persistLayout6('small',!view6.small);
      };
      $('full6').onclick=()=>{view6.full=!view6.full;layout6();};
      $('prefs').oncancel=e=>{
        if(view6.drawer||view6.full){
          e.preventDefault();
          if(view6.drawer)view6.drawer=false;else view6.full=false;
          layout6();
        }
      };
      $('work6').addEventListener('click',e=>{
        if(view6.drawer){e.stopPropagation();e.preventDefault();view6.drawer=false;layout6();}
      },true);
      $('prefs').onclose=()=>{
        if($('prefs').open)return;
        view6.drawer=false;view6.full=false;historyRead6++;savedRows6=[];
        $('saved6').replaceChildren();$('log6').replaceChildren();$('search6').value='';view6.histPage=0;
      };
      $('thumbs6').onchange=()=>{
        persistLayout6('thumbs',$('thumbs6').checked);
        $('log6').replaceChildren();refreshTasks(true);
      };
      for(const [key,label] of Object.entries(tabNames6)){
        const btn=make('button','',label);btn.id='tab6_'+key;
        btn.append(make('span','num',0));
        btn.onclick=()=>{view6.filter=key;view6.queuePage=0;$('inside6').scrollTop=0;refreshTasks(true);};
        $('filters6').append(btn);
      }
      $('search6').oninput=()=>{view6.histPage=0;showHistory6();};
      for(const id of ['Hist','Log'])for(const dir of ['prev','next']){
        const b=$(dir+id+'6');b.title=dir==='prev'?'Назад':'Далее';
        b.onclick=()=>{
          const inc=dir==='prev'?-1:1;
          if(id==='Hist'){view6.histPage+=inc;showHistory6();}
          else{view6.queuePage+=inc;refreshTasks(true);}
          $('inside6').scrollTop=0;
        };
      }
      const fieldInfo={
        quality:['Качество файлов','Из доступных на странице вариантов'],
        maxHeight:['Разрешение видео','Максимальная высота кадра'],
        workers:['Параллельные загрузки','От 1 до 4 файлов одновременно'],
        partMB:['Размер части ZIP','Большие архивы делятся на части'],
        hover:['Видео при наведении','Воспроизводить без звука в галерее'],
        layout:['Путь в ArtSaver','Подпапки внутри каталога'],naming:['Имя файла','Без расширения'],
        similarity:['Допуск','От 1 до 15'],include:['Искать внутри','CSS-селектор'],exclude:['Исключать','CSS-селектор'],
        keys:['Alt + четыре клавиши','Латинские буквы'],theme:['Тема','Галерея и менеджер загрузок']
      };
      for(const key of Object.keys(defaults6)){
        const input=$('p_'+key),label=input.parentElement;
        const [title,hint]=fieldInfo[key]||[[...label.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim()];
        const row=make('div','field6'),text=make('label','',title);
        text.htmlFor=input.id;
        if(hint)text.append(make('small','',hint));
        label.replaceWith(row);row.append(text);
        if(key==='workers'||key==='similarity'){
          const step=make('div','step6');
          for(const [sign,k] of [[-1,'minus'],[1,'plus']]){
            const b=make('button');
            decorate(b,k,sign===1?'Увеличить':'Уменьшить',true);
            b.onclick=()=>sign===1?input.stepUp():input.stepDown();
            step.append(b);
          }
          step.firstElementChild.after(input);row.append(step);
        }else if(key==='partMB'){
          const unit=make('span','row6');unit.append(input,make('small','','МиБ'));row.append(unit);
        }else row.append(input);
      }
      const stamp=layoutStamp6;
      chrome.storage.local.get(['uas_manager_small','uas_manager_thumbs']).then(d=>{
        if(stamp!==layoutStamp6)return;
        view6.small=d?.uas_manager_small===true;view6.thumbs=d?.uas_manager_thumbs!==false;
        layout6();
        if($('prefs').open){$('log6').replaceChildren();refreshTasks(true);}
      }).catch(()=>{});
      layout6();
    }
    narrow.addEventListener('change',()=>{view6.drawer=false;layout6();});
    chrome.storage.onChanged.addListener((changes,area)=>{
      if(area!=='local'||!$('prefs')?.open||view6.tab!==1||(!changes[storageHistory6]&&!changes[storageIds6]))return;
      if(!historyTimer6)historyTimer6=setTimeout(()=>{
        historyTimer6=null;if($('prefs').open&&view6.tab===1)readHistory6();
      },450);
    });
    // Feedback shares the gallery state. Separate shadow roots isolate dialogs and notifications.
    const feedback=(()=>{
      const css=`:host{all:initial;direction:ltr}
*{box-sizing:border-box}
[hidden]{display:none!important}
.surface{--bg:#1b1c2d;--rail:#222338;--ink:#f4f3ff;--muted:#b0b2ce;--line:#393a53;--soft:#39325c;--tint:#b7a6ff;--fine:#173c39;--ok:#62e0b1;--bad:#ff98aa;--warn:#452736;--p:#6948ed;color:var(--ink);font:14px/1.45 "Segoe UI",sans-serif;color-scheme:dark}
.light{--bg:#fff;--rail:#f8f7ff;--ink:#202037;--muted:#65657f;--line:#e3e3f1;--soft:#eeeaff;--tint:#6040df;--ok:#087c5d;--fine:#e4f8ef;--bad:#bd344d;--warn:#fff0f2;color-scheme:light}
dialog{inset:0;margin:auto;padding:0;border:1px solid var(--line);border-radius:22px;background:var(--bg);box-shadow:0 18px 58px #18123a36;max-width:96vw;max-height:94dvh;overflow:hidden}
dialog::backdrop{background:#17143588;backdrop-filter:blur(5px)}
button{font:600 13px/1.35 "Segoe UI",sans-serif;color:inherit;border:1px solid transparent;background:transparent;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;min-height:38px;padding:7px 12px;cursor:pointer;transition:background .13s}
button:hover:enabled,.active{color:var(--tint);background:var(--soft)}button:disabled{opacity:.55;cursor:wait}
:focus-visible{outline:2px solid var(--tint);outline-offset:1px}
svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
h2,h3,p{margin:0;overflow-wrap:anywhere}h2{font-size:20px;line-height:1.25;letter-spacing:-.4px}h3{font-size:15px}p,small{color:var(--muted);font-size:13px}p{margin-top:4px}b{font-weight:650;overflow-wrap:anywhere}
.flex,.line,header,footer,.lead,.brand,.pill,.toast,.bar,.entry,.tabs{display:flex;align-items:center;gap:10px}
.grow{flex:1;min-width:0}.push{margin-left:auto}.sep{height:17px;width:1px;background:var(--line);margin:0 5px;flex:none}
.primary,.danger{background:var(--p);color:white;padding-inline:16px}
.primary:hover:enabled{background:#5632d9;color:white}.danger{background:#cd3550}.danger:hover:enabled{background:#b62943;color:white}
.outline{border-color:var(--line);background:var(--bg)}
.link{color:var(--tint);padding:1px;min-height:25px;gap:6px}.link:hover:enabled{background:none;text-decoration:underline;text-underline-offset:3px}
.icon{width:32px;min-height:32px;color:var(--muted);padding:0;flex:none}
.pill{display:inline-flex;font-size:12px;font-weight:600;border-radius:8px;line-height:1.4;gap:5px;padding:4px 9px;flex:none}
.pill svg,.link svg{width:16px;height:16px}
.ok{background:var(--fine);color:var(--ok)}.error{background:var(--warn);color:var(--bad)}.info{background:var(--soft);color:var(--tint)}
#d614{width:794px;height:min(664px,93dvh)}
#d614[open]{display:grid;grid-template-columns:176px minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
nav{display:flex;flex-direction:column;background:var(--rail);border-right:1px solid var(--line);gap:5px;padding:19px 12px;overflow:auto;scrollbar-width:thin}
.brand{font-weight:700;font-size:18px;letter-spacing:-.6px;margin:1px 6px 23px;gap:7px}.brand svg{color:var(--tint);width:29px;height:29px}
nav button{justify-content:flex-start;gap:11px;font-size:14px;font-weight:550;min-height:42px;color:var(--muted)}
nav small{margin:15px 12px 0;font-size:12px}
section{display:flex;flex-direction:column;min-width:0}
header,footer{padding:15px 23px;flex:none}header{height:69px;border-bottom:1px solid var(--line)}header small{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}header .icon{margin-right:-7px}
footer{border-top:1px solid var(--line);background:var(--rail);justify-content:space-between}
article{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) transparent;flex:1;padding:22px 24px;display:flex;flex-direction:column;gap:19px}
article>*{flex:none}
.lead{gap:19px}.lead .flex{margin-top:8px;font-size:12px;gap:5px;flex-wrap:wrap}.lead .flex svg{width:15px;height:15px}.lead small{font-size:12px}
.ring{height:86px;width:86px;flex:none;border-radius:50%;background:conic-gradient(var(--p) var(--amount),var(--soft) 0);display:grid;place-items:center}
.ring b{width:72px;height:72px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--bg);font-size:25px;gap:4px}.ring small{font-size:15px;margin-top:5px}
.preview{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:11px}
.preview button{position:relative;aspect-ratio:1.35;width:100%;min-height:0;padding:0;border:0}
.pic{position:relative;overflow:hidden;display:grid;place-items:center;width:54px;height:42px;border-radius:10px;flex:none;background:var(--soft);color:var(--tint)}
.pic img,.pic canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover!important}
.preview .pic{width:100%;height:100%}.preview button.problem{outline:2px solid var(--bad);outline-offset:2px}
.preview button:hover{outline:2px solid var(--tint);outline-offset:2px}
.preview i{position:absolute;bottom:4px;right:4px;background:#0c9268;color:white;border:1.5px solid white;border-radius:50%;display:grid;place-items:center;width:18px;height:18px}
.preview i svg{width:13px;height:13px;stroke-width:2.6}.preview .problem i{background:#d0364e}.preview .skip i{background:#64617e}
.box{border-radius:14px;padding:15px;background:var(--rail)}.box.error{background:var(--warn);color:var(--ink)}.box.error>svg{color:var(--bad)}.box>svg{color:var(--tint);margin-top:2px}.box.flex{align-items:flex-start}.box .link{margin-top:6px}
.line{padding:12px 0;min-height:46px;font-size:13px}.line+.line{border-top:1px solid var(--line)}.line>svg{color:var(--muted);width:17px;height:17px}.line .right{margin-left:auto;text-align:right;overflow-wrap:anywhere;max-width:60%}.line span{overflow-wrap:anywhere}
.sys{margin-top:auto;border-top:1px solid var(--line);border-radius:0;justify-content:flex-start;min-height:55px;padding:14px 0 0}.sys>svg{color:var(--muted)}.sys:hover:enabled{background:none}
.entry{text-align:left;padding:10px 0;font-weight:400;width:100%;border-radius:0;justify-content:flex-start}.entry+.entry{border-top:1px solid var(--line)}
.entry b{display:block;font-size:14px}.entry p{margin-top:2px}.entry>svg{color:var(--muted);width:16px}
.tabs{gap:5px;flex-wrap:wrap}.tabs button{min-height:31px;padding:5px 10px}
.event{position:relative;display:flex;gap:13px;align-items:flex-start;padding:9px 0}
.event:not(:last-child):after{content:"";position:absolute;left:16px;top:44px;bottom:-6px;width:1px;background:var(--line)}
.event small{font-size:12px;font-variant-numeric:tabular-nums}
.sym{display:grid;place-items:center;width:35px;height:35px;border-radius:50%;flex:none}.event .sym{width:32px;height:32px}
#devText{background:var(--rail);color:var(--ink);border:1px solid var(--line);font:13px/1.55 Consolas,monospace;resize:none;border-radius:12px;flex:1;min-height:185px;padding:13px;overflow-wrap:anywhere}
#ask614{width:412px;overflow:auto;padding:23px}
#ask614 .sym{border-radius:14px;width:44px;height:44px}#ask614 .sym svg{width:22px;height:22px}
#ask614 h2{font-size:19px}#ask614 .icon{align-self:flex-start}
#ask614 .box{margin:15px 0;border:1px solid var(--line);padding:5px 14px}
#ask614 .line{min-height:0;padding:10px 0}#ask614 .bar{justify-content:flex-end;margin-top:20px}
#ask614 .hint{display:flex;align-items:center;gap:8px;font-size:13px;margin-top:13px;color:var(--muted)}
#stack614{display:flex;flex-direction:column;gap:10px;max-height:min(65dvh,540px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;width:min(386px,calc(100vw - 24px));padding:4px}
.toast{pointer-events:auto;position:relative;align-items:flex-start;background:var(--bg);border-radius:16px;padding:15px;box-shadow:0 6px 20px #15132c21;border:1px solid var(--line);overflow:hidden;flex:none;gap:12px}
.toast .icon{margin:-5px -6px 0 0}.toast .bar{margin-top:6px;flex-wrap:wrap;gap:4px 13px}.toast p{overflow-wrap:anywhere;margin-top:2px}.toast .pic{width:56px;height:46px}.toast .link{font-size:12px;min-height:22px}
.toast .meter{position:absolute;bottom:0;left:0;right:0;height:3px;background:var(--p);transform-origin:left}
.toast .tiny{display:inline-block;color:var(--tint);margin-left:5px;font-size:12px}
@media(max-width:765px){
 #d614[open]{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}nav{flex-direction:row;overflow:auto;padding:8px;border-bottom:1px solid var(--line);border-right:none;justify-content:space-evenly}
 nav .brand,nav small,nav .grow{display:none}nav button{justify-content:center;padding:6px 8px;font-size:13px;min-height:36px;gap:5px}
 article{padding:16px}header,footer{padding:10px 15px}header{height:54px}
}
@media(max-width:590px){
 nav button span{display:none}nav button{min-width:35px}
 footer button{padding-inline:8px}footer .outline span{display:none}
 .lead{gap:12px}.ring{width:66px;height:66px}.ring b{width:55px;height:55px;font-size:21px}.ring small{font-size:12px}
 .lead .flex .sep,.lead .flex small,.event small,.sys>svg:first-child{display:none}
 .preview{gap:7px}.preview i{width:15px;height:15px;right:2px;bottom:2px}
 h2,#ask614 h2{font-size:17px}.entry{gap:6px}.entry .pic{width:40px;height:34px}.entry .pill{padding:3px 5px;font-size:11px}
 .box{padding:12px}.sys{gap:4px}.sys .pill svg{display:none}#ask614{padding:17px}#ask614 button{padding-inline:9px}
}
@media(max-width:380px){.sys>svg,.entry>svg,.lead .flex svg,#ask614 .sym{display:none}.lead h2{font-size:16px}.bar{gap:6px}.primary{padding-inline:10px}.toast{gap:7px}.toast .pic{width:38px;height:36px}}

.toast .pic{overflow:visible}
.toast .pic img,.toast .pic canvas{border-radius:10px}
.toast .pic i{position:absolute;bottom:-1px;right:-2px;display:grid;place-items:center;border-radius:50%;background:#078767;width:18px;height:18px;color:white;border:1.5px solid white}
.toast .pic i svg{width:13px;height:13px;stroke-width:2.6}
.toast-error .pic i{background:#ce3850}
.parts{display:flex;gap:4px 9px;flex-wrap:wrap}
.parts span{overflow-wrap:anywhere}
.parts span+span:before{content:"";display:inline-block;width:2px;height:12px;margin-right:8px;vertical-align:-1px;background:#bcaefa;border-radius:2px}
.toast-error .parts span:first-child{flex:0 0 100%;font-weight:550}
.toast-error .parts span:nth-child(2):before{display:none}
@media(max-width:410px){.toast .link{font-size:12px}.toast .bar{column-gap:8px}}
.toast-error .parts.caption span:nth-child(2){flex:0 0 100%}
.toast-error .parts.caption span:nth-child(3):before{display:none}`;
      const layer=make('div'),dock=make('div');
      shadow.append(layer,dock);
      const area=layer.attachShadow({mode:'open'}),pop=dock.attachShadow({mode:'open'});
      const el=id=>area.getElementById(id);
      area.innerHTML=`<style>${css}</style><dialog class="surface" id="d614" aria-labelledby="diagHead"></dialog>
        <dialog class="surface" id="ask614" aria-labelledby="askHead"></dialog>`;
      pop.innerHTML=`<style>${css}</style><div id="stack614" class="surface" hidden></div>`;
      const diag=el('d614'),ask=el('ask614'),stack=pop.getElementById('stack614');
      dock.style.cssText='all:initial;position:fixed;z-index:2147483647;left:8px;bottom:10px;pointer-events:none;filter:drop-shadow(0 4px 8px #17143516)';
      Object.assign(glyphs,{
        shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
        db:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
        list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
        globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20'
      });
      const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
      const btn=(act,k,text,cls='',hide=false)=>`<button type="button" data-act="${act}" class="${cls}" title="${esc(text)}" aria-label="${esc(text)}">${k?glyph(k):''}${hide?'':'<span>'+esc(text)+'</span>'}</button>`;
      const closeButton=()=>btn('close','close',L('Закрыть','Close'),'icon push',true);
      const sym=(k,cls='info')=>`<span class="sym ${cls}">${glyph(k)}</span>`;
      const pill=(text,cls='info',k='')=>`<span class="pill ${cls}">${k?glyph(k):''}${esc(text)}</span>`;
      const line=(title,value,k='')=>`<div class="line">${k?glyph(k):''}<span>${esc(title)}</span><b class="right">${esc(value)}</b></div>`;
      const hint=text=>`<div class="box flex">${glyph('vInfo')}<p>${esc(text)}</p></div>`;
      const sep='<span class="sep"></span>';
      const time=()=>new Date().toLocaleTimeString('en-GB',{hour12:false});
      const displaySite=()=>universal?hostname:currentTheme.name;
      const events=[],notices=new Map(),duplicates=new Map();
      let reportPreview='',choice,place='overview',result=null,samples=[],busyCheck=false,generation=0,when='',errorsOnly=false,diagFailed=false,focused=-1;
      const open=()=>diag.open||ask.open;
      function putDock(){
        const parent=ask.open?ask:diag.open?diag:$('prefs')?.open?$('prefs'):viewer?$('viewer'):isOpen()?$('modal'):shadow;
        if(dock.parentNode!==parent)parent.append(dock);
        dock.inert=false;
        dock.style.display=ask.open||diag.open?'none':'block';
        const light=(prefs.theme==='pearl'||prefs.theme==='light')||prefs.theme==='auto'&&matchMedia('(prefers-color-scheme: light)').matches;
        for(const n of [diag,ask,stack])n.classList.toggle('light',light);
      }
      const watch=new MutationObserver(putDock);
      function bind(){
        watch.disconnect();
        for(const id of ['modal','prefs','viewer'])watch.observe($(id),{attributes:true,attributeFilter:['open','hidden','class']});
        putDock();
        decorate($('diagGallery'),'health',L('Диагностика','Diagnostics'));
        $('diagGallery').onclick=()=>show();
        decorate($('diagSettings'),'health',L('Диагностика','Diagnostics'),true);
        $('diagSettings').onclick=()=>show();
      }
      function thumb(entry,enabled=true){
        const box=make('span','pic');
        box.innerHTML=glyph(({videos:'film',audio:'audio',gifs:'loop'})[entry.kind]||'picture');
        if(!enabled)return box;
        const canvas=telegramPreview(entry);
        if(canvas){box.append(canvas);return box;}
        const src=url(entry.thumb);
        if(!src||/\.(?:mp4|webm|m4a|mp3|ogg|mov|m4v|ts)(?:[?#]|$)/i.test(src))return box;
        const img=make('img');img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';
        img.onerror=()=>img.remove();
        if(entry.item?.sprite)img.onload=()=>cropSprite(entry,img);
        img.src=src;box.append(img);return box;
      }
      function log(type,title,detail=''){
        const prev=events[0];
        if(prev&&prev.title===title&&prev.detail===detail&&prev.type===type){
          prev.n++;prev.time=time();
        }else events.unshift({time:time(),type,title,detail,n:1});
        if(events.length>80)events.pop();
      }
      function remove(n){
        clearTimeout(n.timer);n.anim?.cancel();n.card.remove();notices.delete(n.id);
        stack.hidden=!notices.size;
      }
      function notify(type,title,detail='',opts={}){
        log(type,title,detail);
        if(type==='ok'&&!prefs.notifySuccess)return;
        putDock();
        const id=opts.id||type+'|'+title,old=notices.get(id);
        if(old)remove(old);
        const card=make('div','toast toast-'+type),persistent=type==='error',count=1+(old?.count||0);
        const n={id,card,count,persistent};
        const actions=opts.actions||[];
        if(persistent&&!actions.length)actions.push(['health',L('Диагностика','Diagnostics'),()=>show()]);
        card.setAttribute('role',persistent?'alert':'status');
        card.innerHTML=`<div class="grow"><b>${esc(title)}</b>${count>1?'<span class="tiny">×'+count+'</span>':''}
          ${detail?'<p>'+esc(detail)+'</p>':''}<div class="bar" hidden></div></div>${closeButton()}`;
        const sample=opts.entry;
        if(opts.caption)card.querySelector('p').classList.add('caption');
        if(sample&&prefs.notifyThumbs&&sample.thumb){
          const media=thumb(sample);
          const mark=make('i');mark.innerHTML=glyph(persistent?'close':'save');media.append(mark);card.prepend(media);
        }
        else card.insertAdjacentHTML('afterbegin',sym(type==='ok'?'save':persistent?'warn':'vInfo',type));
        const bar=card.querySelector('.bar');
        if(opts.parts?.length){
          const p=card.querySelector('p');
          p.classList.add('parts');p.replaceChildren(...opts.parts.map(text=>make('span','',text)));
        }
        for(const [k,label,fn] of actions){
          const b=make('button','link');decorate(b,k,label);
          b.onclick=()=>{if(k!=='health')remove(n);fn();};bar.append(b);bar.hidden=false;
        }
        card.querySelector('.icon').onclick=()=>remove(n);
        notices.set(id,n);stack.hidden=false;stack.prepend(card);
        // Persist errors, limit the number of transient cards.
        const fleeting=[...notices.values()].filter(x=>!x.persistent);
        while(fleeting.length>3)remove(fleeting.shift());
        if(!persistent){
          const meter=make('i','meter');card.append(meter);
          let remain=opts.undo?6500:3000,start=performance.now();
          n.anim=meter.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:remain,fill:'forwards'});
          const resume=()=>{
            if(!card.isConnected||card.matches(':hover,:focus-within')||n.timer)return;
            start=performance.now();n.anim.play();n.timer=setTimeout(()=>remove(n),remain);
          };
          const pause=()=>{
            if(n.timer){remain-=performance.now()-start;clearTimeout(n.timer);n.timer=null;}
            n.anim.pause();
          };
          card.onmouseenter=card.onfocusin=pause;card.onmouseleave=resume;card.onfocusout=()=>queueMicrotask(resume);
          n.timer=setTimeout(()=>remove(n),remain);
        }
      }
      function undoNotice(title,undo){
        notify('info',title,'',{undo:true,id:'undo',actions:[['undo',L('Отменить','Undo'),undo]]});
      }
      const failureNames={
        'strict-quality':['Оригинал не подтверждён','Original not verified'],
        'resolver-failed':['Не найден доступный файл','Could not resolve file'],
        'zip-item-failed':['Не удалось добавить файл в ZIP','Could not add file to ZIP'],
        'zip-download-failed':['Не удалось сохранить ZIP','Could not save ZIP'],
        'download-failed':['Не удалось сохранить файл','File could not be saved']
      };
      function finish(j){
        for(const k of j.retryItems.keys())if(!j.failed.has(k))j.retryItems.delete(k);
        const fail=j.failed.size,dupes=j.entries6.filter(e=>j.states.get(e.key)?.state==='skipped-duplicate'&&j.saved.has(e.key));
        const saved=j.saved.size-dupes.length;
        const first=j.entries6.find(e=>j.failed.has(e.key)),sample=first||j.entries6.find(e=>j.saved.has(e.key));
        const actions=[];
        if(fail)actions.push(['loop',L('Повторить','Retry'),async()=>{
          if(job!==j||busy||batchActive)return notify('info',L('Очередь изменилась','The queue changed'));
          const list=j.entries6.filter(e=>j.failed.has(e.key)&&!blocked.has(e.key));
          const batch=list.map(e=>[e.key,state.readyToDownload.get(e.key)||j.retryItems.get(e.key)]).filter(([,item])=>item);
          if(!batch.length)return notify('info',L('Файлы больше не доступны','Files no longer available'));
          busy=true;
          try{await(j.zip?startZipDownload(batch):startRegular(batch,true));}
          catch{notify('error',L('Не удалось начать загрузку','Could not start download'));}
          finally{busy=false;counts();}
        }],['health',L('Диагностика','Diagnostics'),()=>show(j)]);
        else actions.push(['down',L('К загрузкам','Downloads'),()=>{if(diag.open)diag.close();showSettings(true);}]);
        const title=fail?L('Не удалось скачать','Download failed')+' ('+fail+')':j.cancelled?L('Загрузка остановлена','Download stopped'):
          (j.zip?'ZIP / ':'')+L('Сохранено файлов','Files saved')+' — '+saved;
        const reason=j.states.get(first?.key)?.error;
        const errorLabel=Object.hasOwn(failureNames,reason)?L(...failureNames[reason]):'';
        const extra=[fail&&first?.name,errorLabel,fail&&saved?L('Сохранено ','Saved ')+saved:'',dupes.length?L('Повторов ','Duplicates ')+dupes.length:'',
          !fail&&j.bytes?localSize(j.bytes):'',!fail&&displaySite()].filter(Boolean);
        notify(fail?'error':j.cancelled?'info':'ok',title,extra.join(' / '),{parts:extra,caption:!!errorLabel,entry:sample,actions,id:fail?'failed':'finished'});
      }
      function askToClear(history,n){
        if(open())return Promise.resolve(false);
        const title=history?L('Очистить историю?','Clear history?'):L('Очистить очередь?','Clear queue?');
        const info=history?line(L('История','History'),state.downloadedHistory.size,'clock')+
          line(L('Выбрано','Selected'),state.readyToDownload.size,'stack')+line(L('Корзина','Bin'),state.ignoredKeys.size,'bin'):
          line(L('Убрать из очереди','Remove from queue'),n,'stack')+line(L('История','History'),L('Без изменений','Unchanged'),'clock');
        ask.innerHTML=`<div class="flex">${sym(history?'bin':'stack',history?'error':'info')}<div class="grow"><h2 id="askHead">${title}</h2><small>${esc(displaySite())}</small></div>${closeButton()}</div>
          <p style="margin-top:16px">${history?L('Для этого сайта будут сброшены следующие данные.','This will reset the following data for this site.'):L('Выбранные файлы будут убраны из очереди текущего режима.','Selected files in the current mode will leave the queue.')}</p>
          <div class="box">${info}</div>
          ${history?'<p>'+L('При повторном сканировании сохранённые файлы могут снова попасть в очередь.','Scanning again may add previously saved files back to the queue.')+'</p>':''}
          <div class="hint">${glyph('shield')}${L('Скачанные файлы останутся на диске.','Downloaded files will stay on disk.')}</div>
          <div class="bar">${btn('cancel','',L('Отмена','Cancel'),'outline')}${btn('confirm','',history?L('Очистить историю','Clear history'):L('Очистить очередь','Clear queue'),history?'danger':'primary')}</div>`;
        ask.showModal();putDock();ask.querySelector('[data-act=cancel]').focus();
        return new Promise(resolve=>choice=resolve);
      }
      function answer(yes){
        const done=choice;choice=null;ask.close();putDock();done?.(yes);
      }
      ask.onclick=e=>{const b=e.target.closest('button');if(b)answer(b.dataset.act==='confirm');};
      ask.oncancel=e=>{e.preventDefault();answer(false);};
      ask.onkeydown=diag.onkeydown=e=>e.stopPropagation();
      diag.onclose=()=>{if(!diag.open){reportPreview='';generation++;busyCheck=false;putDock();diag.replaceChildren();samples=[];result=null;}};
      const reasons=[
        ['Правило сайта','Site rule'],['Вне области поиска','Outside search area'],['Мелкие изображения','Small images'],
        ['Реклама','Advertising'],['Интерфейс','Interface'],['Служебное изображение','Service image']
      ];
      const version=chrome.runtime.getManifest?.()?.version||'7.2.5';
      const playable=new Map();
      function support(r){
        if(!r.type?.startsWith('video/')&&!r.type?.startsWith('audio/'))return '';
        if(!playable.has(r.type))playable.set(r.type,make('video').canPlayType(r.type)||'no');
        return playable.get(r.type);
      }
      function message(r){
        if(!r)return L('Нет прямой ссылки','No direct link');
        if(r.status==='ok')return L('Файл доступен','Accessible');
        if(r.http===401||r.http===403)return L('Сайт отказал в доступе. Откройте публикацию и проверьте, доступна ли она в вашем аккаунте.','Access denied. Check that you can open the post on the site.');
        if(r.http===404||r.http===410)return L('Файл не найден. Обновите страницу и повторите поиск.','File not found. Refresh the page and scan again.');
        if(r.http===429||r.reason==='limit')return L('Сайт ограничил частоту запросов. Повторите позже.','Rate limited. Try again later.');
        if(r.http>=500)return L('Сайт временно недоступен. Повторите позже.','Server unavailable. Try again later.');
        const text={
          page:L('Сайт вернул страницу вместо файла. Откройте публикацию.','The site returned a web page. Open the post.'),
          mismatch:L('Получен другой тип файла. Проверьте источник.','Unexpected media type. Check the source.'),
          timeout:L('Истекло время проверки. Повторите позже.','Check timed out. Try later.'),
          local:L('Локальный файл. Проверьте его в просмотрщике.','Local file. Use the viewer to check it.'),
          stream:L('Потоковое видео. Используйте плеер сайта.','Stream. Use the site player.'),
          short:L('Недостаточно данных для проверки формата.','Insufficient data to verify the format.'),
          format:L('Не удалось распознать формат.','Format not recognized.')
        };
        return text[r.reason]||L('Не удалось получить файл. Проверьте соединение и повторите.','Could not fetch the file. Check your connection and retry.');
      }
      const mainResult=s=>s.tests.find(r=>r.role!=='preview'&&r.status==='ok')||s.tests.find(r=>r.role!=='preview');
      const issue=s=>s.tests.find(r=>r.status==='fail'||['limit','timeout'].includes(r.reason)||support(r)==='no')||mainResult(s);
      const problem=s=>s.status!=='ok'||s.tests.some(r=>r.status==='fail'||['limit','timeout'].includes(r.reason)||support(r)==='no');
      const countsForReport=()=>({
        selected:state.readyToDownload.size,history:state.downloadedHistory.size,ignored:state.ignoredKeys.size,
        detected:new Set([...state.readyToDownload.keys(),...temporarilyOff.keys(),...mediaContext.keys()]).size,
        filtered:reasons.map(([k,en])=>[en,skipStats.get(k)||0]),duplicates:duplicates.size,
        similar:[...details.values()].filter(m=>m.group).length,
        types:kinds.slice(1).map(k=>[k,[...state.readyToDownload.values()].filter(i=>mediaType(i)===k).length])
      });
      // Only fixed labels, enums and counts may enter this export. Never serialize a request, log or queue record.
      function report(){
        const c=countsForReport(),core=result?.core,a=result?.adapter;
        const site=universal?'universal':Object.hasOwn(THEMES,siteKey)?siteKey:'general';
        const number=v=>Number.isSafeInteger(v)&&v>=0?v:0;
        const pick=(v,set)=>set.split(' ').includes(v)?v:'unknown';
        const lines=['Art Saver '+version,'site='+site,'core='+(core?(core.ok?'ok':'error'):'unavailable'),
          'adapter='+(a?(a.generic?'general':'site'):'unavailable')+' resolve='+!!a?.resolve+' retry='+!!a?.retry+' candidates='+!!a?.candidateChain+' validator='+!!a?.validator,
          'modules='+Object.values(core?.modules||{}).filter(x=>x==='ok').length+'/'+Object.keys(core?.modules||{}).length,
          'adapters='+number(core?.adapterHealth?.healthy)+'/'+number(core?.adapterCount),
          'detected='+c.detected+' selected='+c.selected+' history='+c.history+' ignored='+c.ignored,
          c.types.map(([k,n])=>k+'='+n).join(' '),
          'filtered: '+c.filtered.map(([k,n])=>k+'='+number(n)).join(', '),
          'duplicates='+c.duplicates+' similar='+c.similar+' visual-history='+!!prefs.visualHistory,
          'quality='+pick(prefs.quality,'strict best economy manual')+' fallback='+!!fallbackCheckbox.checked,
          'last batch: total='+number(job?.keys.length)+' saved='+number(job?.saved.size)+' failed='+number(job?.failed.size)+' cancelled='+!!job?.cancelled,
          'checks='+samples.length];
        if(job){
          const reasons=new Map();
          for(const key of job.failed){
            const code=job.states.get(key)?.error;
            const why=Object.hasOwn(failureNames,code)?code:'unknown';
            reasons.set(why,(reasons.get(why)||0)+1);
          }
          for(const [code,count] of reasons)lines.push('failure '+code+'='+count);
        }
        for(const k of ['historyQueue','mediaIndex']){
          const q=core?.[k];if(q)lines.push(k+': queued='+number(q.queued)+' active='+number(+q.active)+' failed='+number(q.failed));
        }
        for(const [i,s] of samples.entries()){
          const kind=pick(s.kind,'photos gifs videos audio');
          lines.push('#'+(i+1)+' '+kind+' '+pick(s.status,'ok fail skip pending')+' confirmed='+!!s.confirmed+
            ' candidates='+number(s.candidates)+' method='+pick(s.method,'direct chain manual stream local'));
          for(const r of s.tests){
            lines.push('  '+pick(r.role,'preview primary alternative')+' '+pick(r.status,'ok fail skip')+
              ' HTTP '+number(r.http)+' '+pick(r.ext,'jpg jpeg png gif webp avif apng bmp tif mp4 webm mkv mov ogg ogv mp3 wav m4a flac')+
              ' '+pick(r.reason,'ok http local stream timeout network format short mismatch page limit')+
              (support(r)?' playback='+pick(support(r),'no maybe probably'):''));
          }
        }
        return lines.join('\n');
      }
      function overview(){
        const n=samples.length,ok=samples.filter(s=>s.status==='ok').length;
        const bad=samples.filter(problem),first=bad[0],i=samples.indexOf(first);
        const health=result?.core?.ok&&result?.adapter?.resolve;
        const title=busyCheck?L('Идёт проверка…','Checking…'):diagFailed?L('Нет ответа от расширения','Extension unavailable'):
          !n?L('Очередь пуста','Queue is empty'):bad.length===1?L('Один файл требует внимания','One file needs attention'):bad.length?L('Проблемных файлов','Files with issues')+' — '+bad.length:L('Файлы доступны','Files accessible');
        const stateLabel=health?L('Расширение работает','Extension working'):L('Проверьте систему','Check system');
        let body=`<div class="lead"><div class="ring" style="--amount:${n?100*ok/n:0}%"><b>${n?ok+'<small>/ '+n+'</small>':glyph('health')}</b></div>
          <div class="grow"><h2>${title}</h2><p>${diagFailed?L('Обновите вкладку и повторите.','Reload the tab and retry.'):n?(busyCheck?L('Проверка файлов из очереди','Checking queued files'):L('Проверено файлов','Files checked')+' — '+n):L('Добавьте файлы в очередь, чтобы проверить их.','Select some files to test them.')}</p>
          ${result?`<div class="flex" style="color:var(--${health?'ok':'bad'})">${glyph(health?'check':'warn')}${stateLabel}${sep}<small>${when}</small></div>`:''}</div></div>`;
        if(n)body+=`<div><div class="flex"><h3>${L('Проверенные файлы','File checks')}</h3>${btn('files','vRight',L('Все файлы','All files'),'link push')}</div>
          <div class="preview">${samples.map((s,i)=>`<button data-act="file${i}" title="${esc(s.name)}" aria-label="${esc(s.name)}" class="${s.status==='pending'||s.status==='skip'?'skip':problem(s)?'problem':''}">
          <span data-pic="${i}"></span><i>${glyph(s.status==='pending'?'clock':s.status==='skip'?'minus':problem(s)?'close':'save')}</i></button>`).join('')}</div></div>`;
        if(first&&!busyCheck&&!diagFailed){
          const r=issue(first);
          const msg=r?.reason==='limit'?message(r):support(r||{})==='no'?L('Браузер не поддерживает формат.','Browser does not support this format.'):message(r);
          body+=`<div class="box flex error">${glyph('warn')}<div class="grow"><div class="flex"><b>${esc(first.name)}</b>${r?.http?'<span class="push">'+pill('HTTP '+r.http,'error')+'</span>':''}</div>
          <p>${msg}</p>${btn('file'+i,'vInfo',L('Подробности','Details'),'link')}</div></div>`;
        }else if(n&&!busyCheck&&!diagFailed)body+=hint(L('Форматы проверены по первым байтам. Полная загрузка не выполнялась.','Formats checked from the first bytes. No full download performed.'));
        if(result){
          const healthy=health&&!result.core.historyQueue?.failed&&!result.core.mediaIndex?.failed;
          body+=`<button class="sys" data-act="system">${glyph('health')}${L('Система и очередь','System and queue')}<span class="push">${pill(healthy?L('В норме','Healthy'):L('Проверить','Check'),healthy?'ok':'error',healthy?'check':'warn')}</span>${glyph('vRight')}</button>`;
        }
        return body;
      }
      function files(){
        return '<div>'+samples.map((s,i)=>{
          const r=mainResult(s);
          return `<button class="entry" data-act="file${i}"><span data-pic="${i}"></span><div class="grow"><b>${esc(s.name)}</b><p>${s.status==='pending'?L('Проверка…','Checking…'):message(r)}</p></div>
            ${pill(r?.http?'HTTP '+r.http:s.status==='skip'?L('Пропуск','Skipped'):'—',problem(s)?'error':'ok')}${glyph('vRight')}</button>`;
        }).join('')+'</div>'+hint(L('Проверяются до пяти файлов. Повторная проверка затрагивает только проблемные, если они есть.','Up to five files. Only problematic files are rechecked when present.'));
      }
      function detail(s){
        if(!s)return files();
        return `<div class="flex"><span data-pic="${focused}"></span><div class="grow"><h3>${esc(s.name)}</h3><small>${types()[kinds.indexOf(s.kind)]}</small></div></div>`+
          (s.tests.length?s.tests.map(r=>{
            const title=r.role==='primary'?(s.confirmed?L('Оригинал','Original'):L('Основной файл','Main file')):r.role==='preview'?L('Превью','Preview'):L('Запасной источник','Fallback');
            const play=support(r);
            return `<div class="box"><div class="flex"><b>${title}</b><span class="push">${pill(r.http?'HTTP '+r.http:'—',r.status==='ok'?'ok':r.status==='skip'?'info':'error')}</span></div><p>${message(r)}</p>
            ${r.ext?line(L('Формат','Format'),r.ext.toUpperCase()):''}${play?line(L('Поддержка браузером','Browser support'),play==='no'?L('Нет','No'):play==='probably'?L('Вероятно','Probably'):L('Возможно','Maybe')):''}</div>`;
          }).join(''):hint(busyCheck?L('Идёт проверка…','Checking…'):message()))+
          (s.kind==='videos'?hint(L('Поддержка контейнера не гарантирует воспроизведение всех кодеков.','The browser may not support every codec in this container.')):'');
      }
      function filters(){
        const data=countsForReport();
        const rows=skipExamples.map(({ref,reason},i)=>{
          const image=ref.deref();
          if(!image?.isConnected)return '';
          const name=name6(image.currentSrc||image.src||image.poster,L('Элемент ','Item ')+(i+1));
          const dim=image.naturalWidth?image.naturalWidth+' × '+image.naturalHeight:'';
          return line(name.slice(0,48),[dim,L(...(reasons.find(x=>x[0]===reason)||[reason,'Excluded']))].filter(Boolean).join(' / '),'picture');
        }).join('');
        const similar=[...details].filter(([,m])=>m.group||m.prior).slice(0,24).map(([key,m],i)=>{
          const item=state.readyToDownload.get(key)||temporarilyOff.get(key);
          return line(name6(item?.fileName||item?.url,'#'+(i+1)),m.group?L('Похожая группа ','Similar group ')+m.group:L('Совпадение с историей','History match'),'copy');
        }).join('');
        const dedup=[...duplicates.values()].slice(-20).map(({name,why})=>line(name,why,'stack')).join('');
        return `<div><h3>${L('Последнее сканирование','Last scan')}</h3>
          ${data.filtered.map(([,n],i)=>n?line(L(...reasons[i]),n):'').join('')||'<p>'+L('Фильтры ничего не пропустили.','No filter exclusions recorded.')+'</p>'}
          ${line(L('Уже в истории','In history'),data.history,'clock')+line(L('В корзине','In bin'),data.ignored,'bin')}</div>
          ${rows?'<div><h3>'+L('Примеры со страницы','Page examples')+'</h3>'+rows+'</div>':''}
          <div><h3>${L('Дубликаты и похожие фото','Duplicates and similar photos')}</h3>${dedup+similar||'<p>'+L('Совпадений пока нет.','No matches yet.')+'</p>'}</div>`+
          hint(L('При скачивании пропускаются повторы в одной партии. Для поиска похожих фото нажмите «Проверить файлы» в галерее. При снятии повторов сохраняется выбор снимка с наибольшим разрешением.','A batch skips repeated files. Inspect files in the gallery to compare photos. Deduplication keeps the highest resolution selected.'));
      }
      function system(){
        if(!result)return hint(busyCheck?L('Идёт проверка…','Checking…'):L('Нет данных. Повторите проверку.','No data. Retry.'));
        const {adapter:a,core:c}=result;
        const modules=Object.entries(c.modules||{}),yes=flag=>flag?L('Да','Yes'):L('Нет','No');
        const queue=(title,q)=>q?'<div><h3>'+title+'</h3>'+line(L('В очереди','Queued'),q.queued)+line(L('Активно','Active'),+q.active)+line(L('Завершено','Completed'),q.completed)+line(L('Ошибки','Failed'),q.failed)+'</div>':'';
        return '<div><h3>'+L('Поддержка сайта','Site support')+'</h3>'+
          line(L('Обработчик','Handler'),a.generic?L('Общий','General'):displaySite(),'globe')+
          line(L('Обработчик доступен','Handler available'),yes(a.resolve))+
          line(L('Повторные попытки','Retries'),yes(a.retry))+
          line(L('Запасные ссылки','Fallback links'),yes(a.candidateChain))+
          line(L('Проверка формата','Format checks'),yes(a.validator))+
          line(L('Ядро','Core'),c.version,'health')+line(L('Модули','Modules'),modules.filter(([,v])=>v==='ok').length+' / '+modules.length)+
          modules.filter(([,v])=>v!=='ok').map(([k])=>line(k,L('Ошибка','Error'))).join('')+
          line(L('Исправные адаптеры','Healthy adapters'),c.adapterHealth?.healthy+' / '+c.adapterCount)+'</div>'+
          queue(L('Запись истории','History writes'),c.historyQueue)+queue(L('Индекс файлов','Media index'),c.mediaIndex);
      }
      function journal(){
        const list=events.filter(e=>!errorsOnly||e.type==='error');
        return `<div class="tabs">${btn('all',null,L('Все события','All events'),errorsOnly?'':'active')}${btn('errors',null,L('Ошибки','Errors')+' '+events.filter(x=>x.type==='error').length,errorsOnly?'active':'')}</div>
        <div>${list.map(x=>`<div class="event">${sym(x.type==='error'?'warn':x.type==='ok'?'check':'vInfo',x.type)}
          <div class="grow"><b>${esc(x.title)}${x.n>1?' ×'+x.n:''}</b><p>${esc(x.detail)}</p></div><small>${x.time}</small></div>`).join('')||hint(L('Событий нет','No events'))}</div>`;
      }
      function renderDiag(){
        if(!diag.open)return;
        const tabs=[['overview','grid',L('Обзор','Overview')],['files','picture',L('Файлы','Files')],['filters','filter',L('Фильтры','Filters')],['journal','clock',L('Журнал','Events')],['system','setup',L('Система','System')],['report','list',L('Отчёт','Report')]];
        const body=place==='overview'?overview():place==='files'?(focused<0?files():detail(samples[focused])):
          place==='filters'?filters():place==='system'?system():place==='journal'?journal():
          `<h3>${L('Отчёт для разработчика','Developer report')}</h3>${hint(L('Только техническая сводка. Имена файлов, адреса, личные данные и текст журнала не включаются. Ничего не отправляется автоматически.','Technical summary only. No names, URLs, personal data or event text. Nothing is sent automatically.'))}
          <textarea id="devText" aria-label="${L('Отчёт','Report')}" readonly></textarea><p id="copyState" role="status"></p>`;
        const repeat=samples.some(problem)&&!diagFailed;
        const focusedAction=area.activeElement?.dataset.act;
        diag.innerHTML=`<nav><div class="brand">${glyph('logo')} Art Saver</div>
          ${tabs.map(([k,icon,name])=>btn(k,icon,name,place===k?'active':'')).join('')}
          ${btn('snapshot7','copy',L('Снимок страницы','Page snapshot'), '')}
          <div class="grow"></div><small>${L('Версия','Version')} ${version}</small></nav>
          <section><header><h2 id="diagHead">${L('Диагностика','Diagnostics')}</h2>${sep}<small>${esc(displaySite())}</small>${closeButton()}</header>
          <article>${place==='files'&&focused>=0?'<div>'+btn('files','vBack',L('К списку','Back to list'),'link')+'</div>':''}${body}</article>
          <footer>${btn('copy','copy',L('Скопировать отчёт','Copy report'),'outline')}
          ${btn('again','loop',busyCheck?L('Проверяю…','Checking…'):repeat?L('Повторить проверку','Retry problems'):L('Проверить снова','Check again'),'primary')}</footer></section>`;
        for(const slot of diag.querySelectorAll('[data-pic]'))slot.replaceWith(thumb(samples[+slot.dataset.pic]));
        putDock();
        if(el('devText'))el('devText').value=reportPreview=report();
        diag.querySelector('[data-act=again]').disabled=busyCheck;
        diag.querySelector('[data-act=copy]').disabled=busyCheck;
        const nav=diag.querySelector('nav .active');
        nav.setAttribute('aria-current','page');
        const next=[...diag.querySelectorAll('button')].find(b=>b.dataset.act===focusedAction);
        (next||nav).focus({preventScroll:true});
      }
      function prepare(key,item,i){
        const kind=mediaType(item),ctx=mediaContext.get(key);
        // A diagnostic tile must not start a full-size download for a missing thumbnail.
        const thumb=item.previewUrl&&item.previewUrl!==item.url?item.previewUrl:'';
        const name=name6(item.fileName||item.url,L('Файл ','File ')+(i+1));
        const confirmed=!!ctx?.confirmed&&ctx.original===item.url;
        const tests=[],status='pending';
        const candidates=uasContentNormalizeCandidates(item).length;
        const method=/^(blob:|tg-album:)/.test(item.url)?'local':/\.(m3u8|mpd)([?#]|$)/i.test(item.url)?'stream':
          prefs.quality==='manual'&&ctx?.manual?'manual':candidates>1?'chain':'direct';
        return {item,key,kind,name,confirmed,thumb,tests,status,candidates,method};
      }
      function queued(){
        const entries=[];
        for(const [key,item] of state.readyToDownload){
          if(!blocked.has(key))entries.push(prepare(key,item,entries.length));
          if(entries.length===5)break;
        }
        return entries;
      }
      async function scan(retry=false){
        if(busyCheck)return;
        const seq=++generation;
        const list=retry?samples.filter(problem):samples;
        busyCheck=true;diagFailed=false;
        for(const s of list){s.status='pending';s.tests=[];}
        log('info',retry?L('Повторная проверка','Retry checks'):L('Проверка сайта','Site check'),displaySite()+' / '+list.length);
        renderDiag();
        try{
          const items=list.map(s=>{
            const kind=s.kind==='audio'?'audio':s.kind==='videos'?'video':'image';
            const item=s.item;
            const candidates=uasContentNormalizeCandidates(item).map(({url,priority,kind})=>({url,priority,kind}));
            return {kind,url:item.url,previewUrl:item.previewUrl,candidates};
          });
          const data=await chrome.runtime.sendMessage({action:'uas_health_diagnostics',probe:true,site:siteKey,items});
          if(seq!==generation||!diag.open)return;
          if(!data?.core||!data.adapter||data.samples?.length!==list.length)throw Error();
          result=data;when=time();
          for(const [i,s] of list.entries()){
            s.tests=data.samples[i].results;
            const r=mainResult(s);
            s.status=r?.status||'skip';
            log(problem(s)?'error':'ok',s.name,problem(s)?message(issue(s)):L('Файл доступен','Accessible'));
          }
          if(!data.core.ok)log('error',L('Ошибка системы','System error'));
          log('info',L('Проверка завершена','Check complete'),L('Доступно ','Available ')+samples.filter(s=>s.status==='ok').length+' / '+samples.length);
        }catch{
          if(seq!==generation)return;
          diagFailed=true;result=null;
          for(const s of list)s.status='skip';
          log('error',L('Нет ответа от расширения','Extension unavailable'));
        }finally{
          if(seq===generation){busyCheck=false;renderDiag();}
        }
      }
      function show(failedJob){
        if(ask.open)return;
        if(diag.open){place='overview';renderDiag();return;}
        place='overview';focused=-1;errorsOnly=false;result=null;busyCheck=false;
        samples=failedJob?.failed?.size?[...failedJob.failed].slice(0,5).map((k,i)=>{
          const item=state.readyToDownload.get(k)||failedJob.retryItems.get(k);
          return item?prepare(k,item,i):null;
        }).filter(Boolean):queued();
        diag.showModal();putDock();scan();
      }
      diag.onclick=async e=>{
        const b=e.target.closest('button');if(!b)return;
        const act=b.dataset.act;
        if(act==='snapshot7'){previewSnapshot7();return;}
        if(act==='close'){diag.close();return;}
        if(act==='again'){
          const retry=!diagFailed&&samples.some(problem);
          if(!retry)samples=queued();
          place='overview';focused=-1;scan(retry);return;
        }
        if(act==='copy'){
          const text=el('devText')?reportPreview:report();
          try{
            await navigator.clipboard.writeText(text);
            if(el('copyState'))el('copyState').textContent=L('Отчёт скопирован','Report copied');
            else if(diag.open){
              place='report';renderDiag();
              el('devText').value=reportPreview=text;
              el('copyState').textContent=L('Отчёт скопирован','Report copied');
            }
          }catch{
            if(!diag.open)return;
            place='report';renderDiag();const box=el('devText');box.value=reportPreview=text;box.focus();box.select();
            el('copyState').textContent=L('Копирование недоступно. Нажмите Ctrl+C.','Clipboard unavailable. Press Ctrl+C.');
          }
          return;
        }
        focused=-1;
        if(/^file\d+$/.test(act)){place='files';focused=Number(act.slice(4));}
        else if(act==='errors'||act==='all'){place='journal';errorsOnly=act==='errors';}
        else place=act;
        renderDiag();
      };
      function reset(){
        generation++;result=null;samples=[];events.length=0;duplicates.clear();skipExamples.length=0;
        for(const n of notices.values())remove(n);
      }
      function captureBatch(list){
        const map=new Map();
        for(const item of list)map.set(item.key,state.readyToDownload.get(item.key)||item);
        return map;
      }
      function newBatch(){
        for(const id of ['failed','finished','undo'])if(notices.has(id))remove(notices.get(id));
        log('info',L('Начата загрузка','Download started'),String(job.keys.length));
      }
      function duplicate(key){
        const entry=job?.byKey6.get(key);if(!entry)return;
        const identity=job.states.get(key)?.identity||'';
        const why=identity.startsWith('sha256:')?L('То же содержимое','Same contents'):
          identity.startsWith('url:')?L('Совпадает адрес файла','Same file address'):L('Повтор в партии','Batch duplicate');
        duplicates.set(key,{name:entry.name,why});
        if(duplicates.size>80)duplicates.delete(duplicates.keys().next().value);
        log('info',L('Пропущен повтор в партии','Skipped duplicate in batch'),entry.name+' / '+why);
      }
      return {show,open,askToClear,notify,undoNotice,finish,newBatch,duplicate,captureBatch,reset,bind,putDock};
    })();
    // Configuration is shared with the extension tab, never with the host page.
    let config7={},filter7={},siteTheme7=prefs.theme;
    const css71="#modal,#prefs,.panel:not(.minimized.round){border-radius:var(--corner,18px)!important}\n.panel.palette71,#prefs.palette71,#modal.palette71{--rail:var(--card);--edge:var(--line);--soft:color-mix(in srgb,var(--accent) 14%,var(--card));--tint:color-mix(in srgb,var(--accent) 75%,var(--ink));background:var(--bg);color:var(--ink);border-color:var(--line)}\n.panel.palette71 :is(.head,.mini,.seg-group,.summary,.menu,.strip,.settings-panel,.miniMain){background:var(--card);color:var(--ink);border-color:var(--line)}\n.panel.palette71 :is(.seg-btn,.caption,.history,.count-text){color:var(--muted)}\n.panel.palette71 .seg-btn[aria-pressed=true]{color:var(--accent)}\n.panel.palette71.dark :is(.primary,.btn-download),.palette71.dark .primary{color:#111429}\n.panel.minimized.round.transferring71{border:3px solid transparent;background:linear-gradient(var(--card,#fff) 0 0) padding-box,conic-gradient(var(--accent) var(--part71),var(--line,#dddaed) 0) border-box}\n.panel.minimized.round.transferring71 .miniMain{width:56px;height:56px}\n#prefs,#modal,.panel,#grid,#log6{scrollbar-width:thin;scrollbar-color:var(--muted) transparent}\n#modal .tile{content-visibility:auto;contain-intrinsic-size:auto 180px;border-radius:clamp(0px,var(--corner),16px)}\n#modal .tile .tag[data-q=\"original\"]{color:#c5f8e5;background:#115840}\n#modal .tile .tag[data-q=\"4k\"]{color:#fff;background:#6636c5}\n#modal .tile .tag[data-q=\"preview\"]{color:#ffedb1;background:#62440b}\n#modal .tile .tag[data-q=\"error\"]{color:white;background:#a82c43}\n#prefs .desc6{position:relative;padding-right:28px}\n#prefs .move71{position:absolute;right:0;top:3px;min-width:24px;width:24px;height:26px;padding:0;display:grid;place-items:center}\n#prefs .move71[hidden]{display:none}\n#prefs #log6 [draggable=\"true\"]{cursor:grab}\n#prefs #log6 .line[data-status=\"active\"]{background-image:linear-gradient(to right,var(--p) var(--loaded71,0%),transparent 0);background-position:bottom;background-size:100% 2px;background-repeat:no-repeat}\n#modal .compare71{color:var(--ink);background:var(--rail);border:1px solid var(--edge);padding:20px;border-radius:var(--corner);margin:auto;width:min(1000px,94vw);max-height:94dvh}\n.compare71::backdrop{background:#07081899}\n.bar71{display:flex;align-items:center;gap:8px}.bar71 b{margin-right:auto}\n.pair71{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-block:16px}\n.pane71{min-width:0;line-height:2}.pane71 small{margin-inline:10px}\n#modal .compare71 :is(img,video){display:block;width:100%;height:50dvh;background:#10111a;object-fit:contain;border-radius:12px}\n#modal .compare71 button{background:var(--soft);border-radius:10px;padding:6px 12px;min-height:36px;color:var(--ink)}\n@media(max-width:600px){.pair71{grid-template-columns:1fr}#modal .compare71 :is(img,video){height:24dvh}}\n@media(prefers-reduced-motion:no-preference){#modal[open]:not(.quiet7),#prefs[open]:not(.quiet7){animation:appear71 .15s ease-out}@keyframes appear71{from{opacity:.5;translate:0 5px}}}\n\n.panel.palette71 .actions>button,.panel.palette71 #uasMore{color:var(--tint);background:var(--soft)}\n.panel.palette71.dark .split,.panel.palette71.dark .zip-btn,.panel.palette71.dark .quick{color:var(--bg)}\n.panel.palette71 .actions>button:focus-visible{outline-color:var(--accent)}\n#modal.palette71 .tile.chosen{box-shadow:0 0 0 2px var(--accent);border-color:var(--accent)}";
    function compare71(){
      const groups=new Map();
      for(const r of visible)if(r.m.group){
        if(!groups.has(r.m.group))groups.set(r.m.group,[]);
        groups.get(r.m.group).push(r);
      }
      const pairs=[];
      for(const g of groups.values()){
        g.sort((a,b)=>area(b)-area(a)||(b.m.bytes||0)-(a.m.bytes||0));
        for(const r of g.slice(1))pairs.push([g[0],r]);
      }
      if(!pairs.length){note(L('Сначала проверьте файлы на сходство','Inspect similar items first'));return;}
      const dlg=make('dialog','compare71');
      let index=0;
      function clear(){
        for(const v of dlg.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load();}
        dlg.replaceChildren();
      }
      function renderPair(){
        clear();
        const pair=pairs[index];
        const top=make('div','bar71'),panes=make('div','pair71');
        const action=(text,fn)=>{const b=make('button','',text);b.onclick=fn;return b};
        const prev=action('←',()=>{index--;renderPair()}),next=action('→',()=>{index++;renderPair()});
        prev.disabled=index===0;next.disabled=index===pairs.length-1;
        top.append(make('b','',L('Сравнение','Compare')+'  '+(index+1)+' / '+pairs.length),prev,next,action('×',()=>dlg.close()));
        for(const [i,r] of pair.entries()){
          const box=make('div','pane71'),media=make(r.kind==='videos'?'video':'img');
          media.src=r.src;media.controls=true;media.preload='metadata';
          box.append(media,make('div','',caption(r)),
            action((picked(r)?'✓ ':'')+L('Оставить этот','Keep this one'),()=>{
              changeSet(pair,x=>x===r);renderPair();
            }));
          if(!i&&area(r)>area(pair[1]))box.append(make('small','',L('Больше пикселей','Higher resolution')));
          panes.append(box);
        }
        dlg.append(top,panes,action(L('Оставить оба','Keep both'),()=>{choose(pair,true);renderPair()}));
      }
      dlg.onclose=()=>{clear();dlg.remove();counts()};
      $('modal').append(dlg);renderPair();dlg.showModal();
    }
    async function move71(j,x,before){
      if(j!==job||j.finished||bucket6(j,x.key)!=='waiting')return;
      const reply=await chrome.runtime.sendMessage({action:'order71',key:x.key,before:before?.key}).catch(()=>null);
      if(!reply?.ok){note('Файл уже передан на загрузку');return;}
      const at=before?j.entries6.indexOf(before):j.entries6.findIndex(v=>bucket6(j,v.key)==='waiting');
      if(at>=0)j.entries6.splice(at,0,j.entries6.splice(j.entries6.indexOf(x),1)[0]);
      j.logDirty6=true;refreshTasks(true);
    }
    function transferRow71(row,x,j,kind){
      let button=row.querySelector('.move71');
      if(!button&&!isTelegram){
        button=make('button','move71','↑');button.title='В начало очереди · перетащите строку для сортировки';
        button.onclick=()=>move71(j,x);row.querySelector('.desc6').append(button);
        row.ondragstart=e=>{j.drag71=x;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','Art Saver')};
        row.ondragend=()=>{j.drag71=null};
        row.ondragover=e=>{if(j.drag71&&row.draggable)e.preventDefault()};
        row.ondrop=e=>{e.preventDefault();if(j.drag71&&row.draggable)move71(j,j.drag71,x);j.drag71=null};
      }
      if(button){row.draggable=kind==='waiting'&&!j.finished;button.hidden=!row.draggable;}
      if(x.received71&&kind==='active'){
        const pct=x.total71?Math.min(100,Math.floor(x.received71*100/x.total71)):0;
        setPanelText(row.querySelector('.reason6'),localSize(x.received71)+(x.total71?' / '+localSize(x.total71)+'   '+pct+'%':''));
        row.style.setProperty('--loaded71',pct+'%');
      }else row.style.removeProperty('--loaded71');
    }
    function activeSpeed71(j){
      const now=Date.now();
      if(!j.samples71)return 0;
      j.samples71=j.samples71.filter(x=>now-x.time<4000);
      return j.samples71.reduce((sum,x)=>sum+x.n,0)/Math.min(4,Math.max(.5,(now-j.start)/1000));
    }
    chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
      if(msg.action!=='source71'||sender.id!==chrome.runtime.id||isTelegram||isPoipiku)return;
      const item=state.readyToDownload.get(msg.key),el=mediaContext.get(msg.key)?.el?.deref();
      if(!item||!el?.isConnected)return;
      try{
        const raw=universal?(el.dataset.original||el.dataset.fileUrl||el.currentSrc||el.src):resolveOriginalUrl(extractSrcCustom(el),el);
        if(!raw)return;
        const u=new URL(raw,location.href),old=new URL(item.url);
        if(u.origin===old.origin&&u.pathname===old.pathname&&u.search&&universalKey(u)===universalKey(old))reply(u.href);
      }catch{}
    });
    async function autoResume71(){
      if(isTelegram||!config7.autoResume||batchActive||document.hidden)return;
      try{
        const page=location.href;
        const records=await chrome.runtime.sendMessage({action:'interrupted71'});
        const list=records.filter(x=>x.site===siteKey&&x.host===hostname&&x.left?.length);
        const record=list.sort((a,b)=>b.updated-a.updated)[0];
        if(!record||Date.now()-record.updated>86400000||document.hidden||batchActive)return;
        const result=await recover7(record.id,false);
        if(result.count===record.left.length&&page===location.href&&!document.hidden)await recover7(record.id,true);
      }catch{}
    }
    const preview71=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!target.isConnected||!target.src71)continue;
        if(isIntersecting){
          if(!target.hasAttribute('src'))target.src=target.src71;
        }else if(target.hasAttribute('src'))target.removeAttribute('src');
      }
    },{rootMargin:'300px'});
    const presets7=[['Арты','photos',1600,0,''],['Обои','photos',1920,1080,'wide'],['Мобильные обои','photos',1080,1920,'tall'],['Видео 1080p со звуком','videos',0,1080,'',true],['Анимации','gifs'],['Все файлы','all']].map(([name,mode,width=0,height=0,orientation='',sound=false],i)=>({id:'p'+i,name,mode,width,height,orientation,sound}));
    function chooseProfile7(p){
      filter7={orientation:p.orientation||'',sound:p.sound===true};
      applyProfile(p);
      $('profile7').value=p.id||'';
      $('advanced').hidden=false;
      if(isOpen()){resetPage();if(!visible.length&&rows.length)note(L('Проверьте файлы, чтобы узнать разрешение и звук','Inspect files to read size and audio'));}
    }
    function appearance7(){
      const accent=/^#[a-f0-9]{6}$/i.test(config7.accent)?config7.accent:'#6948ed';
      for(const scope of [shadow,root]){
        let sheet=scope.getElementById('art71');
        if(!sheet){sheet=make('style');sheet.id='art71';scope.append(sheet)}
        sheet.textContent=css71+(config7.reduced?'*{animation:none!important;transition:none!important}':'');
      }
      for(const el of [panel,$('modal'),$('prefs')])Art71.paint(el,config7);
      panel.style.setProperty('--accent',accent);
      panel.style.opacity=String(Math.min(100,Math.max(55,Number(config7.opacity)||100))/100);
      panel.style.zoom=config7.compact?'0.9':'';
      for(const el of [$('modal'),$('prefs')]){
        el.style.setProperty('--p',accent);
        el.classList.toggle('quiet7',!!config7.reduced);
      }
      let style=shadow.getElementById('uasNoMotion');
      if(!style){style=make('style');style.id='uasNoMotion';shadow.append(style)}
      style.textContent=config7.reduced?'*{animation:none!important;transition:none!important}':'';
    }
    function configChanged7(value,initial=false){
      const prev=config7.mapping?.[hostname];config7=value||{};
      const presets=[...presets7,...(config7.profiles||[])];
      const sel=$('profile7'),last=sel.value;
      sel.replaceChildren(new Option(L('Профиль…','Profile…'),''));
      for(const p of presets)sel.add(new Option(p.name,p.id));
      sel.value=last||'';
      sel.onchange=()=>chooseProfile7(presets.find(p=>p.id===sel.value)||{});
      const mapping=config7.mapping?.[hostname];
      if(initial||mapping!==prev){
        const p=presets.find(x=>x.id===mapping);
        if(p)chooseProfile7(p);else if(prev)chooseProfile7({});
      }
      style6();
    }
    function snapshot7(){
      const groups=new Map(),kind={photos:0,gifs:0,videos:0,audio:0};
      const tag=n=>/^(IMG|PICTURE|VIDEO|SOURCE|AUDIO|A|DIV|SPAN|LI|ARTICLE|MAIN|SECTION|FIGURE|P|BUTTON|CANVAS|UL|NAV|ASIDE|HEADER|BODY|TABLE|TD|TR)$/.test(n?.tagName)?n.tagName.toLowerCase():'other';
      for(const item of state.readyToDownload.values())kind[mediaType(item)]++;
      let scanned=0;
      for(const n of document.querySelectorAll('img,video,source,canvas,[style*="background-image"]')){
        if(n.closest('.art-saver-card-toggle,#pin-batch-downloader-host'))continue;
        if(++scanned>2500)break;
        const chain=[];let node=n;
        for(let i=0;i<5&&node;i++,node=node.parentElement)chain.unshift(tag(node));
        const attrs=['src','srcset','poster','data-original','data-src','data-file-url','data-srcset','data-video','data-ad','data-photo-id'].filter(a=>n.hasAttribute(a));
        const info={tree:chain.join(' > '),attrs,link:!!n.closest('a[href]'),width:n.naturalWidth||n.videoWidth||0,height:n.naturalHeight||n.videoHeight||0,skip:skipReason(n)||null};
        const key=JSON.stringify(info);groups.set(key,(groups.get(key)||0)+1);
      }
      const errors={};
      for(const r of state.downloadStates.values())if(r.state==='failed'){
        const reason=['strict-quality','resolver-failed','download-failed','zip-item-failed','zip-download-failed'].includes(r.error)?r.error:'other';
        errors[reason]=(errors[reason]||0)+1;
      }
      return {version:'7.2.5',adapter:universal?'universal':siteKey,selected:kind,failed:errors,
        scanned:Math.min(scanned,2500),truncated:scanned>2500||groups.size>180,skipped:Object.fromEntries(skipStats),
        patterns:[...groups].slice(0,180).map(([s,count])=>({...JSON.parse(s),count}))};
    }
    function previewSnapshot7(){
      const dlg=make('dialog');dlg.id='snapshot7';
      const doc=JSON.stringify(snapshot7(),null,2);
      const close=make('button','',L('Закрыть','Close')),save=make('button','',L('Сохранить JSON','Save JSON'));
      dlg.append(make('h2','',L('Снимок страницы для разработчика','Developer snapshot')),make('p','',L('Только структура, размеры и счётчики. Проверьте содержимое перед сохранением.','Only structure, dimensions and counts. Review before saving.')),make('pre','',doc),close,save);
      close.id='cancel7';
      save.onclick=()=>{const a=make('a');a.download='ArtSaver-snapshot.json';a.href=URL.createObjectURL(new Blob([doc],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
      close.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();root.append(dlg);dlg.showModal();
    }
    async function recover7(id,run){
      if(batchActive||!/^[a-f0-9-]{36}$/.test(id))return {ok:false};
      const name='uas7_job_'+id,record=(await chrome.storage.local.get(name))[name];
      if(record?.host!==hostname||record.site!==siteKey||!record.left.length)return {ok:false};
      scanImages();
      const keys=new Set(record.left),selection=[];
      for(const [key,item] of state.readyToDownload){
        if(!blocked.has(key)&&!state.ignoredKeys.has(key)&&keys.has(await keyDigest7(key))){
          const current=isTelegram?window.__UAS_TELEGRAM_BRIDGE__?.getItemByKey?.(key):item;
          if(current)selection.push([key,current]);
        }
      }
      if(run&&selection.length&&!batchActive){
        resume7=id;
        try{await(record.zip?startZipDownload(selection):startRegular(selection,true))}
        finally{resume7=''}
      }
      return {ok:true,count:selection.length};
    }
    async function message7(m){
      if(m.op==='probe71'){
        scanImages();const kinds={photos:0,gifs:0,videos:0,audio:0};
        for(const v of state.readyToDownload.values())kinds[mediaType(v)]++;
        return {ok:true,kinds,blocked:[...skipStats.values()].reduce((a,b)=>a+b,0)};
      }
      if(m.op==='info')return {ok:true,tgJob:tgJob7?.id,host:hostname,site:siteKey,count:state.readyToDownload.size,saved:state.downloadedHistory.size,running:batchActive,paused:!!job?.paused,done:job?.done,total:job?.keys.length,duplicates:rows.filter(r=>r.m.group||r.m.prior).length};
      if(m.op==='players71'){
        const nodes=Array.from(document.querySelectorAll('video')).slice(0,100);
        return {ok:true,total:nodes.length,direct:nodes.filter(n=>[n.src,n.currentSrc,...Array.from(n.querySelectorAll('source'),x=>x.src)].some(x=>/\.(mp4|webm|mov)(?:[?#]|$)/i.test(x))).length,
          blob:nodes.filter(n=>n.currentSrc.startsWith('blob:')).length,streams:nodes.filter(n=>[n.src,n.currentSrc,...Array.from(n.querySelectorAll('source'),x=>x.src)].some(Art71.stream)).length,
          frames:document.querySelectorAll('iframe').length};
      }
      if(m.op==='snapshot')return {ok:true,data:snapshot7()};
      if(m.op==='check'||m.op==='continue')return recover7(m.id,m.op==='continue');
      if(['pause','resume','cancel'].includes(m.op))await control(m.op);
      else if(m.op==='settings')showSettings();
      else if(m.op==='diagnostics')feedback.show();
      else{
        if($('prefs').open)$('prefs').close();
        open();
        if(m.op==='profile')chooseProfile7(m.profile);
        if(m.op==='duplicates'){groupPhotos();$('similar').checked=true;$('advanced').hidden=false;resetPage();}
      }
      return {ok:true};
    }
    function wire7(){
      const center=()=>chrome.runtime.sendMessage({action:'center7'}).catch(()=>note(L('Откройте настройки расширения','Open extension options')));
      decorate($('center7'),'grid',L('Центр управления','Control center'));
      $('center7').onclick=center;
      $('hubSettings7').onclick=center;
      $('snapshotBtn7').onclick=previewSnapshot7;
      $('reset').addEventListener('click',()=>{filter7={};$('profile7').value='';resetPage()});
      const paths=$('layout7');
      paths.onchange=()=>{
        if(!paths.value)return;
        $('p_layout').value=paths.value;
        $('p_naming').value=paths.value.includes('{author}')?'{index}-{name}':'{name}';
        preview7();
      };
      let revision=0;
      async function preview7(){
        const id=++revision,[key,v]=state.readyToDownload.entries().next().value||['123',{url:'image.jpg'}];
        const name=String(v.fileName||v.url||'').split(/[?#]/)[0].split('/').pop();
        const item={key,isVideo:v.isVideo,isAudio:v.isAudio,animation:v.animation,output:{author:mediaContext.get(key)?.author||'Автор'}};
        try{
          const path=await chrome.runtime.sendMessage({action:'previewPath7',site:siteKey,item,name:name||'image.jpg',folder:getCleanFolderName(),options:{layout:$('p_layout').value,naming:$('p_naming').value}});
          if(revision===id&&typeof path==='string')$('path7').textContent='ArtSaver/'+path;
        }catch{}
      }
      $('p_layout').oninput=$('p_naming').oninput=preview7;
      $('p_layout').onfocus=preview7;
      $('prefs').addEventListener('toggle',()=>{if($('prefs').open)preview7()});
      if(isPixiv&&/\/artworks\/\d+/.test(location.pathname))$('pix7').hidden=false;
      $('pix7').onclick=()=>pixiv7().catch(()=>note('Источник публикации недоступен'));
      configChanged7(config7,true);
    }
    chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
      if(msg.action!=='hub7'||sender.id!==chrome.runtime.id||sender.url!==chrome.runtime.getURL('center.html'))return;
      message7(msg).then(reply,()=>reply({ok:false}));return true;
    });
    chrome.storage.onChanged?.addListener((changes,area)=>{
      if(area==='local'&&changes.uas71_sites){
        const map=changes.uas71_sites.newValue||{};
        siteOptions71=map[Art71.match(map,hostname)]||{};
        chrome.storage.local.get(prefsKey).then(d=>{
          prefs={...defaults6,...d[prefsKey]};applySite71(siteOptions71);style6();scanImages();updateUI();
        });
      }
      if(area==='local'&&changes.uas7_config)configChanged7(changes.uas7_config.newValue);
    });
    matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>style6());

async function keyDigest7(key){
  const data=new TextEncoder().encode(String(key));
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
}

    function build(){
      resizeGrid?.disconnect();
      lang = uasLanguage;
      root.innerHTML = `<style>
        :host{all:initial;color-scheme:dark;direction:ltr}
        *{box-sizing:border-box} [hidden]{display:none!important}
        dialog{position:fixed;inset:0;margin:auto;background:#111720;color:#ebeff7;border:1px solid #354050;border-radius:18px;padding:0;width:min(1440px,96vw);height:93dvh;max-height:96dvh;max-width:98vw;font:14px/1.4 "Segoe UI",sans-serif;box-shadow:0 25px 85px #0008;overflow:hidden}
        dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#050a14bb;backdrop-filter:blur(4px)}
        button,input,select{font:inherit;font-size:13px;color:inherit;background:#202b3a;border:1px solid #344256;border-radius:8px;padding:7px 11px;min-height:33px}button,select{cursor:pointer}button{font-weight:550;white-space:nowrap}button:hover:enabled,select:hover{background:#344256}button:disabled{opacity:.42;cursor:default}
        :focus-visible{outline:2px solid #9deafe;outline-offset:1px}
        button.primary,button.active{background:#64e3c2;color:#09221e;border-color:transparent}button.primary:hover:enabled,button.active:hover:enabled{background:#9df2db}
        #snapshot7{width:min(640px,94vw);height:fit-content;overflow:auto;max-height:90dvh;padding:22px;border-radius:18px;border:none;background:#f8f8ff;color:#23213b}
        #snapshot7[open]{display:block}
        #snapshot7 #cancel7{background:white;color:#373357;border:1px solid #d5d3e2}
        #snapshot7 button:hover{filter:brightness(.93)}
        #snapshot7 p{color:#53506e}
        #snapshot7 pre{max-height:48vh;background:white;color:#25233c;padding:14px;overflow:auto;white-space:pre-wrap;font:12px/1.5 monospace}
        #snapshot7 button{padding:10px 15px;background:#6747e9;color:white;border:none;margin-right:8px;margin-bottom:4px;border-radius:10px}
        #modal.quiet7 *,#prefs.quiet7 *{animation:none!important;transition:none!important}
        #path7{align-self:center;overflow-wrap:anywhere}
        @media(min-height:650px) and (max-height:900px){#railBody>button,#tabs button{min-height:34px}#railBody,#tabs{gap:2px}#rail .section{padding-top:8px}#rail hr{margin-block:5px}}
        @keyframes arrive7{from{opacity:0}to{opacity:1}}
        @media(prefers-reduced-motion:no-preference){#grid .frame img{animation:arrive7 .22s ease}}
        .line,header,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
        header,footer,#manager{padding:13px 20px;border-bottom:1px solid #2a3442}
        header{gap:12px}header svg{color:#64e3c2;width:22px;height:22px}
        h2{margin:0;font-size:20px;letter-spacing:-.4px}.muted,small{color:#aab8cc;font-size:12px}.push{margin-left:auto}
        #modal{--bg:#181927;--ink:#eeedfa;--muted:#b7b6ce;--rail:#222335;--soft:#383457;--tint:#c6baff;--edge:#393951;--p:#6948ed;--stroke:#a494ff;--pad:22px;--gap:14px;--bar:212px;
          color-scheme:dark;background:var(--bg);color:var(--ink);border:1px solid var(--edge);border-radius:22px}
        #modal.light6{color-scheme:light;--bg:white;--ink:#202035;--muted:#66657a;--rail:#f7f6ff;--soft:#ede9ff;--tint:#5f40dc;--edge:#e3e3ef;--stroke:var(--p)}
        #modal[open]{display:flex;flex-direction:row}
        #modal::backdrop{background:#17143588;backdrop-filter:blur(5px)}
        #modal *{scrollbar-color:var(--edge) transparent;scrollbar-width:thin}
        #modal :focus-visible{outline:2px solid var(--stroke);outline-offset:1px}
        #modal :is(button,input,select){background:var(--bg);color:var(--ink);border:1px solid var(--edge);border-radius:10px;accent-color:var(--p);min-width:0}
        #modal input[type=number]{width:74px;padding:5px} #modal #ranges input[type=number]{width:62px}
        #modal input[type=checkbox]{min-height:0;width:16px;height:16px;margin:0}
        #modal button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:36px;font-weight:550}
        #modal :is(button,select):hover:enabled,#modal button.active,#modal #zip{color:var(--tint);background:var(--soft);border-color:transparent}
        #modal #zip:hover{box-shadow:inset 0 0 0 1px var(--stroke)}
        #modal .primary{background:var(--p);color:white;border-color:transparent;font-weight:650}
        #modal .primary:hover:enabled{background:#5736d9;color:white}
        #modal svg{display:block;color:inherit;width:18px;height:18px;flex:none}
        #modal :is(small,.muted,label){color:var(--muted)}
        #modal .square,#modal #massActions button{background:transparent;color:var(--muted);padding:0;min-width:34px;border-color:transparent}
        #modal .square:hover:enabled,#modal .square.active,#massActions button:hover:enabled{color:var(--tint);background:var(--soft)}
        #modal #rail #restore{color:var(--tint);background:var(--soft)}
        #modal #rail #restore:hover{box-shadow:inset 0 0 0 1px var(--stroke)}
        #rail{background:var(--rail);border-right:1px solid var(--edge);width:var(--bar);flex:none;display:flex;flex-direction:column;z-index:3}
        #rail .brand,#railBody,#tabs,#massActions,#viewOptions,#workspace,header .titleRow,header .actions,.meta,.stats{display:flex;align-items:center}
        #rail .brand{gap:9px;padding:0 12px 0 20px;min-height:72px}
        #rail .brand svg.logo{width:29px;height:29px;color:var(--p)}
        #collapse{margin-left:auto}
        #railBody,#tabs{flex-direction:column;align-items:stretch;gap:4px}
        #railBody{padding:0 13px 15px;overflow:auto;overscroll-behavior:contain}
        #rail .section{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;font-weight:650;color:var(--muted);padding:15px 11px 6px}
        #rail hr{flex:none;border:none;border-top:1px solid var(--edge);margin:10px 8px}
        #railBody>button,#tabs button{border:0;background:transparent;justify-content:flex-start;gap:10px;min-height:39px;color:var(--muted);font-size:14px;flex:none}
        #railBody>button:hover:enabled,#tabs button:hover,#railBody>button.active,#tabs button.active{background:var(--soft);color:var(--tint)}
        #railBody button .label{overflow:hidden;text-overflow:ellipsis}
        #railBody button .num{margin-left:auto;font-size:13px;font-variant-numeric:tabular-nums}
        #railBody button.active .num{padding:2px 6px;background:var(--p);color:white;font-weight:650;border-radius:6px}
        #railBody #mass{gap:7px}
        #railBody #mass .arrow{margin-left:auto;width:14px}
        #mass[aria-expanded=true] .arrow{transform:rotate(180deg)}
        #massActions{justify-content:space-evenly;gap:3px}
        #modal #massActions button{background:var(--bg);border-color:var(--edge);width:30%;min-height:32px}
        #modal #massActions button:hover{color:var(--tint);background:var(--soft)}
        #modal.compact{--bar:62px}
        .compact #railBody{padding:0 8px 10px}
        .compact #rail :is(.expandedOnly,h2,.label,.num,.section,.arrow){display:none}
        .compact #rail .brand{padding:0;min-height:58px;justify-content:center}
        .compact #collapse{margin:0}
        .compact #rail #railBody button{justify-content:center;padding:0}
        .compact #massActions{flex-direction:column}
        #workspace{flex:1;align-items:stretch;flex-direction:column;min-width:0;position:relative;z-index:0;container-type:inline-size}
        #workspace header{border:0;gap:10px;min-height:72px;flex:none;padding:12px var(--pad)}
        .titleRow{gap:13px;overflow:hidden;white-space:nowrap;min-width:0;flex:0 1 auto}
        #listTitle{font-size:17px;font-weight:650}
        #site{border-left:1px solid var(--edge);padding-left:13px;color:var(--muted);max-width:170px;overflow:hidden;text-overflow:ellipsis}
        #site:not(:empty)+#found{padding-left:12px;border-left:2px solid #c7bcfb}
        #found{color:var(--muted);white-space:nowrap;font-size:12px}
        #viewOptions{margin-left:auto;gap:3px}
        #modal #thumbScale{padding:0;width:clamp(72px,10cqw,136px);cursor:pointer;margin:0 7px;border:0;background:transparent}
        header .actions{gap:8px}
        #sort{height:36px;max-width:157px}
        #note:not(:empty){position:absolute;bottom:80px;z-index:4;align-self:center;background:#28253f;color:white;max-width:92%;padding:8px 14px;border-radius:10px;pointer-events:none}
        #tools{overflow:auto;max-height:34dvh;flex:none}
        #advanced,#ranges{background:var(--rail);border:1px solid var(--edge);padding:10px 12px;border-radius:12px;gap:10px;margin:0 var(--pad) 14px}
        #grid{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));grid-auto-rows:var(--cell,172px);align-content:start;flex:1;min-height:0;overflow:auto;padding:3px var(--pad) 20px;gap:var(--gap);user-select:none;overscroll-behavior:contain;touch-action:pan-y;scrollbar-gutter:stable}
        .tile{position:relative;min-width:0;background:var(--bg);border-radius:13px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;box-shadow:0 0 0 1px var(--edge);container-type:inline-size}
        #grid.mosaic .tile:nth-child(12n+1):not(:last-child){grid-column:span 2;grid-row:span 2}
        .tile.chosen{box-shadow:0 0 0 2px var(--stroke);background:var(--rail)}
        .tile.marked{box-shadow:0 0 0 3px #eca23c}
        .frame{flex:1;min-height:0;background:var(--soft);display:grid;place-items:center;position:relative;overflow:hidden}
        .frame img,.frame video{position:absolute;width:100%;height:100%;object-fit:cover;pointer-events:none}
        .frame .tag,.frame .tick,#modal .zoom{position:absolute;top:9px;right:9px;background:#1a1634b8;color:white;border:0;border-radius:7px;font-size:11px;font-weight:650;padding:3px 7px;line-height:16px;backdrop-filter:blur(4px)}
        .frame .tick{left:9px;right:auto;border:2px solid white;width:23px;height:23px;text-align:center;padding:1px;font-size:14px;background:#120a365e;box-shadow:0 1px 5px #0e07283b}
        .chosen .tick{background:var(--p)}
        #modal .zoom{top:auto;bottom:8px;min-height:31px;height:31px;width:31px;padding:0;opacity:0}
        #modal .tile:is(:hover,:focus-within) .zoom{opacity:1}
        @media(hover:none){#modal .zoom{opacity:1}}
        .meta{gap:6px;padding:0 9px;min-height:39px;font-size:12px;white-space:nowrap}
        .format{color:var(--tint);background:var(--soft);font-size:10px;padding:2px 5px;font-weight:700;border-radius:5px}
        #modal .meta small{overflow:hidden;text-overflow:ellipsis;font-weight:550;color:var(--ink)}
        .weight{margin-left:auto;color:var(--muted)}
        #modal .unavailable .meta small{color:#d44b42}
        @container (max-width:184px){.meta .weight{display:none}.meta{padding:0 6px;gap:4px}}
        .noLabels .meta{display:none}
        #modal select.variant{position:absolute;bottom:46px;left:6px;max-width:calc(100% - 55px);min-height:25px;padding:2px 4px;font-size:12px}
        #modal.noLabels select.variant{bottom:6px}
        #box{position:fixed;background:#6948ed30;border:1px solid var(--stroke);z-index:5;pointer-events:none}
        #empty{grid-column:1/-1;color:var(--muted);padding:30px;text-align:center}
        #manager,#workspace footer{border:0;border-top:1px solid var(--edge);padding:14px var(--pad);background:var(--rail);gap:10px}
        #manager{padding-block:7px;overflow:auto;max-height:17dvh;flex:none}
        #workspace footer{min-height:74px;flex:none}
        #workspace footer #files,#workspace footer #zip{min-height:42px;padding:0 16px;font-size:14px}
        #workspace footer #files{font-weight:650}
        .stats{gap:8px;white-space:nowrap;font-weight:500;color:var(--muted)}
        #modal .stats svg{color:var(--stroke);width:20px;height:20px}
        #count{color:var(--ink);font-weight:600}
        #modal #sum:not(:empty){font-size:14px;display:flex;align-items:center;gap:12px}
        #sum:not(:empty)::before{content:"";width:2px;height:14px;border-radius:2px;background:#beaffd;margin-left:4px}
        #modal #filter[aria-expanded=true]{background:var(--soft);border-color:transparent;color:var(--tint)}
        #manager progress{accent-color:var(--p);width:110px}
        /* Media viewer */
        #viewer{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);z-index:8;outline:none!important;--space:clamp(10px,1.6vw,22px);--glass:#15152ada;--rim:#ffffff40}
        #viewer :where(#vTop,#vSwitch,#vBody,#vBar,#vPlayback,#vZoom,#vStrip,#vTitle,#vQuality,#vCount,#vSummary small,#vNotice){display:flex;align-items:center;gap:8px}
        #modal #viewer button{background:transparent;color:var(--muted);padding:0 8px;min-width:34px;border:1px solid transparent}
        #modal #viewer button:is(:hover:enabled,.active){background:var(--soft);color:var(--tint)}
        #modal #viewer #vSave,#modal #viewer.cinema #pick.active{background:var(--p);color:white;padding:0 16px}
        #modal #viewer #vSave:hover:enabled{background:#5736d9}
        #viewer #vTop{flex:none;padding:0 var(--space);height:68px;border-bottom:1px solid var(--edge)}
        #modal #viewer #back{color:var(--tint)}
        #position{border-left:1px solid var(--edge);padding:0 0 0 20px;margin-left:6px;white-space:nowrap;font-size:13px;font-weight:600}
        #vSwitch{margin-left:auto}
        #vSwitch:after,#vZoom:after{content:"";height:20px;border-right:1px solid var(--edge);margin:0 4px}
        #vPickSlot:empty,#vSaveSlot:empty,#vNotice:empty{display:none!important}
        #viewer #vBody{flex:1;min-height:0;align-items:stretch;gap:0}
        #vMain{display:flex;flex-direction:column;flex:1;min-width:0;padding:16px var(--space)}
        #vStage{flex:1;min-height:0;position:relative;overflow:hidden;border-radius:14px;background:var(--rail);isolation:isolate}
        #screen{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;user-select:none;touch-action:none;overscroll-behavior:contain}
        #screen :is(img,canvas,video){position:absolute;object-fit:contain;pointer-events:none}
        #screen video{width:100%;height:100%}
        #screen svg{width:84px;height:84px;color:var(--tint)}
        #screen audio{display:none}
        #modal #viewer #vStage button,#viewer #vNotice{background:#13132c99;backdrop-filter:blur(10px);color:white;border:1px solid var(--rim);border-radius:100px;position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;box-shadow:0 2px 9px #0e0e2320}
        #modal #viewer #vStage button:hover:enabled{background:#191839ed}
        #modal #viewer #vStage button:disabled{visibility:hidden}
        #left{left:16px}#right{right:16px}
        #viewer:not(.cinema) #screen :is(img,canvas,video){border-radius:12px}
        #viewer:not(.cinema) #vStage{background:var(--bg)}
        #viewer #vStage #vCenter svg{width:26px;height:26px}
        #modal #viewer #vStage #vCenter{left:50%;transform:translate(-50%,-50%);width:66px;height:66px}
        #modal #vStage button svg{width:22px;height:22px}
        #modal #vCenter svg,#modal #vPlay svg.play{fill:currentColor}
        #viewer #vNotice{width:max-content;height:auto;max-width:90%;left:50%;top:auto;bottom:14px;transform:translateX(-50%);border-radius:12px;padding:8px 14px;text-align:center;background:var(--glass);pointer-events:none;font-size:13px}
        #viewer #vBar{min-height:52px;flex:none;gap:5px;font-size:13px;font-variant-numeric:tabular-nums}
         #viewer #vCount{color:var(--muted);margin-right:auto;white-space:nowrap;font-size:12px}
        #viewer #vPlayback{min-width:0;flex:1;font-size:12px;gap:5px}
        #modal #viewer #vPlayback button{color:inherit}
        #modal #viewer #vPlayback button.active{color:var(--tint)}
        #modal #viewer input[type=range]{appearance:none;min-height:26px;height:26px;cursor:pointer;margin:0;padding:0;border:none;background:transparent;--fill:var(--p)}
        #viewer input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:10px;background:linear-gradient(to right,var(--fill) var(--value,0%),var(--edge) 0)}
        #viewer input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;background:var(--fill);border:2px solid white;margin-top:-4.5px;border-radius:50%;box-shadow:0 0 2px #20154444}
        #modal #viewer #vSeek:disabled{opacity:.6;cursor:default}
        #viewer #vSeek:disabled::-webkit-slider-thumb{visibility:hidden}
        #vSeek{flex:1;width:40px}#vVolume{width:68px}
        #viewer #vZoom{gap:2px;margin-left:auto}
        #modal #viewer #vActual{min-width:54px;color:inherit;padding:0 2px}
        #modal #viewer #vFull{margin-left:1px}
        #viewer #vStrip{padding:4px;gap:10px;overflow-x:auto;overscroll-behavior:contain;flex:none;scrollbar-width:none;min-height:0}
        #modal #viewer #vStrip button{height:clamp(46px,7.9vh,70px);flex:0 0 calc((100% - 80px)/9);min-width:62px;padding:0;position:relative;background:var(--rail);border:none;overflow:hidden}
        #modal #vStrip button[aria-current=true]{outline:3px solid var(--stroke);outline-offset:1px}
        #vStrip :is(img,canvas){position:absolute;inset:0;width:100%;height:100%;object-fit:cover!important;pointer-events:none}
        #vStrip i{position:absolute;bottom:4px;right:4px;color:white;font:600 10px/16px "Segoe UI",sans-serif;background:#151526bf;border-radius:5px;padding:0 4px}
        #vStrip button.marked613:after{content:"✓";position:absolute;left:4px;top:4px;background:var(--p);border-radius:50%;border:1px solid white;color:white;width:15px;line-height:15px;font-size:11px}
        #vInfo{display:flex;flex-direction:column;background:var(--rail);width:clamp(242px,22vw,304px);border-left:1px solid var(--edge);padding:20px;gap:12px}
        #vFields{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain}
        #vTitle{font-size:17px}#vTitle svg{color:var(--tint)}
        #vName{display:block;overflow-wrap:anywhere;margin:14px 0;font-weight:600}
        #vRows>div{display:flex;gap:8px;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--edge);color:var(--muted);font-size:13px}
        #vRows b{font-weight:550;color:var(--ink);overflow-wrap:anywhere;text-align:right}
        #viewer #vQuality{margin-top:16px;color:var(--tint);font-size:13px;font-weight:550}
        #viewer #vQuality.original{color:#50d6ae}#modal.light6 #vQuality.original{color:#00815d}
        #vActions{display:grid;gap:10px}
        #modal #viewer #vActions button{height:42px;font-size:14px;border:1px solid var(--edge)}
        #vSummary{min-width:0;max-width:260px;flex:0 1 235px;padding-right:15px;margin-right:8px;border-right:1px solid var(--rim)}
        #vSummary b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px}
        #modal #vSummary small{color:#e2e1f3;white-space:nowrap;overflow:hidden}
        #vSummary small span+span{border-left:2px solid #c1b6ff;padding-left:9px;line-height:11px}
        #viewer:not(.cinema) #vSummary,#viewer.cinema :is(#vInfo,#vSwitch,#vStrip,#vCount){display:none}
        #modal.vWide{width:100vw;max-width:none;height:100dvh;max-height:none;border:0;border-radius:0}
        #viewer.cinema{background:#090911;color:white;--muted:white;--edge:#ffffff47;--tint:#d3c7ff;--soft:#ffffff24;--stroke:#ad96ff}
        #viewer.cinema #vMain{padding:0}
        #viewer.cinema #vStage{border-radius:0;background:transparent}
        #viewer.cinema #vTop,#viewer.cinema #vBar{position:absolute;z-index:2;border:none;transition:opacity .2s}
        #viewer.cinema #vTop{inset:0 0 auto;height:92px;background:linear-gradient(#050519a8,transparent);padding-bottom:20px}
        #modal #viewer.cinema #vTop button,#viewer.cinema #position,#viewer.cinema #vBar{border:1px solid var(--rim);background:var(--glass);border-radius:12px;backdrop-filter:blur(14px);color:white}
        #viewer.cinema #position{margin:0;position:absolute;left:50%;transform:translateX(-50%);padding:8px 14px}
        #viewer.cinema #vPickSlot{margin-left:auto}
        #viewer.cinema #vBar{bottom:20px;left:50%;transform:translateX(-50%);padding:9px 14px;max-width:96%;width:max-content;border-radius:18px}
        #viewer.cinema #vBar:has(#vPlayback:not([hidden])){width:min(96%,1340px)}
        #viewer.cinema #vNotice{bottom:105px}
        #modal #viewer.cinema input[type=range]{--fill:#ad98ff}
        #viewer.idle :is(#vTop,#vBar,#vStage button){opacity:0;pointer-events:none}
        #viewer.idle,#viewer.idle #screen{cursor:none!important}
        @media(max-width:980px){
          #viewer #vVolume{width:44px}
          #viewer #vPlayback,#viewer #vBar{gap:2px}
          #viewer #vSummary{display:none}
          #vInfo{width:222px;padding:14px}
        }
        @media(max-width:860px){
          #vInfo{position:absolute;inset:60px 0 0 auto;z-index:3;box-shadow:-6px 6px 20px #15132d24;width:min(290px,86vw)}
          #viewer #vTop{height:60px}
          #modal #viewer #vTop button,#modal #viewer #vBar button{padding:0 6px}
          #viewer #vSwitch:after{display:none}
        }
        @media(max-width:670px){
          #viewer #vBar{flex-wrap:wrap}
          #viewer #vPlayback{min-width:100%;order:-1}
          #viewer #vCount{display:none}
          #viewer #vZoom{margin-left:0}
          #viewer #vSaveSlot{margin-left:auto}
          #viewer #vTop{gap:3px}
          #viewer #position{padding-left:10px}
          #viewer #vMain{padding-block:9px}
          #viewer.cinema #vMain{padding:0}
          #viewer.cinema #vBar{padding:6px;bottom:10px}
          #viewer.cinema #vBar:has(#vPlayback:not([hidden])){width:96%}
          #viewer.cinema #vTop{padding:0 8px 18px;height:76px}
          #viewer.cinema #position{padding:6px}
          #vStrip{margin-top:4px}
          #modal #viewer #vStage #vCenter{width:48px;height:48px}
          #viewer #vStage #left{left:6px}#viewer #vStage #right{right:6px}
          #viewer #vVolume{max-width:48px}
          #modal #viewer :is(#back,#pick,#vSave,#vGif) .label{display:none}
          #viewer #vActions .label{display:block!important}
        }
        @media(max-width:400px){
          #viewer #vVolume{max-width:30px}
          #viewer #vPlayback{gap:1px;font-size:10px}
          #modal #viewer #vBar button:not(#vActual){padding:0;min-width:28px}
          #viewer #vZoom:after{display:none}
          #viewer #position{padding-left:5px;margin-left:1px}
          #viewer #vSwitch,#viewer #vZoom{gap:0}
        }
        @media(max-height:520px){
          #viewer:not(.cinema) #vTop{height:42px}
          #vMain{padding-block:5px}#viewer #vBar{min-height:38px}
          #modal #viewer #vStrip button{height:36px}
          #vInfo{padding-block:8px;top:42px}
        }
        @media(max-width:820px){
          #modal{border-radius:15px;--pad:11px;--gap:10px}
          #modal.compact{--bar:50px}
          .compact #railBody{padding-inline:5px}
          #rail{position:absolute;inset:0 auto 0 0;box-shadow:4px 0 18px #24185614}
          #workspace{margin-left:50px}
          #modal:not(.compact) #workspace::after{content:"";position:absolute;inset:0;background:#17143542;z-index:5}
          #rail .brand{min-height:58px}
        }
        @container (max-width:949px){#site{display:none}#listTitle{font-size:15px}#found{display:none}}
        @container (max-width:723px){
          #workspace header{gap:5px;padding:8px var(--pad);min-height:56px}
          header .titleRow{display:none}#viewOptions{margin-left:0}header .actions{margin-left:auto}
          #sort{max-width:120px;padding-inline:5px}
          #filter .label{display:none}
          #workspace footer{min-height:0;padding:9px var(--pad);gap:6px}
          #workspace footer #files,#workspace footer #zip{padding:0 10px;min-height:36px;font-size:13px}
          #zip .label{display:none}
          #manager{font-size:12px}
        }
        @container (max-width:495px){
          #viewOptions{order:2;width:100%;justify-content:space-between}
          #modal #thumbScale{flex:1}
          header .actions{width:100%;justify-content:space-between}
          #sort{flex:1;max-width:none}
          #workspace footer .push{margin-left:0}
          #workspace footer{justify-content:space-between}
          #workspace footer #files .label{display:none}
          #workspace .stats{font-size:12px;gap:5px}
          #modal #sum:not(:empty){font-size:12px;gap:6px}
          #pages{order:3}#grid{padding-bottom:10px}
        }
        @media(max-height:520px){#workspace header,#workspace footer{min-height:0;padding-block:4px}#tools{max-height:24dvh}#manager{max-height:14dvh}#grid{min-height:64px}#workspace{overflow:auto}}


        #modal:not(.noLabels) .frame .tag.repeat{display:none} @media(max-height:800px){#railBody,#tabs{gap:2px}#railBody>button,#tabs button{min-height:36px}#rail .section{padding-block:11px 5px}#rail hr{margin-block:7px}}
#ranges input{width:64px}
#prefs{--bg:#191a29;--rail:#222335;--edge:#3c3c55;--soft:#383457;--ink:#eeedfa;--muted:#b7b6ce;--tint:#c6baff;--p:#6948ed;--bad:#ff94a5;--good:#69dfbd;--wide:228px;--pad:26px;
  width:min(960px,96vw);height:min(690px,94dvh);max-width:100vw;max-height:100dvh;color:var(--ink);background:var(--bg);border:1px solid var(--edge);border-radius:22px;color-scheme:dark}
#prefs.light6{--bg:white;--rail:#f7f6ff;--edge:#e4e3ef;--soft:#eee9ff;--ink:#202035;--muted:#66657a;--tint:#5f40dc;--bad:#c13e5a;--good:#148263;color-scheme:light}
#prefs[open]{display:flex;flex-direction:row}
#prefs.full6{width:100vw;height:100dvh;border-radius:0;border:0}
#prefs::backdrop{background:#17143588;backdrop-filter:blur(5px)}
#prefs *{scrollbar-color:var(--edge) transparent;scrollbar-width:thin}
#prefs :focus-visible{outline:2px solid var(--tint);outline-offset:1px}
#prefs :is(button,input,select){background:var(--bg);color:var(--ink);border:1px solid var(--edge);border-radius:10px;min-width:0;min-height:38px;font-size:14px}
#prefs button,#prefs .row6,#prefs .brand6,#prefs .buttons6,#prefs .step6,#prefs .field6,#prefs .paging6,#prefs .overview6,#prefs .searchBar6,#prefs #queueActions6,#prefs #settingsActions6,#prefs .state6{display:flex;align-items:center;gap:9px}
#prefs button{justify-content:center;white-space:nowrap;font-weight:550;background:transparent;border-color:transparent;cursor:pointer}
#prefs button:hover:enabled,#prefs button.active,#prefs #pause6,#prefs #more6{background:var(--soft);color:var(--tint)}
#prefs button.primary{background:var(--p);color:white;padding:0 18px;min-height:40px;font-weight:650}
#prefs button.primary:hover{background:#5736dc}
#prefs button:disabled{cursor:default}
#prefs svg{display:block;flex:none;width:19px;height:19px;color:inherit}
#prefs :is(small,.muted,label){color:var(--muted);font-size:13px}
#nav6,#links6,#work6{display:flex;flex-direction:column;min-width:0}
#nav6{width:var(--wide);flex:none;background:var(--rail);border-right:1px solid var(--edge);overflow:auto;overscroll-behavior:contain;padding:0 14px 18px;z-index:3}
#nav6 .brand6{min-height:77px;padding-left:8px;gap:9px;font-size:19px;font-weight:700;letter-spacing:-.55px}
#prefs .logo{height:30px;width:30px;color:var(--p)}
#prefs #fold6,#prefs #diagSettings,#prefs #full6,#prefs #close6{padding:0;width:34px;flex:none;color:var(--muted)}
#fold6,#diagSettings{margin-left:auto}
#nav6 .section6{font-size:11.5px;color:var(--muted);letter-spacing:1.2px;text-transform:uppercase;font-weight:650;padding:18px 12px 7px}
#links6{gap:5px;padding-bottom:18px}
#prefs #links6 button{justify-content:flex-start;gap:10px;min-height:43px;padding:0 12px;color:var(--muted)}
#prefs #links6 button.active,#prefs #links6 button:hover{color:var(--tint);background:var(--soft)}
#prefs .num{border-radius:6px;color:var(--muted);font-size:12px;font-weight:600;padding:1px 6px;background:var(--edge);margin-left:auto}
#prefs .active .num{background:var(--p);color:white}
#prefs #preview6{display:block;background:var(--bg);border-color:var(--edge);margin: auto 3px 0;padding:13px;text-align:left;font-size:13px;height:auto;flex:none}
#prefs #preview6:hover{border-color:var(--tint)}
#miniPct6{color:var(--tint);margin-left:auto}
#preview6 .meter6{display:block;background:var(--edge);height:6px;margin:10px 0 7px;border-radius:4px;overflow:hidden}
#preview6 .meter6 i{display:block;width:var(--pct6);height:100%;background:var(--p)}
#prefs.small6{--wide:62px}
#prefs.small6 #nav6{padding-inline:7px}
.small6 #nav6 :is(.label,.num,.section6,.brand6 b,.brand6 span),#prefs.small6 #preview6{display:none}
#prefs.small6 #nav6 button,#prefs.small6 .brand6{padding:0;justify-content:center;margin:0}
#work6{flex:1;position:relative;z-index:0;container-type:inline-size}
#prefs header{min-height:76px;flex:none;padding:10px var(--pad);flex-wrap:nowrap;border:0;gap:10px}
#title6{font-size:21px;font-weight:700;letter-spacing:-.6px}
#domain6{color:var(--muted);border-left:1px solid var(--edge);padding-left:13px;margin-left:4px;max-width:38%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
#inside6{overflow:auto;padding:0 var(--pad) 18px;overscroll-behavior:contain;flex:1;min-height:0}
#prefs .field6{min-height:77px;justify-content:space-between;border-top:1px solid var(--edge);gap:12px}
#prefs .field6 label{display:block;color:var(--ink);font-weight:550;font-size:14px;cursor:pointer}
#prefs .field6 small{font-weight:400;display:block;font-size:12.5px;margin-top:3px}
#prefs .field6 input:not([type=checkbox],[type=number]),#prefs select{width:216px;max-width:55%}
#prefs input[type=number]{width:84px;text-align:center;appearance:textfield;padding:0 5px}
#prefs input::-webkit-inner-spin-button{appearance:none}
#prefs input[type=checkbox]{appearance:none;flex:none;cursor:pointer;padding:0;border:0;position:relative;width:38px;min-height:22px;height:22px;border-radius:22px;background:#aaaac3;margin:0}
#prefs input[type=checkbox]:checked{background:var(--p)}
#prefs input[type=checkbox]::after{content:"";position:absolute;background:white;top:3px;left:3px;width:16px;height:16px;border-radius:50%;box-shadow:0 1px 3px #15133a20;transition:transform .12s}
#prefs input[type=checkbox]:checked::after{transform:translateX(16px)}
#prefs .step6{gap:0;flex:none;border:1px solid var(--edge);border-radius:10px}
#prefs .step6 button{min-height:34px;width:34px;padding:0;color:var(--tint)}
#prefs .step6 input{min-height:34px;width:33px;border:0}
#prefs #form6 section>small{display:block;padding:13px 15px;background:var(--rail);border-radius:12px;margin:16px 0 0;line-height:1.55;overflow-wrap:anywhere}
#prefs #rule6{background:var(--soft);color:var(--tint);margin:5px 0}
#prefs footer{padding:12px var(--pad);background:var(--rail);border:0;border-top:1px solid var(--edge);min-height:72px;flex:none}
#prefs footer>div{width:100%;flex-wrap:wrap}
#save6,#more6{margin-left:auto}
#prefs #queueActions6{justify-content:space-between;gap:12px}
#prefs #queueActions6 label{display:flex;align-items:center;cursor:pointer;color:var(--ink);gap:8px}
#prefs #queueActions6 small{margin-left:auto}
#notice6:not(:empty){padding:8px var(--pad);font-size:13px;color:var(--tint);overflow-wrap:anywhere;max-height:16dvh;overflow:auto}
#prefs .overview6{border-radius:16px;background:var(--rail);border:1px solid var(--edge);padding:17px 18px;gap:18px;flex-wrap:wrap}
#ring6{width:91px;height:91px;flex:none;display:grid;place-items:center;border-radius:50%;background:conic-gradient(var(--p) var(--pct6),var(--edge) 0)}
#ring6 b{display:grid;place-items:center;width:75px;height:75px;border-radius:50%;background:var(--rail);font-size:21px;letter-spacing:-.8px}
#summary6{font-size:17px;letter-spacing:-.3px}
#totals6,#estimate6{display:flex;align-items:center;flex-wrap:wrap;gap:5px 22px;overflow:hidden;color:var(--muted);font-size:13px;margin-top:6px}
#estimate6{color:var(--tint)}
#totals6 span,#estimate6 span{position:relative} #totals6 span+span::before,#estimate6 span+span::before{content:"";position:absolute;top:calc(50% - 6px);left:-12px;height:12px;width:2px;border-radius:3px;background:#c6bafa}
#prefs .buttons6{margin-left:auto;gap:6px}
#prefs #cancel6{padding:0;width:38px;background:var(--bg);border-color:var(--edge)}
#prefs #cancel6:hover{color:var(--bad)}
#filters6{display:flex;gap:9px;flex-wrap:wrap;border-bottom:1px solid var(--edge);padding-top:10px;position:sticky;top:0;background:var(--bg);z-index:1}
#prefs #filters6 button{background:none;border-radius:0;border:0;border-bottom:3px solid transparent;min-height:44px;padding:0 8px;color:var(--muted);gap:7px}
#prefs #filters6 button.active,#prefs #filters6 button:hover{color:var(--tint);border-color:var(--p)}
#prefs #log6 .line,#prefs #saved6 .line{min-height:60px;gap:13px;flex-wrap:nowrap;border-bottom:1px solid var(--edge);padding:9px 2px}
#prefs .file6{display:block;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#prefs .desc6{min-width:0}
#prefs .file6+small:empty{display:none}
#prefs .size6,.savedRow6 small{margin-left:auto;white-space:nowrap}
#prefs .reason6{font-size:12px}
#prefs .state6{width:110px;color:var(--muted);flex:none;font-weight:550;gap:6px;font-size:13px}
#prefs .state6 svg{width:16px;height:16px}
#log6 [data-status=failed] :is(.reason6,.state6){color:var(--bad)}
#log6 [data-status=active] .state6{color:var(--tint)}
#log6 [data-status=done] .state6{color:var(--good)}
#prefs .type6{position:relative;display:grid;place-items:center;background:var(--soft);color:var(--tint);flex:none;width:52px;height:39px;overflow:hidden;border-radius:8px}
#prefs .type6 img,#prefs .type6 canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#prefs .searchBar6{position:sticky;top:0;padding:0 0 12px;background:var(--bg);z-index:1;color:var(--muted)}
#search6{flex:1}
#prefs .paging6{justify-content:center;padding:12px 0}
#prefs .paging6 button{border-color:var(--edge);font-size:18px;height:34px;padding:0 14px}
#prefs .empty6{display:grid;justify-items:center;text-align:center;gap:8px;align-content:center;min-height:220px;color:var(--muted)}
#prefs .empty6 svg{width:42px;height:42px;color:var(--tint)}
#prefs .empty6 b{font-size:18px;color:var(--ink)}
@media(max-width:820px){
 #prefs{--pad:14px;border-radius:15px}
 #prefs.small6{--wide:50px}
 #prefs #nav6{position:absolute;inset:0 auto 0 0}
 #prefs #work6{margin-left:50px}
 #prefs:not(.small6) #work6::after{content:"";position:absolute;inset:0;background:#17143542;z-index:4}
 #prefs .brand6{min-height:60px}
}
@container(max-width:625px){
 #prefs #domain6,#prefs #queueActions6 small{display:none}
 #prefs header{min-height:60px;gap:5px}
 #prefs #title6{font-size:17px}
 #prefs .overview6{gap:10px;padding:12px}
 #prefs .buttons6{margin-left:0}
 #prefs #filters6{gap:4px}
 #prefs #filters6 button{padding:0 5px;font-size:13px;min-height:36px}
 #prefs #log6 .line,#prefs #saved6 .line{gap:8px}
 #prefs .size6{display:none}
 #prefs .state6{margin-left:auto;width:90px;font-size:12px}
 #prefs #settingsActions6 button{font-size:13px;padding:0 7px}
}
@container(max-width:455px){
 #prefs #form6 .field6:not(:has(input[type=checkbox])){align-items:stretch;flex-direction:column;gap:8px;padding:12px 0}
 #prefs .field6 input:not([type=checkbox],[type=number]),#prefs .field6 select{width:100%;max-width:100%}
 #prefs .step6{align-self:flex-start}
 #prefs footer{padding:9px var(--pad);min-height:56px}
 #prefs #settingsActions6{gap:3px}
 #prefs #settingsActions6 button:not(.primary) .label,#prefs #more6 .label{display:none}
 #prefs #settingsActions6 button.primary{gap:3px}
 #prefs #filters6{position:static}
 #prefs #log6 .line,#prefs #saved6 .line{display:grid;grid-template-columns:42px minmax(0,1fr);row-gap:2px}
 #prefs .type6{width:41px;grid-row:1/3}
 #prefs .state6,#prefs .savedRow6 small{margin-left:0;grid-column:2;width:auto}
 #prefs .state6 svg{width:13px;height:13px}
 #ring6{width:65px;height:65px}
 #ring6 b{width:53px;height:53px;font-size:16px}
 #summary6{font-size:15px}
 #prefs .overview6{gap:10px}
 #prefs .figures6{flex:1;min-width:145px}
 #prefs .buttons6{flex-basis:100%}
 #prefs .buttons6 button{font-size:13px}
}
@media(max-height:460px){#prefs header,#prefs footer{min-height:0;padding-block:5px}#filters6{position:static}}
#source72{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:7px 12px;margin:0 var(--pad) 10px;padding:9px 12px;border:1px solid var(--edge);border-radius:12px;background:var(--rail);color:var(--ink);font-size:13px;max-height:28dvh;overflow:auto}
#source72 .pages72,#source72 label{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#source72 label{cursor:pointer;padding:4px}
#source72 input[type=checkbox]{margin:0;accent-color:var(--p);width:15px;height:15px}
#modal #source72 :is(input[type=search],select,button){min-height:34px;padding:6px 10px;border:1px solid var(--edge);border-radius:9px;color:var(--ink);background:var(--soft);font:inherit}
#source72 input[type=search]{flex:1 1 154px;min-width:100px}
#modal #source72 button{font-weight:600}
#source72 [role=status]:empty,#modal:has(#empty) #source72 [role=status].daNotice{display:none}
#modal #source72 button:not(:disabled){background:var(--p);color:white}
#modal.dark.palette71 #source72 button:not(:disabled){color:var(--bg)}
@media(max-width:650px){#source72{max-height:35dvh;gap:5px 9px}#source72 .pages72{gap:4px}#source72 label{padding:3px 0}#source72 .pages72 span{display:none}}
#scan711{flex:none;margin:0 var(--pad) 10px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:10px 12px;border-radius:12px;background:var(--rail);border:1px solid var(--edge);font-size:13px;color:var(--ink)}
#scan711 span{flex:1 1 145px;line-height:1.4}
#scan711 progress{width:min(160px,40%);height:6px;accent-color:var(--p)}
#modal :is(#scan711,.picker711) button{white-space:normal;min-height:34px;height:auto;padding:7px 13px;border-radius:10px;color:var(--ink);background:var(--soft);font-weight:600}
#modal :is(#scan711,.picker711) button.go711{background:var(--p);color:white}
#modal.dark.palette71 :is(#scan711,.picker711) button.go711{color:var(--bg)}
#modal .picker711{height:auto;width:min(740px,94vw);max-height:88dvh;margin:auto;background:var(--rail);color:var(--ink);border-radius:var(--corner,18px);border:1px solid var(--edge);padding:18px;box-shadow:0 25px 90px #0004}
#modal .picker711[open]{display:flex;flex-direction:column;gap:14px}
.picker711::backdrop{background:#05091c91}
.picker711 .row711{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.picker711 b{font-size:18px}
.picker711 p{font-size:13px;color:var(--muted);line-height:1.5;margin:0}
.covers711{overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:9px;min-height:70px;scrollbar-width:thin}
#modal label.cover711{display:flex;align-items:center;gap:12px;min-height:72px;padding:8px 12px;cursor:pointer;border-radius:12px;color:var(--ink);background:var(--bg);border:1px solid var(--edge);white-space:normal}
#modal label.cover711:has(:checked){border-color:var(--p);background:var(--soft)}
.cover711 span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;overflow-wrap:anywhere;font-size:13px;line-height:1.4}
.cover711 img{width:60px;height:60px;object-fit:cover;border-radius:8px}
.cover711 input{width:17px;height:17px;flex:none;accent-color:var(--p)}
#modal #empty{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:14px;line-height:1.55;max-width:620px;margin:auto;padding:18px}
#modal #empty a{color:var(--tint);font-weight:600;text-decoration:underline}
@media(max-height:530px){#modal .picker711{max-height:95dvh;gap:7px;padding:10px}.picker711 p{display:none}#scan711{padding:4px 8px}}

      </style><dialog id="modal" aria-labelledby="heading">
      <aside id="rail">
        <div class="brand"><span class="expandedOnly">${panelIcon('logo')}</span><h2 id="heading">${L('Галерея','Gallery')}</h2><button id="collapse" class="square"></button></div>
        <div id="railBody">
          <div class="section">${L('Тип файла','Media type')}</div>
          <div id="tabs"></div>
          <hr>
          <button id="pickedOnly"></button>
          <button id="trash"></button><button id="restore" hidden></button>
          <div class="section">${L('Инструменты','Tools')}</div>
          <button id="mass" aria-controls="massActions"></button>
          <div id="massActions">
            <button id="all"></button><button id="none"></button><button id="invert"></button>
          </div>
          <button id="bulk" aria-controls="ranges"></button>
          <button id="measure"></button><button id="undo"></button>
          <hr><button id="center7"></button><button id="diagGallery"></button><button id="settingsGallery"></button>
        </div>
      </aside>
      <section id="workspace">
      <header>
        <div class="titleRow"><strong id="listTitle"></strong><span id="site"></span></div>
        <span id="found"></span>
        <div id="viewOptions">
          <button id="gridView" class="square"></button><button id="mosaicView" class="square"></button>
          <input type="range" min="128" max="312" step="8" value="200" id="thumbScale">
          <button id="labels" class="square"></button>
        </div>
        <div class="actions">
          <select id="sort" aria-label="${L('Сортировка','Sort')}">${[L('По порядку','Page order'),L('Сначала новые','Newest first'),L('По разрешению ↓','Resolution ↓'),L('По размеру ↓','Size ↓'),L('По длительности ↓','Duration ↓')].map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}</select>
          <button id="filter" aria-controls="advanced"></button>
          <button id="close" class="square"></button>
        </div>
      </header>
      <span class="muted" id="note" role="status"></span>
      <div id="tools">
        <div id="advanced" class="line" hidden>${fields.map((id,i)=>'<label>'+[L('Ширина от','Min width'),L('Высота от','Min height'),L('МБ от','Min MB'),L('МБ до','Max MB'),L('Сек. от','Min sec'),L('Сек. до','Max sec')][i]+' <input id="'+id+'" type="number" step="any" min="0" placeholder="—"></label>').join('')}
        <label><input id="unknown" type="checkbox">${L('Включать неизвестные','Include unknown')}</label>
        <label><input id="selected" type="checkbox">${L('Только выбранные','Selected only')}</label>
        <label><input id="similar" type="checkbox">${L('Только похожие','Similar only')}</label>
        <label><input id="prior" type="checkbox">Из истории</label><label><input id="short" type="checkbox">Ролики до 30 с</label><select id="profile7" aria-label="Профили"></select><button hidden id="pix7">Страницы Pixiv и Ugoira</button><button id="save">${L("Сохранить профиль","Save profile")}</button><button id="reset">${L("Сброс","Reset")}</button><button id="removeProfile">${L('Удалить профиль','Remove profile')}</button><button id="dedup">${L('Оставить лучшие','Keep best')}</button>
        <small>${L('Проверка запрашивает до 60 файлов текущей страницы, включая превью. Для поиска похожих проверьте фото.','Inspect requests up to 60 files on this page, including previews. Inspect images to find similar ones.')}</small></div>

        <div id="ranges" class="line" hidden><label>С <input type="number" min="1" id="fromN" value="1"></label><label>По <input type="number" min="1" id="toN" placeholder="Все"></label><label>Шаг <input type="number" min="1" id="stepN" value="1"></label>
        <label><input id="byPost" type="checkbox">Целые публикации</label><select id="operation"><option value="only">Только эти</option><option value="add">Добавить</option><option value="off">Снять</option></select><button id="applyRange">Применить</button></div>
      </div>
      <div id="source72" hidden></div>
      <div id="scan711" hidden></div>
      <div id="grid"></div><div id="box" hidden></div>
      <div class="line" id="manager" hidden><progress id="progress"></progress><span id="status"></span><button id="tasks">Подробно</button><button class="push" id="pause"></button><button id="cancel">${L('Отменить','Cancel')}</button><button id="retry">${L('Повторить ошибки','Retry failed')}</button></div>
      <footer><div class="stats">${panelIcon("check")}<strong id="count"></strong><small id="sum"></small></div><div class="line push" id="pages"><button id="prev">‹</button><span id="page"></span><button id="next">›</button></div>
      <div class="line push"><button id="zip">ZIP</button><button class="primary" id="files">${L('Скачать выбранное','Download selected')}</button></div></footer>
      </section>
      <div id="viewer" hidden tabindex="-1" role="region">
        <div id="vTop">
          <button id="back"></button><span id="position" aria-live="polite"></span>
          <div id="vSwitch"><button id="vStripToggle"></button><button id="vInfoToggle"></button></div>
          <div id="vPickSlot"></div><button id="vClose"></button>
        </div>
        <div id="vBody">
          <div id="vMain">
            <div id="vStage">
              <div id="screen"></div>
              <button id="left"></button><button id="right"></button><button id="vCenter"></button>
              <span id="vNotice" role="status"></span>
            </div>
            <div id="vBar">
              <div id="vSummary"><b></b><small></small></div>
              <div id="vCount"></div>
              <div id="vPlayback">
                <button id="vPlay"></button><span id="vElapsed"></span>
                <input id="vSeek" type="range" min="0" max="1" step="0.05" value="0">
                <span id="vDuration"></span><button id="vSound"></button>
                <input id="vVolume" type="range" min="0" max="1" step="0.05" value="1">
                <button id="vSpeed"></button><button id="vRepeat"></button>
              </div>
              <button id="vGif"></button>
              <div id="vZoom"><button id="vMinus"></button><button id="vActual"></button><button id="vPlus"></button><button id="vFit"></button></div>
              <button id="vFull"></button><div id="vSaveSlot"></div>
            </div>
            <div id="vStrip"></div>
          </div>
          <div id="vInfo">
            <div id="vFields"><strong id="vTitle"></strong><b id="vName"></b><div id="vRows"></div><div id="vQuality"></div></div>
            <div id="vActions"><button id="pick"></button><button id="vSave" class="primary"></button></div>
          </div>
        </div>
      </div>
      </dialog><dialog id="prefs" aria-label="Настройки и загрузки">
<aside id="nav6">
  <div class="brand6"><span>${panelIcon('logo')}</span><b>Art Saver</b><button id="fold6"></button></div>
  <div id="links6">
    <button id="downloads6"></button><button id="historyTab6"></button>
    <div class="section6">Настройки</div>
    <button id="qualityTab6"></button><button id="foldersTab6"></button><button id="similarTab6"></button>
    <button id="rulesTab6"></button><button id="uiTab6"></button>
  </div>
  <button id="preview6" hidden><span class="row6"><b id="miniStatus6"></b><b id="miniPct6"></b></span><span class="meter6"><i></i></span><small id="miniCount6"></small></button>
</aside>
<div id="work6">
  <header><h2 id="title6"></h2><span id="domain6"></span><button id="diagSettings"></button><button id="full6"></button><button id="close6"></button></header>
  <div id="inside6">
    <section id="tasks6" hidden>
      <div id="blank6" class="empty6" hidden>${panelIcon('down')}<b>Загрузок пока нет</b><small>Запустите скачивание с панели или из галереи.</small></div>
      <div id="batch6">
        <div class="overview6">
          <div id="ring6" role="progressbar" aria-label="Обработано" aria-valuemin="0" aria-valuemax="100"><b></b></div>
          <div class="figures6"><b id="summary6"></b><div id="totals6"></div><div id="estimate6"></div></div>
          <div class="buttons6"><button id="pause6"></button><button id="cancel6"></button><button class="primary" id="retry6"></button></div>
        </div>
        <div id="filters6"></div>
        <div id="log6"></div>
        <div class="paging6"><button id="prevLog6">‹</button><span id="pageLog6"></span><button id="nextLog6">›</button></div>
      </div>
    </section>
    <section id="history6" hidden>
      <div class="searchBar6"><input id="search6" type="search" placeholder="Поиск по имени файла" aria-label="Поиск по имени файла"><span id="found6"></span></div>
      <div id="saved6"></div>
      <div class="paging6"><button id="prevHist6">‹</button><span id="pageHist6"></span><button id="nextHist6">›</button></div>
    </section>
    <div id="form6">
<section hidden><div class="opts6">
<label>Качество<select id="p_quality"><option value="best">Лучшее доступное</option><option value="strict">Только явный оригинал</option><option value="economy">Экономное</option><option value="manual">Ручной выбор</option></select></label>
<label>Видео до<select id="p_maxHeight"><option value="0">Максимум</option><option value="2160">2160p</option><option value="1440">1440p</option><option value="1080">1080p</option><option value="720">720p</option><option value="480">480p</option><option value="360">360p</option></select></label>
<label>Параллельных файлов<input id="p_workers" type="number" min="1" max="4"></label>
<label>Часть ZIP, МиБ<input id="p_partMB" type="number" min="10" max="750"></label>
<label><input type="checkbox" id="p_hover">Видео при наведении без звука</label>
</div><small>Варианты зависят от источников на странице. Ручной выбор доступен на карточках с вариантами. Для Telegram действуют собственные правила загрузки.</small></section>
<section hidden><div class="opts6">
<label>Готовая структура<select id="layout7"><option value="">Своя</option><option value="{site}/{folder}">Сайт / публикация</option><option value="{site}/{author}/{folder}">Сайт / автор / публикация</option><option value="{site}/{folder}/{type}">Сайт / папка / тип</option><option value="{date}/{site}/{type}">Дата / сайт / тип</option></select></label><small id="path7"></small><label>Путь в ArtSaver<input id="p_layout"></label><label>Имя без расширения<input id="p_naming"></label>
<label><input id="p_sidecar" type="checkbox">Сводка партии в JSON</label></div>
<small>{site} · {folder} · {author} · {type} · {date} · {name} · {index} · {id}<br>Пример пути — {site}/{author}/{type}/{date}. Для ZIP путь применяется внутри архива.</small></section>
<section hidden><div class="opts6">
<label>Допуск от 1 до 15<input id="p_similarity" type="number" min="1" max="15"></label>
<label><input id="p_mirror" type="checkbox">Зеркальные копии</label>
<label><input id="p_crop" type="checkbox">Небольшая обрезка</label>
<label><input id="p_visualHistory" type="checkbox">Сравнивать с историей</label></div>
<small>Поиск после проверки файлов. До 300 сохранённых отпечатков фото на сайт. Чем выше допуск, тем больше совпадений.</small></section>
<section hidden><div class="opts6">
<label><input type="checkbox" id="p_clean">Пропускать рекламу и значки</label><label>Мин. сторона, пикс.<input type="number" min="0" max="8000" id="p_minSide"></label>
<label>Искать внутри CSS<input id="p_include" placeholder="article, .gallery"></label><label>Исключать CSS<input id="p_exclude" placeholder=".avatar, .ad"></label>
<button id="include7">Выбрать похожие</button><button id="rule6">Исключить похожие</button><button id="sample7">Проверить правила</button></div>
<small id="stats6"></small><br><small>Правила применяются к найденным карточкам. Ранее собранные файлы с других страниц могут остаться в очереди.</small></section>
<section hidden><div class="opts6">
<label>Тема галереи<select id="p_theme"><option value="dark">Тёмная</option><option value="light">Светлая</option><option value="auto">Системная</option></select></label>
<label><input id="p_hide" type="checkbox">Скрыть галочки на сайте</label>
<label><input type="checkbox" id="p_notifySuccess">${L('Уведомления об успехе','Success notifications')}</label>
<label><input type="checkbox" id="p_notifyThumbs">${L('Миниатюры в уведомлениях','Notification thumbnails')}</label>
<button id="hubSettings7">Центр управления</button><button id="snapshotBtn7">Снимок страницы</button><label>Alt + четыре клавиши<input maxlength="4" id="p_keys"></label><label>Стоп без новых файлов, с<input type="number" id="p_idle" min="0" max="300"></label>
</div><small>По порядку — галерея, прокрутка, загрузка, выбор. Ноль отключает таймер. Кнопка «−» сворачивает панель.</small></section>
    </div>
  </div>
  <div id="notice6" role="status"></div>
  <footer>
    <div id="settingsActions6"><input type="file" id="input6" accept=".json" hidden><button id="import6"></button><button id="export6"></button><button class="primary" id="save6"></button></div>
    <div id="queueActions6" hidden><label><input type="checkbox" id="thumbs6">Миниатюры</label><small>Пауза после текущих файлов</small><button id="more6"></button></div>
    <small id="historyHint6" hidden>Сохранённые файлы этого сайта. Новые записи зависят от настройки «Без повторов».</small>
  </footer>
</div>
</dialog>
`;
      bindBulk();bindPrefs();bindLayout();style6();
      $('site').textContent = location.hostname;
      $('zip').hidden = isTelegram;
      $('measure').title=L('Запросить параметры и сравнить фото на текущей странице','Request metadata and compare photos on this page');
      $('reset').title=L('Сбросить фильтры','Clear filters');
      $('modal').oncancel=e=>{
        e.preventDefault();
        if(viewer)viewerUI.escape();
        else if(railOpen){railOpen=false;appearance();}
        else close();
      };
      $('modal').onkeydown = e => {
        e.stopPropagation();
        if(e.ctrlKey&&e.code==='KeyZ'&&!e.target.matches('input,select')){e.preventDefault();undoSelection();return;}
        if(viewer)viewerUI.key(e);
      };
      $('close').onclick = close;
      $('filter').onclick=()=>{
        $('advanced').hidden=!$('advanced').hidden;
        $('filter').setAttribute('aria-expanded',String(!$('advanced').hidden));
        $('tools').scrollTop=0;
      };
      $('sort').onchange = resetPage;
      $('advanced').oninput=e=>{if(e.target!==$('selected'))resetPage();};
      $('save').onclick = async () => {
        const profile = {mode,sort:$('sort').value,unknown:$('unknown').checked,zip:zipAutoCheckbox.checked,limit:zipThresholdInput.value,fallback:fallbackCheckbox.checked};
        for(const f of fields) profile[f]=$(f).value;
        try{await chrome.storage.local.set({[profileKey]:profile});note(L('Профиль сохранён','Profile saved'));}
        catch{note(L('Ошибка сохранения','Save failed'));}
      };
      $('reset').onclick=()=>{applyProfile({});resetPage();note(L('Фильтры сброшены','Filters cleared'));};
      $('removeProfile').onclick = async () => {
        try{await chrome.storage.local.remove(profileKey); applyProfile(defaults);$('advanced').hidden=true;resetPage(); note(L('Профиль удалён','Profile removed'));}
        catch{note(L('Ошибка сброса','Reset failed'));}
      };
      $('prev').onclick = () => {page--;render(true);};
      $('next').onclick = () => {page++;render(true);};
      $('all').onclick=()=>choose(visible, true);
      $('none').onclick=()=>choose(visible, false);
      $('invert').onclick=()=>choose(visible);
      $('dedup').onclick = best;
      const compare=make('button','',L('Сравнить','Compare'));
      compare.id='compare71';compare.onclick=compare71;$('dedup').after(compare);
      $('measure').onclick = inspect;
      $('files').onclick=()=>send(visible,false);
      $('zip').onclick=()=>send(visible,true);
      $('retry').onclick=()=>send(rows.filter(r=>job.failed.has(r.key)),job.zip);
      $('pause').onclick=()=>control(job.paused?'resume':'pause');
      $('cancel').onclick=()=>control('cancel');
      viewerUI.bind();
      wireDrag();wire7();
    }
    let noteTimer;
    function note(text){
      if(text&&/^(Ошибка|Не удалось|Save failed|Reset failed|Управление недоступно|Controls unavailable)/.test(text))feedback.notify('error',text);
      else if(text&&/^(Профиль сохранён|Profile saved|Профиль удалён|Profile removed)/.test(text))feedback.notify('ok',text);
      $('note').textContent=text;clearTimeout(noteTimer);noteTimer=setTimeout(()=>{$('note').textContent='';},5500);}
    function applyProfile(p){
      mode=kinds.includes(p.mode)?p.mode:'all';
      $('sort').value=p.sort||'0';
      fields.forEach(f=>$(f).value=p[f]||'');
      $('unknown').checked=!!p.unknown;
      $('short').checked=$('prior').checked=$('similar').checked=$('selected').checked=false;
      $('advanced').hidden=!fields.some(f=>$(f).value);
      if ('zip' in p) zipAutoCheckbox.checked=p.zip;
      if ('limit' in p) zipThresholdInput.value=p.limit;
      if ('fallback' in p) fallbackCheckbox.checked=p.fallback;
    }
    function collect(){
      const pool = new Map(state.readyToDownload);
      const add=(k,item)=>{
        if(k && !blocked.has(k) && item?.url && !pool.has(k) && !state.downloadedHistory.has(k) && !job?.saved.has(k)&&!state.clearedNewKeys.has(k)) pool.set(k,item);
      };
      temporarilyOff.forEach((v,k)=>add(k,v));
      document.querySelectorAll('.art-saver-card-toggle').forEach(b=>add(b.dataset.key,b._uasItem));
      const order=new Map(rows.map((r,i)=>[r.key,i]));
      rows=Array.from(pool,([key,item])=>{
        const thumb=url(item.previewUrl),src=item.daEndpoint?thumb:url(item.url),kind=mediaType(item);
        const stream=Art71.stream(item.url)||isBluesky&&/^https:\/\/video\.bsky\.app\/[^?#]+\.m3u8(?:[?#]|$)/i.test(item.url);
        let m=details.get(key);
        if(!m || m.src!==src){
          const res=String(item.metadata?.resolution||'').match(/(\d{2,5})\s*[x×]\s*(\d{2,5})/i);
          details.set(key,m=res?{src,w:+res[1],h:+res[2]}:{src});
        }
        const bytes=Number(item.metadata?.bytes||item.fileSize);
        if(!m.bytes&&Number.isFinite(bytes)&&bytes>0)m.bytes=bytes;
        return {key,item,kind,src,thumb,m,stream};
      }).sort((a,b)=>(order.get(a.key)??Infinity)-(order.get(b.key)??Infinity));
      if(isMomon)rows.sort((a,b)=>parseInt(a.item.fileName,10)-parseInt(b.item.fileName,10));
      for(const k of details.keys()) if(!pool.has(k)) details.delete(k);
    }
    function resetPage(){page=0;anchor=null;render(true);}
    function choose(list,value){changeSet(list,r=>value??!picked(r));}
    const area=r=>(r.m.w*r.m.h)||0;
    function qualityLabel(r){
      if(r.item.coverOnly)return L('Обложка · для видео откройте публикацию','Cover · open the post for video');
      const m=r.m;
      const preview=!r.src||/^https?:\/\/(?:b?th\.wallhaven\.cc|s\d+\.zerochan\.net)\//i.test(r.src)||/\/(?:thumbnails?|thumbs?|preview|sample|small|list|tiny)\//i.test(r.src)||/^(?:preview|t)\./.test(new URL(r.src).hostname);
      if(r.stream&&/\.mpd(?:[?#]|$)/i.test(r.src))return r.m.unavailable?'DASH ×':'DASH';
      const label=r.stream?(r.m.unavailable?'HLS ×':'HLS'):preview?L('Превью','Preview'):mediaContext.get(r.key)?.confirmed?L('Оригинал','Original'):m.w>=1600?'HQ':L('Файл','File');
      return label;
    }
    function caption(r){
      const m=r.m,label=qualityLabel(r);
      return [label, m.w?m.w+'×'+m.h:'',m.bytes?size(m.bytes):'',m.sec!=null?(m.sec<10?Number(m.sec.toFixed(2))+L(' с',' s'):duration(m.sec)):'',m.group?'≈ '+m.group:'',m.prior?(area(r)>m.prior?'↑ лучше':'История'):'',m.fps?m.fps+' fps':'',m.sound,m.animation].filter(Boolean).join(' · ');
    }
    function updateTile(r,node){
      node.classList.toggle('chosen',picked(r));
      node.setAttribute('aria-checked',String(picked(r)));
      setPanelText(node.querySelector('.tick'),picked(r)?'✓':'');
      updateDetails(r,node);
    }
    function telegramPreview(r){
      if(!isTelegram||!r.item.lazyAlbum)return null;
      const source=window.__UAS_TELEGRAM_BRIDGE__?.getItemByKey?.(r.key)?.element;
      const thumbnail=source?.matches?.('canvas.thumbnail')?source:source?.querySelector?.('canvas.thumbnail');
      if(!thumbnail?.isConnected||!thumbnail.width||!thumbnail.height)return null;
      const copy=make('canvas');
      const scale=Math.min(1,360/Math.max(thumbnail.width,thumbnail.height));
      copy.width=Math.max(1,Math.round(scale*thumbnail.width));copy.height=Math.max(1,Math.round(scale*thumbnail.height));
      try{copy.getContext('2d').drawImage(thumbnail,0,0,copy.width,copy.height);}catch{return null;}
      copy.style.cssText='width:100%;height:100%;object-fit:contain;position:absolute;pointer-events:none';
      return copy;
    }
    function cropSprite(r,img){
      const sprite=r.item.sprite;
      if(!sprite||!isEHentai||!img.naturalWidth)return;
      const {x,y,w,h}=sprite;
      if(!(w>0&&h>0&&w<=1024&&h<=1024&&x>=0&&y>=0&&x+w<=img.naturalWidth&&y+h<=img.naturalHeight))return;
      const canvas=make('canvas');
      canvas.width=w;canvas.height=h;
      canvas.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);
      canvas.style.cssText='max-width:100%;max-height:100%;position:absolute;object-fit:contain;pointer-events:none';
      img.replaceWith(canvas);
    }
    function releaseTile(el){
      el.onmouseleave?.();
      for(const media of el.querySelectorAll('video,audio')){
        media.onloadedmetadata=media.onplaying=null;
        media.pause();media.removeAttribute('src');media.load();
      }
      for(const img of el.querySelectorAll('img')){
        preview71.unobserve(img);img.onload=img.onerror=null;img.removeAttribute('src');
      }
    }
    function clearTiles(){
      for(const el of $('grid').children)if(el.row)releaseTile(el);
      $('grid').replaceChildren();
    }
    function tile(r,index){
      const el=make('div','tile');
      el.tabIndex=0;el.setAttribute('role','checkbox');el.row=r;
      el.variantKey=[index,r.kind,!!r.thumb7,prefs.hover,prefs.quality,uasLanguage].join('|');
      const frame=make('div','frame'), meta=make('div','meta');
      const zoom=make('button','zoom');
      decorate(zoom,'expand',L('Открыть','Open'),true);
      zoom.title=L('Открыть','Open');zoom.onclick=()=>showViewer(r);
      const motion=['videos','audio'].includes(r.kind);
      const sample=r.thumb7||r.thumb||r.src;
      const placeholder=make('span','muted',motion?(r.kind==='audio'?'♫':'▶'):L('Нет превью','No preview'));
      frame.append(placeholder);
      const canvas=telegramPreview(r);
      if(canvas){placeholder.hidden=true;frame.append(canvas);}
      if(sample && (!motion || (sample!==r.src && !/\.(mp4|webm|mov)(\?|$)/i.test(sample)))){
        const img=make('img');img.loading='lazy';img.decoding='async';img.fetchPriority='low';img.draggable=false;img.alt='';
        img.onload=()=>{
          placeholder.hidden=true;cropSprite(r,img);
          if(config7.still&&r.kind==='gifs'&&img.isConnected){
            const canvas=make('canvas'),scale=Math.min(1,500/Math.max(img.naturalWidth,img.naturalHeight));
            canvas.width=img.naturalWidth*scale;canvas.height=img.naturalHeight*scale;
            canvas.style.cssText='width:100%;height:100%;object-fit:contain';
            canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
            img.replaceWith(canvas);
          }
          if(!motion&&img.src===r.src&&r.m.unavailable){delete r.m.unavailable;delete r.m.http;}
          if(img.src===r.src && !motion&&!r.item.daEndpoint){r.m.w=img.naturalWidth;r.m.h=img.naturalHeight;updateTile(r,el);}
        };
        img.onerror=()=>{
          if(!motion&&r.src&&img.src!==r.src){r.m.failedThumb=sample;img.src=r.src;return;}
          img.remove();
          if(!motion){placeholder.textContent=L('Не удалось открыть','Could not load');}
        };
        const src71=(!motion&&r.m.failedThumb===sample&&r.src)?r.src:sample;
        if(visible.length>perPage){img.src71=src71;preview71.observe(img);}
        else img.src=src71;
        frame.append(img);
      }else if(r.kind==='videos'&&r.src){
        const video=make('video');video.muted=true;video.preload='none';video.src=r.src;
        el.onmouseenter=()=>{video.preload='metadata';};
        video.onloadedmetadata=()=>{readVideo(r,video);updateTile(r,el);};
        frame.append(video);
      }
      frame.append(make('span','tag',types()[kinds.indexOf(r.kind)]),make('span','tick'),zoom);
      const name=r.item.fileName||'#'+String(index+1).padStart(3,'0');
      el.dataset.name=name;
      const ext=String(r.item.fileName||r.src).split(/[?#]/)[0].match(/\.(jpg|jpeg|webp|png|avif|gif|webm|mov|mp4|mp3|m4a|ogg|apng|jxl|mkv|bmp)$/i);
      const format=ext?ext[1].toUpperCase():types()[kinds.indexOf(r.kind)];
      meta.append(make('span','format',format),make('small'),make('span','weight'));
      el.append(frame,meta);updateTile(r,el);
      const ctx=mediaContext.get(r.key);
      if(prefs.quality==='manual'&&ctx?.alternatives.length){
        const variant=make('select','variant');
        variant.add(new Option('Автовыбор',''));
        ctx.alternatives.forEach((v,i)=>variant.add(new Option((v.height||'#'+(i+1))+(v.role==='size'?'w':'p'),String(i))));
        variant.value=ctx.manual?String(ctx.alternatives.findIndex(v=>v.url===ctx.manual.url)):'';
        variant.onchange=()=>{const current=mediaContext.get(r.key);if(current)current.manual=ctx.alternatives[variant.value];};
        variant.setAttribute('aria-label',L('Качество','Quality'));
        el.append(variant);
      }
      if(prefs.hover&&r.kind==='videos'&&r.src){
        let timer,player;
        el.onmouseenter=()=>{timer=setTimeout(()=>{if(!el.isConnected)return;player=make('video');player.muted=true;player.onplaying=()=>{readVideo(r,player);updateTile(r,el);};player.playsInline=true;player.loop=true;player.src=r.src;frame.insertBefore(player,frame.querySelector('.tag'));player.play().catch(()=>{});},350);};
        el.onmouseleave=()=>{clearTimeout(timer);if(player){player.onplaying=null;player.pause();player.removeAttribute('src');player.load();player.remove();player=null;}};
      }
      el.onkeydown=e=>{
        if(e.target!==el)return;
        if(e.key==='Enter')showViewer(r);
        if(e.key===' '){e.preventDefault();toggle(r,e.shiftKey);}
      };
      return el;
    }
    function render(top=false){
      if(!isOpen())return;
      const [w,h,min,max,lo,hi]=fields.map(f=>Math.max(0,+$(f).value||0));
      const test=(n,a,b)=>!(a||b)||(n==null?$('unknown').checked:(!a||n>=a)&&(!b||n<=b));
      const filtered=rows.filter(({m,key,kind,item})=>
        (!reader72||reader72.matches(item))&&
        (!filter7.sound||!!m.sound)&&
        (!filter7.orientation||(m.w&&m.h&&(filter7.orientation==='wide'?m.w>m.h:m.h>m.w)))&&
        (!trash||state.ignoredKeys.has(key))&&(!$('prior').checked||m.prior)&&(!$('short').checked||kind==='videos'&&m.sec>0&&m.sec<=30)&&
        (!$('selected').checked||state.readyToDownload.has(key))&&(!$('similar').checked||m.group)&&
        test(m.w,w)&&test(m.h,h)&&test(m.bytes,min*1048576,max*1048576)&&test(m.sec,lo,hi));
      const tabs=kinds.map((kind,i)=>{
        const n=kind==='all'?filtered.length:filtered.filter(r=>r.kind===kind).length;
        const b=make('button',kind===mode?'active':'');
        decorate(b,['grid','picture','loop','film','audio'][i],types()[i],false,n);
        b.title=types()[i]+' ('+n+')';b.setAttribute('aria-label',b.title);
        b.setAttribute('aria-pressed',String(kind===mode));
        b.hidden=kind==='audio'&&!n&&mode!==kind;
        b.onclick=()=>{mode=kind;resetPage();};return b;
      });
      $('tabs').replaceChildren(...tabs);
      visible=filtered.filter(r=>mode==='all'||mode===r.kind);
      const rank=[null,null,area,r=>r.m.bytes||0,r=>r.m.sec||0][+$('sort').value];
      if(rank)visible.sort((a,b)=>rank(b)-rank(a));
      if($('sort').value==='1')visible.reverse();
      const last=Math.max(0,Math.ceil(visible.length/perPage)-1);
      page=Math.max(0,Math.min(last,page));
      $('prev').disabled=!page;$('next').disabled=page===last;$('pages').hidden=!last;
      $('page').textContent=(page+1)+' / '+(last+1);
      const start=page*perPage;
      const old=new Map();
      for(const el of $('grid').children)if(el.row)old.set(el.row,el);
      const nodes=visible.slice(start,start+perPage).map((r,i)=>{
        const el=old.get(r);
        if(el&&el.variantKey===[start+i,r.kind,!!r.thumb7,prefs.hover,prefs.quality,uasLanguage].join('|')){
          old.delete(r);return el;
        }
        return tile(r,start+i);
      });
      for(const el of old.values())releaseTile(el);
      if(!nodes.length){
        const empty=make('div','',rows.length?L('Совпадений нет. Снимите фильтры или включите неизвестные параметры.','No matches. Clear filters or include unknown values.'):L('На странице пока нет доступных файлов','No available files on this page'));
        empty.id='empty';
        if(!rows.length){
          empty.textContent=reader72?.empty()||catalog711.empty();
          const path=({ 'gelbooru.com':'/index.php?page=post&s=list','safebooru.org':'/index.php?page=post&s=list',
            'rule34.us':'/index.php?r=posts/index','konachan.com':'/post','konachan.net':'/post',
            'poipiku.com':'/NewArrivalPcV.jsp?ID=-1','rule34.gg':'/?tags=&sort=rating&exclude=&page=0',
            'pixiv.net':'/ranking.php'})[hostname.replace(/^www\./,'')];
          if(path&&location.pathname==='/'&&!location.search){
            const link=make('a','',L('Перейти к публикациям','Go to posts'));
            link.href=path;link.target='_blank';link.rel='noopener noreferrer';empty.append(link);
          }
        }else if(trash)empty.textContent=L('В корзине нет подходящих файлов.','No matching items in the bin.');
        nodes.push(empty);
      }
      const grid=$('grid');
      if(grid.children.length!==nodes.length||nodes.some((n,i)=>grid.children[i]!==n))grid.replaceChildren(...nodes);
      resizeTiles();if(top)$('grid').scrollTop=0;
      const sel=$('selected').checked;
      $('pickedOnly').classList.toggle('active',sel);
      $('trash').classList.toggle('active',trash);
      $('trash').setAttribute('aria-pressed',String(trash));
      $('pickedOnly').setAttribute('aria-pressed',String(sel));
      $('listTitle').textContent=trash?L('Корзина','Bin'):sel?L('Выбранные','Selected'):mode==='all'?L('Все файлы','All files'):types()[kinds.indexOf(mode)];
      $('filter').setAttribute('aria-expanded',String(!$('advanced').hidden));
      $('found').textContent=visible.length+' / '+rows.length;
      $('filter').classList.toggle('active',!!(w||h||min||max||lo||hi||$('short').checked||$('prior').checked||$('similar').checked));
      counts();
    }
    function counts(){
      if(!isOpen())return;
      setBadge('trash',rows.filter(r=>state.ignoredKeys.has(r.key)).length);
      setBadge('pickedOnly',rows.filter(picked).length);
      $('undo').disabled=!undoStack.length;
      const selection=visible.filter(picked);
      const total=selection.reduce((s,r)=>s+(r.m.bytes||0),0);
      $('count').textContent=L('Выбрано ','Selected ')+selection.length+' / '+visible.length;
      $('sum').textContent=total? (selection.some(r=>!r.m.bytes)?'≥ ':'')+localSize(total):'';
      $('files').disabled=$('zip').disabled=busy||batchActive||!selection.length;
      $('dedup').disabled=!visible.some(r=>r.m.group);
      $('compare71').hidden=$('dedup').disabled;
      for(const n of $('grid').children)if(n.row)updateTile(n.row,n);
      if(viewer)viewerUI.selection();
      manager();
    }
    function toggle(r,range){
      const i=visible.indexOf(anchor),j=visible.indexOf(r);
      if(range&&i>=0)choose(visible.slice(Math.min(i,j),Math.max(i,j)+1),picked(anchor));
      else {anchor=r;choose([r]);}
    }
    function wireDrag(){
      const grid=$('grid'),box=$('box');
      grid.onpointerdown=e=>{
        if(e.button!==0||e.target.closest('button,select')||e.clientX>=grid.getBoundingClientRect().left+grid.clientWidth)return;
        const r=e.target.closest('.tile')?.row;
        if(e.pointerType==='touch'){return;}
        drag={x:e.clientX,y:e.clientY,r,shift:e.shiftKey};
        grid.setPointerCapture(e.pointerId);
      };
      grid.onclick=e=>{if(e.pointerType==='touch'&&!e.target.closest('button,select')){const r=e.target.closest('.tile')?.row;if(r)toggle(r,e.shiftKey);}};
      grid.onpointermove=e=>{
        if(!drag)return;
        const w=Math.abs(e.clientX-drag.x),h=Math.abs(e.clientY-drag.y);
        if(!drag.list&&w+h<6)return;
        const x=Math.min(e.clientX,drag.x),y=Math.min(e.clientY,drag.y);
        box.hidden=false;box.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
        drag.list=[];
        for(const n of grid.children){
          if(!n.row)continue;
          const b=n.getBoundingClientRect(),hit=b.bottom>y&&b.top<y+h&&b.left<x+w&&b.right>x;
          n.classList.toggle('marked',hit);if(hit)drag.list.push(n.row);
        }
      };
      grid.onlostpointercapture=grid.onpointercancel=()=>{drag=null;box.hidden=true;grid.querySelectorAll('.marked').forEach(n=>n.classList.remove('marked'));};
      grid.onpointerup=()=>{
        if(!drag)return;
        const {r,list,shift}=drag;
        grid.onpointercancel();
        if(list)choose(list,!list.every(picked));else if(r)toggle(r,shift);
      };
    }
    // The viewer keeps the current filtered order stable until the user returns to the grid.
    const viewerUI=(()=>{
      Object.assign(glyphs,{
        vStrip:'M2 5h20v14H2zM9 5v14m6-14v14',
        vInfo:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.4',
        vBack:'M20 12H4m7-7-7 7 7 7',vLeft:'M15 5l-7 7 7 7',vRight:'M9 5l7 7-7 7',
        vPlus:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7M7 10h6m-3-3v6',
        vMinus:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7M7 10h6',
        vFit:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 8h10v8H7z',
        vExit:'M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5',
        vSound:'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',
        vMuted:'M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6'
      });
      const storage='uas_viewer_613',mobile=matchMedia('(max-width:860px)');
      const settings={strip:true,info:true,volume:1,muted:false,rate:1,loop:false};
      const rates=[1,1.25,1.5,2,.5,.75];
      const prefetch=new Map();
      let compactInfo=false,edited=false,cinema=false,dirty=false,session,resize,pan,idle,saveTimer,preTimer;
      const button=(id,k,label,only=true)=>{
        const el=$(id);
        if(el.dataset.ico!==k||el.title!==label){
          decorate(el,k,label,only);el.dataset.ico=k;
        }
      };
      function pressed(id,yes){
        $(id).classList.toggle('active',yes);
        $(id).setAttribute('aria-pressed',String(yes));
      }
      function save(){
        edited=true;clearTimeout(saveTimer);
        saveTimer=setTimeout(()=>chrome.storage.local.set({[storage]:settings}).catch(()=>{}),100);
      }
      function load(data){
        const cfg=data?.[storage];
        if(!cfg||edited)return;
        for(const k of ['strip','info','muted','loop'])if(typeof cfg[k]==='boolean')settings[k]=cfg[k];
        if(rates.includes(cfg.rate))settings.rate=cfg.rate;
        if(Number.isFinite(cfg.volume)&&cfg.volume>=0&&cfg.volume<=1)settings.volume=cfg.volume;
        if(viewer){layoutViewer();applySound();}
      }
      function awake(){
        clearTimeout(idle);$('viewer').classList.remove('idle');
        if(cinema)idle=setTimeout(()=>{
          if(!cinema||!viewer||pan||$('vBar').matches(':hover')||$('vTop').matches(':hover'))return;
          $('viewer').classList.add('idle');
        },2600);
      }
      function setCinema(value){
        cinema=value;
        $('modal').classList.toggle('vWide',value);
        $('viewer').classList.toggle('cinema',value);
        button('vFull',value?'vExit':'expand',value?L('Выйти из полноэкранного режима','Exit fullscreen')+' (F)':L('На весь экран','Fullscreen')+' (F)');
        if(viewer)layoutViewer();
        awake();
      }
      function full(){
        if(cinema){
          if(root.fullscreenElement===$('viewer'))document.exitFullscreen().catch(()=>{});
          setCinema(false);
        }else{
          setCinema(true);
          // Keep the in-tab theatre layout when fullscreen is unavailable.
          try{$('viewer').requestFullscreen?.().catch(()=>{});}catch{}
        }
      }
      function toggleLayout(key){
        if(cinema)return;
        if(key==='info'&&mobile.matches)compactInfo=!compactInfo;
        else{settings[key]=!settings[key];save();}
        layoutViewer();
      }
      function layoutViewer(){
        const info=!cinema&&(mobile.matches?compactInfo:settings.info),strip=!cinema&&settings.strip;
        $('vInfo').hidden=!info;$('vStrip').hidden=!strip;
        pressed('vInfoToggle',info);pressed('vStripToggle',strip);
        for(const [id,slot] of [['pick','vPickSlot'],['vSave','vSaveSlot']]){
          const target=$(info&&!mobile.matches?'vActions':slot);
          if($(id).parentNode!==target)target.append($(id));
        }
        if(strip)filmstrip();
        else $('vStrip').replaceChildren();
        selection();
        positionImage();
      }
      function label(r){
        return name6(r.item.fileName||r.src,L('Файл ','File ')+(visible.indexOf(r)+1));
      }
      function metadata(){
        if(!session)return;
        const {row:r,preview,notice,failed}=session,m=r.m;
        const format=((label(r)+' '+(r.src||'').split(/[?#]/)[0]).match(/\.(jpg|jpeg|png|gif|webp|mp4|webm|mov|ogv|mp3|wav|m4a|m4v|avif|bmp|mkv|apng|jxl|ogg)(?= |$)/i)?.[1]||r.item.animation||types()[kinds.indexOf(r.kind)]).toUpperCase();
        const resolution=m.w&&m.h?m.w+' × '+m.h:'';
        const bytes=m.bytes?localSize(m.bytes):'';
        const fps=m.fps?'≈ '+m.fps+L(' кадр/с',' fps'):'';
        $('vName').textContent=label(r);
        $('vSummary').firstChild.textContent=label(r);
        $('vSummary').lastChild.replaceChildren(...[resolution,bytes,fps].filter(Boolean).map(s=>make('span','',s)));
        const fields=[
          [L('Формат','Format'),r.stream?'HLS':format],
          [L('Разрешение','Resolution'),resolution],
          [L('Размер','Size'),bytes],
          [L('Длительность','Duration'),m.sec!=null?duration(m.sec):''],
          [L('Частота','Frame rate'),fps],
          [L('Источник','Source'),location.hostname.replace(/^www\./,'')]
        ];
        $('vRows').replaceChildren(...fields.filter(x=>x[1]).map(([k,v])=>{
          const row=make('div');row.append(make('span','',k),make('b','',v));return row;
        }));
        const quality=failed?L('Просмотр недоступен','Preview unavailable'):preview?L('Превью','Preview'):qualityLabel(r);
        const original=quality===L('Оригинал','Original');
        const q=$('vQuality');q.classList.toggle('original',original);
        q.innerHTML=glyph(original?'check':'vInfo');q.append(quality===L('Файл','File')?L('Оригинал не подтверждён','Original not verified'):quality);
        $('vNotice').textContent=notice||'';
      }
      function selection(){
        if(!viewer)return;
        const selected=picked(viewer),key=viewer.key;
        const done=job?.saved.has(key)||state.downloadedHistory.has(key);
        const running=state.inProgressKeys.has(key),locked=blocked.has(key);
        button('pick',selected?'check':'empty',selected?L('Выбрано','Selected'):L('Выбрать','Select'),false);
        pressed('pick',selected);
        $('pick').disabled=running||locked||(!selected&&!!done&&historyCheckbox.checked);
        const retry=job?.failed.has(key);
        const saved=done&&historyCheckbox.checked;
        button('vSave',saved?'check':'down',running?L('Загрузка…','Downloading…'):saved?L('Скачано','Saved'):retry?L('Повторить','Retry'):L('Скачать','Download'),false);
        $('vSave').disabled=!!(saved||running||locked||busy||batchActive);
        $('vCount').innerHTML=glyph('check');
        $('vCount').append($('count').textContent);
        for(const el of $('vStrip').children)el.classList.toggle('marked613',picked(el.row));
      }
      async function download(){
        if(!viewer||$('vSave').disabled)return;
        const r=viewer;
        busy=true;selection();
        try{await startRegular([[r.key,state.readyToDownload.get(r.key)||r.item]],true);}
        catch{if(viewer===r)$('vNotice').textContent=L('Не удалось начать загрузку','Could not start download');}
        finally{busy=false;counts();}
      }
      function filmstrip(){
        const i=visible.indexOf(viewer),start=Math.max(0,Math.min(i-8,visible.length-17));
        const strip=$('vStrip'),nodes=[];
        const old=new Map([...strip.children].map(el=>[el.row,el]));
        for(const r of visible.slice(start,start+17)){
          let b=old.get(r);
          if(!b){
            b=make('button');b.row=r;b.title=label(r);b.setAttribute('aria-label',b.title);
            b.onclick=()=>showViewer(r);
            const motion=['videos','audio'].includes(r.kind);
            b.innerHTML=glyph(motion?r.kind==='videos'?'film':'audio':'picture');
            const canvas=telegramPreview(r),src=r.thumb||(!motion&&r.kind!=='gifs'?r.src:'');
            if(canvas)b.append(canvas);
            else if(src&&(!motion||src!==r.src&&!/\.(mp4|webm|mov)([?#]|$)/i.test(src))){
              const img=make('img');img.alt='';img.loading='lazy';img.draggable=false;
              img.onload=()=>cropSprite(r,img);img.onerror=()=>img.remove();img.src=src;b.append(img);
            }
          }
          b.setAttribute('aria-current',String(r===viewer));
          const tag=r.kind==='videos'?'▶'+(r.m.sec?' '+duration(r.m.sec):''):r.kind==='gifs'?r.item.animation||'GIF':'';
          if(tag){const t=b.querySelector('i')||make('i');t.textContent=tag;b.append(t);}
          nodes.push(b);
        }
        strip.replaceChildren(...nodes);
        const current=nodes[i-start];
        if(current)strip.scrollLeft=current.offsetLeft-strip.offsetLeft+(current.offsetWidth-strip.clientWidth)/2;
      }
      function preload(){
        clearTimeout(preTimer);
        preTimer=setTimeout(()=>{
          if(!viewer||navigator.connection?.saveData)return;
          const i=visible.indexOf(viewer);
          const urls=[visible[i-1],visible[i+1]].filter(r=>r?.kind==='photos'&&r.src&&!r.item.sprite&&!(r.m.bytes>12*1048576)).map(r=>r.src);
          for(const [src,img] of prefetch)if(!urls.includes(src)){img.removeAttribute('src');prefetch.delete(src);}
          for(const src of urls)if(!prefetch.has(src)){
            const img=new Image();img.fetchPriority='low';img.decoding='async';img.src=src;prefetch.set(src,img);
          }
        },240);
      }
      function positionImage(){
        const s=session;
        const {clientWidth:w,clientHeight:h}=$('screen');
        if(s?.player?.videoWidth){
          const el=s.player,ratio=Math.min(w/el.videoWidth,h/el.videoHeight);
          el.style.width=el.videoWidth*ratio+'px';el.style.height=el.videoHeight*ratio+'px';
        }
        if(!s?.image)return;
        if(!w||!h)return;
        s.fit=Math.min(w/s.w,h/s.h);
        if(s.auto)s.scale=s.fit;
        const width=s.w*s.scale,height=s.h*s.scale;
        const clamp=(n,d)=>Math.sign(n)*Math.min(Math.abs(n),Math.max(0,d/2));
        s.x=clamp(s.x,width-w);s.y=clamp(s.y,height-h);
        Object.assign(s.image.style,{width:width+'px',height:height+'px',left:((w-width)/2+s.x)+'px',top:((h-height)/2+s.y)+'px'});
        $('screen').style.cursor=pan?'grabbing':s.scale>s.fit?'grab':'zoom-in';
        $('vActual').textContent=Number((s.scale*100).toFixed(s.scale<.1?1:0))+'%';
        $('vMinus').disabled=s.scale<=Math.min(.1,s.fit);
        $('vPlus').disabled=s.scale>=Math.max(12,s.fit*2);
      }
      function zoom(scale,e){
        const s=session;
        if(!s?.image)return;
        const rect=$('screen').getBoundingClientRect();
        const x=e?e.clientX-rect.left-rect.width/2:0,y=e?e.clientY-rect.top-rect.height/2:0;
        s.auto=!scale;
        const next=s.auto?s.fit:Math.max(Math.min(.1,s.fit),Math.min(Math.max(12,s.fit*2),scale));
        s.x=x+(s.x-x)*next/s.scale;s.y=y+(s.y-y)*next/s.scale;
        s.scale=next;positionImage();
      }
      function range(el,value,max=1){
        el.max=max;el.value=value;
        el.style.setProperty('--value',(100*value/max)+'%');
      }
      function timeline(){
        const el=session?.player;
        if(!el)return;
        const max=Number.isFinite(el.duration)&&el.duration>0?el.duration:0;
        const canSeek=!!max&&el.seekable.length>0&&el.seekable.end(el.seekable.length-1)>el.seekable.start(0);
        $('vSeek').disabled=!canSeek;
        $('vSeek').title=canSeek?L('Перемотка','Seek'):L('Перемотка недоступна','Seeking unavailable');
        range($('vSeek'),el.currentTime||0,max||1);
        $('vElapsed').textContent=duration(el.currentTime||0);
        $('vDuration').textContent=max?duration(max):'—';
        $('vSeek').setAttribute('aria-valuetext',$('vElapsed').textContent);
      }
      function applySound(){
        const el=session?.player;
        if(!el)return;
        el.volume=settings.volume;el.muted=settings.muted;
        el.loop=settings.loop;el.playbackRate=settings.rate;
        const silent=el.muted||!el.volume;
        button('vSound',silent?'vMuted':'vSound',silent?L('Включить звук','Unmute'):L('Выключить звук','Mute'));
        range($('vVolume'),el.muted?0:el.volume);
        $('vSpeed').textContent=el.playbackRate+'×';pressed('vRepeat',el.loop);
      }
      function playing(){
        const el=session?.player;
        if(!el)return;
        $('vCenter').hidden=!el.paused||el.tagName==='AUDIO';
        button('vPlay',el.paused?'play':'pause',el.paused?L('Воспроизвести','Play'):L('Пауза','Pause'));
      }
      function play(){
        const s=session;
        if(!s)return;
        if(s.gif){
          const g=s.gif;g.paused=!g.paused;
          if(g.paused)clearTimeout(g.timer);else g.next();
          button('vGif',g.paused?'play':'pause',g.paused?L('Продолжить','Resume'):L('Пауза','Pause'),false);
        }else if(s.player){
          if(!s.player.paused)s.player.pause();
          else{
            $('vNotice').textContent='';
            s.player.play().catch(()=>{if(s===session&&s.player)$('vNotice').textContent=L('Не удалось запустить воспроизведение','Playback failed');});
          }
        }
      }
      function imageReady(s,img){
        s.image=img;s.w=img.naturalWidth||img.width;s.h=img.naturalHeight||img.height;
        img.removeAttribute('style');
        if(!s.preview){s.row.m.w=s.w;s.row.m.h=s.h;}
        $('vZoom').hidden=false;
        $('screen').replaceChildren(img);positionImage();metadata();counts();
      }
      function stopGif(s){
        if(!s.gif)return;
        clearTimeout(s.gif.timer);s.gif.decoder.close();s.gif=null;
      }
      function picture(s,src){
        const img=make('img');img.draggable=false;img.alt=label(s.row);
        img.onload=()=>{
          if(s!==session)return;
          cropSprite(s.row,img);
          imageReady(s,$('screen').firstElementChild);
        };
        img.onerror=()=>{if(s===session)fallback(s);};
        $('screen').replaceChildren(img);img.src=src;
      }
      // Decode one frame at a time. Native image playback remains available without CORS.
      async function animation(s){
        const src=s.row.src,limit=16*1024*1024;
        const native=()=>{
          if(session!==s)return;
          stopGif(s);$('vGif').hidden=true;
          s.notice=L('Анимация в браузере. Пауза недоступна.','Native animation. Pause unavailable.');
          picture(s,src);
        };
        if(!globalThis.ImageDecoder||s.row.m.bytes>limit)return native();
        let decoder;
        const timeout=setTimeout(()=>s.abort.abort(),10000);
        try{
          const response=await fetch(src,{signal:s.abort.signal});
          if(!response.ok||Number(response.headers.get('Content-Length'))>limit)throw Error();
          const reader=response.body.getReader(),chunks=[];
          let length=0;
          while(true){
            const {done,value}=await reader.read();
            if(done)break;
            if((length+=value.length)>limit)throw Error();
            chunks.push(value);
          }
          if(s!==session)return;
          const type=response.headers.get('Content-Type')?.split(';')[0]||'image/gif';
          decoder=new ImageDecoder({data:await new Blob(chunks).arrayBuffer(),type});
          await decoder.tracks.ready;
          if(s!==session){decoder.close();return;}
          const count=decoder.tracks.selectedTrack.frameCount;
          if(!(count>1))throw Error();
          const canvas=make('canvas'),ctx=canvas.getContext('2d');
          let index=0,waiting=false;
          const g=s.gif={decoder,paused:false,next:async()=>{
            if(g.paused||waiting||s!==session)return;
            waiting=true;
            try{
              const {image}=await decoder.decode({frameIndex:index});
              try{
                if(s!==session||g.paused)return;
                if(!s.image){
                  if(image.displayWidth*image.displayHeight>16000000)throw Error();
                  canvas.width=image.displayWidth;canvas.height=image.displayHeight;
                  imageReady(s,canvas);$('vGif').hidden=false;
                  button('vGif','pause',L('Пауза','Pause'),false);
                }
                ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0);
                index=(index+1)%count;
                g.timer=setTimeout(g.next,Math.max(16,(image.duration||100000)/1000));
              }finally{image.close();}
            }catch{native();}
            finally{waiting=false;}
          }};
          g.next();
        }catch{decoder?.close();s.abort.abort();native();}
        finally{clearTimeout(timeout);}
      }
      function unload(s){
        if(s.player){
          const el=s.player;s.player=null;
          el.onprogress=el.oncanplay=el.ondurationchange=el.onloadedmetadata=el.ontimeupdate=el.onpause=el.onplay=el.onplaying=el.onerror=null;
          el.pause();el.removeAttribute('src');el.load();
        }
        stopGif(s);s.abort.abort();
        const img=$('screen').querySelector('img');
        if(img){img.onload=img.onerror=null;img.removeAttribute('src');}
        $('screen').replaceChildren();$('screen').style.cursor='';
        $('vZoom').hidden=$('vGif').hidden=$('vPlayback').hidden=$('vCenter').hidden=true;
        s.image=null;pan=null;
      }
      function fallback(s){
        unload(s);
        const {thumb,src,stream}=s.row;
        if(!s.preview&&thumb&&thumb!==src&&!/\.(?:webm|mov|mp4|mp3|m4a|ogg)(?:$|[?#])/i.test(thumb)){
          s.preview=true;
          s.notice=stream?L('Постер. Для просмотра откройте плеер сайта.','Poster only. Play this stream on the site.'):L('Доступно только превью','Preview only');
          metadata();picture(s,thumb);
        }else{
          s.failed=true;
          s.notice=stream?L('Для просмотра откройте плеер сайта.','Play this stream on the site.'):L('Просмотр недоступен. Откройте файл на сайте.','Preview unavailable. Open the file on the site.');
          metadata();
        }
      }
      function openMedia(s){
        const r=s.row,canvas=telegramPreview(r);
        if(canvas){
          s.preview=true;s.notice=L('Превью альбома Telegram','Telegram album preview');
          imageReady(s,canvas);return;
        }
        if(!r.src||r.stream){fallback(s);return;}
        if(r.kind==='gifs'){animation(s);return;}
        if(r.kind==='photos'){picture(s,r.src);return;}
        const audio=r.kind==='audio',el=s.player=make(audio?'audio':'video');
        $('vPlayback').hidden=false;
        if(audio)$('screen').innerHTML=glyph('audio');
        else if(r.thumb&&r.thumb!==r.src)el.poster=r.thumb;
        el.preload='metadata';el.playsInline=true;
        el.onloadedmetadata=()=>{
          readVideo(r,el);positionImage();metadata();timeline();counts();
          if(!$('vStrip').hidden)filmstrip();
        };
        el.onplaying=()=>{readVideo(r,el);playing();};
        el.onpause=el.onplay=playing;el.ontimeupdate=timeline;el.onprogress=el.oncanplay=el.ondurationchange=timeline;
        el.onerror=()=>fallback(s);
        $('screen').append(el);
        $('screen').style.cursor='pointer';
        applySound();playing();timeline();el.src=r.src;
      }
      function show(r){
        const i=visible.indexOf(r);
        if(i<0||blocked.has(r.key))return;
        if(session)unload(session);
        viewer=r;
        session={row:r,auto:true,x:0,y:0,scale:1,abort:new AbortController()};
        $('viewer').hidden=false;
        for(const el of $('modal').children)el.inert=el!==$('viewer');
        $('position').textContent=(i+1)+L(' из ',' of ')+visible.length;
        $('left').disabled=i<=0;$('right').disabled=i>=visible.length-1;
        $('vCount').hidden=['videos','audio'].includes(r.kind);
        $('vZoom').hidden=$('vPlayback').hidden=$('vCenter').hidden=$('vGif').hidden=true;
        metadata();layoutViewer();openMedia(session);awake();preload();
        $('viewer').focus({preventScroll:true});
      }
      function hide(){
        if(!viewer)return;
        const key=viewer.key,index=visible.indexOf(viewer);
        if(cinema)full();
        unload(session);session=null;viewer=null;compactInfo=false;
        clearTimeout(idle);clearTimeout(preTimer);
        for(const img of prefetch.values())img.removeAttribute('src');
        prefetch.clear();$('vStrip').replaceChildren();$('viewer').hidden=true;
        for(const el of $('modal').children)el.inert=false;
        const target=Math.floor(Math.max(0,index)/perPage);
        const changed=target!==page;page=target;
        if(dirty)collect();
        if(dirty||changed||$('selected').checked||trash)render();
        dirty=false;
        const tiles=[...$('grid').children];
        const node=tiles.find(t=>t.row?.key===key)||tiles[Math.min(tiles.length-1,Math.max(0,index%perPage))];
        (node?.row?node:$('close')).focus({preventScroll:true});
        node?.scrollIntoView({block:'nearest'});
      }
      function step(delta){const r=visible[visible.indexOf(viewer)+delta];if(r)show(r);}
      function escape(){
        if(cinema)full();
        else if(compactInfo){compactInfo=false;layoutViewer();}
        else hide();
      }
      function key(e){
        awake();
        if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
        if(e.target.matches('input[type=range]')&&e.key.startsWith('Arrow'))return;
        const actions={
          ArrowRight:()=>step(1),ArrowLeft:()=>step(-1),Escape:escape,Space:play,
          Enter:()=>$('pick').click(),KeyD:download,KeyF:full,
          KeyT:()=>toggleLayout('strip'),KeyI:()=>toggleLayout('info')
        };
        const action=Object.hasOwn(actions,e.code)?actions[e.code]:Object.hasOwn(actions,e.key)?actions[e.key]:null;
        if(!action)return;
        if(e.key==='Enter'&&e.target.matches('button:focus-visible'))return;
        e.preventDefault();
        if(!e.repeat||e.key.startsWith('Arrow'))action();
      }
      function bind(){
        const v=$('viewer'),screen=$('screen');
        v.setAttribute('aria-label',L('Просмотр','Viewer'));
        for(const [id,k,title,only=true] of [
          ['back','vBack',L('Галерея','Gallery'),false],['vClose','close',L('Закрыть','Close')+' (Esc)'],
          ['vStripToggle','vStrip',L('Миниатюры','Thumbnails')+' (T)'],['vInfoToggle','vInfo',L('О файле','File info')+' (I)'],
          ['left','vLeft',L('Назад','Previous')+' (←)'],['right','vRight',L('Далее','Next')+' (→)'],
          ['vMinus','vMinus',L('Уменьшить','Zoom out')],['vPlus','vPlus',L('Увеличить','Zoom in')],
          ['vFit','vFit',L('Вписать в окно','Fit to window')],['vRepeat','loop',L('Повтор','Repeat')],
          ['vFull','expand',L('На весь экран','Fullscreen')+' (F)'],['vCenter','play',L('Воспроизвести','Play')]
        ])button(id,k,title,only);
        for(const [id,title] of [['vActual',L('Исходный размер','Actual size')],['vSeek',L('Перемотка','Seek')],['vSpeed',L('Скорость','Speed')],['vVolume',L('Громкость','Volume')]])panelLabel($(id),title);
        $('vTitle').innerHTML=glyph('vInfo');$('vTitle').append(L('О файле','File info'));
        $('vStripToggle').onclick=()=>toggleLayout('strip');$('vInfoToggle').onclick=()=>toggleLayout('info');
        $('back').onclick=$('vClose').onclick=hide;
        $('pick').onclick=()=>choose([viewer]);
        $('vSave').onclick=download;
        $('left').onclick=()=>step(-1);$('right').onclick=()=>step(1);
        $('vFull').onclick=full;
        v.onfullscreenchange=()=>{if(viewer)setCinema(root.fullscreenElement===v);};
        v.onpointermove=v.onpointerdown=v.onfocusin=awake;
        v.addEventListener('click',e=>{
          if(viewer&&e.detail&&e.target.closest('button'))v.focus({preventScroll:true});
        });
        $('vStrip').onwheel=e=>{
          if(e.deltaY){e.preventDefault();$('vStrip').scrollLeft+=e.deltaY;}
        };
        $('vMinus').onclick=()=>zoom(session.scale/1.25);
        $('vPlus').onclick=()=>zoom(session.scale*1.25);
        $('vFit').onclick=()=>zoom(0);$('vActual').onclick=()=>zoom(1);
        screen.onwheel=e=>{
          if(!session?.image||!e.deltaY)return;
          e.preventDefault();e.stopPropagation();awake();
          zoom(session.scale*(e.deltaY>0 ? .8 : 1.25),e);
        };
        screen.ondblclick=e=>{if(session?.image)zoom(session.auto?1:0,e);};
        screen.onpointerdown=e=>{
          const s=session;
          if(e.button||!s?.image||s.scale<=s.fit)return;
          pan={id:e.pointerId,x:e.clientX-s.x,y:e.clientY-s.y};
          screen.setPointerCapture(e.pointerId);positionImage();
        };
        screen.onpointermove=e=>{
          if(pan&&e.pointerId===pan.id){session.x=e.clientX-pan.x;session.y=e.clientY-pan.y;positionImage();}
        };
        screen.onlostpointercapture=screen.onpointercancel=()=>{pan=null;positionImage();};
        screen.onclick=()=>{if(session?.player)play();};
        $('vPlay').onclick=$('vCenter').onclick=$('vGif').onclick=play;
        $('vSeek').oninput=e=>{if(session?.player)session.player.currentTime=+e.target.value;timeline();};
        $('vVolume').oninput=e=>{settings.volume=+e.target.value;settings.muted=false;applySound();save();};
        $('vSound').onclick=()=>{
          if(!settings.volume){settings.volume=1;settings.muted=false;}
          else settings.muted=!settings.muted;
          applySound();save();
        };
        $('vSpeed').onclick=()=>{settings.rate=rates[(rates.indexOf(settings.rate)+1)%rates.length];applySound();save();};
        $('vRepeat').onclick=()=>{settings.loop=!settings.loop;applySound();save();};
        resize?.disconnect();resize=new ResizeObserver(positionImage);resize.observe(screen);
      }
      mobile.addEventListener('change',()=>{compactInfo=false;if(viewer)layoutViewer();});
      return {selection,bind,show,hide,escape,key,metadata,load,storage,
        completed(){dirty=true;counts();},
        refresh(){if(viewer){layoutViewer();metadata();}}
      };
    })();
    function showViewer(r){viewerUI.show(r);}
    function hideViewer(){viewerUI.hide();}
    function readVideo(r,el){
      if(Number.isFinite(el.duration))r.m.sec=el.duration;
      if(el.videoWidth){r.m.w=el.videoWidth;r.m.h=el.videoHeight;}
      if(el.audioTracks?.length||el.webkitAudioDecodedByteCount>0)r.m.sound='Аудио';
      if(el.requestVideoFrameCallback&&!el.paused&&!el._fps){
        el._fps=true;
        const times=[];
        function frame(_,data){
          times.push(data.mediaTime);
          if(times.length<12){if(el.isConnected)el.requestVideoFrameCallback(frame);return;}
          const rate=Math.round((times.length-1)/(times.at(-1)-times[0]));
          if(rate>0&&rate<=240){r.m.fps=rate;if(viewer===r)viewerUI.metadata();}
        }
        el.requestVideoFrameCallback(frame);
      }
    }

    // A lower bound on pixel distance, invariant under mirroring.
    const channelSums=new WeakMap();
    function totals(p){
      let sums=channelSums.get(p);
      if(!sums){
        sums=[0,0,0,0];
        for(let i=0;i<p.length;i++)sums[i%4]+=p[i];
        channelSums.set(p,sums);
      }
      return sums;
    }
    function similar6(a,b){
      if(!a||!b||Math.abs(a.ratio/b.ratio-1)>(prefs.crop?.16:.035))return false;
      const limit=prefs.similarity*400;
      function match(left,right,mirror){
        let diff=0;
        for(let i=0;i<100;i++){
          const j=mirror?i+9-2*(i%10):i;
          for(let c=0;c<4;c++)diff+=Math.abs(left[4*i+c]-right[4*j+c]);
          if(diff>limit)return false;
        }
        return true;
      }
      const pair=(x,y)=>{
        const a=totals(x),b=totals(y);
        let bound=0;
        for(let i=0;i<4;i++)bound+=Math.abs(a[i]-b[i]);
        if(bound>limit)return false;
        return match(x,y,false)||(prefs.mirror&&match(x,y,true));
      };
      return pair(a.p,b.p)||prefs.crop&&((a.center&&pair(a.center,b.p))||(b.center&&pair(a.p,b.center)));
    }
    function groupPhotos(){
      if(config7.shared){
        const signatures=rows.filter(r=>r.kind==='photos'&&r.m.signature).slice(-200).map(r=>({ratio:r.m.signature.ratio,p:r.m.signature.p}));
        if(signatures.length)chrome.storage.local.set({['uas7_visual_'+siteKey]:signatures}).catch(()=>{});
      }
      const groups=[];
      for(const r of rows){
        delete r.m.group;delete r.m.prior;
        const a=r.m.signature;
        if(!a||r.kind!=='photos')continue;
        if(prefs.visualHistory)for(const d of past)if(similar6(a,d.signature))r.m.prior=Math.max(r.m.prior||0,d.area);
        const same=groups.find(g=>similar6(a,g[0].m.signature));
        if(same)same.push(r);else groups.push([r]);
      }
      let n=0;
      for(const g of groups)if(g.length>1){n++;for(const r of g)r.m.group=n;}
      return groupMovies7(n);
    }

    function best(){
      const winners=new Map(),skip=[];
      for(const r of visible.filter(picked).sort((a,b)=>area(b)-area(a)||(b.m.bytes||0)-(a.m.bytes||0))){
        if(!r.m.group)continue;
        if(winners.has(r.m.group))skip.push(r);else winners.set(r.m.group,r);
      }
      choose(skip,false);note(L('Снято отметок — ','Deselected ')+skip.length);
    }
    async function pixiv7(){
      const id=isPixiv&&location.pathname.match(/\/artworks\/(\d+)/)?.[1];
      if(!id)return;
      const get=async suffix=>{
        const res=await fetch('/ajax/illust/'+id+suffix,{credentials:'same-origin',signal:AbortSignal.timeout(12000)});
        if(!res.ok)throw Error();
        const result=await res.json();
        if(result.error||!location.pathname.endsWith('/'+id))throw Error();
        return result.body;
      };
      const guard=u=>/^https:\/\/i\.pximg\.net\/[^?#]+/i.test(u);
      const detail=await get('');
      if(Number(detail.illustType)===2){
        const meta=await get('/ugoira_meta'),url=meta.originalSrc||meta.src;
        if(!guard(url)||!meta.frames?.length)throw Error();
        const reply=await chrome.runtime.sendMessage({action:'ugoira7',url,id,frames:meta.frames.map(f=>({file:f.file,delay:f.delay}))});
        note(reply?.ok?'Ugoira сохранена в ZIP с длительностями кадров':'Не удалось сохранить Ugoira');return;
      }
      const pages=await get('/pages');
      let added=0;
      for(const page of pages){
        const original=page.urls?.original;if(!guard(original))continue;
        const key=getImageKey(original);
        if(!key||state.ignoredKeys.has(key)||state.inProgressKeys.has(key)||historyCheckbox.checked&&state.downloadedHistory.has(key))continue;
        const current=mediaContext.get(key)||{};
        mediaContext.set(key,{...current,confirmed:true,original,author:String(detail.userName||'').slice(0,70)});
        state.readyToDownload.set(key,{url:original,previewUrl:page.urls.small||page.urls.regular||original,metadata:{resolution:page.width+'x'+page.height}});
        added++;
      }
      persistQueue();updateUI();collect();render();note('Страниц добавлено или обновлено — '+added);
    }
    async function frames7(r,token){
      if(!r.src||r.stream||isTelegram||r.kind!=='videos'||r.m.frames||token!==revision)return;
      const v=make('video'),canvas=make('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
      v.crossOrigin='anonymous';v.preload='metadata';v.muted=true;v.playsInline=true;
      const wait=(name,fn)=>new Promise((ok,fail)=>{
        const t=setTimeout(()=>end(false),2500);
        const end=success=>{clearTimeout(t);v['on'+name]=v.onerror=null;success?ok():fail(Error())};
        v['on'+name]=()=>end(true);v.onerror=()=>end(false);fn();
      });
      try{
        await wait('loadedmetadata',()=>{v.src=r.src});
        if(!(v.duration>0&&Number.isFinite(v.duration)&&v.videoWidth>0))return;
        readVideo(r,v);const frames=[];
        for(const pos of [.2,.5,.8]){
          if(token!==revision)return;
          await wait('seeked',()=>{v.currentTime=v.duration*pos});
          canvas.width=10;canvas.height=10;ctx.drawImage(v,0,0,10,10);
          frames.push({p:ctx.getImageData(0,0,10,10).data,ratio:v.videoWidth/v.videoHeight});
          if(pos===.5&&!r.thumb7){
            canvas.width=240;canvas.height=Math.min(480,Math.max(1,Math.round(240*v.videoHeight/v.videoWidth)));
            ctx.drawImage(v,0,0,canvas.width,canvas.height);r.thumb7=canvas.toDataURL('image/jpeg',.75);
          }
        }
        r.m.frames=frames;
        if(v.audioTracks?.length||v.webkitAudioDecodedByteCount>0)r.m.sound='Аудио';
      }catch{}finally{v.removeAttribute('src');v.load();}
    }
    function groupMovies7(start){
      const groups=[];
      for(const r of rows){
        if(!r.m.frames||r.kind!=='videos')continue;
        const match=groups.find(g=>Math.abs(g[0].m.sec-r.m.sec)<.45&&r.m.frames.every((f,i)=>similar6(f,g[0].m.frames[i])));
        if(match)match.push(r);else groups.push([r]);
      }
      for(const g of groups)if(g.length>1){start++;for(const r of g)r.m.group=start}
      return start;
    }
    async function probe(r,token){
      if(r.stream){
        try{Object.assign(r.m,await chrome.runtime.sendMessage({action:'uas_stream_info',url:r.item.url,maxHeight:prefs.maxHeight}));}catch{r.m.unavailable=true;}
        return;
      }
      if(!r.src||r.m.checkedUntil>Date.now())return;
      if(r.kind==='videos'||r.kind==='audio'){
        await new Promise(resolve=>{
          const el=make(r.kind==='videos'?'video':'audio');
          const end=()=>{clearTimeout(t);el.onerror=el.onloadedmetadata=null;el.removeAttribute('src');el.load();resolve();};
          const t=setTimeout(end,7000);
          el.onloadedmetadata=()=>{readVideo(r,el);end();};el.onerror=end;
          el.preload='metadata';el.src=r.src;
        });
      }
      if(isTelegram||!r.src.startsWith('https:')||token!==revision)return;
      if(r.kind==='videos')await frames7(r,token);
      try{
        const result=await chrome.runtime.sendMessage({action:'uas_gallery_info',src:r.src,kind:r.kind});
        if(result){
          Object.assign(r.m,result);
          if(r.m.bytes&&r.m.sec>0)r.m.bitrate=Math.round(r.m.bytes*.008/r.m.sec);
          if(result.bytes||result.signature)r.m.checkedUntil=Date.now()+90000;
        }
        if(result?.w&&result.h&&mediaContext.has(r.key))Object.assign(mediaContext.get(r.key),{w:result.w,h:result.h});
        if(result?.animation){r.kind='gifs';r.item.animation=result.animation;persistQueue();}
      }catch{}
    }
    async function inspect(){
      if(measuring){revision++;return;}
      const token=++revision, list=rows.filter(r=>mode==='all'||mode===r.kind);
      const needsChecks=filter7.sound||filter7.orientation||fields.some(f=>+$(f).value>0);
      const slice=needsChecks?list.filter(r=>!(r.m.checkedUntil>Date.now())).slice(0,perPage):
        (visible.length?visible:list).slice(page*perPage,(page+1)*perPage);
      if(!slice.length){note(L('Все доступные файлы уже проверены','All available files inspected'));return;}
      measuring=true;measureLabel();
      let i=0,done=0;
      async function worker(){
        while(i<slice.length&&revision===token){
          const r=slice[i++];await probe(r,token);done++;
          if(revision===token)note(done+' / '+slice.length);
        }
      }
      await Promise.all([worker(),worker(),worker()]);
      measuring=false;measureLabel();
      if(!isOpen())return;
      if(token!==revision){note(L('Проверка остановлена','Inspection stopped'));return;}
      const n=groupPhotos();updateUI();
      note(L('Размер известен для ','Size available for ')+slice.filter(r=>r.m.bytes).length+'/'+slice.length+L(' · Групп похожих — ',' · Similar groups ')+n);
      if(!viewer)render();
    }
    async function send(list,zip){
      if(busy||batchActive)return;
      const selected=list.filter(picked).map(r=>[r.key,state.readyToDownload.get(r.key)]);
      if(!selected.length)return;
      busy=true;counts();
      try{await (zip?startZipDownload(selected):startRegular(selected,true));}
      finally{busy=false;counts();}
    }
    function manager(){
      panel.classList.toggle('transferring71',!!job&&!job.finished);
      if(job)panel.style.setProperty('--part71',Math.round(100*job.done/Math.max(1,job.keys.length))+'%');
      refreshTasks();
      if(!isOpen())return;
      $('manager').hidden=!job;if(!job)return;
      const j=job,n=j.keys.length,done=j.finished?j.saved.size+j.failed.size:j.done;
      const elapsed=Math.max(.1,((j.ended||j.pauseAt||Date.now())-j.start)/1000);
      const rate=!j.finished&&activeSpeed71(j)?size(activeSpeed71(j))+L('/с','/s'):j.bytes?size(j.bytes/elapsed)+L('/с','/s'):(done/elapsed).toFixed(1)+L(' шт/с',' files/s');
      $('progress').max=n;$('progress').value=done;
      $('status').textContent=(j.zip?'ZIP · ':'')+(j.cancelled?L('Отмена','Cancelled'):j.finished?L('Обработано','Processed'):j.paused?L('Пауза','Paused'):L('Загрузка','Downloading'))+' '+done+'/'+n+
        (j.finished?(j.failed.size?L(' · К повтору ',' · Retry ')+j.failed.size:''):' · '+rate+(done&&done<n?' · ≈ '+duration(Math.ceil(elapsed*(n-done)/done)):'')+L(' · Управление между файлами',' · Controls apply between files'));
      $('pause').hidden=$('cancel').hidden=j.finished||j.cancelled;
      $('pause').textContent=j.paused?L('Продолжить','Resume'):L('Пауза','Pause');
      $('retry').hidden=!j.finished||!j.failed.size;
    }
    async function control(command){
      const j=job;if(!j||j.finished)return;
      if(!isTelegram){
        try{
          const reply=await chrome.runtime.sendMessage({action:'uas_gallery_control',command});
          if(!reply?.ok)throw Error();
        }catch{
          if($('prefs').open)$('notice6').textContent='Управление недоступно';
          else note(L('Управление недоступно','Controls unavailable'));
          return;
        }
        if(job!==j||j.finished)return;
      }
      if(j.pauseAt)j.start+=Date.now()-j.pauseAt;
      j.paused=command==='pause';j.pauseAt=j.paused?Date.now():0;
      j.cancelled=command==='cancel';j.logDirty6=true;j.lastPaint=0;manager();
    }
    function begin(list,zip){
      clearInterval(timer);
      undoStack=[];
      const entries6=list.map((x,i)=>{
        const item=state.readyToDownload.get(x.key)||x;
        const kind=mediaType(item),thumb=item.previewUrl||(x.previewUrl!==x.url?x.previewUrl:'');
        const motion=kind==='videos'||kind==='audio';
        return {key:x.key,name:name6(x.fileName||x.url,'Файл '+(i+1)),kind,
          thumb:motion&&thumb===x.url?'':thumb,item:{sprite:item.sprite,lazyAlbum:item.lazyAlbum},bytes:measuredBytes(x.key,item)};
      });
      view6.filter='all';view6.queuePage=0;
      job={retryItems:feedback.captureBatch(list),states:new Map(),entries6,byKey6:new Map(entries6.map(x=>[x.key,x])),logDirty6:true,
        keys:list.map(x=>x.key),start:Date.now(),done:0,bytes:0,zip,saved:new Set(),failed:new Set()};
      feedback.newBatch();
      timer=setInterval(()=>{
        if(!isTelegram&&job.paused&&(!job.lastPing||Date.now()-job.lastPing>12000)&&(job.lastPing=Date.now())) chrome.runtime.sendMessage({action:'uas_gallery_control',command:'ping'}).catch(()=>{});
        manager();
      },1000);
      counts();refreshTasks(true);
    }
    function event(msg){
      const j=job;if(!j||j.finished)return;
      if(msg.key&&!j.byKey6.has(msg.key))return;
      if(msg.action==='transfer71'){
        const x=j.byKey6.get(msg.key);if(!x)return;
        (j.samples71||=[]).push({n:Math.max(0,msg.bytes-(x.received71||0)),time:Date.now()});
        x.received71=msg.bytes;x.total71=msg.total||x.bytes||0;
        if(msg.total)x.bytes=msg.total;
      }
      if(msg.action==='download_state'){
        j.states.set(msg.key,msg);
        if(msg.state==='skipped-duplicate')feedback.duplicate(msg.key);
        if(j.zip&&msg.state==='completed')j.saved.add(msg.key);
      }
      if(msg.key||msg.action==='download_batch_complete')j.logDirty6=true;
      if(msg.action==='item_download_success'||(msg.state==='skipped-duplicate'&&!j.zip))j.saved.add(msg.key);
      if(msg.action==='uas_gallery_bytes'&&Number.isFinite(msg.bytes)&&msg.bytes>0){
        j.bytes+=msg.bytes;
        if(msg.key)j.byKey6.get(msg.key).bytes=msg.bytes;
      }
      if(msg.action==='download_progress'&&(j.zip||isTelegram))j.done=Math.max(j.done,msg.current-(j.zip||isTelegram?0:1));
      if(msg.action==='download_state'&&msg.state==='failed'){
        j.failed.add(msg.key);
        const row=rows.find(x=>x.key===msg.key);
        if(row?.stream)row.m.unavailable=true;
      }
      if(!j.zip)j.done=Math.max(j.done,j.saved.size+j.failed.size);
      if(msg.action==='download_batch_complete'){
        clearInterval(timer);j.finished=true;j.ended=j.pauseAt||Date.now();
        if(msg.cancelled)j.cancelled=true;
        for(const k of msg.savedKeys||[])j.saved.add(k);
        if(prefs.visualHistory&&historyCheckbox.checked){
          for(const k of j.saved){const m=details.get(k);if(m?.signature)past.push({signature:m.signature,area:m.w*m.h});}
          past=past.slice(-300);chrome.storage.local.set({[history6]:past}).catch(()=>{});
        }
        j.failed=new Set(j.keys.filter(k=>!j.saved.has(k)&&(!j.cancelled||j.failed.has(k))));
        feedback.finish(j);
        setTimeout(()=>{
          if(!isOpen())return;
          if(viewer)viewerUI.completed();
          else{collect();render();}
        },0);
      }
      manager();
    }
    const isOpen=()=>!!$('modal')?.open;
    let previousView=null;
    const catalog711=globalThis.createCatalog711({
      site:siteKey,L,make,universal,resolve:resolveOriginalUrl,extract:extractSrcCustom,getKey:getImageKey,
      viewerKey:ehentaiViewerKey,viewerPreview:ehentaiPreviewFromTile,vanlett:vanlettMedia,
      progress:()=>progress711,modal:()=>$('modal'),
      history:()=>historyCheckbox.checked&&state.downloadedHistory.size>0,skips:()=>skipStats.size,
      full:()=>Number(limitInput.value)>0&&state.readyToDownload.size>=Number(limitInput.value),
      commit(key,item,post){
        if(!isContextValid()||blocked.has(key)||state.readyToDownload.has(key)||state.inProgressKeys.has(key)||
          state.ignoredKeys.has(key)||state.clearedNewKeys.has(key)||temporarilyOff.has(key)||
          historyCheckbox.checked&&state.downloadedHistory.has(key))return false;
        item.publication711=post;
        mediaContext.set(key,{group:post,confirmed:!!item.explicit711,original:item.url,alternatives:[]});
        state.readyToDownload.set(key,item);
        return true;
      },
      changed(){persistQueue();updateUI();refreshResolved()}
    });
    const scanLabel711=panelNode('div','scanLabel711');
    scanLabel711.style.cssText='text-align:center;padding:6px 0;font:600 12px/1.4 Segoe UI,sans-serif;color:var(--ink);';
    scanLabel711.hidden=true;panel.insertBefore(scanLabel711,btnRow);
    function scanProgress(){
      const p=progress711;
      scanLabel711.hidden=p.page!==location.href||p.total===p.done;
      if(!scanLabel711.hidden)scanLabel711.textContent=L('Поиск оригиналов ','Finding originals ')+p.done+' / '+p.total;
      if(isOpen()){
        catalog711.update();
        if(!rows.length&&$('empty'))$('empty').textContent=reader72?.empty()||catalog711.empty();
      }
    }
    function close(){
      reader72?.cancel();catalog711.cancel();
      revision++;hideViewer();$('modal').close();clearTiles();drag=null;
      clearTimeout(mediaRefresh);mediaRefresh=null;
      visible=[];anchor=null;
      rows=rows.filter(r=>state.readyToDownload.has(r.key)||temporarilyOff.has(r.key));
      for(const [k,m] of details){
        if(!state.readyToDownload.has(k)&&!temporarilyOff.has(k)&&!job?.byKey6.has(k))details.delete(k);
      }
      if(previousView){
        ({mode,trash,filter7}=previousView);
        $('trash').classList.toggle('active',trash);$('restore').hidden=!trash;
        for(const [id,value] of previousView.values)$(id).value=value;
        for(const [id,value] of previousView.checks)$(id).checked=value;
        $('advanced').hidden=previousView.hidden;
        previousView=null;
      }
      updateUI();
    }
    function open(selectionOnly=false){
      if(isOpen())return;
      if(state.isScrolling)stopAutoScroll();
      if(lang!==uasLanguage)build();
      if(selectionOnly===true){
        previousView={mode,trash,hidden:$('advanced').hidden,
          values:[...fields,'sort'].map(id=>[id,$(id).value]),
          checks:['short','prior','similar','selected','unknown'].map(id=>[id,$(id).checked])};
        trash=false;$('trash').classList.remove('active');$('restore').hidden=true;
        previousView.filter7=filter7;filter7={};applyProfile({mode:mediaMode});$('selected').checked=true;
      }
      $('pix7').hidden=!(isPixiv&&/\/artworks\/\d+/.test(location.pathname));
      railOpen=false;appearance();collect();note('');if(reader72)reader72.mount($('source72'));else catalog711.mount($('scan711'));$('modal').showModal();resetPage();
    }
    function openSelected(){open(true);}
    launcher.onclick=()=>{showMenu(false);open();};
    const more=make('button','btn-action','Загрузки и настройки');
    more.id='uasMore';more.onclick=()=>showSettings();
    settingsPanel.append(more);
    globalThis.__uasOpen=open;
    let syncPending=false;
    function sync(){
      setPanelText(launcher.lastElementChild,L('Галерея','Gallery'));
      launcher.title=launcher.textContent+' · Alt+'+prefs.keys[0];
      if(isOpen()&&!syncPending){
        syncPending=true;
        requestAnimationFrame(()=>{syncPending=false;counts();});
      }
    }
    build();sync();
    async function loadProfile(){
      try{
        defaults={zip:zipAutoCheckbox.checked,limit:zipThresholdInput.value,fallback:fallbackCheckbox.checked};
        const data=await chrome.storage.local.get([profileKey,history6,viewerUI.storage,'uas7_config',prefsKey,...Object.values(viewKeys)]);
        siteTheme7=data[prefsKey]?.theme||defaults6.theme;
        readLayout(data);viewerUI.load(data);feedback.putDock();
        past=data?.[history6]||[];style6();setScrollButton();
        if(lang!==uasLanguage&&!isOpen())build();
        if(data?.[profileKey])applyProfile(data[profileKey]);
        configChanged7(data.uas7_config,true);
        if(config7.autoResume){
          const run=()=>setTimeout(autoResume71,1500);
          if(document.hidden)document.addEventListener('visibilitychange',run,{once:true});
          else run();
        }
        sync();
      }catch{}
    }
    function excludeAds(keys){
      if(!isOpen()||!rows.some(r=>keys.has(r.key)))return;
      if(viewer&&keys.has(viewer.key))hideViewer();
      rows=rows.filter(r=>!keys.has(r.key));render();
      if(viewer){if(visible.includes(viewer))viewerUI.refresh();else hideViewer();}
    }
    let mediaRefresh;
    function refreshResolved(){
      if(!isOpen()||viewer||mediaRefresh)return;
      mediaRefresh=setTimeout(()=>{
        mediaRefresh=null;
        if(!isOpen()||viewer||drag||measuring)return;
        collect();render();
      },250);
    }
    function measuredBytes(key,item){
      const m=details.get(key);
      if(m?.bytes&&m.src===url(item.url))return m.bytes;
      return Number(item.metadata?.bytes||item.fileSize)||0;
    }
    return {refresh72(){collect();resetPage()},scanProgress,feedback,open,openSelected,telegramPreview,cropSprite,previewUrl:url,measuredBytes,size,refreshResolved,resetHistory(){feedback.reset();job=null;rows=[];visible=[];past=[];undoStack=[];details.clear();mediaContext.clear();blocked.clear();},isOpen:()=>feedback.open()||isOpen()||$('prefs').open,begin,event,sync,loadProfile,excludeAds,async beforeNext(){
      while(job?.paused)await new Promise(r=>setTimeout(r,250));
      return !job?.cancelled;
    }};
  })();


  const navInterval = setInterval(() => {

    if (!isContextValid()) {

      clearInterval(navInterval);

      return;

    }

    if(document.hidden)return;
    if (window.location.href !== currentUrl) {

      currentUrl = window.location.href;

      state.clearedNewKeys.clear();

      // [persistent-new-counter-v2] Не стираем найденные элементы при

      // внутренней навигации: они остаются новыми до скачивания/исключения.

      scanImages();

      updateUI();

    }

  }, 600);

  // Горячие клавиши: Alt+S (скролл), Alt+D (скачать), Alt+A (выбрать/снять всё)

  window.addEventListener('keydown', (e) => {
    if(gallery?.isOpen())return;

    if (e.repeat || e.isComposing || e.composedPath()[0]?.matches?.('input, textarea, select, [contenteditable=true]') || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if(e.altKey){
      const action=prefs.keys.split('').indexOf(e.code.replace(/^Key/,''));
      if(action<0)return;
      e.preventDefault();
      [()=>gallery?.open(),()=>scrollBtn.click(),()=>downloadBtn.click(),()=>deselectAllBtn.click()][action]();
    }
  });

  loadSettings().catch(() => {}).then(() => {
    gallery?.loadProfile();

    if (!isContextValid()) return;

    if(!isTelegram)document.addEventListener('load',event=>{
      const img=event.target;
      if(scanDebounceTimer!==null||!img.matches?.('img')||!img.naturalWidth)return;
      const threshold=prefs.minSide||(prefs.clean?(universal?96:2):0);
      if(Math.min(img.naturalWidth,img.naturalHeight)>=threshold||deferredPhoto(img,img.currentSrc||img.src))return;
      if(!universal&&!isBluesky&&!isVk&&!toggleCache.has(img.parentElement?.tagName==='PICTURE'?img.parentElement:img))return;
      scanDebounceTimer=setTimeout(()=>{scanDebounceTimer=null;if(isContextValid())scanImages();},240);
    },true);
    const mediaNodes='img,video,source,picture,canvas,a[href],audio,svg image,[data-src],[data-image],[data-url],[data-file-url],[data-link],[data-wallpaper-id],[data-photo-id],[data-video],[data-original],[style*="background"],[data-ad],[data-sponsored]'+
      (isVk?','+vkPromoSelector:'')+((isKonachan||isYandere||isR34App)?',script':'');
    const overlayMode=separateToggles||universal;
    const observer = new MutationObserver((mutations) => {
      if (isTelegram && window.__UAS_TELEGRAM_BRIDGE__ && isContextValid()) return;

      if (!isContextValid()) {

        try { observer.disconnect(); } catch (e) {}

        return;

      }

      if (scanDebounceTimer !== null) return;
      const relevant = mutations.some(m => {
        if (m.target.closest?.('.art-saver-card-toggle, #pin-batch-downloader-host, #uas-diagnostics-overlay, [data-uas-telegram-button]')) return false;
        if (m.type === 'attributes'){
          if(m.attributeName==='style')return !!m.target.style?.backgroundImage||previousMedia.has(m.target);
          if(m.attributeName==='href')return site72?.engine==='da'||!!m.target.querySelector('img,video,picture');
          if(m.attributeName==='src'&&m.target.matches('script,iframe'))return false;
          return true;
        }
        if(overlayMode&&m.removedNodes.length)scheduleBskyOverlayPosition();
        if(isVk && [...m.removedNodes].some(n=>n.nodeType===1 &&
          (n.matches(vkPromoSelector+',img')||n.querySelector(vkPromoSelector+',img'))))return true;
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && !n.parentElement?.classList.contains('art-saver-card-wrap') && !n.matches('.art-saver-card-toggle, .art-saver-card-wrap, .art-saver-plurk-badges, #pin-batch-downloader-host, #uas-diagnostics-overlay, [data-uas-telegram-button]') &&
            (n.matches(mediaNodes)||n.querySelector(mediaNodes)||isTelegram||isVk&&m.target.closest?.('[data-post-id],.feed_row,.post'))) return true;
          if (m.target.tagName === 'SCRIPT' && (isKonachan || isYandere || isR34App)) return true;
        }
        return false;
      });
      if (!relevant) return;
      scanDebounceTimer = setTimeout(() => {
        scanDebounceTimer = null;
        if (isContextValid()) scanImages();
      }, 240);
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ['href','media','data-quality',...(site72?.engine==='da'?['download','aria-disabled','disabled','data-hook','aria-label']:[]),...(isTruyenHentai?['poster','data-video-src','data-video-url']:[]),...(universal?['style']:[]),'data-ad','data-ad-data','data-ad-slot','data-promo-post-hash','data-sponsored',...(isVk?['data-ad-id','data-ad-marker','data-is-ad','data-promoted','data-photo-id','data-video','data-testid','aria-label']:[]),'data-url','src','srcset','data-src','data-srcset','data-file-url','data-large-file-url',
        'data-original','data-lazy-src','data-image','data-hero-gate-src','data-wallpaper-id',
        'data-link','data-fallback','data-scramble-large','data-cover-fallback-src','data-fallback-src','poster']
    });

    scanImages();

    updateUI();

    if (isTelegram && !window.__UAS_TELEGRAM_BRIDGE__) {
      let bridgeAttempts = 0;

      const bridgeInterval = setInterval(() => {

        bridgeAttempts++;

        if (window.__UAS_TELEGRAM_BRIDGE__ || bridgeAttempts > 30) {

          scanImages();

          clearInterval(bridgeInterval);

        }

      }, 300);

    }

  });

})();
