/* ============================================
   王国娟 · 个人网站 —— 页面切换逻辑
   纯静态，无后端依赖。
   ============================================ */

(function () {
  'use strict';

  var pages = document.querySelectorAll('.page');
  var navLinks = document.querySelectorAll('.nav a');

  function showPage(name) {
    // 默认回到「关于我」
    var valid = ['about', 'photos', 'essays', 'works'];
    if (valid.indexOf(name) === -1) name = 'about';

    pages.forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + name);
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-page') === name);
    });

    // 滚动回顶部，让切换体验更干净
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 监听导航点击
  navLinks.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var name = a.getAttribute('data-page');
      if (name) {
        showPage(name);
        // 同步更新地址栏 hash，方便刷新后停留在当前页
        if (history.pushState) {
          history.pushState(null, '', '#' + name);
        }
      }
    });
  });

  // 首次加载 / 刷新时，根据 hash 显示对应页面
  function loadFromHash() {
    var name = (location.hash || '#about').replace('#', '');
    showPage(name);
  }

  window.addEventListener('hashchange', loadFromHash);
  loadFromHash();
})();
