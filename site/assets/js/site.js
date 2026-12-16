/* mihaipopsoi.com — small progressive enhancements. The page reads fully without this file. */
(function () {
  'use strict';
  var doc = document;

  // Mobile navigation
  var burger = doc.querySelector('[data-burger]');
  var nav = doc.getElementById('nav');
  function closeNav() {
    if (!nav || !burger) return;
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  // Mark the section being read in the navigation
  if (nav && 'IntersectionObserver' in window) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
        if (links[entry.target.id]) links[entry.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) {
      var section = doc.getElementById(id);
      if (section) io.observe(section);
    });
  }

  // The hall: 193 seats, one for every Member State
  var hall = doc.querySelector('[data-hall]');
  var dataEl = doc.getElementById('hall-data');
  if (hall && dataEl) {
    var data = JSON.parse(dataEl.textContent);
    var names = data.names;
    var cells = hall.querySelectorAll('.st');
    var nameEl = doc.querySelector('[data-hall-name]');
    var numEl = doc.querySelector('[data-hall-num]');
    var finder = doc.querySelector('[data-finder]');
    var home = Number(hall.getAttribute('data-home'));
    var picked = home;
    var shown = -1;

    var show = function (i) {
      if (i === shown || !cells[i]) return;
      if (shown >= 0) cells[shown].classList.remove('is-on');
      cells[i].classList.add('is-on');
      shown = i;
      nameEl.textContent = names[i];
      numEl.textContent = data.label.replace('{n}', i + 1);
    };
    var indexOf = function (target) {
      var g = target.closest ? target.closest('.st') : null;
      return g ? Number(g.getAttribute('data-i')) : -1;
    };
    show(home);

    hall.addEventListener('pointerover', function (e) {
      var i = indexOf(e.target);
      if (i >= 0) show(i);
    });
    hall.addEventListener('pointerleave', function () { show(picked); });
    hall.addEventListener('click', function (e) {
      var i = indexOf(e.target);
      if (i < 0) return;
      picked = i;
      show(i);
      if (finder) finder.value = names[i];
    });

    if (finder) {
      var fold = function (s) {
        return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'().,\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      };
      var folded = names.map(fold);
      finder.addEventListener('input', function () {
        var q = fold(finder.value);
        if (!q) { picked = home; show(home); return; }
        var i = folded.indexOf(q);
        if (i < 0) {
          var starts = [];
          var contains = [];
          folded.forEach(function (n, k) {
            if (n.indexOf(q) === 0) starts.push(k);
            else if (n.indexOf(q) > 0) contains.push(k);
          });
          if (starts.length === 1) i = starts[0];
          else if (!starts.length && contains.length === 1) i = contains[0];
        }
        if (i >= 0) { picked = i; show(i); }
      });
    }
  }

  // ---------- motion ----------
  // Everything below is decoration: with reduced motion, or without this file, the page is simply all there.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var viewH = function () { return window.innerHeight || doc.documentElement.clientHeight; };

  // Reading progress under the header, and the CV timelines that draw themselves as they are read
  var topBar = doc.querySelector('[data-top]');
  var timelines = reduce ? [] : Array.prototype.slice.call(doc.querySelectorAll('[data-tl]'));
  timelines.forEach(function (tl) {
    tl.classList.add('tl--live');
    tl.style.setProperty('--p', '0');
    tl.drawn = 0;
  });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var h = viewH();
    var max = doc.documentElement.scrollHeight - h;
    var atEnd = max <= 0 || window.scrollY >= max - 2;
    if (topBar) topBar.style.setProperty('--scroll', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
    var tip = atEnd ? h : h * 0.72; // the line is drawn down to this height of the window
    timelines.forEach(function (tl) {
      if (tl.drawn >= 1) return;
      var box = tl.getBoundingClientRect();
      if (box.top > h) return;
      var p = Math.max(0, Math.min(1, (tip - box.top - 8) / Math.max(1, box.height - 8)));
      if (p > tl.drawn) {
        tl.drawn = p;
        tl.style.setProperty('--p', p.toFixed(4));
      }
      for (var k = 0; k < tl.children.length; k++) {
        var item = tl.children[k];
        if (!item.classList.contains('is-on') && item.getBoundingClientRect().top + 10 <= tip) item.classList.add('is-on');
      }
    });
  }
  function requestTick() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
  onScroll();

  if (!reduce && 'IntersectionObserver' in window) {
    // Blocks rise into place as they are reached. Only blocks still below the fold are held back.
    var fold = viewH() * 0.9;
    var blocks = [];
    doc.querySelectorAll('.sec-head, .theme-head, .theme-copy, .hall, .pillars3, .pillar, .lead-copy, .quiet, .pledge, .calendar > li, .road, .news > li, .endorse > li, .endorse-empty, .cand-intro > *, .cand-cv, .pubs, .figures > li, .sources, .docs > li, .contact, .st-sec, .foot-grid').forEach(function (el) {
      if (el.getBoundingClientRect().top > fold) {
        el.classList.add('rv');
        blocks.push(el);
      }
    });
    var reveal = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        reveal.unobserve(el);
        el.style.setProperty('--d', Math.min(k++, 5) * 70 + 'ms'); // neighbours arriving together follow one another
        el.classList.add('is-in');
        window.setTimeout(function () {
          el.classList.remove('rv', 'is-in');
          el.style.removeProperty('--d');
        }, 1600);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    blocks.forEach(function (el) { reveal.observe(el); });

    // The hall fills row by row, from the rostrum outwards, the first time it is seen
    var stage = doc.querySelector('.hall-stage');
    if (stage && stage.getBoundingClientRect().top > fold) {
      stage.classList.add('hall--wait');
      var fill = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        fill.disconnect();
        stage.classList.remove('hall--wait');
        stage.classList.add('hall--go');
        window.setTimeout(function () { stage.classList.remove('hall--go'); }, 1800);
      }, { threshold: 0.35 });
      fill.observe(stage);
    }
  }
})();
