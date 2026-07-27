/* =============================================================
   main.js — index.html (메인) 전용
   헤더 스크롤 상태 · 히어로 캔버스(퍼스펙티브 그리드 + 파티클) ·
   4종 카피 롤링 · 모바일 GNB · 스크롤 리빌
   ============================================================= */
(function () {
  'use strict';

  // header state on scroll
  var header = document.getElementById('mainHeader');
  if (header) {
    addEventListener('scroll', function () {
      header.classList.toggle('scrolled', scrollY > innerHeight * 0.75);
    }, { passive: true });
  }

  // perspective grid + drifting particles on canvas
  var cv = document.getElementById('grid-canvas');
  if (cv) {
    var ctx = cv.getContext('2d');
    var W, H, t = 0;
    var parts = Array.from({ length: 70 }, function () {
      return { x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.0006 + 0.0002 };
    });
    var resize = function () { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    addEventListener('resize', resize);
    resize();

    (function draw() {
      ctx.clearRect(0, 0, W, H);
      var horizon = H * 0.55, rows = 14, cols = 26;
      ctx.lineWidth = 1;
      for (var i = 0; i <= rows; i++) {
        var p = i / rows, y = horizon + (H - horizon) * Math.pow(p, 1.8);
        ctx.strokeStyle = 'rgba(60,120,255,' + (0.03 + p * 0.10) + ')';
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      for (var j = 0; j <= cols; j++) {
        var x0 = (j / cols) * W;
        var x1 = W / 2 + (x0 - W / 2) * 3.2;
        ctx.strokeStyle = 'rgba(60,120,255,0.06)';
        ctx.beginPath(); ctx.moveTo(x0, horizon); ctx.lineTo(x1, H); ctx.stroke();
      }
      var py = horizon + (H - horizon) * Math.pow((t * 0.25) % 1, 1.8);
      var g = ctx.createLinearGradient(0, py - 40, 0, py + 40);
      g.addColorStop(0, 'rgba(90,150,255,0)');
      g.addColorStop(0.5, 'rgba(90,150,255,.18)');
      g.addColorStop(1, 'rgba(90,150,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, py - 40, W, 80);
      for (var k = 0; k < parts.length; k++) {
        var pt = parts[k];
        pt.y -= pt.v; if (pt.y < 0) pt.y = 1;
        var a = 0.18 + 0.5 * Math.abs(Math.sin((pt.x + pt.y) * 9 + t * 2));
        ctx.fillStyle = 'rgba(140,190,255,' + a + ')';
        ctx.beginPath(); ctx.arc(pt.x * W, pt.y * H, pt.r, 0, 7); ctx.fill();
      }
      t += 0.004;
      requestAnimationFrame(draw);
    })();
  }

  // ---------- Hero 4종 카피 롤링 ----------
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('#dots span');
  if (slides.length && dots.length) {
    var idx = 0;
    var timer = null;
    var INTERVAL = 5000;

    var show = function (i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, si) { s.classList.toggle('is-active', si === idx); });
      dots.forEach(function (d, di) { d.classList.toggle('on', di === idx); });
    };
    var next = function () { show(idx + 1); };
    var start = function () { stop(); timer = setInterval(next, INTERVAL); };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };

    dots.forEach(function (d, di) {
      d.addEventListener('click', function () { show(di); start(); });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    show(0);
    start();
  }

  // ---------- Mobile GNB (햄버거 드로어) ----------
  var mToggle = document.querySelector('.main-header__toggle');
  var mNav = document.getElementById('mobileNav');
  var mOverlay = document.querySelector('.mnav-overlay');
  if (mToggle && mNav && mOverlay) {
    var openNav = function () {
      mOverlay.hidden = false;
      void mOverlay.offsetWidth; // 강제 리플로우 → opacity 트랜지션 재생
      mNav.classList.add('is-open');
      mOverlay.classList.add('is-open');
      mNav.setAttribute('aria-hidden', 'false');
      mToggle.setAttribute('aria-expanded', 'true');
      mToggle.setAttribute('aria-label', '메뉴 닫기');
      document.body.style.overflow = 'hidden';
    };
    var closeNav = function () {
      mNav.classList.remove('is-open');
      mOverlay.classList.remove('is-open');
      mNav.setAttribute('aria-hidden', 'true');
      mToggle.setAttribute('aria-expanded', 'false');
      mToggle.setAttribute('aria-label', '메뉴 열기');
      document.body.style.overflow = '';
      window.setTimeout(function () {
        if (!mNav.classList.contains('is-open')) mOverlay.hidden = true;
      }, 300);
    };
    var navOpen = function () { return mNav.classList.contains('is-open'); };

    mToggle.addEventListener('click', function () { navOpen() ? closeNav() : openNav(); });
    document.querySelectorAll('[data-nav-close]').forEach(function (el) {
      el.addEventListener('click', closeNav);
    });
    mNav.querySelectorAll('.mnav__list a').forEach(function (l) {
      l.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navOpen()) closeNav();
    });
    addEventListener('resize', function () {
      if (innerWidth > 768 && navOpen()) closeNav();
    });
  }

  // ---------- scroll reveal ----------
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
