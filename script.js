(function () {
  'use strict';
  var root = document.documentElement;

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* storage unavailable */ }
  }

  /* Language: saved choice > browser language (id* => ID, else EN) */
  var lang = read('lang');
  if (lang !== 'id' && lang !== 'en') {
    lang = (navigator.language || 'en').toLowerCase().indexOf('id') === 0 ? 'id' : 'en';
  }
  function setLang(l) {
    lang = l;
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    write('lang', l);
  }
  setLang(lang);

  /* Theme: saved choice > device preference */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var saved = read('theme');
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return mq && mq.matches ? 'dark' : 'light';
  }

  var langBtn = document.getElementById('langBtn');
  var themeBtn = document.getElementById('themeBtn');

  if (langBtn) langBtn.addEventListener('click', function () {
    setLang(lang === 'id' ? 'en' : 'id');
  });
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    write('theme', next);
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
