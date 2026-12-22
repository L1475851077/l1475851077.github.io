// products/products.js

// ===== 商品字段转义 =====
// 数据来自 CMS，拼进 innerHTML 前统一转义，防止内容含 <>/&"' 时破坏页面结构
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

// ===== 分页配置 =====
const ITEMS_PER_PAGE = 12; // 每页显示商品数量，可按需调整
let currentPage = 1;

// ===== 全局状态 =====
// 数据源：products-data.js 合并 data.js（列表/分类）与 products.json（详情）后在 DCL 注入
let CATEGORIES_DATA = [];
let PRODUCTS_DATA = [];
let currentCategory = 'all';
let searchTerm = '';
// 手风琴状态：子分类面板已展开的大分类 id 集合
const expandedCategories = new Set();

// ===== 多级分类工具（支持任意深度：一级 / 二级 / 三级…） =====
// 顶级分类（含 all 伪分类；无 parent 字段的视为一级分类）
function parentCategories() {
    return CATEGORIES_DATA.filter(cat => !cat.parent);
}

// 某分类下的直属子分类
function childCategories(parentId) {
    return CATEGORIES_DATA.filter(cat => cat.parent === parentId);
}

// 分类 id → 祖先数组（从顶级到直属父级，不含自身；带防环保护）
function categoryAncestors(id) {
    const ancestors = [];
    const visited = new Set([id]);
    let cur = CATEGORIES_DATA.find(c => c.id === id);
    while (cur && cur.parent && !visited.has(cur.parent)) {
        visited.add(cur.parent);
        const parent = CATEGORIES_DATA.find(c => c.id === cur.parent);
        if (!parent) break;
        ancestors.unshift(parent);
        cur = parent;
    }
    return ancestors;
}

// 分类 id → 自身 + 全部子孙 id 集合。选中父分类时命中整个子树，
// 这样挂在子孙分类上和仍挂在父分类上的商品都能被一起筛出
function categorySubtree(id) {
    const ids = new Set([id]);
    let grew = true;
    while (grew) {
        grew = false;
        CATEGORIES_DATA.forEach(cat => {
            if (cat.parent && ids.has(cat.parent) && !ids.has(cat.id)) {
                ids.add(cat.id);
                grew = true;
            }
        });
    }
    return ids;
}

// 分类 id → 完整层级展示名（如 "Kitchen Equipment · Fryer Series · Electric Fryer"）
function categoryChainName(id) {
    const cat = CATEGORIES_DATA.find(c => c.id === id);
    if (!cat) return '';
    return [...categoryAncestors(id), cat].map(c => c.name).join(' · ');
}

// 统计某分类（含所有子孙分类）下的商品数量
function categoryCount(id) {
    if (id === 'all') return PRODUCTS_DATA.length;
    const ids = categorySubtree(id);
    return PRODUCTS_DATA.filter(p => ids.has(p.category)).length;
}

// ===== 递归渲染分类节点（任意多级手风琴 + 型号数角标） =====
function renderCategoryNode(cat, depth, visited) {
    if (!cat || visited.has(cat.id)) return '';
    const nextVisited = new Set(visited);
    nextVisited.add(cat.id);

    const children = childCategories(cat.id);
    const count = categoryCount(cat.id);
    const activeCls = cat.id === currentCategory ? 'active' : '';

    if (!children.length) {
        return `<li class="cat-leaf cat-depth-${depth}"><a href="#" data-id="${escapeHtml(cat.id)}" class="${activeCls}"><span>${escapeHtml(cat.name)}</span><span class="cat-count">${count}</span></a></li>`;
    }

    const expanded = expandedCategories.has(cat.id);
    return `
        <li class="cat-group cat-depth-${depth}${expanded ? ' expanded' : ''}" data-group="${escapeHtml(cat.id)}">
            <div class="cat-row">
                <a href="#" data-id="${escapeHtml(cat.id)}" class="${activeCls}"><span>${escapeHtml(cat.name)}</span><span class="cat-count">${count}</span></a>
                <button type="button" class="cat-toggle" data-toggle="${escapeHtml(cat.id)}" aria-expanded="${expanded}" aria-label="Toggle ${escapeHtml(cat.name)} subcategories">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
            </div>
            <div class="sub-wrap">
                <ul class="sub-list sub-depth-${depth + 1}">
                    ${children.map(child => renderCategoryNode(child, depth + 1, nextVisited)).join('')}
                </ul>
            </div>
        </li>
    `;
}

function renderCategories() {
    const categoryList = document.getElementById('categoryList');
    if (!categoryList) return;
    categoryList.innerHTML = parentCategories()
        .map(cat => renderCategoryNode(cat, 1, new Set()))
        .join('');
}

