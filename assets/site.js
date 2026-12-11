// elhmissi.fr — langue (français par défaut) et mise en forme des formules.
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.lang = l;
    document.querySelectorAll('.langue button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    });
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langue', { detail: l }));
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  document.querySelectorAll('.langue button').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.dataset.lang); });
  });
  // Le site est en français ; l'anglais seulement si le visiteur l'a choisi.
  window.siteLang = function () { return root.lang === 'en' ? 'en' : 'fr'; };
  document.addEventListener('DOMContentLoaded', function () { setLang(saved === 'en' ? 'en' : 'fr'); });

  // Les formules sont mises en forme par KaTeX ; la version texte reste si KaTeX ne charge pas.
  window.addEventListener('load', function () {
    if (!window.katex) return;
    document.querySelectorAll('[data-tex]').forEach(function (el) {
      try { katex.render(el.dataset.tex, el, { displayMode: el.dataset.display === '1', throwOnError: true }); }
      catch (e) {}
    });
  });
})();
