// products/product_details/image-zoom.js
// 商品详情主图精准放大镜（object-fit: contain 坐标无偏移，固定 1.2x）+ 点击高清灯箱
(() => {
  const ZOOM = 1.2;

  function initProductImageZoom() {
    const frame = document.querySelector('.product-image-frame');
    const img = document.getElementById('productImage');
    if (!frame || !img || frame.dataset.zoomInit === '1') return;
    frame.dataset.zoomInit = '1';

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. 放大镜镜片元素（仅精细指针设备启用悬停跟随）
    const lens = document.createElement('div');
    lens.className = 'zoom-lens';
    lens.setAttribute('aria-hidden', 'true');
    frame.appendChild(lens);

    // 2. 右下角轻量放大镜提示徽章
    const hint = document.createElement('span');
    hint.className = 'zoom-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>' +
      '<span>' + (canHover ? 'Hover to Zoom' : 'Tap to Zoom') + '</span>';
    frame.appendChild(hint);

    // 3. 点击高清白底灯箱（桌面与触屏通用）
    let lightbox = null;
    let lightboxImg = null;
    function ensureLightbox() {
      if (lightbox) return lightbox;
      lightbox = document.createElement('div');
      lightbox.className = 'zoom-lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Product image preview');
      lightbox.innerHTML =
        '<div class="zoom-lightbox-card">' +
        '<button type="button" class="zoom-lightbox-close" aria-label="Close preview">&times;</button>' +
        '<img src="" alt="">' +
        '</div>';
      lightboxImg = lightbox.querySelector('img');
      const closeBtn = lightbox.querySelector('.zoom-lightbox-close');
      const close = () => lightbox.classList.remove('is-open');
      closeBtn.addEventListener('click', close);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
      });
      document.body.appendChild(lightbox);
      return lightbox;
    }

    function getActiveSrc() {
      return img.currentSrc || img.getAttribute('src') || '';
    }

    let cachedBgSrc = '';
    function syncLensBg() {
      const src = getActiveSrc();
      if (!src || src === cachedBgSrc) return;
      cachedBgSrc = src;
      const safeUrl = src.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      lens.style.backgroundImage = `url("${safeUrl}")`;
    }

    function hideLens() {
      lens.classList.remove('is-active');
      frame.classList.remove('zoom-active');
    }

    function updateLens(e) {
      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      if (!natW || !natH) {
        hideLens();
        return;
      }

      const imgRect = img.getBoundingClientRect();
      if (!imgRect.width || !imgRect.height) {
        hideLens();
        return;
      }

      // 精确计算 object-fit: contain 下的真实图像绘制区域，杜绝非等比留白导致的采样偏移
      const scale = Math.min(imgRect.width / natW, imgRect.height / natH);
      const renderW = natW * scale;
      const renderH = natH * scale;
      const renderX = imgRect.left + (imgRect.width - renderW) / 2;
      const renderY = imgRect.top + (imgRect.height - renderH) / 2;

      const pad = 6;
      const inside =
        e.clientX >= renderX - pad &&
        e.clientX <= renderX + renderW + pad &&
        e.clientY >= renderY - pad &&
        e.clientY <= renderY + renderH + pad;

      if (!inside) {
        hideLens();
        return;
      }

      syncLensBg();

      const frameRect = frame.getBoundingClientRect();
      const lensSize = lens.offsetWidth || 184;
      const r = lensSize / 2;
      const relX = Math.max(0, Math.min(renderW, e.clientX - renderX));
      const relY = Math.max(0, Math.min(renderH, e.clientY - renderY));

      lens.style.left = `${e.clientX - frameRect.left - r}px`;
      lens.style.top = `${e.clientY - frameRect.top - r}px`;
      lens.style.backgroundSize = `${renderW * ZOOM}px ${renderH * ZOOM}px`;
      lens.style.backgroundPosition = `${r - relX * ZOOM}px ${r - relY * ZOOM}px`;

      lens.classList.add('is-active');
      frame.classList.add('zoom-active');
    }

    img.addEventListener('load', () => {
      cachedBgSrc = '';
      syncLensBg();
    });

    if (canHover) {
      frame.addEventListener('mouseenter', updateLens);
      frame.addEventListener('mousemove', updateLens);
      frame.addEventListener('mouseleave', hideLens);
    }

    frame.addEventListener('click', () => {
      const src = getActiveSrc();
      if (!src || !img.naturalWidth) return;
      hideLens();
      const lb = ensureLightbox();
      lightboxImg.src = src;
      lightboxImg.alt = img.alt || '';
      lb.classList.add('is-open');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProductImageZoom);
  } else {
    initProductImageZoom();
  }
})();
