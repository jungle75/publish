/* =============================================================
   nav.js — 모바일 GNB(드로어) 토글
   ============================================================= */
(function () {
  'use strict';

  var toggle = document.querySelector('.header__toggle');
  var nav = document.getElementById('mobileNav');
  var overlay = document.querySelector('.mnav-overlay');
  if (!toggle || !nav || !overlay) return;

  function openNav() {
    overlay.hidden = false;
    // display:none → 보이기 전환 직후 강제 리플로우로 opacity 트랜지션이 재생되게 함
    // (requestAnimationFrame은 백그라운드 탭에서 지연될 수 있어 사용하지 않음)
    void overlay.offsetWidth;
    nav.classList.add('is-open');
    overlay.classList.add('is-open');
    nav.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    nav.classList.remove('is-open');
    overlay.classList.remove('is-open');
    nav.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
    // 트랜지션이 끝난 뒤 오버레이를 접근성 트리에서 제거
    window.setTimeout(function () {
      if (!nav.classList.contains('is-open')) overlay.hidden = true;
    }, 300);
  }

  function isOpen() {
    return nav.classList.contains('is-open');
  }

  toggle.addEventListener('click', function () {
    if (isOpen()) closeNav();
    else openNav();
  });

  // 오버레이 및 닫기 버튼 클릭 시 닫기
  document.querySelectorAll('[data-nav-close]').forEach(function (el) {
    el.addEventListener('click', closeNav);
  });

  // 메뉴 링크 클릭 시 닫기
  nav.querySelectorAll('.mnav__list a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // ESC 키로 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) closeNav();
  });

  // 데스크톱 폭으로 넓어지면 강제로 닫아 상태 초기화
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && isOpen()) closeNav();
  });
})();