// 原地同步分类区的展开态与高亮（不重建 DOM，sub-wrap 的 CSS 高度过渡才能生效）
function syncCategoryListState() {
    const categoryList = document.getElementById('categoryList');
    if (!categoryList) return;
    categoryList.querySelectorAll('.cat-group[data-group]').forEach(li => {
        const id = li.dataset.group;
        const expanded = expandedCategories.has(id);
        li.classList.toggle('expanded', expanded);
        const toggle = li.querySelector(':scope > .cat-row > .cat-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    categoryList.querySelectorAll('a[data-id]').forEach(a => {
        a.classList.toggle('active', a.dataset.id === currentCategory);
    });
}

// ===== 分类选择：重置页码、联动展开祖先与子面板、同步 URL =====
function selectCategory(id) {
    currentCategory = id;
    currentPage = 1;
    // 选中任意深度的子分类时，确保其所有祖先分类均处于展开状态
    categoryAncestors(id).forEach(ancestor => expandedCategories.add(ancestor.id));
    // 点击自身有子分类的节点（无论一级还是二级）：切换展开/收起其直属子分类
    if (childCategories(id).length) {
        if (expandedCategories.has(id)) expandedCategories.delete(id);
        else expandedCategories.add(id);
    }
    syncCategoryUrl();
    syncCategoryListState();
    renderProducts();
}

// 分类状态同步到 URL（?cat=xxx），刷新/分享链接可还原
function syncCategoryUrl() {
    try {
        const url = new URL(location.href);
        if (currentCategory === 'all') url.searchParams.delete('cat');
        else url.searchParams.set('cat', currentCategory);
        history.replaceState(null, '', url.pathname + url.search);
    } catch (e) { /* 非 http(s) 环境忽略 */ }
}

// 从 URL 恢复分类状态（非法值静默回退 all）
function restoreCategoryFromUrl() {
    let catId = null;
    try {
        catId = new URLSearchParams(location.search).get('cat');
    } catch (e) {
        return;
    }
    if (!catId || !CATEGORIES_DATA.some(c => c.id === catId)) return;
    currentCategory = catId;
    categoryAncestors(catId).forEach(ancestor => expandedCategories.add(ancestor.id));
    if (childCategories(catId).length) expandedCategories.add(catId);
}

// ===== 渲染分页控件（带 type="button" + 事件委托）=====
function renderPagination(totalPages) {
    const container = document.getElementById('paginationContainer');
    if (totalPages <= 1) {
        if (container) container.innerHTML = '';
        return;
    }

    let buttonsHTML = '';

    // 上一页
    if (currentPage > 1) {
        buttonsHTML += `<button type="button" data-page="${currentPage - 1}" class="pagination-btn">&laquo; Prev</button>`;
    }

    // 页码
    for (let i = 1; i <= totalPages; i++) {
        buttonsHTML += `<button type="button" data-page="${i}" class="pagination-btn ${i === currentPage ? 'active' : ''}">${i}</button>`;
    }

    // 下一页
    if (currentPage < totalPages) {
        buttonsHTML += `<button type="button" data-page="${currentPage + 1}" class="pagination-btn">Next &raquo;</button>`;
    }

    if (container) {
        container.innerHTML = buttonsHTML;

        // 事件委托绑定
        container.querySelectorAll('.pagination-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = parseInt(e.target.dataset.page, 10);
                if (!isNaN(page)) {
                    currentPage = page;
                    renderProducts();
                }
            });
        });
    }
}

