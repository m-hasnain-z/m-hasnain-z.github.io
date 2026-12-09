/* M Hasnain portfolio: navigation, reveal, background network, form, CV button */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4200);
  }

  /* ---------- Theme (dark / light) ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  function currentTheme() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function applyTheme(t, save) {
    root.setAttribute('data-theme', t);
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
    var label = t === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f3f6fc' : '#050912');
    document.dispatchEvent(new Event('themechange'));
  }
  applyTheme(currentTheme(), false);
  themeBtn.addEventListener('click', function () {
    applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
  });

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', function () {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  navLinks.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Active link on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var links = {};
  Array.prototype.forEach.call(navLinks.querySelectorAll('a'), function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          links[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    /* ---------- Reveal on scroll ---------- */
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { revealer.observe(el); });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
  }

  /* ---------- Scroll to top ---------- */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function () { toTop.hidden = window.scrollY < 600; }, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Hero neural network illustration ---------- */
  (function buildNet() {
    var g = document.getElementById('net');
    if (!g) return;
    var NS = 'http://www.w3.org/2000/svg';
    var layers = [
      { x: 148, ys: [150, 205, 260] },
      { x: 200, ys: [135, 180, 230, 280] },
      { x: 252, ys: [150, 205, 260] }
    ];
    function el(name, attrs) {
      var n = document.createElementNS(NS, name);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    for (var l = 0; l < layers.length - 1; l++) {
      layers[l].ys.forEach(function (y1) {
        layers[l + 1].ys.forEach(function (y2) {
          g.appendChild(el('line', { x1: layers[l].x, y1: y1, x2: layers[l + 1].x, y2: y2 }));
        });
      });
    }
    layers.forEach(function (layer, li) {
      layer.ys.forEach(function (y, i) {
        var hot = li === 2 && i === 1;
        var c = el('circle', { cx: layer.x, cy: y, r: hot ? 7 : 5, 'class': hot ? 'hot' : ((i + li) % 2 ? 'pulse' : '') });
        if (!hot && (i + li) % 2) c.style.animationDelay = (i * 0.5 + li * 0.3) + 's';
        g.appendChild(c);
      });
    });
  })();

  /* ---------- Background particle network ---------- */
  (function particles() {
    var canvas = document.getElementById('bg');
    var ctx = canvas.getContext('2d');
    var w, h, dpr, pts = [], raf = null;
    var LINK = 130;
    var pc = { line: '74,163,255', dot: '120,185,255', a: 0.16 };
    function readColors() {
      var s = getComputedStyle(document.documentElement);
      pc.line = s.getPropertyValue('--p-line').trim() || pc.line;
      pc.dot = s.getPropertyValue('--p-dot').trim() || pc.dot;
      pc.a = parseFloat(s.getPropertyValue('--p-a')) || pc.a;
    }
    readColors();

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(24, Math.min(70, Math.round(w * h / 22000)));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: 1 + Math.random() * 1.3 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.strokeStyle = 'rgba(' + pc.line + ',' + (pc.a * (1 - d / LINK)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(' + pc.dot + ',0.55)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    }
    resize(); draw();
    document.addEventListener('themechange', function () { readColors(); if (reduceMotion) draw(); });
    var t;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { resize(); if (reduceMotion) draw(); }, 150);
    });
    document.addEventListener('visibilitychange', function () {
      if (reduceMotion) return;
      if (document.hidden) { cancelAnimationFrame(raf); } else { raf = requestAnimationFrame(draw); }
    });
  })();

  /* ---------- CV button (placeholder until a file is set) ---------- */
  var cvBtn = document.getElementById('cvBtn');
  cvBtn.addEventListener('click', function () {
    var file = cvBtn.getAttribute('data-cv');
    if (file) {
      var a = document.createElement('a');
      a.href = file; a.download = ''; document.body.appendChild(a); a.click(); a.remove();
    } else {
      toast('CV placeholder: add your PDF to the assets folder, then set data-cv on this button in index.html.');
    }
  });

  /* ---------- Placeholder social links ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.link--placeholder'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      toast(a.getAttribute('data-placeholder') + ' is a placeholder. Add your real link in index.html.');
    });
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  function setStatus(msg, type) { status.textContent = msg; status.className = 'form__status ' + type; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;
    Array.prototype.forEach.call(form.querySelectorAll('input, textarea'), function (f) {
      var ok = f.value.trim() !== '' && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.parentElement.classList.toggle('invalid', !ok);
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok) valid = false;
    });
    if (!valid) { setStatus('Please complete every field with a valid email address.', 'err'); return; }

    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) {
      setStatus('Form is not connected yet. See the README to link it to a free form service, then it will deliver messages.', 'info');
      return;
    }
    setStatus('Sending...', 'info');
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('bad response');
        form.reset();
        setStatus('Thank you, your message was sent.', 'ok');
      })
      .catch(function () { setStatus('Something went wrong. Please try again later.', 'err'); });
  });
})();
