/* =====================================================================
   40 PIES · Página principal (index.html)
   (El selector de idioma lo gestiona assets/js/i18n-core.js)
   ===================================================================== */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '34657284260';
  var MAP_EMBED_URL = 'https://maps.google.com/maps?q=Calle+Juan+de+Austria,+17,+03350+Cox,+Alicante,+Spain&output=embed&hl=es';

  function tr(key, fallback) {
    return (window.CookieConsent && window.CookieConsent.t(key)) || fallback;
  }

  /* ── NAV: fondo al hacer scroll ── */
  var nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── MENÚ MÓVIL ── */
  var mob = document.getElementById('mobMenu');
  var burger = document.getElementById('navBurger');
  var mobClose = document.getElementById('mobClose');

  function openMob() {
    mob.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    mobClose.focus();
  }
  function closeMob() {
    mob.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (mob && burger && mobClose) {
    burger.addEventListener('click', openMob);
    mobClose.addEventListener('click', function () { closeMob(); burger.focus(); });
    mob.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMob); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mob.classList.contains('open')) { closeMob(); burger.focus(); }
    });
  }

  /* ── VÍDEO DEL HERO CONTROLADO POR EL SCROLL ──
     Nunca hay más de un "seek" pendiente para que no se atasque. */
  (function () {
    var video = document.getElementById('heroVid');
    var hero = document.getElementById('scrollHero');
    var fill = document.getElementById('pFill');
    if (!video || !hero) return;

    var isMob = window.matchMedia('(max-width:768px)').matches;
    var reduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (isMob || reduced) {
      video.loop = true;
      if (!reduced) { video.autoplay = true; video.play().catch(function () {}); }
      return;
    }

    video.pause();
    var ready = video.readyState >= 1;
    var targetTime = 0;
    var seeking = false;
    video.addEventListener('loadedmetadata', function () { ready = true; update(); });

    function getTarget() {
      if (!video.duration) return 0;
      var scrolled = -hero.getBoundingClientRect().top;
      var scrollable = hero.offsetHeight - window.innerHeight;
      if (scrolled <= 0) return 0;
      if (scrolled >= scrollable) return video.duration;
      return (scrolled / scrollable) * video.duration;
    }

    function trySeek() {
      if (!ready || seeking) return;
      if (Math.abs(targetTime - video.currentTime) < 0.033) return; // menos de un fotograma
      seeking = true;
      video.currentTime = targetTime;
      if (fill) fill.style.width = (video.duration ? (targetTime / video.duration) * 100 : 0) + '%';
    }

    function update() { targetTime = getTarget(); trySeek(); }

    video.addEventListener('seeked', function () { seeking = false; trySeek(); });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  })();

  /* ── APARICIÓN AL HACER SCROLL ── */
  var revealEls = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── CONTADORES ── (en el HTML va el número final por si no hay JavaScript) */
  if ('IntersectionObserver' in window) {
    document.querySelectorAll('[data-target]').forEach(function (el) { el.textContent = '0'; });
    var cobs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var target = parseInt(el.getAttribute('data-target'), 10) || 0;
        var cur = 0;
        var step = target / 75;
        var timer = setInterval(function () {
          cur += step;
          if (cur >= target) { el.textContent = String(target); clearInterval(timer); }
          else el.textContent = String(Math.floor(cur));
        }, 16);
        cobs.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-target]').forEach(function (el) { cobs.observe(el); });
  }

  /* ── MAPA DE GOOGLE: solo se carga con consentimiento ── */
  (function () {
    var box = document.getElementById('mapa');
    var ph = document.getElementById('mapaPh');
    var loadBtn = document.getElementById('mapaLoad');
    if (!box || !ph) return;

    function loadMap() {
      if (box.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = MAP_EMBED_URL;
      f.title = 'Mapa de ubicación de 40 Pies en Google Maps';
      f.loading = 'lazy';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      box.appendChild(f);

      var off = document.createElement('button');
      off.type = 'button';
      off.className = 'mapa-off';
      off.setAttribute('data-ctr', 'mapHide');
      off.textContent = tr('mapHide', 'Ocultar mapa');
      off.addEventListener('click', unloadMap);
      box.appendChild(off);
      ph.hidden = true;
    }

    function unloadMap() {
      var f = box.querySelector('iframe');
      var off = box.querySelector('.mapa-off');
      if (f) f.parentNode.removeChild(f);
      if (off) off.parentNode.removeChild(off);
      ph.hidden = false;
    }

    // "Cargar mapa" = consentimiento puntual para esta visita, tras informar de las cookies de Google
    if (loadBtn) loadBtn.addEventListener('click', loadMap);

    if (window.CookieConsent && window.CookieConsent.has('terceros')) loadMap();
    document.addEventListener('cookieconsent:change', function (e) {
      if (e.detail && e.detail.terceros) loadMap(); else unloadMap();
    });
  })();

  /* ── FORMULARIO -> WHATSAPP ──
     La web no envía ni guarda nada: solo prepara el mensaje y abre WhatsApp. */
  (function () {
    var form = document.getElementById('reservaForm');
    if (!form) return;

    var fecha = form.elements.fecha;
    if (fecha) {
      var d = new Date();
      fecha.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function clean(value, max) {
      return String(value || '').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
    }

    var tel = form.elements.telefono;
    tel.addEventListener('input', function () { tel.setCustomValidity(''); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = clean(form.elements.nombre.value, 60);
      var telefono = clean(tel.value, 20);
      if (telefono.replace(/\D/g, '').length < 9) {
        tel.setCustomValidity(tr('telInvalid', 'Introduce un teléfono válido (al menos 9 cifras).'));
        tel.reportValidity();
        return;
      }
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var tipo = clean(form.elements.tipo.value, 40);
      var fechaVal = clean(form.elements.fecha.value, 10);
      var personas = clean(form.elements.personas.value, 4);
      var mensaje = clean(form.elements.mensaje.value, 800);

      var lines = [
        'Hola 40 Pies! Soy ' + nombre + ' y quiero consultar una reserva.',
        '',
        'Celebración: ' + (tipo || 'No especificado'),
        'Fecha: ' + (fechaVal || 'Por confirmar'),
        'Personas: ' + (personas || 'No indicado'),
        'Teléfono: ' + telefono
      ];
      if (mensaje) lines.push('', 'Mensaje: ' + mensaje);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  })();

  /* ── PARALLAX SUAVE DEL VÍDEO "EL ESPACIO" ── */
  var sv = document.querySelector('.sobre-vid');
  if (sv && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window.addEventListener('scroll', function () {
      var r = sv.getBoundingClientRect();
      sv.style.transform = 'translateY(' + ((r.top + r.height / 2 - window.innerHeight / 2) * 0.035) + 'px)';
    }, { passive: true });
  }
})();
