// Verberant Core — panel navigation (design brief v3).
// The photograph and ring stay put; only the text panel changes.
// Inputs: the nav links, left/right arrow keys, and a sideways swipe on touch screens.
// Each panel has its own address (/, /about/, /how-we-help/) so links share and Back works.
// Without JavaScript, or with ?nav=scroll, the panels simply stack and scroll.
(function () {
  'use strict';

  var root = document.documentElement;
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-panel-link]'));
  if (!panels.length) return;

  var order = panels.map(function (p) { return p.id; });
  var base = new URL(document.baseURI);
  var paths = { home: '', about: 'about/', 'how-we-help': 'how-we-help/', contact: 'contact/' };
  var scrollMode = new URLSearchParams(location.search).get('nav') === 'scroll';

  function urlFor(id) {
    var u = new URL(paths[id] || '', base);
    if (scrollMode) u.search = '?nav=scroll';
    return u;
  }

  function idFromLocation() {
    var rel = location.pathname.slice(base.pathname.length).replace(/^\/+|\/+$/g, '');
    return order.indexOf(rel) > -1 ? rel : (root.getAttribute('data-panel') || 'home');
  }

  function markCurrent(id) {
    links.forEach(function (a) {
      if (a.getAttribute('data-panel-link') === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    var p = document.getElementById(id);
    if (p && p.dataset.title) document.title = p.dataset.title;
  }

  links.forEach(function (a) {
    a.href = urlFor(a.getAttribute('data-panel-link')).href;
  });

  // ---------- Scroll mock-up: stacked panels, links jump down the page ----------
  if (scrollMode) {
    root.classList.add('nav-scroll');
    var start = idFromLocation();
    markCurrent(start);
    if (start !== 'home') document.getElementById(start).scrollIntoView();
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('data-panel-link');
        e.preventDefault();
        document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState({ panel: id }, '', urlFor(id));
        markCurrent(id);
      });
    });
    return;
  }

  // ---------- Sideways panels ----------
  root.classList.add('js-panels');
  var current = idFromLocation();
  var seq = 0; // each change gets a number, so a newer change cancels an older one

  panels.forEach(function (p) {
    p.hidden = p.id !== current;
    p.setAttribute('tabindex', '-1');
  });
  markCurrent(current);

  function ms(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name).trim();
    var n = parseFloat(v);
    if (isNaN(n)) return fallback;
    return /ms$/.test(v) ? n : n * 1000;
  }

  var logo = document.querySelector('.logotype');
  var ring = document.querySelector('.ring');
  var wide = window.matchMedia('(min-width: 721px)');
  var logoAnim = null;

  // Inner pages: the logotype moves to the top of the page and shrinks (see .is-inner in site.css).
  // The move is animated from wherever it is now to where the new layout puts it.
  function setInner(inner, animate) {
    if (!logo) return;
    if (logoAnim) { logoAnim.cancel(); logoAnim = null; }
    var first = logo.getBoundingClientRect();
    root.classList.toggle('is-inner', inner);
    if (!animate || !logo.animate) return;
    var last = logo.getBoundingClientRect();
    var dx = first.left - last.left;
    var dy = first.top - last.top;
    var s = first.width / (last.width || 1);
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(s - 1) < 0.01) return;
    logoAnim = logo.animate(
      [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' },
        { transform: 'none' }
      ],
      { duration: ms('--vc-logo-move', 620), easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' }
    );
  }

  // Inner pages: lift the left column so its subhead is centered on the ring.
  function alignLeft(panel) {
    var col = panel && panel.querySelector('.col-a');
    if (!col) return;
    col.style.marginTop = '';
    var tag = col.querySelector('.tag');
    if (!wide.matches || !tag || !ring) return;
    var r = ring.getBoundingClientRect();
    var t = tag.getBoundingClientRect();
    col.style.marginTop = Math.round((r.top + r.height / 2) - (t.top + t.height / 2)) + 'px';
  }

  function realign() { alignLeft(document.getElementById(current)); }

  setInner(current !== 'home', false);
  realign();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(realign);
  window.addEventListener('resize', realign);

  function show(id, opts) {
    opts = opts || {};
    if (id === current || order.indexOf(id) < 0) return;
    var my = ++seq;
    var to = document.getElementById(id);
    var from = panels.filter(function (p) { return !p.hidden; })[0] || document.getElementById(current);
    var forward = order.indexOf(id) > order.indexOf(current);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!opts.fromHistory) history.pushState({ panel: id }, '', urlFor(id));
    markCurrent(id);
    current = id;

    // Anything left over from an interrupted change is put away first
    panels.forEach(function (p) {
      if (p !== from) { p.hidden = true; p.className = 'panel'; }
    });

    function enter() {
      if (my !== seq) return;
      from.hidden = true;
      from.className = 'panel';
      to.hidden = false;
      to.className = 'panel is-entering' + (forward ? '' : ' from-left');
      var homeChange = (id === 'home') !== (from.id === 'home');
      if (homeChange && window.scrollY > 0) {
        window.scrollTo(0, 0); // jump, so the logotype's move starts and ends where you can see it
      } else if (window.scrollY > to.getBoundingClientRect().top + window.scrollY - 80) {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }
      // The logotype moves at the same moment the new text slides in
      setInner(id !== 'home', !reduce);
      alignLeft(to);
      if (opts.focus) to.focus({ preventScroll: true });
      setTimeout(function () {
        if (my === seq) to.className = 'panel';
      }, ms('--vc-panel-in', 480) + 60);
    }

    if (reduce || from === to) { enter(); return; }
    from.className = 'panel is-leaving' + (forward ? '' : ' to-right');
    setTimeout(enter, ms('--vc-panel-out', 220));
  }

  function step(delta) {
    var i = order.indexOf(current) + delta;
    if (i >= 0 && i < order.length) show(order[i], { focus: false });
  }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(a.getAttribute('data-panel-link'), { focus: true });
    });
  });

  window.addEventListener('popstate', function () {
    show(idFromLocation(), { fromHistory: true });
  });

  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });

  // Swipe: a clearly sideways gesture of 60px or more
  var sx = 0, sy = 0, tracking = false;
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.changedTouches[0].clientX - sx;
    var dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1);
  }, { passive: true });
})();
