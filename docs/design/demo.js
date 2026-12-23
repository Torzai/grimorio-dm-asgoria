/*
 * Behaviour of the static design reference only (not app code):
 * icon sprite, theme switch, popovers, tabs, filter chips, dialogs and the Ctrl+K palette.
 * Loaded in <head> without defer so the theme is set before first paint.
 */
(function () {
  'use strict';

  var THEME_KEY = 'grimorio-demo-tema';
  var root = document.documentElement;

  // ── Theme: ?tema=claro|oscuro, then the stored choice, else prefers-color-scheme ──
  var param = new URLSearchParams(location.search).get('tema');
  var stored = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch (e) {
    stored = null;
  }
  var initial = param === 'claro' ? 'light' : param === 'oscuro' ? 'dark' : stored;
  if (initial === 'light' || initial === 'dark') root.dataset.theme = initial;

  function effectiveTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  // Stroke icons, 24×24, currentColor. Source of every icon of the reference.
  var SPRITE =
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    sym('search', '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>') +
    sym('x', '<path d="M6 6l12 12M18 6 6 18"/>') +
    sym('chevron-down', '<path d="m6 9 6 6 6-6"/>') +
    sym('chevron-right', '<path d="m9 6 6 6-6 6"/>') +
    sym('chevrons', '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>') +
    sym('arrow-left', '<path d="M19 12H5M11 6l-6 6 6 6"/>') +
    sym('menu', '<path d="M4 6h16M4 12h16M4 18h16"/>') +
    sym('more', '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>') +
    sym('home', '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>') +
    sym('user', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>') +
    sym('users', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.7 3 2.5 3.5 5.2"/>') +
    sym('book', '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>') +
    sym('grimoire', '<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/><path d="m13.5 9 2-2 2 2-2 2z"/>') +
    sym('scroll', '<path d="M7 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h12"/><path d="M7 4a2 2 0 0 0-2 2v10"/><path d="M10 9h5M10 12h5"/>') +
    sym('mask', '<path d="M4 5c5 1.5 11 1.5 16 0v6a8 8 0 0 1-16 0z"/><path d="M8.5 10.5h2M13.5 10.5h2M9.5 15c1.5 1 3.5 1 5 0"/>') +
    sym('feather', '<path d="M20 4C13 4 7 9 7 16v4"/><path d="M7 16c5 0 9-3 10-8"/><path d="m4 20 3-4"/>') +
    sym('map', '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>') +
    sym('pin', '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>') +
    sym('flag', '<path d="M5 21V4h12l-2 4 2 4H5"/>') +
    sym('claw', '<path d="M6 20c0-6 2-11 6-15M11 20c0-5 2-9 5-12M16 20c0-4 1-7 3-9"/>') +
    sym('lock', '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>') +
    sym('eye', '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>') +
    sym('cube', '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>') +
    sym('ansuz', '<path d="M9 3v18M9 4l7 4.5M9 10l7 4.5"/>') +
    sym('sigil', '<path d="M12 2.5 21.5 12 12 21.5 2.5 12z"/><path d="M10.5 7v10M10.5 7.5l3.5 2.2M10.5 11.5l3.5 2.2"/>') +
    sym('pencil', '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>') +
    sym('alert-triangle', '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.01"/>') +
    sym('alert-circle', '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13M12 16.5v.01"/>') +
    sym('check-circle', '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8 5.7-5.8"/>') +
    sym('info', '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>') +
    sym('check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>') +
    sym('plus', '<path d="M12 5v14M5 12h14"/>') +
    sym('sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>') +
    sym('moon', '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>') +
    sym('hammer', '<path d="m13 4 7 7-3 3-7-7z"/><path d="M11.5 8.5 4 16l4 4 7.5-7.5"/>') +
    sym('bell', '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>') +
    sym('key', '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M18 5l2 2"/>') +
    sym('scales', '<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>') +
    sym('file', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>') +
    sym('logout', '<path d="M14 4h5v16h-5"/><path d="m10 8-4 4 4 4M6 12h10"/>') +
    sym('enter', '<path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="m9 11-4 4 4 4"/>') +
    sym('updown', '<path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/>') +
    sym('heart', '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>') +
    sym('swords', '<path d="m5 5 14 14M19 5 5 19"/><path d="m14 17 3-3M7 14l3 3"/>') +
    sym('shield', '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/>') +
    sym('star', '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>') +
    sym('bag', '<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>') +
    sym('list', '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>') +
    sym('link', '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>') +
    sym('history', '<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4l3 2"/>') +
    sym('level-up', '<path d="M12 19V5M6 11l6-6 6 6"/>') +
    sym('refresh', '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>') +
    sym('trash', '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>') +
    sym('sliders', '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>') +
    '<symbol id="i-discord" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M19.3 5.3A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.3C2.1 9.2 1.4 13 1.7 16.7a16.8 16.8 0 0 0 5.1 2.6l1.1-1.8a10.8 10.8 0 0 1-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a16.7 16.7 0 0 0 5.1-2.6c.4-4.3-.7-8-3-11.4zM8.7 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></symbol>' +
    '</svg>';

  function sym(id, body) {
    return '<symbol id="i-' + id + '" viewBox="0 0 24 24">' + body + '</symbol>';
  }

  function updateThemeButtons() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', next === 'light' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      var use = btn.querySelector('use');
      if (use) use.setAttribute('href', next === 'light' ? '#i-sun' : '#i-moon');
    });
  }

  function closeAllPopovers(except) {
    document.querySelectorAll('[data-popover]').forEach(function (btn) {
      var pop = document.getElementById(btn.getAttribute('aria-controls'));
      if (pop && pop !== except) {
        pop.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Palette (combobox + listbox) ──
  function setupPalette(overlay) {
    var input = overlay.querySelector('[role="combobox"]');
    var options = Array.prototype.slice.call(overlay.querySelectorAll('[role="option"]'));
    var lastFocus = null;

    function select(i) {
      options.forEach(function (o, j) {
        o.setAttribute('aria-selected', String(i === j));
      });
      if (options[i]) {
        input.setAttribute('aria-activedescendant', options[i].id);
        options[i].scrollIntoView({ block: 'nearest' });
      }
    }

    function current() {
      return options.findIndex(function (o) {
        return o.getAttribute('aria-selected') === 'true';
      });
    }

    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        var i = current() + (ev.key === 'ArrowDown' ? 1 : -1);
        select((i + options.length) % options.length);
      }
    });

    options.forEach(function (o, i) {
      o.addEventListener('mousemove', function () {
        select(i);
      });
    });

    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay && overlay.dataset.palette !== 'static') close();
    });

    function open() {
      lastFocus = document.activeElement;
      overlay.hidden = false;
      input.focus();
      input.select();
    }

    function close() {
      if (overlay.dataset.palette === 'static') return;
      overlay.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    overlay.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') close();
      // Keep Tab inside the dialog.
      if (ev.key === 'Tab') {
        var f = overlay.querySelectorAll('input, button:not([disabled]), a[href]');
        var first = f[0];
        var last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    });

    overlay.querySelectorAll('[data-close-palette]').forEach(function (b) {
      b.addEventListener('click', close);
    });

    return { open: open };
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('afterbegin', SPRITE);
    updateThemeButtons();

    document.addEventListener('click', function (ev) {
      var t = ev.target instanceof Element ? ev.target : null;
      if (!t) return;

      var toggle = t.closest('[data-theme-toggle]');
      if (toggle) {
        var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {
          /* private mode */
        }
        updateThemeButtons();
        return;
      }

      var popBtn = t.closest('[data-popover]');
      if (popBtn) {
        var pop = document.getElementById(popBtn.getAttribute('aria-controls'));
        var willOpen = pop.hidden;
        closeAllPopovers(pop);
        pop.hidden = !willOpen;
        popBtn.setAttribute('aria-expanded', String(willOpen));
        return;
      }
      if (!t.closest('.popover')) closeAllPopovers(null);

      var chip = t.closest('button.chip[aria-pressed]');
      if (chip && !chip.dataset.single) {
        chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      }

      var single = t.closest('[data-single]');
      if (single) {
        single.parentElement.querySelectorAll('[data-single]').forEach(function (c) {
          c.setAttribute('aria-pressed', String(c === single));
        });
      }

      var tab = t.closest('[role="tab"]');
      if (tab) {
        tab.parentElement.querySelectorAll('[role="tab"]').forEach(function (x) {
          x.setAttribute('aria-selected', String(x === tab));
          x.tabIndex = x === tab ? 0 : -1;
        });
      }

      var opener = t.closest('[data-open-dialog]');
      if (opener) {
        var dlg = document.getElementById(opener.dataset.openDialog);
        if (dlg && dlg.showModal) dlg.showModal();
      }
    });

    // Arrow keys inside a tablist.
    document.querySelectorAll('[role="tablist"]').forEach(function (list) {
      list.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]:not([disabled])'));
        var i = tabs.indexOf(document.activeElement);
        var next = tabs[(i + (ev.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeAllPopovers(null);
    });

    var overlay = document.querySelector('[data-palette]');
    if (overlay) {
      var palette = setupPalette(overlay);
      document.querySelectorAll('[data-open-palette]').forEach(function (b) {
        b.addEventListener('click', palette.open);
      });
      document.addEventListener('keydown', function (ev) {
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
          ev.preventDefault();
          palette.open();
        }
      });
    }
  });
})();
