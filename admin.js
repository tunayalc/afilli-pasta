// Afilli Pasta & Cafe — Menü yönetim paneli (çok şubeli)
//
// BULUT MODU (config.js içinde Supabase bilgileri dolu):
//   Her değişiklik Supabase'e yazılır ve o şubenin QR menüsünde anında görünür.
// YEREL MOD (Supabase bilgileri boş):
//   Değişiklikler yalnızca bu tarayıcıda taslak olarak tutulur, müşteriler görmez.
//   "Menüyü dışa aktar" ile dosya alınıp menu-data.js'e işlenebilir veya Supabase
//   bağlandığında tek tuşla buluta aktarılabilir.

const S = window.AfilliShared;
const CFG = window.AFILLI_CONFIG || {};
const BRANCHES = CFG.branches || {};

let supabaseClient = S.createClient();
let isLiveDatabase = !!supabaseClient;

// Durum
let currentBranch = "afilli";
let productsList = [];
let categoriesList = [];
let activeEditId = null;
let activeDeleteId = null;
let activeDeleteType = null; // 'product' | 'category'
let pendingImage = null;     // { full: Blob, thumb: Blob, dataUrl: string }

const esc = S.escapeHtml;
const BRANCH_KEY = "afilli_admin_branch";
const draftKey = (b) => "afilli_admin_draft_v2_" + b;
const LEGACY_PRODUCTS_KEY = "afilli_menu_products";
const LEGACY_CATEGORIES_KEY = "afilli_menu_categories";

function getCorrectImagePath(path) {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("data:") || path.startsWith("../")) return path;
  return "../" + path;
}

function slugify(text) {
  const trMap = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "c", "Ğ": "g", "İ": "i", "Ö": "o", "Ş": "s", "Ü": "u" };
  for (const key in trMap) text = text.replace(new RegExp(key, "g"), trMap[key]);
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

// ==================== 1. BAŞLANGIÇ & OTURUM ====================
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const saved = localStorage.getItem(BRANCH_KEY);
    if (saved && BRANCHES[saved]) currentBranch = saved;
  } catch (e) { /* yoksay */ }
  renderBranchSelect();
  setupEventListeners();
  await checkSession();
});

async function checkSession() {
  let isLoggedIn = false;
  if (isLiveDatabase) {
    const { data } = await supabaseClient.auth.getSession();
    isLoggedIn = !!(data && data.session);
  } else {
    isLoggedIn = localStorage.getItem("afilli_admin_logged_in") === "true";
  }
  if (isLoggedIn) showDashboard(); else showLogin();
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  const errorEl = document.getElementById("login-error");
  errorEl.innerText = "";

  if (isLiveDatabase) {
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) errorEl.innerText = "Giriş başarısız: e-posta veya şifre hatalı.";
    else showDashboard();
  } else {
    // Yerel demo girişi. Bulut modunda gerçek Supabase hesabı kullanılır.
    if (email === "ceo@afillipasta.com" && password === "151096") {
      localStorage.setItem("afilli_admin_logged_in", "true");
      showDashboard();
    } else {
      errorEl.innerText = "Kullanıcı adı veya şifre yanlış!";
    }
  }
}

async function handleLogout() {
  if (isLiveDatabase) await supabaseClient.auth.signOut();
  else localStorage.removeItem("afilli_admin_logged_in");
  showLogin();
}

function showLogin() {
  document.getElementById("login-container").classList.remove("hidden");
  document.getElementById("dashboard-container").classList.add("hidden");
}

async function showDashboard() {
  document.getElementById("login-container").classList.add("hidden");
  document.getElementById("dashboard-container").classList.remove("hidden");
  await loadBranch();
}

// ==================== 2. ŞUBE ====================
function renderBranchSelect() {
  const sel = document.getElementById("branch-select");
  sel.innerHTML = Object.values(BRANCHES).map(b => `<option value="${esc(b.id)}">${esc(b.name)}</option>`).join("");
  sel.value = currentBranch;
  updateViewLink();
}

