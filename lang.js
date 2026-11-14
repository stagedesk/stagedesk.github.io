// Язык страницы: ?lang=xx / #ru → сохранённый выбор → язык браузера. Подключается в <head>, чтобы не мигал другой язык
(function () {
  var LANGS = ['en', 'ru', 'es', 'pt-BR', 'de', 'fr', 'ja'];

  function match(code) {
    if (!code) return null;
    code = String(code).toLowerCase();
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].toLowerCase() === code) return LANGS[i];
    var base = code.split('-')[0];
    for (var j = 0; j < LANGS.length; j++) if (LANGS[j].toLowerCase().split('-')[0] === base) return LANGS[j];
    return null;
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var browser = null, list = navigator.languages || [navigator.language];
  for (var k = 0; k < list.length && !browser; k++) browser = match(list[k]);
  var lang = match(new URLSearchParams(location.search).get('lang')) ||
    (location.hash === '#ru' ? 'ru' : null) || match(saved) || browser || 'en';
  document.documentElement.lang = lang;

  function apply(l) {
    document.documentElement.lang = l;
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    var s = document.getElementById('lang-select');
    if (s) s.value = l;
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var s = document.getElementById('lang-select');
    if (s) s.addEventListener('change', function () {
      try { localStorage.setItem('lang', s.value); } catch (e) {}
      apply(s.value);
    });
  });
})();