// ===== 渲染商品列表 =====
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    const titleElement = document.getElementById('productsTitle');

    // 自动创建分页容器（如果不存在）
    let paginationContainer = document.getElementById('paginationContainer');
    if (!paginationContainer) {
        const scrollArea = document.querySelector('.products-scroll-area');
        if (scrollArea) {
            const pg = document.createElement('div');
            pg.id = 'paginationContainer';
            pg.style.marginTop = '24px';
            pg.style.textAlign = 'center';
            scrollArea.parentNode.insertBefore(pg, scrollArea.nextSibling);
            paginationContainer = pg;
        }
    }

    // 过滤商品（分类子树 + 搜索）
    const subtree = categorySubtree(currentCategory);
    const filtered = PRODUCTS_DATA.filter(product => {
        const matchesCategory = currentCategory === 'all' || subtree.has(product.category);
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                              product.description.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    // 更新标题（子分类显示全链名，如 Fryer Series · CMR Series）与型号计数
    if (titleElement) {
        const title = currentCategory === 'all' ? 'All Products' : (categoryChainName(currentCategory) || 'All Products');
        titleElement.textContent = title;
        document.title = `${title} | Guangzhou Kingfood Catering Equipment`;
    }
    const countEl = document.getElementById('productsCount');
    if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'Model' : 'Models'}`;
    }

    // 分页计算（使用当前 currentPage，不再强制重置）
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedItems = filtered.slice(start, start + ITEMS_PER_PAGE);

    // 渲染商品
    productGrid.innerHTML = '';

    if (totalItems === 0) {
        productGrid.innerHTML = '<p>No products found in this category.</p>';
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }

    const htmlString = paginatedItems.map(product => {
        const catLabel = categoryChainName(product.category);
        return `
       <a href="./product_details/product.html?id=${encodeURIComponent(product.id)}" class="product-card-link">
            <div class="product-card">
                <div class="product-card-media">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
                </div>
                ${catLabel ? `<span class="product-card-cat">${escapeHtml(catLabel)}</span>` : ''}
                <h3>${escapeHtml(product.name)}</h3>
                <p>${escapeHtml(product.description)}</p>
                <div class="product-card-foot"><span>Inspect Spec</span><span>→</span></div>
            </div>
        </a>
    `;
    }).join('');

    productGrid.innerHTML = htmlString;

    // 触发动画
    requestAnimationFrame(() => {
        const cards = productGrid.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.classList.add('animate-in');
        });
    });

    // 渲染分页控件
    renderPagination(totalPages);
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', async () => {
    const searchInput = document.getElementById('searchInput');
    const categoryList = document.getElementById('categoryList');

    if (!categoryList) {
        console.error('Element #categoryList not found.');
        return;
    }

    // 统一数据入口（根目录 products-data.js）；该文件未引入时回退 data.js 的全局变量
    const data = window.productsDataReady
        ? await window.productsDataReady
        : {
            categories: typeof CATEGORIES !== 'undefined' ? CATEGORIES : [],
            products: typeof PRODUCTS !== 'undefined' ? PRODUCTS : []
        };
    CATEGORIES_DATA = data.categories;
    PRODUCTS_DATA = data.products;

    restoreCategoryFromUrl();
    renderCategories();
    renderProducts();

    // 同步页脚产品系列链接（与 data.js 顶级分类保持一致）
    const footerCats = document.getElementById('catalogFooterCats');
    if (footerCats) {
        const topCats = parentCategories().filter(c => c.id !== 'all');
        if (topCats.length) {
            footerCats.innerHTML = topCats.map(c =>
                `<li><a href="index.html?cat=${encodeURIComponent(c.id)}" data-footer-cat="${escapeHtml(c.id)}">${escapeHtml(c.name)}</a></li>`
            ).join('');
            footerCats.addEventListener('click', (e) => {
                const a = e.target.closest('a[data-footer-cat]');
                if (!a) return;
                e.preventDefault();
                selectCategory(a.dataset.footerCat);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // 鼠标按下不转移焦点：面板展开让侧边栏出现滚动后，Chrome 会把焦点元素
    // "显现"回视野并滚动整个页面，表现为上方分类被整体顶走；键盘 Tab 导航不受影响
    categoryList.addEventListener('mousedown', (e) => {
        if (e.target.closest('a[data-id], .cat-toggle')) e.preventDefault();
    });

    // 移动端分类折叠按钮（桌面端按钮隐藏、分类常显）
    const catCollapse = document.getElementById('catCollapse');
    // 选中分类后自动收起移动端面板（.open 只在移动端样式里生效，桌面端无影响）
    const collapseMobilePanel = () => {
        if (!categoryList.classList.contains('open')) return;
        categoryList.classList.remove('open');
        if (catCollapse) catCollapse.setAttribute('aria-expanded', 'false');
    };

    // 分类区点击统一用事件委托（监听器绑一次，状态原地更新以保留 CSS 过渡）
    categoryList.addEventListener('click', (e) => {
        // 箭头按钮：只切换展开/收起，不改选中分类（面板保持打开，便于连续浏览子分类）
        const toggle = e.target.closest('.cat-toggle');
        if (toggle) {
            e.preventDefault();
            const id = toggle.dataset.toggle;
            if (expandedCategories.has(id)) expandedCategories.delete(id);
            else expandedCategories.add(id);
            syncCategoryListState();
            return;
        }
        // 分类链接：大分类/子分类统一走 selectCategory
        const link = e.target.closest('a[data-id]');
        if (!link) return;
        e.preventDefault();
        selectCategory(link.dataset.id);
        collapseMobilePanel();
    });

    if (catCollapse) {
        catCollapse.addEventListener('click', () => {
            const open = categoryList.classList.toggle('open');
            catCollapse.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // 移动端悬浮搜索/分类栏：量取吸顶页头与栏高写入 CSS 变量，
    // --header-h 供悬浮栏定位，--mobile-bar-h（纯栏高）供主内容避让与面板限高；桌面端清除
    const floatEl = document.querySelector('.sidebar-float');
    const pageHeader = document.querySelector('header');
    const syncMobileBar = () => {
        if (!floatEl) return;
        const root = document.documentElement;
        if (!window.matchMedia('(max-width: 768px)').matches) {
            root.style.removeProperty('--header-h');
            root.style.removeProperty('--mobile-bar-h');
            return;
        }
        const headerH = pageHeader ? pageHeader.offsetHeight : 0;
        root.style.setProperty('--header-h', headerH + 'px');
        root.style.setProperty('--mobile-bar-h', floatEl.offsetHeight + 'px');
    };
    syncMobileBar();
    window.addEventListener('resize', syncMobileBar);
    window.addEventListener('load', syncMobileBar);

    // 搜索输入监听
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchTerm = searchInput.value.trim().toLowerCase();
            currentPage = 1; // 搜索时重置页码
            renderProducts();
        });
    }
});

// 页面加载完成后触发动画类（与 loading.js 配合）
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