function updateViewLink() {
  const b = BRANCHES[currentBranch] || {};
  document.getElementById("btn-view-menu").href = "../" + (b.path || "");
}

async function onBranchChange(e) {
  currentBranch = e.target.value;
  try { localStorage.setItem(BRANCH_KEY, currentBranch); } catch (err) { /* yoksay */ }
  updateViewLink();
  await loadBranch();
}

// ==================== 3. VERİ KATMANI ====================
async function loadBranch() {
  if (isLiveDatabase) {
    const [cats, prods] = await Promise.all([
      supabaseClient.from("categories").select("*").eq("branch", currentBranch).order("sort_order", { ascending: true }),
      supabaseClient.from("products").select("*").eq("branch", currentBranch).order("sort_order", { ascending: true }).order("created_at", { ascending: true })
    ]);
    if (cats.error || prods.error) {
      showBanner("error", `<strong>Buluta bağlanılamadı.</strong> ${esc((cats.error || prods.error).message)}`);
      categoriesList = []; productsList = [];
    } else {
      categoriesList = cats.data || [];
      productsList = prods.data || [];
    }
  } else {
    const draft = readDraft(currentBranch);
    categoriesList = draft.categories;
    productsList = draft.products;
  }
  renderBanner();
  renderAdminProducts();
}

function readDraft(branch) {
  try {
    const raw = localStorage.getItem(draftKey(branch));
    if (raw) {
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.products) && Array.isArray(d.categories)) return d;
    }
  } catch (e) { console.error("Taslak okunamadı", e); }

  // Eski sürümden kalan kayıtlar (yalnızca Afilli için): bu cihazda yapılmış
  // fiyat değişiklikleri kaybolmasın diye taslağa taşınır.
  const base = S.getDefaultMenu(branch);
  if (branch === "afilli") {
    try {
      const oldProducts = JSON.parse(localStorage.getItem(LEGACY_PRODUCTS_KEY) || "null");
      const oldCats = JSON.parse(localStorage.getItem(LEGACY_CATEGORIES_KEY) || "null");
      if (Array.isArray(oldProducts) && oldProducts.length) {
        const migrated = {
          migrated: true,
          categories: Array.isArray(oldCats) && oldCats.length ? oldCats.map((c, i) => ({ sort_order: i + 1, ...c })) : base.categories,
          products: oldProducts.map((p, i) => ({ ...p, image: S.normalizeImage(p.image), tag: S.cleanTag(p.tag), sort_order: i + 1 }))
        };
        saveDraft(branch, migrated);
        return migrated;
      }
    } catch (e) { /* yoksay */ }
  }
  return base;
}

function saveDraft(branch, data) {
  try {
    localStorage.setItem(draftKey(branch), JSON.stringify({ categories: data.categories, products: data.products, updatedAt: new Date().toISOString(), migrated: !!data.migrated }));
  } catch (e) {
    alert("Kaydedilemedi: tarayıcı depolama alanı dolu olabilir.");
  }
}

function saveLocal() {
  saveDraft(currentBranch, { categories: categoriesList, products: productsList });
}

function hasLocalDraft(branch) {
  try { return !!localStorage.getItem(draftKey(branch)); } catch (e) { return false; }
}

// ==================== 4. DURUM BANDI ====================
function showBanner(kind, html) {
  const el = document.getElementById("mode-banner");
  el.className = "mode-banner mode-banner--" + kind;
  el.innerHTML = html;
}

