(function () {
  'use strict';

  var toggle = document.querySelector('[data-menu-toggle]');
  var overlay = document.getElementById('site-menu');

  if (toggle && overlay) {
    var closeButton = overlay.querySelector('[data-menu-close]');
    var lastFocus = null;

    var openMenu = function () {
      lastFocus = document.activeElement;
      overlay.hidden = false;
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      window.requestAnimationFrame(function () {
        overlay.classList.add('is-open');
      });
      if (closeButton) closeButton.focus();
    };

    var closeMenu = function () {
      overlay.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      window.setTimeout(function () {
        overlay.hidden = true;
      }, 300);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    toggle.addEventListener('click', openMenu);
    if (closeButton) closeButton.addEventListener('click', closeMenu);

    overlay.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (overlay.hidden) return;

      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      var focusable = overlay.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  var bar = document.querySelector('[data-index-bar]');

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;

    var isLanguage = link.classList.contains('lang-link') || link.closest('.menu-lang');
    if (!isLanguage) return;

    var lang = (link.getAttribute('hreflang') || '').slice(0, 2);
    if (!lang) {
      lang = link.getAttribute('href').indexOf('/en/') === 0 ? 'en' : 'es';
    }

    try {
      localStorage.setItem('citlallihg-lang', lang);
    } catch (error) {
      /* almacenamiento no disponible */
    }
  });

  if (!bar) return;

  bar.hidden = false;

  var entries = Array.prototype.slice.call(document.querySelectorAll('[data-entry]'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var search = document.querySelector('[data-search-input]');
  var counter = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');
  var active = 'all';

  var apply = function () {
    var query = (search && search.value ? search.value : '').toLowerCase().trim();
    var visible = 0;

    entries.forEach(function (entry) {
      var topics = (entry.getAttribute('data-topics') || '').split('|');
      var haystack = (entry.getAttribute('data-search') || '').toLowerCase();
      var byTopic = active === 'all' || topics.indexOf(active) !== -1;
      var byText = !query || haystack.indexOf(query) !== -1;
      var show = byTopic && byText;

      entry.hidden = !show;
      if (show) visible += 1;
    });

    if (counter) counter.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
  };

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      active = button.getAttribute('data-filter');
      filters.forEach(function (other) {
        var isActive = other === button;
        other.classList.toggle('is-active', isActive);
        other.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      apply();
    });
  });

  if (search) search.addEventListener('input', apply);

  apply();
})();
