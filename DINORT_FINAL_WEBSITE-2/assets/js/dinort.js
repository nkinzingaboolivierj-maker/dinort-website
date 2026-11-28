/* DINORT shared behaviour. Plain JavaScript, no dependencies.
   Everything here is progressive enhancement: with JavaScript off, the film cards are
   ordinary links to the video files and the showreel keeps its native controls. */
(function () {
  'use strict';

  /* ---- Player dialog for film cards ------------------------------------ */
  var cards = document.querySelectorAll('.film-card');
  if (cards.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'film-dialog';
    dlg.setAttribute('aria-labelledby', 'film-dialog-title');
    dlg.innerHTML =
      '<div class="film-dialog-box">' +
      '<button type="button" class="film-dialog-close" aria-label="Close video">Close</button>' +
      '<video controls playsinline preload="metadata"></video>' +
      '<div class="film-dialog-info">' +
      '<span class="film-dialog-cat"></span>' +
      '<h2 class="film-dialog-title" id="film-dialog-title"></h2>' +
      '<p class="film-dialog-desc"></p>' +
      '<span class="film-dialog-kind"></span>' +
      '</div></div>';
    document.body.appendChild(dlg);
    var vid = dlg.querySelector('video');
    var opener = null;

    var closeDialog = function () {
      if (dlg.open) dlg.close();
    };
    dlg.querySelector('.film-dialog-close').addEventListener('click', closeDialog);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeDialog();
    });
    dlg.addEventListener('close', function () {
      vid.pause();
      vid.removeAttribute('src');
      vid.load();
      if (opener) opener.focus();
    });

    Array.prototype.forEach.call(cards, function (card) {
      card.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        opener = card;
        var img = card.querySelector('img');
        vid.setAttribute('poster', img ? img.getAttribute('src') : '');
        vid.setAttribute('src', card.getAttribute('data-video'));
        vid.setAttribute('aria-label', card.getAttribute('data-title') + ' (silent video)');
        dlg.querySelector('.film-dialog-cat').textContent = card.getAttribute('data-category-label') || '';
        dlg.querySelector('.film-dialog-title').textContent = card.getAttribute('data-title') || '';
        dlg.querySelector('.film-dialog-desc').textContent = card.getAttribute('data-desc') || '';
        dlg.querySelector('.film-dialog-kind').textContent = card.getAttribute('data-kind') || '';
        dlg.showModal();
        var p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(function () {}); /* autoplay may be blocked; controls remain */
      });
    });
  }

  /* ---- Work filters ----------------------------------------------------- */
  var filterBar = document.querySelector('[data-film-filters]');
  var grid = document.querySelector('[data-film-grid]');
  if (filterBar && grid) {
    var buttons = filterBar.querySelectorAll('.film-filter');
    var items = grid.querySelectorAll('.film-item');
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        Array.prototype.forEach.call(buttons, function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        Array.prototype.forEach.call(items, function (li) {
          li.hidden = !(f === 'all' || li.getAttribute('data-category') === f);
        });
      });
    });
  }

  /* ---- Showreel: lighter file on small screens, chapter buttons --------- */
  var reel = document.getElementById('showreel-video');
  if (reel) {
    var src = reel.querySelector('source');
    var small = src && src.getAttribute('data-small');
    var conn = navigator.connection || {};
    var lowData = conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '');
    var narrow = window.matchMedia('(max-width: 720px)').matches;
    if (small && (lowData || narrow)) {
      src.setAttribute('src', small);
      reel.load();
    }
    var chapters = document.querySelectorAll('.reel-chapters button[data-seek]');
    var starts = Array.prototype.map.call(chapters, function (b) {
      return parseFloat(b.getAttribute('data-seek'));
    });
    var mark = function () {
      var t = reel.currentTime || 0, idx = 0;
      for (var i = 0; i < starts.length; i++) if (t >= starts[i] - 0.05) idx = i;
      Array.prototype.forEach.call(chapters, function (b, i) {
        if (i === idx) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    };
    Array.prototype.forEach.call(chapters, function (b) {
      b.addEventListener('click', function () {
        var go = function () {
          reel.currentTime = parseFloat(b.getAttribute('data-seek'));
          var p = reel.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        };
        if (reel.readyState === 0) {
          reel.addEventListener('loadedmetadata', go, { once: true });
          reel.load();
        } else go();
      });
    });
    reel.addEventListener('timeupdate', mark);
    reel.addEventListener('seeked', mark);
  }
})();