function renderBanner() {
  const b = BRANCHES[currentBranch] || {};
  if (isLiveDatabase) {
    if (!productsList.length) {
      const source = hasLocalDraft(currentBranch) ? "bu cihazdaki taslak menüyü" : "başlangıç menüsünü";
      showBanner("warn", `
        <div><strong>${esc(b.name)} menüsü bulutta henüz boş.</strong> Tek tuşla ${source} yükleyip ardından fiyatları düzenleyebilirsiniz.</div>
        <button type="button" class="admin-btn-primary" id="btn-seed-cloud"><i class="fa-solid fa-cloud-arrow-up"></i> Menüyü buluta yükle</button>`);
      document.getElementById("btn-seed-cloud").addEventListener("click", seedCloud);
    } else {
      showBanner("live", `<div><i class="fa-solid fa-circle-check"></i> <strong>Canlı.</strong> Yaptığınız her değişiklik ${esc(b.name)} QR menüsünde anında görünür.</div>`);
    }
  } else {
    showBanner("warn", `
      <div><strong><i class="fa-solid fa-triangle-exclamation"></i> Panel buluta bağlı değil.</strong>
      Buradaki değişiklikler yalnızca bu cihazda saklanır, <u>müşterilerin QR menüsüne yansımaz</u>.
      Değişiklikleri yayına almak için menüyü dışa aktarıp yöneticinize gönderin.</div>
      <button type="button" class="admin-btn-primary" id="btn-export"><i class="fa-solid fa-file-arrow-down"></i> Menüyü dışa aktar</button>`);
    document.getElementById("btn-export").addEventListener("click", exportMenu);
  }
}

