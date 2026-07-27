/* =============================================================
   solution.js — 솔루션 탭 전환
   ============================================================= */
(function () {
  'use strict';

  var tabs = document.querySelectorAll('.tabs__item[data-target]');
  var panels = document.querySelectorAll('.sol-panel');
  if (!tabs.length) return;

  function activate(targetId) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-target') === targetId;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      panel.classList.toggle('is-active', panel.id === targetId);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      activate(tab.getAttribute('data-target'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
