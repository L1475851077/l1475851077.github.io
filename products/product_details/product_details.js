// products/product_details/product_details.js
// 商品字段来自 CMS 数据，拼进 innerHTML 前统一转义（与 products/products.js 同款）
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

// 兼容 data.js 与 products.json 三种图片路径形态（/products/...、../images/...、images/...）
function normalizeDetailImg(img) {
    if (!img) return '';
    if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('/')) return img;
    if (img.startsWith('../')) return '/' + img.slice(3);
    return '/' + img;
}

document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = './404.html';
        return;
    }

    // 统一数据入口：data.js 列表 + products.json 详情合并（根目录 products-data.js）
    const data = window.productsDataReady
        ? await window.productsDataReady
        : { categories: window.CATEGORIES || [], products: window.PRODUCTS || [], details: [] };

    const detail = (data.details || []).find(d => d.id === productId);
    const merged = (data.products || []).find(p => p.id === productId);

    // 只有两边都找不到（真正不存在的非法 ID）才跳 404；
    // 列表已上架但尚未录入 products.json 详情的商品自动走优雅降级渲染，避免海外买家撞 404
    if (!detail && !merged) {
        window.location.href = './404.html';
        return;
    }

    const isFallback = !detail;
    const item = detail || merged;
    const displayName = item.name || productId;
    const displaySubtitle = item.subtitle || item.description || 'Commercial Kitchen Equipment · Factory Direct';
    const displayImage = normalizeDetailImg(item.image);

    // 供联系弹窗（contact-modal.js）读取：WhatsApp 与 Email 询盘自动带上当前商品型号
    window.__kfProductContext = displayName;
    if (typeof window.setContactProductContext === 'function') {
        window.setContactProductContext(displayName);
    }

    // === 更新标题与 OG / Twitter / Canonical 元数据 ===
    const pageTitle = `${displayName} | Guangzhou Kingfood Catering Equipment`;
    const pageDesc = displaySubtitle;
    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = pageDesc;

    const toAbsolute = (u) => u.startsWith('http') ? u
        : window.location.origin + (u.startsWith('/') ? u : '/' + u);
    const setMeta = (sel, val) => {
        const el = document.querySelector(sel);
        if (el) el.setAttribute('content', val);
    };
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[property="og:url"]', window.location.href);
    setMeta('meta[property="og:image"]', toAbsolute(displayImage));
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDesc);
    setMeta('meta[name="twitter:image"]', toAbsolute(displayImage));
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.href;

    // === 渲染主信息与图片 ===
    document.getElementById('productName').textContent = displayName;
    document.getElementById('productSubtitle').textContent = displaySubtitle;
    const imgEl = document.getElementById('productImage');
    imgEl.src = displayImage;
    imgEl.alt = displayName;

    // === 解析分类全链名称（支持任意多级分类：一级 · 二级 · 三级…，以 data.js 列表侧分类为准） ===
    const recCategory = (merged && merged.category) || (detail && detail.category) || 'all';
    const cats = Array.isArray(data.categories) ? data.categories : (window.CATEGORIES || []);
    const catChain = [];
    {
        const visited = new Set();
        let cur = cats.find(c => c.id === recCategory);
        while (cur && !visited.has(cur.id)) {
            visited.add(cur.id);
            catChain.unshift(cur);
            cur = cur.parent ? cats.find(c => c.id === cur.parent) : null;
        }
    }
    const catObj = catChain.length ? catChain[catChain.length - 1] : null;
    const catDisplayName = catChain.map(c => c.name).join(' · ');

    // === 动态注入 schema.org/Product JSON-LD 结构化数据（利于搜索引擎收录型号）===
    const oldSchema = document.getElementById('productJsonLd');
    if (oldSchema) oldSchema.remove();
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'productJsonLd';
    const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: displayName,
        description: displaySubtitle,
        sku: (detail && detail.specs && detail.specs.Model) || productId.toUpperCase(),
        image: [toAbsolute(displayImage)],
        brand: { '@type': 'Brand', name: 'Kingfood' },
        category: catDisplayName || 'Commercial Kitchen Equipment',
        url: window.location.href
    };
    schemaScript.textContent = JSON.stringify(productSchema);
    document.head.appendChild(schemaScript);

    // === 渲染 Features（完整详情读 features 数组；降级模式按 description 自动拆分亮点） ===
    const featuresList = document.getElementById('productFeatures');
    if (featuresList) {
        featuresList.innerHTML = '';
        let features = (detail && Array.isArray(detail.features) && detail.features.length)
            ? detail.features
            : [];

        if (!features.length) {
            const parts = String(displaySubtitle)
                .split(/[·|•,]/)
                .map(s => s.trim())
                .filter(Boolean);
            features = parts.length ? parts : ['Commercial-grade heavy-duty construction'];
            features.push(
                'Factory-direct pricing from Guangzhou with 100% pre-shipment inspection',
                'OEM / ODM customization available for voltage (110V / 220V / 380V) and plug standards'
            );
        }

        features.forEach(f => {
            const li = document.createElement('li');
            li.textContent = f;
            featuresList.appendChild(li);
        });
    }

    // === 渲染 Technical Specifications（完整详情渲染规格表；降级模式展示精简基础规格 + 索取提示） ===
    const specsTable = document.getElementById('productSpecs');
    if (specsTable) {
        specsTable.innerHTML = '';
        const hasSpecs = detail && detail.specs && typeof detail.specs === 'object' && Object.keys(detail.specs).length > 0;
        if (hasSpecs) {
            for (const [key, value] of Object.entries(detail.specs)) {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${escapeHtml(key)}</td><td>${escapeHtml(value)}</td>`;
                specsTable.appendChild(tr);
            }
        } else {
            const fallbackSpecs = {
                'Model ID': productId.toUpperCase(),
                'Category': catDisplayName || 'Commercial Kitchen Equipment',
                'Power Options': '110V / 220V / 380V (Custom by Region)',
                'Supply Mode': 'Factory Direct · OEM / ODM Supported',
                'Specification Sheet': 'Full datasheet available upon request'
            };
            for (const [key, value] of Object.entries(fallbackSpecs)) {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${escapeHtml(key)}</td><td>${escapeHtml(value)}</td>`;
                specsTable.appendChild(tr);
            }
            const specsCard = specsTable.closest('.specs-card');
            if (specsCard && isFallback) {
                const notice = document.createElement('div');
                notice.className = 'specs-fallback-note';
                notice.textContent = 'Detailed dimension & power datasheet is being updated online — click "Request Factory Quote" below for immediate PDF specs.';
                specsCard.appendChild(notice);
            }
        }
    }

    // === 动态更新多级面包屑、顶部系列 Kicker 与返回目录按钮 ===
    const crumbName = document.getElementById('crumbProductName');
    if (crumbName) crumbName.textContent = displayName;
    const catTagEl = document.getElementById('productCategoryTag');
    if (catTagEl && catDisplayName) {
        catTagEl.textContent = `${catDisplayName} · Factory Direct`;
    }
    if (catChain.length && recCategory !== 'all') {
        const sep = document.getElementById('crumbCatSep');
        const link = document.getElementById('crumbCatLink');
        if (sep && link && link.parentElement) {
            const nav = link.parentElement;
            nav.querySelectorAll('.crumb-dyn').forEach(el => el.remove());
            // 第一级复用原有 #crumbCatSep / #crumbCatLink，后续层级动态追加可点击链接
            sep.style.display = '';
            link.style.display = '';
            link.textContent = catChain[0].name;
            link.href = `../index.html?cat=${encodeURIComponent(catChain[0].id)}`;
            let anchor = link;
            for (let i = 1; i < catChain.length; i++) {
                const c = catChain[i];
                const s = document.createElement('span');
                s.className = 'crumb-sep crumb-dyn';
                s.textContent = '/';
                const a = document.createElement('a');
                a.className = 'crumb-dyn';
                a.textContent = c.name;
                a.href = `../index.html?cat=${encodeURIComponent(c.id)}`;
                anchor.insertAdjacentElement('afterend', s);
                s.insertAdjacentElement('afterend', a);
                anchor = a;
            }
        }
        const backBtn = document.getElementById('backToCatalogBtn');
        if (backBtn && catObj) {
            backBtn.href = `../index.html?cat=${encodeURIComponent(recCategory)}`;
            backBtn.textContent = `← Back to ${catObj.name}`;
        }
    }

    if (typeof initRecommendCarousel === 'function') {
        initRecommendCarousel(productId, recCategory, data.products);
    }
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
