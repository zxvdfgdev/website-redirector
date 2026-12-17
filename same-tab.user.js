// ==UserScript==
// @name         Same Tab — 全程同标签页
// @namespace    https://github.com/zxvdfgdev/website-redirector
// @version      1.0.0
// @description  所有链接都在当前标签页打开，永不打开新标签页。All links open in the same tab, never a new tab.
// @author       zxvdfgdev
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // 1) window.open -> same tab
  const origOpen = window.open;
  window.open = function (url) {
    if (url) { location.href = url; }
    return window;
  };

  // 2) Strip target from links/forms (existing + future)
  function fix(root) {
    root.querySelectorAll?.('a[target],area[target],form[target]').forEach(el => {
      el.removeAttribute('target');
    });
    root.querySelectorAll?.('base[target]').forEach(el => el.removeAttribute('target'));
  }
  const start = () => {
    fix(document);
    new MutationObserver(muts => {
      for (const m of muts) {
        if (m.type === 'attributes') fix(m.target.parentNode || document);
        m.addedNodes?.forEach(n => { if (n.nodeType === 1) fix(n); });
      }
    }).observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['target']
    });
  };
  if (document.documentElement) start();
  else document.addEventListener('DOMContentLoaded', start);

  // 3) Capture-phase click guard: middle-click / ctrl+click etc. still same tab
  document.addEventListener('click', function (e) {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      e.preventDefault();
      e.stopPropagation();
      location.href = a.href;
    } else {
      a.removeAttribute('target');
    }
  }, true);
  document.addEventListener('auxclick', function (e) {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = a.href;
  }, true);
})();
