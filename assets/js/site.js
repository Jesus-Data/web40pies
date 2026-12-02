/* =====================================================================
   40 PIES · Utilidades comunes a todas las páginas
   - Imágenes de reserva si falta una foto o el logo (sustituye a los
     antiguos onerror="" en línea, que la política de seguridad bloquea).
   - Enlaces externos siempre con rel="noopener noreferrer".
   ===================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  /* Foto que falla -> se oculta y se muestra el bloque siguiente (degradado con icono) */
  function showNextPlaceholder(img) {
    img.hidden = true;
    var ph = img.nextElementSibling;
    if (ph && ph.hasAttribute('data-placeholder')) ph.hidden = false;
  }

  /* Logo que falla -> se usa el logo alternativo invertido a blanco */
  function swapLogo(img) {
    var alt = img.getAttribute('data-fallback-src');
    if (!alt) return;
    img.removeAttribute('data-fallback-src');   // evita bucles si el alternativo también falla
    img.classList.add('is-fallback');
    img.src = alt;
  }

  function watch(selector, handler) {
    document.querySelectorAll(selector).forEach(function (img) {
      // Si ya falló antes de que este script se ejecutara
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        handler(img);
      } else {
        img.addEventListener('error', function () { handler(img); }, { once: true });
      }
    });
  }

  watch('img[data-fallback="next"]', showNextPlaceholder);
  watch('img[data-fallback-src]', swapLogo);

  /* Endurecer enlaces que abren pestaña nueva */
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var rel = (a.getAttribute('rel') || '').split(/\s+/);
    if (rel.indexOf('noopener') === -1) rel.push('noopener');
    if (rel.indexOf('noreferrer') === -1) rel.push('noreferrer');
    a.setAttribute('rel', rel.join(' ').trim());
  });
})();