function exportMenu() {
  const payload = {
    branch: currentBranch,
    exportedAt: new Date().toISOString(),
    categories: categoriesList,
    products: productsList.map(p => ({ ...p, image: p.image && p.image.startsWith("data:") ? "(yeni görsel - ayrıca gönderin)" : p.image }))
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `menu-${currentBranch}-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

async function seedCloud() {
  const btn = document.getElementById("btn-seed-cloud");
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Yükleniyor…`;
  const src = hasLocalDraft(currentBranch) ? readDraft(currentBranch) : S.getDefaultMenu(currentBranch);
  const cats = src.categories.map((c, i) => ({ branch: currentBranch, id: c.id, name: c.name, icon: c.icon || "", sort_order: c.sort_order || i + 1 }));
  const prods = src.products.map((p, i) => ({
    branch: currentBranch,
    id: `${currentBranch}-${p.id}`,
    category: p.category,
    name: p.name,
    description: p.description || "",
    price: Number(p.price) || 0,
    tag: S.cleanTag(p.tag),
    image: p.image && p.image.startsWith("data:") ? null : S.normalizeImage(p.image),
    sort_order: p.sort_order || i + 1,
    is_available: true
  }));
  const r1 = await supabaseClient.from("categories").upsert(cats);
  const r2 = r1.error ? r1 : await supabaseClient.from("products").upsert(prods);
  if (r1.error || r2.error) {
    alert("Yükleme başarısız: " + (r1.error || r2.error).message);
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up"></i> Menüyü buluta yükle`;
    return;
  }
  await loadBranch();
}

// ==================== 5. ÇİZİM ====================
function renderCategoryDropdown() {
  const selectEl = document.getElementById("product-category");
  if (!selectEl) return;
  selectEl.innerHTML = categoriesList.map(cat => `<option value="${esc(cat.id)}">${esc(cat.icon || "")} ${esc(cat.name)}</option>`).join("");
}

function renderAdminStats() {
  const statsSection = document.querySelector(".admin-stats-section");
  if (!statsSection) return;
  statsSection.innerHTML = "";

  categoriesList.forEach(cat => {
    const count = productsList.filter(p => p.category === cat.id).length;
    let iconClass = "fa-solid fa-utensils";
    if (cat.id === "tatli") iconClass = "fa-solid fa-cookie-bite";
    else if (cat.id === "icecek") iconClass = "fa-solid fa-mug-hot";
    const card = document.createElement("div");
    card.className = "stat-card animate-fade-in";
    card.innerHTML = `<i class="${iconClass}"></i><div><h3>${esc(cat.name)}</h3><p>${count} Ürün</p></div>`;
    statsSection.appendChild(card);
  });

  const connCard = document.createElement("div");
  connCard.className = "stat-card animate-fade-in";
  const statusEl = isLiveDatabase
    ? `<span class="badge-live"><i class="fa-solid fa-cloud"></i> Bulut (canlı)</span>`
    : `<span class="badge-offline"><i class="fa-solid fa-desktop"></i> Yerel taslak</span>`;
  connCard.innerHTML = `<i class="fa-solid fa-database"></i><div><h3>Durum</h3><p id="stat-connection-status">${statusEl}</p></div>`;
  statsSection.appendChild(connCard);
}

function renderAdminProducts() {
  renderCategoryDropdown();
  renderAdminStats();

  const tablesSection = document.querySelector(".admin-tables-section");
  if (!tablesSection) return;
  tablesSection.innerHTML = "";

  categoriesList.forEach(cat => {
    const catProducts = productsList.filter(p => p.category === cat.id);
    const card = document.createElement("div");
    card.className = "admin-card admin-table-container animate-fade-in";
    const isDefault = cat.id === "tatli" || cat.id === "icecek";
    const deleteButtonHtml = !isDefault
      ? `<button type="button" class="admin-btn-outline delete-cat-btn" data-cat="${esc(cat.id)}"><i class="fa-solid fa-folder-minus"></i> Kategoriyi Sil</button>`
      : "";

    card.innerHTML = `
      <div class="table-head-row">
        <h2 class="table-title"><span>${esc(cat.icon || "")}</span> ${esc(cat.name)}</h2>
        ${deleteButtonHtml}
      </div>
      <div class="table-responsive">
        <table class="admin-table">
          <thead><tr><th>Görsel</th><th>Ürün Adı</th><th>Açıklama</th><th>Fiyat</th><th>Etiket</th><th>İşlemler</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>`;
    tablesSection.appendChild(card);

    const tbody = card.querySelector("tbody");
    if (!catProducts.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="td-empty"><i class="fa-regular fa-folder-open"></i> Bu kategoride henüz ürün bulunmuyor.</td></tr>`;
    } else {
      tbody.innerHTML = catProducts.map(product => {
        const tag = S.cleanTag(product.tag);
        const img = getCorrectImagePath(S.thumbFor(S.normalizeImage(product.image)));
        return `
          <tr data-id="${esc(product.id)}">
            <td class="td-image">${img ? `<img src="${esc(img)}" alt="" class="table-img" loading="lazy">` : `<div class="table-img table-img--empty"><i class="fa-regular fa-image"></i></div>`}</td>
            <td class="td-name"><strong>${esc(product.name)}</strong></td>
            <td class="td-desc"><p class="admin-desc-truncate">${esc(product.description)}</p></td>
            <td class="td-price">${esc(S.formatPrice(product.price))}</td>
            <td class="td-tag">${tag ? `<span class="badge-tag">${esc(tag)}</span>` : `<span class="badge-empty">Yok</span>`}</td>
            <td class="td-actions">
              <button type="button" class="action-btn edit-btn" data-edit="${esc(product.id)}" title="Düzenle"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="action-btn delete-btn" data-delete="${esc(product.id)}" title="Sil"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>`;
      }).join("");
    }
  });

  tablesSection.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openEditModal(b.dataset.edit)));
  tablesSection.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => openDeleteConfirm(b.dataset.delete)));
  tablesSection.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", () => openDeleteCategoryConfirm(b.dataset.cat)));
}

// ==================== 6. MODALLAR ====================
function resetImagePreview(src) {
  const imgEl = document.getElementById("image-preview");
  if (src) {
    imgEl.src = src;
    imgEl.classList.remove("hidden");
    document.getElementById("preview-placeholder").classList.add("hidden");
  } else {
    imgEl.src = "";
    imgEl.classList.add("hidden");
    document.getElementById("preview-placeholder").classList.remove("hidden");
  }
  pendingImage = null;
  document.getElementById("product-image-file").value = "";
}

function openAddModal() {
  if (!categoriesList.length) { alert("Önce bir kategori ekleyin."); return; }
  activeEditId = null;
  document.getElementById("product-form").reset();
  document.getElementById("product-id").value = "";
  document.getElementById("product-modal-title").innerText = "Yeni Ürün Ekle";
  resetImagePreview(null);
  document.getElementById("product-form-error").innerText = "";
  openModal("product-modal");
}

function openEditModal(id) {
  const product = productsList.find(p => String(p.id) === String(id));
  if (!product) return;
  activeEditId = product.id;
  document.getElementById("product-id").value = product.id;
  document.getElementById("product-name").value = product.name;
  document.getElementById("product-category").value = product.category;
  document.getElementById("product-price").value = product.price;
  document.getElementById("product-tag").value = S.cleanTag(product.tag) || "";
  document.getElementById("product-description").value = product.description || "";
  resetImagePreview(getCorrectImagePath(S.normalizeImage(product.image)));
  document.getElementById("product-form-error").innerText = "";
  document.getElementById("product-modal-title").innerText = "Ürünü Düzenle";
  openModal("product-modal");
}

function openDeleteConfirm(id) {
  const product = productsList.find(p => String(p.id) === String(id));
  if (!product) return;
  activeDeleteId = product.id;
  activeDeleteType = "product";
  document.querySelector(".admin-confirm-content h2").innerText = "Ürünü Sil?";
  document.getElementById("confirm-delete-text").innerText = `"${product.name}" ürününü menüden kalıcı olarak silmek istediğinize emin misiniz?`;
  openModal("confirm-modal");
}

function openDeleteCategoryConfirm(catId) {
  const cat = categoriesList.find(c => c.id === catId);
  if (!cat) return;
  activeDeleteId = catId;
  activeDeleteType = "category";
  document.querySelector(".admin-confirm-content h2").innerText = "Kategoriyi Sil?";
  document.getElementById("confirm-delete-text").innerText = `"${cat.name}" kategorisini ve bu kategoriye ait tüm ürünleri silmek istediğinize emin misiniz?`;
  openModal("confirm-modal");
}

// ==================== 7. KAYDET / SİL ====================
async function uploadImage() {
  const name = `${currentBranch}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.jpg`;
  const bucket = supabaseClient.storage.from("product-images");
  const up1 = await bucket.upload(`menu-items/${name}`, pendingImage.full, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (up1.error) throw up1.error;
  const up2 = await bucket.upload(`menu-items/thumb/${name}`, pendingImage.thumb, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (up2.error) throw up2.error;
  return bucket.getPublicUrl(`menu-items/${name}`).data.publicUrl;
}

async function handleProductSave(e) {
  e.preventDefault();
  const errorEl = document.getElementById("product-form-error");
  const submitBtn = document.getElementById("btn-submit-product");
  errorEl.innerText = "";

  const name = document.getElementById("product-name").value.trim();
  const category = document.getElementById("product-category").value;
  const price = parseFloat(String(document.getElementById("product-price").value).replace(",", "."));
  const tag = document.getElementById("product-tag").value || null;
  const description = document.getElementById("product-description").value.trim();

  if (!name || !category || !isFinite(price) || price < 0) {
    errorEl.innerText = "Lütfen ad, kategori ve geçerli bir fiyat girin.";
    return;
  }

  submitBtn.disabled = true;
  try {
    const existing = activeEditId ? productsList.find(p => p.id === activeEditId) : null;
    let image = existing ? existing.image : null;

    if (pendingImage) {
      image = isLiveDatabase ? await uploadImage() : pendingImage.dataUrl;
    }

    if (isLiveDatabase) {
      if (existing) {
        const { error } = await supabaseClient.from("products")
          .update({ name, category, price, tag, description, image })
          .eq("branch", currentBranch).eq("id", activeEditId);
        if (error) throw error;
      } else {
        const sort = Math.max(0, ...productsList.map(p => p.sort_order || 0)) + 1;
        const { error } = await supabaseClient.from("products").insert([{
          branch: currentBranch, id: `${currentBranch}-${category.charAt(0)}${Date.now()}`,
          name, category, price, tag, description, image, sort_order: sort, is_available: true
        }]);
        if (error) throw error;
      }
    } else {
      if (existing) {
        Object.assign(existing, { name, category, price, tag, description, image });
      } else {
        const sort = Math.max(0, ...productsList.map(p => p.sort_order || 0)) + 1;
        productsList.push({ id: `${category.charAt(0)}${Date.now()}`, name, category, price, tag, description, image, sort_order: sort });
      }
      saveLocal();
    }

    closeModal("product-modal");
    await loadBranch();
  } catch (err) {
    errorEl.innerText = "Kaydedilemedi: " + (err.message || err);
  } finally {
    submitBtn.disabled = false;
  }
}

async function handleDeleteProduct() {
  if (!activeDeleteId) return;

  if (activeDeleteType === "product") {
    if (isLiveDatabase) {
      const { error } = await supabaseClient.from("products").delete().eq("branch", currentBranch).eq("id", activeDeleteId);
      if (error) alert("Silme başarısız: " + error.message);
    } else {
      productsList = productsList.filter(p => p.id !== activeDeleteId);
      saveLocal();
    }
  } else if (activeDeleteType === "category") {
    if (isLiveDatabase) {
      const r1 = await supabaseClient.from("products").delete().eq("branch", currentBranch).eq("category", activeDeleteId);
      const r2 = r1.error ? r1 : await supabaseClient.from("categories").delete().eq("branch", currentBranch).eq("id", activeDeleteId);
      if (r1.error || r2.error) alert("Kategori silinirken hata: " + (r1.error || r2.error).message);
    } else {
      categoriesList = categoriesList.filter(c => c.id !== activeDeleteId);
      productsList = productsList.filter(p => p.category !== activeDeleteId);
      saveLocal();
    }
  }

  closeModal("confirm-modal");
  activeDeleteId = null;
  activeDeleteType = null;
  await loadBranch();
}

async function handleCategorySave(e) {
  e.preventDefault();
  const errorEl = document.getElementById("category-form-error");
  errorEl.innerText = "";

  const name = document.getElementById("category-name").value.trim();
  const icon = document.getElementById("category-icon").value.trim();
  if (!name || !icon) { errorEl.innerText = "Lütfen tüm alanları doldurun!"; return; }

  const catId = slugify(name);
  if (!catId) { errorEl.innerText = "Geçersiz kategori adı!"; return; }
  if (categoriesList.find(c => c.id === catId)) { errorEl.innerText = "Bu isimde bir kategori zaten mevcut!"; return; }

  const sort = Math.max(0, ...categoriesList.map(c => c.sort_order || 0)) + 1;
  if (isLiveDatabase) {
    const { error } = await supabaseClient.from("categories").insert([{ branch: currentBranch, id: catId, name, icon, sort_order: sort }]);
    if (error) { errorEl.innerText = "Kaydedilemedi: " + error.message; return; }
  } else {
    categoriesList.push({ id: catId, name, icon, sort_order: sort });
    saveLocal();
  }

  document.getElementById("category-form").reset();
  closeModal("category-modal");
  await loadBranch();
}

// ==================== 8. GÖRSEL: OTOMATİK KÜÇÜLTME ====================
function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Görsel okunamadı")); };
    img.src = url;
  });
}

function squareJpeg(img, size, quality) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  const s = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - s) / 2;
  const sy = (img.naturalHeight - s) / 2;
  ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
  return new Promise(resolve => canvas.toBlob(b => resolve({ blob: b, dataUrl: canvas.toDataURL("image/jpeg", quality) }), "image/jpeg", quality));
}

async function handleImageSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { alert("Lütfen bir görsel dosyası seçin."); e.target.value = ""; return; }
  if (file.size > 20 * 1024 * 1024) { alert("Dosya çok büyük (en fazla 20 MB)."); e.target.value = ""; return; }

  try {
    const img = await loadImageFromFile(file);
    const full = await squareJpeg(img, 800, 0.8);
    const thumb = await squareJpeg(img, 256, 0.78);
    pendingImage = { full: full.blob, thumb: thumb.blob, dataUrl: full.dataUrl };
    const imgEl = document.getElementById("image-preview");
    imgEl.src = full.dataUrl;
    imgEl.classList.remove("hidden");
    document.getElementById("preview-placeholder").classList.add("hidden");
  } catch (err) {
    alert("Görsel işlenemedi: " + err.message);
    e.target.value = "";
  }
}

// ==================== 8b. QR KODLARI ====================
// Hazır, taranıp doğrulanmış QR dosyaları /qr/ klasöründe: <şube>-qr.png (baskı kartı)
// ve <şube>-qr-sade.png (sadece kod).
function openQrModal() {
  const grid = document.getElementById("qr-grid");
  grid.innerHTML = Object.values(BRANCHES).map(b => {
    const url = S.branchUrl(b.id);
    const card = `../qr/${b.id}-qr.png`;
    const plain = `../qr/${b.id}-qr-sade.png`;
    return `
      <div class="qr-item">
        <a href="${esc(card)}" target="_blank" rel="noopener" class="qr-preview" title="Büyük aç">
          <img src="${esc(card)}" alt="${esc(b.name)} QR kartı" loading="lazy">
        </a>
        <h3>${esc(b.name)}</h3>
        <p class="qr-url">${esc(url.replace(/^https?:\/\//, ""))}</p>
        <div class="qr-actions">
          <a class="admin-btn-primary" href="${esc(card)}" download="${esc(b.id)}-qr-kart.png"><i class="fa-solid fa-download"></i> Baskı kartı</a>
          <a class="admin-btn-outline" href="${esc(plain)}" download="${esc(b.id)}-qr.png"><i class="fa-solid fa-qrcode"></i> Sade QR</a>
        </div>
      </div>`;
  }).join("");
  openModal("qr-modal");
}

// ==================== 9. YARDIMCILAR ====================
function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}

function setupEventListeners() {
  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("product-form").addEventListener("submit", handleProductSave);
  document.getElementById("category-form").addEventListener("submit", handleCategorySave);
  document.getElementById("branch-select").addEventListener("change", onBranchChange);

  document.getElementById("btn-logout").addEventListener("click", handleLogout);
  document.getElementById("btn-qr").addEventListener("click", openQrModal);
  document.getElementById("close-qr-modal").addEventListener("click", () => closeModal("qr-modal"));
  document.getElementById("btn-add-product").addEventListener("click", openAddModal);
  document.getElementById("btn-add-category").addEventListener("click", () => {
    document.getElementById("category-form").reset();
    document.getElementById("category-form-error").innerText = "";
    openModal("category-modal");
  });
  document.getElementById("btn-confirm-delete").addEventListener("click", handleDeleteProduct);

  document.getElementById("close-product-modal").addEventListener("click", () => closeModal("product-modal"));
  document.getElementById("btn-cancel-product").addEventListener("click", () => closeModal("product-modal"));
  document.getElementById("btn-cancel-delete").addEventListener("click", () => closeModal("confirm-modal"));
  document.getElementById("close-category-modal").addEventListener("click", () => closeModal("category-modal"));
  document.getElementById("btn-cancel-category").addEventListener("click", () => closeModal("category-modal"));

  document.getElementById("btn-trigger-upload").addEventListener("click", () => document.getElementById("product-image-file").click());
  document.getElementById("product-image-file").addEventListener("change", handleImageSelect);

  document.querySelectorAll(".modal-overlay").forEach(modal => {
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(modal.id); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".modal-overlay.active").forEach(m => closeModal(m.id));
  });
}
