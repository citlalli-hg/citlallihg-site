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

  var lightbox = document.getElementById('lightbox');
  var figures = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));

  if (lightbox && figures.length) {
    var lightImage = lightbox.querySelector('[data-lightbox-image]');
    var lightCaption = lightbox.querySelector('[data-lightbox-caption]');
    var lightIndex = lightbox.querySelector('[data-lightbox-index]');
    var lightTotal = lightbox.querySelector('[data-lightbox-total]');
    var lightOriginal = lightbox.querySelector('[data-lightbox-original]');
    var lightZoom = lightbox.querySelector('[data-lightbox-zoom]');
    var lightClose = lightbox.querySelector('[data-lightbox-close]');
    var lightStage = lightbox.querySelector('[data-lightbox-stage]');
    var lightPrev = lightbox.querySelector('[data-lightbox-prev]');
    var lightNext = lightbox.querySelector('[data-lightbox-next]');
    var current = 0;
    var opener = null;

    var setZoom = function (on) {
      lightbox.classList.toggle('is-zoomed', on);
      lightZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
      lightZoom.textContent = on ? lightZoom.getAttribute('data-fit') : lightZoom.getAttribute('data-zoom');
      lightImage.classList.toggle('is-zoomed', on);
      if (!on) {
        lightStage.scrollTop = 0;
        lightStage.scrollLeft = 0;
      }
    };

    var show = function (index) {
      current = (index + figures.length) % figures.length;
      var figure = figures[current];
      var thumb = figure.querySelector('img');

      lightImage.src = figure.getAttribute('data-full');
      lightImage.alt = (thumb && thumb.alt) || '';
      lightImage.width = Number(figure.getAttribute('data-width')) || 0;
      lightImage.height = Number(figure.getAttribute('data-height')) || 0;
      lightCaption.textContent = figure.getAttribute('data-caption') || '';
      lightCaption.hidden = !lightCaption.textContent;
      lightOriginal.href = figure.getAttribute('data-original') || figure.getAttribute('data-full');
      lightIndex.textContent = String(current + 1);
      lightTotal.textContent = String(figures.length);
      lightbox.classList.toggle('has-multiple', figures.length > 1);
      var canZoom = Number(figure.getAttribute('data-width')) > window.innerWidth;
      lightZoom.hidden = !canZoom;
      setZoom(false);
    };

    var open = function (index) {
      opener = figures[index];
      show(index);

      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');

      document.documentElement.classList.add('lightbox-open');
      document.body.classList.add('lightbox-open');
      if (lightClose) lightClose.focus();
    };

    var close = function () {
      if (typeof lightbox.close === 'function' && lightbox.open) lightbox.close();
      else lightbox.removeAttribute('open');
    };

    figures.forEach(function (figure, index) {
      figure.addEventListener('click', function (event) {
        event.preventDefault();
        open(index);
      });
    });

    lightbox.addEventListener('close', function () {
      document.documentElement.classList.remove('lightbox-open');
      document.body.classList.remove('lightbox-open');
      lightbox.classList.remove('is-zoomed');
      lightImage.classList.remove('is-zoomed');
      if (opener && opener.focus) opener.focus();
    });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    if (lightStage) {
      lightStage.addEventListener('click', function (event) {
        if (event.target === lightStage) close();
      });
    }

    if (lightClose) lightClose.addEventListener('click', close);
    if (lightPrev) lightPrev.addEventListener('click', function () { show(current - 1); });
    if (lightNext) lightNext.addEventListener('click', function () { show(current + 1); });
    if (lightZoom) lightZoom.addEventListener('click', function () { setZoom(!lightbox.classList.contains('is-zoomed')); });
    if (lightImage) lightImage.addEventListener('click', function () { setZoom(!lightbox.classList.contains('is-zoomed')); });

    if (lightStage) {
      var touchStart = 0;
      lightStage.addEventListener('touchstart', function (event) {
        touchStart = event.changedTouches[0].clientX;
      }, { passive: true });
      lightStage.addEventListener('touchend', function (event) {
        if (lightbox.classList.contains('is-zoomed')) return;
        var delta = event.changedTouches[0].clientX - touchStart;
        if (Math.abs(delta) < 48) return;
        show(current + (delta < 0 ? 1 : -1));
      }, { passive: true });
    }

    document.addEventListener('keydown', function (event) {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });
  }

  var a11yPanel = document.getElementById('a11y-panel');

  if (a11yPanel) {
    var a11ySettings = {};
    try { a11ySettings = JSON.parse(localStorage.getItem('citlallihg-a11y') || '{}'); } catch (error) {}

    var saveA11y = function () {
      try { localStorage.setItem('citlallihg-a11y', JSON.stringify(a11ySettings)); } catch (error) {}
    };

    var applyA11y = function (key, on) {
      a11ySettings[key] = on;
      document.documentElement.classList.toggle('a11y-' + key, on);
      saveA11y();
      document.querySelectorAll('[data-a11y-setting="' + key + '"]').forEach(function (button) {
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (key === 'motion') document.dispatchEvent(new Event('a11y-motion'));
    };

    document.querySelectorAll('[data-a11y-setting]').forEach(function (button) {
      var key = button.getAttribute('data-a11y-setting');
      button.setAttribute('aria-pressed', a11ySettings[key] ? 'true' : 'false');
      button.addEventListener('click', function () { applyA11y(key, !a11ySettings[key]); });
    });

    document.querySelectorAll('[data-a11y-open]').forEach(function (button) {
      button.addEventListener('click', function () {
        if (typeof a11yPanel.showModal === 'function') a11yPanel.showModal();
        else a11yPanel.setAttribute('open', '');
        var close = a11yPanel.querySelector('[data-a11y-close]');
        if (close) close.focus();
      });
    });

    var a11yClose = a11yPanel.querySelector('[data-a11y-close]');
    if (a11yClose) a11yClose.addEventListener('click', function () { a11yPanel.close(); });

    a11yPanel.addEventListener('click', function (event) {
      if (event.target === a11yPanel) a11yPanel.close();
    });

    var a11yReset = a11yPanel.querySelector('[data-a11y-reset]');
    if (a11yReset) a11yReset.addEventListener('click', function () {
      ['text', 'links', 'reading', 'motion'].forEach(function (key) { applyA11y(key, false); });
    });
  }

  var bar = document.querySelector('[data-index-bar]');

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;

    var isLanguage = link.classList.contains('lang-switch__option') || link.classList.contains('lang-link') || link.closest('.menu-lang');
    if (!isLanguage) return;

    var lang = link.getAttribute('lang') || (link.getAttribute('hreflang') || '').slice(0, 2);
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
