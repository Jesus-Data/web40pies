/* i18n-core.js — selector de idioma y motor de traducción para todo el sitio 40 Pies
   Diccionarios por idioma: assets/js/i18n/{lang}.js → window.I18N_DICTS[lang] = { "Texto ES": "Texto traducido", ... }
   El español nunca se traduce: es el texto original del HTML, usado también como clave de búsqueda.
   Los elementos con data-ctr los traduce js/cookies.js y aquí se ignoran. */
(function () {
  'use strict';

  var FLAG_SVG = {
    es: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/></svg>',
    en: '<svg viewBox="0 0 60 30"><rect width="60" height="30" fill="#00247d"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#cf142b" stroke-width="2"/><path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V30 M0,15 H60" stroke="#cf142b" stroke-width="6"/></svg>',
    fr: '<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#EF4135"/></svg>',
    de: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#000"/><rect y=".667" width="3" height=".667" fill="#DD0000"/><rect y="1.333" width="3" height=".667" fill="#FFCE00"/></svg>',
    nl: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#21468B"/><rect width="3" height="1.333" fill="#fff"/><rect width="3" height=".667" fill="#AE1C28"/></svg>',
    ru: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#fff"/><rect y=".667" width="3" height="1.333" fill="#0039A6"/><rect y="1.333" width="3" height=".667" fill="#D52B1E"/></svg>',
    pt: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#FF0000"/><rect width="1.2" height="2" fill="#046A38"/><circle cx="1.2" cy="1" r=".35" fill="#FFCC00" stroke="#fff" stroke-width=".03"/></svg>'
  };

  var LANGS = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'ru', name: 'Русский' },
    { code: 'pt', name: 'Português' }
  ];
  var STORE_KEY = '40pies_lang';

  var SELECTOR = [
    '.nav-links a', '.nav-cta', '.mob-menu a',
    '.hero-eye', '.hero-sub', '.btn-p', '.btn-g', '.scroll-hint span',
    '.slabel', '.stitle', '.sdesc', '.stat-lbl',
    '.pl-badge', '.pl-body h3', '.pl-body p', '.tag',
    '.loc-body h3', '.loc-body p',
    '.ex-body h3', '.ex-body p',
    '.hor-title', '.hor-day', '.hor-c', '.gmap-link',
    '.res-text', '.res-src', '.res-footer a',
    '.con-info h3', '.con-info > p', '.wa-btn', '.ig-btn', '.celeb-box h4', '.celeb-box p',
    '.fg label', 'option', '.f-submit',
    '.ft-nav a', '.ft-copy',
    '.tab-btn',
    '.ch-back-lbl', '.ch-local', '.ch-sub',
    '.mob-carta-pill', '.cs-t', '.cs-nav a',
    '.sec-t', '.sub-label', '.i-n', '.i-d', '.i-tag', '.flavor', '.rotating-note', '.sec-note',
    '.cf a',
    '.i18n-t'
  ].join(',');

  var originalNodes = [];
  var originalAttrs = [];
  var originalTitle = document.title;
  var snapshotted = false;

  function snapshot() {
    if (snapshotted) return;
    snapshotted = true;
    document.querySelectorAll(SELECTOR).forEach(function (el) {
      if (el.children.length === 0 && !el.closest('[data-ctr]')) {
        var t = el.textContent.trim();
        if (t && !/^[\d\s.,€%+·-]*$/.test(t)) originalNodes.push({ el: el, text: t });
      }
    });
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      originalAttrs.push({ el: el, attr: 'placeholder', text: el.getAttribute('placeholder') });
    });
  }

  function dictFor(lang) {
    return (window.I18N_DICTS && window.I18N_DICTS[lang]) || {};
  }

  function lookup(d, key) {
    if (Object.prototype.hasOwnProperty.call(d, key)) return d[key];
    var k = key.replace(/\s+/g, ' ');            /* &nbsp; y saltos de línea cuentan como un espacio */
    return Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null;
  }

  function translate(text, lang) {
    if (!text) return text;
    if (lang === 'es') return text;
    var r = lookup(dictFor(lang), text);
    return r === null ? text : r;
  }

  function apply(lang) {
    snapshot();
    document.documentElement.setAttribute('lang', lang);
    originalNodes.forEach(function (o) {
      o.el.textContent = translate(o.text, lang);
    });
    originalAttrs.forEach(function (o) {
      o.el.setAttribute(o.attr, translate(o.text, lang));
    });
    document.title = translate(originalTitle, lang);
    document.querySelectorAll('[data-lang-switch]').forEach(syncSwitcherUI);
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  function isLang(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return true;
    return false;
  }

  /* El almacenamiento puede estar bloqueado (modo privado, cookies desactivadas):
     entonces la web sigue funcionando en español sin romperse. */
  function getLang() {
    var l = null;
    try { l = localStorage.getItem(STORE_KEY); } catch (e) {}
    return isLang(l) ? l : 'es';
  }

  function setLang(lang) {
    if (!isLang(lang)) return;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply(lang);
  }

  function t(key, vars) {
    var str = translate(key, getLang());
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', vars[k]);
      });
    }
    return str;
  }

  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  function syncSwitcherUI(mount) {
    var cur = langInfo(getLang());
    var flagEl = mount.querySelector('.lang-flag-cur');
    if (flagEl) flagEl.innerHTML = FLAG_SVG[cur.code] || '';
    mount.querySelectorAll('.lang-opt').forEach(function (li) {
      li.classList.toggle('active', li.getAttribute('data-lang') === cur.code);
    });
  }

  function closeAllMenus() {
    document.querySelectorAll('.lang-switch.open').forEach(function (m) {
      m.classList.remove('open');
      var btn = m.querySelector('.lang-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function buildSwitcher(mount) {
    if (mount.dataset.built) return;
    mount.dataset.built = '1';
    mount.classList.add('lang-switch');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Cambiar idioma / Change language');
    btn.innerHTML = '<span class="lang-flag-cur">' + FLAG_SVG.es + '</span><svg class="lang-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

    var menu = document.createElement('ul');
    menu.className = 'lang-menu';
    menu.setAttribute('role', 'listbox');
    LANGS.forEach(function (l) {
      var li = document.createElement('li');
      li.className = 'lang-opt';
      li.setAttribute('role', 'option');
      li.setAttribute('data-lang', l.code);
      li.innerHTML = '<span class="lang-flag">' + (FLAG_SVG[l.code] || '') + '</span><span class="lang-name">' + l.name + '</span>';
      li.addEventListener('click', function () {
        setLang(l.code);
        closeAllMenus();
      });
      menu.appendChild(li);
    });

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = mount.classList.contains('open');
      closeAllMenus();
      if (!isOpen) {
        mount.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    mount.appendChild(btn);
    mount.appendChild(menu);
    syncSwitcherUI(mount);
  }

  document.addEventListener('click', closeAllMenus);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllMenus();
  });

  window.I18N = { t: t, getLang: getLang, setLang: setLang, LANGS: LANGS };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lang-switch]').forEach(buildSwitcher);
    apply(getLang());
  });
})();
