(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* navigasi mobile */
  var burger = $('#burger'), nav = $('#nav');
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* tandai hari ini (Asia/Jakarta) di daftar jam layanan */
  try {
    var wd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', weekday: 'short' }).format(new Date());
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    $$('#hrs li').forEach(function (li) {
      li.classList.toggle('is-today', parseInt(li.getAttribute('data-day'), 10) === map[wd]);
    });
  } catch (e) {}

  /* lightbox galeri */
  var lb = $('#lb'), lbi = $('#lbi');
  if (lb && lbi) {
    $$('.gal__b').forEach(function (b) {
      b.addEventListener('click', function () {
        lbi.src = b.getAttribute('data-full');
        lbi.alt = b.getAttribute('data-alt') || '';
        if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
      });
    });
    $('#lbx').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }
})();
