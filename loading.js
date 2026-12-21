// loading.js —— 全站黑金加载屏控制
(function () {
  // 1. 遮罩节点：优先复用页面内联的 #global-loading，缺失时动态插入黑金版
  let loadingEl = document.getElementById('global-loading');
  if (!loadingEl) {
    loadingEl = document.createElement('div');
    loadingEl.id = 'global-loading';
    loadingEl.className = 'global-loading';
    loadingEl.innerHTML = `
    <div class="loading-brand">
      <img src="/images/logo-mark-light.svg" alt="">
      <div class="loading-word">KINGFOOD<small>Catering Equipment</small></div>
    </div>
    <div class="loading-line"><i></i></div>
  `;
    document.body.insertBefore(loadingEl, document.body.firstChild);
  }

  // 2. 隐藏加载遮罩
  function hideLoading() {
    const el = document.getElementById('global-loading');
    if (el) {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 420);
    }
  }

  // 3. 初始化页面：添加 loaded 类 + 隐藏 loading
  function initPage() {
    if (!document.body.classList.contains('loaded')) {
      document.body.classList.add('loaded');
    }
    hideLoading();
  }

  // 4. DOM 就绪即隐藏（图片已懒加载，不阻塞首屏）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage, { once: true });
  } else {
    initPage();
  }
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) setTimeout(initPage, 100);
  });

  // 5. 兜底：1 秒后强制显示
  setTimeout(() => {
    if (!document.body.classList.contains('loaded')) {
      initPage();
    }
  }, 1000);
})();
