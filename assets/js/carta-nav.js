/* carta-nav.js — Navegación compartida para todas las cartas de 40 Pies */
(function () {
  var secs      = document.querySelectorAll('.sec');
  var sideLinks = document.querySelectorAll('.cs-nav a:not(.otros)');
  var mobPills  = document.querySelectorAll('.mob-carta-pill');

  if (!secs.length) return;

  function setActive(id) {
    var href = '#' + id;
    sideLinks.forEach(function (a) {
      a.classList.toggle('act', a.getAttribute('href') === href);
    });
    mobPills.forEach(function (a) {
      var isActive = a.getAttribute('href') === href;
      a.classList.toggle('act', isActive);
      /* scroll active pill into view in the horizontal nav */
      if (isActive) {
        var nav = a.closest('.mob-carta-nav');
        if (nav) {
          var pillLeft   = a.offsetLeft;
          var pillWidth  = a.offsetWidth;
          var navWidth   = nav.offsetWidth;
          var scrollLeft = pillLeft - (navWidth / 2) + (pillWidth / 2);
          nav.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
      }
    });
  }

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) setActive(e.target.id);
    });
  }, { rootMargin: '-15% 0% -65% 0%' });

  secs.forEach(function (s) { obs.observe(s); });
})();
