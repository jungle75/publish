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

  // Hero Key Visual : 완성 렌더 이미지(hero-cube.png) + CSS 줌 모션 → JS 불필요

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
