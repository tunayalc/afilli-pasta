// Afilli Pasta & Cafe — müşteri QR menüsü
// Veri sırası: Supabase (bağlıysa, her açılışta taze) → son başarılı bulut kopyası
// (yalnızca çevrimdışıyken) → menu-data.js içindeki yayınlanmış menü.
// Yönetim panelinin tarayıcıya kaydettiği taslaklar müşteri menüsünü ETKİLEMEZ;
// böylece "bende yeni fiyat, QR'da eski fiyat" tutarsızlığı oluşmaz.

(function () {
  "use strict";

  const S = window.AfilliShared;
  const CFG = window.AFILLI_CONFIG || {};
  const branchId = S.getBranchId();
  const branch = S.getBranch(branchId);
  const CACHE_KEY = "afilli_menu_cloud_cache_v2_" + branchId;
  const SUPABASE_SDK = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
  const FETCH_TIMEOUT_MS = 6000;

  const state = { categories: [], products: [], query: "" };
  const $ = (sel) => document.querySelector(sel);
  const esc = S.escapeHtml;

  document.addEventListener("DOMContentLoaded", init);

  async function init() {
    applyBranding();
    renderActionBar();
    renderFooter();
    setupSearch();
    setupSheets();

    const cloudConfigured = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
    if (!cloudConfigured) {
      render(S.getDefaultMenu(branchId));
      return;
    }

    renderSkeleton();
    try {
      const menu = await withTimeout(fetchCloudMenu(), FETCH_TIMEOUT_MS);
      writeCache(menu);
      render(menu);
    } catch (err) {
      console.warn("Bulut menüsü alınamadı, yedek kullanılıyor:", err);
      render(readCache() || S.getDefaultMenu(branchId));
    }
  }

  // ---------------- Veri ----------------
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (window.supabase) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("SDK yüklenemedi"));
      document.head.appendChild(s);
    });
  }

  async function fetchCloudMenu() {
    await loadScript(SUPABASE_SDK);
    const client = S.createClient();
    if (!client) throw new Error("Supabase istemcisi yok");

    const [cats, prods] = await Promise.all([
      client.from("categories").select("*").eq("branch", branchId).order("sort_order", { ascending: true }),
      client.from("products").select("*").eq("branch", branchId).order("sort_order", { ascending: true }).order("created_at", { ascending: true })
    ]);
    if (cats.error) throw cats.error;
    if (prods.error) throw prods.error;

    const categories = (cats.data && cats.data.length) ? cats.data : S.getDefaultMenu(branchId).categories;
    const products = (prods.data || []).filter(p => p.is_available !== false);
    return { categories, products };
  }

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error("zaman aşımı")), ms))
    ]);
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function writeCache(menu) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(menu)); } catch (e) { /* kota / gizli mod */ }
  }

  // ---------------- Marka ----------------
  function applyBranding() {
    document.documentElement.dataset.branch = branch.theme || branchId;
    document.title = branch.name + " · Menü";

    const cover = $("#hero-cover");
    if (cover && branch.cover) cover.src = branch.cover;

    $("#brand-name").textContent = branch.name;
    // "Patisserie" gibi yabancı kelimeler "PATİSSERİE" olmasın diye İngilizce büyük harf
    $("#brand-tagline").textContent = (branch.tagline || "").toLocaleUpperCase("en-US");

    const logoEl = $("#brand-logo");
    const textLogo = () => {
      logoEl.classList.add("brand-logo--text");
      logoEl.innerHTML = `<span>${esc(branch.shortName || branch.name)}</span>`;
    };
    if (branch.logo) {
      const img = new Image();
      img.alt = "";
      img.onload = () => { logoEl.innerHTML = ""; logoEl.appendChild(img); };
      img.onerror = textLogo;
      img.src = branch.logo;
    } else {
      textLogo();
    }

    const meta = [];
    if (branch.addressLines && branch.addressLines.length) {
      meta.push(`<span><i class="fa-solid fa-location-dot"></i>${esc(branch.addressLines[0].split(",")[0])}</span>`);
    }
    if (branch.instagram) {
      meta.push(`<a href="https://instagram.com/${encodeURIComponent(branch.instagram)}" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i>@${esc(branch.instagram)}</a>`);
    }
    $("#brand-meta").innerHTML = meta.join("");

    if (!hasContactInfo()) $("#info-btn").hidden = true;
  }

  function hasContactInfo() {
    return !!(branch.phoneIntl || branch.mapsUrl || branch.instagram || (branch.addressLines && branch.addressLines.length));
  }

  function renderActionBar() {
    const bar = $("#action-bar");
    const items = [];
    if (branch.mapsUrl) items.push(`<a class="action" href="${esc(branch.mapsUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i><span>Yol Tarifi</span></a>`);
    if (branch.phoneIntl) items.push(`<a class="action" href="tel:+${esc(branch.phoneIntl)}"><i class="fa-solid fa-phone"></i><span>Ara</span></a>`);
    if (branch.phoneIntl) items.push(`<a class="action action--primary" href="https://wa.me/${esc(branch.phoneIntl)}?text=${encodeURIComponent("Merhaba, dijital menünüz üzerinden ulaşıyorum.")}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i><span>WhatsApp</span></a>`);
    if (!items.length) { bar.remove(); document.body.classList.add("no-action-bar"); return; }
    bar.innerHTML = items.join("");
  }

  function renderFooter() {
    const year = new Date().getFullYear();
    const lines = [];
    if (branch.addressLines && branch.addressLines.length) lines.push(branch.addressLines.map(esc).join("<br>"));
    if (branch.phoneDisplay) lines.push(`<a href="tel:+${esc(branch.phoneIntl)}">${esc(branch.phoneDisplay)}</a>`);
    $("#site-footer").innerHTML = `
      <div class="footer-name">${esc(branch.name)}</div>
      ${lines.map(l => `<p>${l}</p>`).join("")}
      <p class="footer-note">Fiyatlara KDV dahildir. Alerjen bilgisi için lütfen personelimize danışın.</p>
      <p class="footer-copy">© ${year} ${esc(branch.name)}</p>`;
  }

  // ---------------- Menü çizimi ----------------
  function renderSkeleton() {
    const rows = Array.from({ length: 5 }).map(() => `
      <li class="item item--skeleton" aria-hidden="true">
        <div class="item-body"><span class="sk sk-title"></span><span class="sk sk-line"></span><span class="sk sk-line short"></span><span class="sk sk-price"></span></div>
        <div class="item-media"></div>
      </li>`).join("");
    $("#menu").innerHTML = `<section class="menu-section"><ul class="item-list">${rows}</ul></section>`;
  }

  function render(menu) {
    state.categories = (menu.categories || []).slice().sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    state.products = (menu.products || []).map(p => ({
      ...p,
      image: S.normalizeImage(p.image),
      tag: S.cleanTag(p.tag)
    }));
    renderCategoryNav();
    renderMenu();
  }

  function categoriesWithProducts() {
    const known = new Set(state.categories.map(c => c.id));
    const cats = state.categories.filter(c => state.products.some(p => p.category === c.id));
    if (state.products.some(p => !known.has(p.category))) {
      cats.push({ id: "__diger", name: "Diğer", icon: "✨" });
    }
    return cats;
  }

  function productsOf(catId) {
    const known = new Set(state.categories.map(c => c.id));
    return state.products.filter(p => catId === "__diger" ? !known.has(p.category) : p.category === catId);
  }

  function renderCategoryNav() {
    const nav = $("#cat-nav");
    nav.innerHTML = categoriesWithProducts().map((c, i) => `
      <button type="button" class="cat-chip${i === 0 ? " is-active" : ""}" data-target="cat-${esc(c.id)}">
        <span class="cat-chip-icon" aria-hidden="true">${esc(c.icon || "")}</span>${esc(c.name)}
      </button>`).join("");

    nav.querySelectorAll(".cat-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.query) clearSearch();
        const target = document.getElementById(btn.dataset.target);
        if (!target) return;
        const offset = $("#sticky-bar").offsetHeight + 8;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        setActiveChip(btn.dataset.target);
      });
    });
  }

  function setActiveChip(targetId) {
    const nav = $("#cat-nav");
    nav.querySelectorAll(".cat-chip").forEach(b => {
      const on = b.dataset.target === targetId;
      b.classList.toggle("is-active", on);
      if (on) {
        const left = b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2;
        nav.scrollTo({ left, behavior: "smooth" });
      }
    });
  }

  let spy = null;
  function setupScrollSpy() {
    if (spy) spy.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const offset = $("#sticky-bar").offsetHeight + 12;
    spy = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length && !state.query) setActiveChip(visible[0].target.id);
    }, { rootMargin: `-${offset}px 0px -60% 0px`, threshold: 0 });
    document.querySelectorAll(".menu-section[id]").forEach(s => spy.observe(s));
  }

  function normalizeForSearch(s) {
    return String(s || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  }

  function highlight(text) {
    const safe = esc(text);
    if (!state.query) return safe;
    // Türkçe karakter duyarsız eşleşmeyi orijinal metin üzerinde işaretle
    const plain = normalizeForSearch(text);
    const q = normalizeForSearch(state.query);
    const idx = plain.indexOf(q);
    if (idx < 0 || plain.length !== String(text).length) return safe;
    const raw = String(text);
    return esc(raw.slice(0, idx)) + "<mark>" + esc(raw.slice(idx, idx + q.length)) + "</mark>" + esc(raw.slice(idx + q.length));
  }

  function matches(p) {
    if (!state.query) return true;
    const q = normalizeForSearch(state.query);
    return normalizeForSearch(p.name).includes(q) || normalizeForSearch(p.description).includes(q);
  }

  function renderMenu() {
    const menuEl = $("#menu");
    let eagerLeft = 4;
    let total = 0;

    const html = categoriesWithProducts().map(cat => {
      const items = productsOf(cat.id).filter(matches);
      if (!items.length) return "";
      total += items.length;
      const rows = items.map(p => {
        const eager = eagerLeft-- > 0;
        return `
        <li>
          <button type="button" class="item" data-id="${esc(p.id)}">
            <div class="item-body">
              ${p.tag ? `<span class="item-tag">${esc(p.tag)}</span>` : ""}
              <h3 class="item-name">${highlight(p.name)}</h3>
              ${p.description ? `<p class="item-desc">${highlight(p.description)}</p>` : ""}
              <span class="item-price">${esc(S.formatPrice(p.price))}</span>
            </div>
            <div class="item-media">
              ${p.image ? `<img src="${esc(S.thumbFor(p.image))}" alt="" width="256" height="256" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onload="this.parentNode.classList.add('is-loaded')" onerror="this.remove()">` : ""}
            </div>
          </button>
        </li>`;
      }).join("");

      return `
        <section class="menu-section" id="cat-${esc(cat.id)}">
          <header class="section-head">
            <h2>${esc(cat.name)}</h2>
            <span class="section-count">${items.length} çeşit</span>
          </header>
          <ul class="item-list">${rows}</ul>
        </section>`;
    }).join("");

    if (!total) {
      menuEl.innerHTML = state.query
        ? `<div class="empty"><i class="fa-solid fa-magnifying-glass"></i><h3>Sonuç bulunamadı</h3><p>“${esc(state.query)}” için eşleşen ürün yok. Farklı bir kelime deneyin.</p></div>`
        : `<div class="empty"><i class="fa-solid fa-mug-hot"></i><h3>Menü hazırlanıyor</h3><p>Bu şubenin menüsü yakında burada olacak.</p></div>`;
      return;
    }

    menuEl.innerHTML = html;
    menuEl.querySelectorAll(".item[data-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = state.products.find(x => String(x.id) === btn.dataset.id);
        if (p) openProduct(p);
      });
    });
    setupScrollSpy();
  }

  // ---------------- Arama ----------------
  function setupSearch() {
    const input = $("#search-input");
    const clear = $("#search-clear");
    let t = null;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.query = input.value.trim();
        document.body.classList.toggle("is-searching", !!state.query);
        renderMenu();
        scrollMenuIntoView();
      }, 120);
    });
    input.addEventListener("keydown", e => { if (e.key === "Enter") input.blur(); });
    clear.addEventListener("click", () => { clearSearch(); input.focus(); });
  }

  // Arama sonuçları yapışkan çubuğun altında kalmasın
  function scrollMenuIntoView() {
    const menuTop = $("#menu").getBoundingClientRect().top + window.scrollY;
    const target = menuTop - $("#sticky-bar").offsetHeight;
    if (window.scrollY > target) window.scrollTo({ top: target });
  }

  function clearSearch() {
    const input = $("#search-input");
    input.value = "";
    state.query = "";
    document.body.classList.remove("is-searching");
    renderMenu();
  }

  // ---------------- Alt sayfalar ----------------
  let lastFocus = null;
  function setupSheets() {
    document.querySelectorAll(".sheet").forEach(sheet => {
      sheet.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", () => closeSheet(sheet)));
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") document.querySelectorAll(".sheet.is-open").forEach(closeSheet);
    });
    $("#info-btn").addEventListener("click", openInfo);
    $("#qr-btn").addEventListener("click", openQr);
  }

  function openSheet(sheet) {
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.classList.add("sheet-open");
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add("is-open")));
    const closeBtn = sheet.querySelector(".sheet-close");
    if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
  }

  function closeSheet(sheet) {
    sheet.classList.remove("is-open");
    document.body.classList.remove("sheet-open");
    setTimeout(() => { sheet.hidden = true; }, 280);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function openProduct(p) {
    const full = p.image || "";
    const thumb = S.thumbFor(full);
    $("#product-sheet-body").innerHTML = `
      <div class="pd-media" style="${thumb ? `background-image:url('${esc(thumb)}')` : ""}">
        ${full ? `<img src="${esc(full)}" alt="${esc(p.name)}" width="800" height="800" decoding="async" onload="this.classList.add('is-loaded')">` : ""}
      </div>
      <div class="pd-body">
        ${p.tag ? `<span class="item-tag">${esc(p.tag)}</span>` : ""}
        <h2 class="pd-name" id="product-sheet-title">${esc(p.name)}</h2>
        ${p.description ? `<p class="pd-desc">${esc(p.description)}</p>` : ""}
        <div class="pd-foot">
          <span class="pd-price-label">Fiyat</span>
          <span class="pd-price">${esc(S.formatPrice(p.price))}</span>
        </div>
      </div>`;
    openSheet($("#product-sheet"));
  }

  function openInfo() {
    const rows = [];
    if (branch.addressLines && branch.addressLines.length) {
      rows.push(`<div class="info-row"><i class="fa-solid fa-location-dot"></i><div><strong>Adres</strong><p>${branch.addressLines.map(esc).join("<br>")}</p></div></div>`);
    }
    if (branch.phoneIntl) {
      rows.push(`<a class="info-row" href="tel:+${esc(branch.phoneIntl)}"><i class="fa-solid fa-phone"></i><div><strong>Telefon</strong><p>${esc(branch.phoneDisplay || "+" + branch.phoneIntl)}</p></div><i class="fa-solid fa-chevron-right info-go"></i></a>`);
      rows.push(`<a class="info-row" href="https://wa.me/${esc(branch.phoneIntl)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i><div><strong>WhatsApp</strong><p>Hızlı mesaj ve sipariş</p></div><i class="fa-solid fa-chevron-right info-go"></i></a>`);
    }
    if (branch.instagram) {
      rows.push(`<a class="info-row" href="https://instagram.com/${encodeURIComponent(branch.instagram)}" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i><div><strong>Instagram</strong><p>@${esc(branch.instagram)}</p></div><i class="fa-solid fa-chevron-right info-go"></i></a>`);
    }
    const mapBtn = branch.mapsUrl ? `<a class="btn-primary" href="${esc(branch.mapsUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Haritada Aç</a>` : "";
    $("#info-sheet-body").innerHTML = `<div class="info-list">${rows.join("")}</div>${mapBtn}`;
    openSheet($("#info-sheet"));
  }

  function openQr() {
    const url = S.branchUrl(branchId);
    const color = getComputedStyle(document.documentElement).getPropertyValue("--qr-color").trim().replace("#", "") || "241610";
    const qr = (size) => `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=10&color=${color}&data=${encodeURIComponent(url)}`;
    $("#qr-sheet-body").innerHTML = `
      <div class="qr-card">
        <img src="${qr(240)}" alt="${esc(branch.name)} menü QR kodu" width="240" height="240">
        <p class="qr-url">${esc(url.replace(/^https?:\/\//, ""))}</p>
      </div>
      <p class="sheet-text">Bu kod <strong>${esc(branch.name)}</strong> menüsünü açar. Masalara ve vitrine yerleştirebilirsiniz.</p>
      <div class="sheet-actions">
        <a class="btn-primary" href="${qr(1000)}" target="_blank" rel="noopener"><i class="fa-solid fa-download"></i> Baskı için indir</a>
        ${navigator.share ? `<button type="button" class="btn-ghost" id="share-btn"><i class="fa-solid fa-share-nodes"></i> Paylaş</button>` : ""}
      </div>`;
    const share = $("#share-btn");
    if (share) share.addEventListener("click", () => navigator.share({ title: branch.name + " · Menü", url }).catch(() => {}));
    openSheet($("#qr-sheet"));
  }
})();
