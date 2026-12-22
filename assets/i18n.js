/*
 * how-it-really-works: tiny bilingual helper (Portuguese / English).
 *
 * Load it in <head>, right after <title>:
 *   <script src="../assets/i18n.js"></script>
 *
 * Language choice, in order: ?lang=pt|en in the URL, the last choice
 * (localStorage), then the browser language (pt* -> pt, anything else -> en).
 *
 * Static text:   <span lang="pt">Olá</span><span lang="en">Hello</span>
 *                (the inactive language is hidden with CSS)
 * Script text:   t('Olá', 'Hello')   -> picks the active language
 * <title>:       <title data-en="English title">Título em português</title>
 * Attributes:    data-en-placeholder="..." / data-en-title="..." / data-en-aria-label="..."
 *
 * Switching language reloads the page, so scripts only need to read LANG once.
 */
(function () {
  var KEY = 'hirw-lang';
  var params = new URLSearchParams(location.search);
  var fromUrl = params.get('lang');
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var browser = (navigator.language || '').toLowerCase();

  var lang =
    fromUrl === 'pt' || fromUrl === 'en' ? fromUrl :
    saved === 'pt' || saved === 'en' ? saved :
    browser.indexOf('pt') === 0 ? 'pt' : 'en';

  try { localStorage.setItem(KEY, lang); } catch (e) {}

  var root = document.documentElement;
  root.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
  root.setAttribute('data-lang', lang);

  window.LANG = lang;
  window.t = function (pt, en) { return lang === 'en' ? en : pt; };

  var css =
    'html[data-lang="en"] [lang="pt"],html[data-lang="pt"] [lang="en"]{display:none!important}' +
    '.hirw-lang{position:fixed;right:14px;bottom:14px;z-index:2147483000;display:flex;gap:2px;padding:3px;' +
    'background:#fbfaf6;border:1px solid #cfcfc6;border-radius:999px;box-shadow:0 2px 10px rgba(0,0,0,.14);' +
    'font:600 12px/1 ui-monospace,"JetBrains Mono","IBM Plex Mono",monospace;letter-spacing:.06em}' +
    '.hirw-lang a{display:block;padding:7px 10px;border-radius:999px;color:#5b615e;text-decoration:none}' +
    '.hirw-lang a:hover{color:#16191b;background:#ecebe4}' +
    '.hirw-lang a[aria-current="true"]{background:#16191b;color:#fbfaf6}' +
    '.hirw-lang a:focus-visible{outline:2px solid #2947c7;outline-offset:1px}' +
    '@media print{.hirw-lang{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  if (lang === 'en') {
    var title = document.querySelector('title');
    if (title && title.getAttribute('data-en')) document.title = title.getAttribute('data-en');
  }

  function hrefFor(target) {
    var p = new URLSearchParams(location.search);
    p.set('lang', target);
    return location.pathname + '?' + p.toString() + location.hash;
  }

  function init() {
    if (lang === 'en') {
      ['placeholder', 'title', 'aria-label'].forEach(function (attr) {
        var nodes = document.querySelectorAll('[data-en-' + attr + ']');
        for (var i = 0; i < nodes.length; i++) {
          nodes[i].setAttribute(attr, nodes[i].getAttribute('data-en-' + attr));
        }
      });
    }

    var box = document.createElement('nav');
    box.className = 'hirw-lang';
    box.setAttribute('aria-label', lang === 'en' ? 'Language' : 'Idioma');
    [['pt', 'PT', 'Português'], ['en', 'EN', 'English']].forEach(function (item) {
      var a = document.createElement('a');
      a.href = hrefFor(item[0]);
      a.textContent = item[1];
      a.title = item[2];
      a.setAttribute('hreflang', item[0]);
      if (item[0] === lang) a.setAttribute('aria-current', 'true');
      box.appendChild(a);
    });
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
