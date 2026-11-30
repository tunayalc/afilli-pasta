// Afilli Pasta & Cafe — yayınlanmış menü (tek kaynak)
// Supabase bağlı değilken müşteri menüsü bu listeyi gösterir; yönetim paneli de
// buradan başlar. Fiyat değiştirmek için ya Supabase'i bağlayın (önerilen) ya da
// bu dosyadaki "price" değerlerini güncelleyip yayınlayın.

window.AFILLI_DEFAULT_CATEGORIES = [
  { id: "tatli", name: "Tatlı & Pastalar", icon: "🍰", sort_order: 1 },
  { id: "icecek", name: "İçecekler", icon: "☕", sort_order: 2 }
];

window.AFILLI_DEFAULT_PRODUCTS = [
  // ---------- TATLI & PASTALAR ----------
  { id: "t1", category: "tatli", name: "San Sebastian", price: 280, tag: "Çok Satan", image: "images/menu/san_sebastian.jpg",
    description: "Eşsiz akışkan kıvamı ve nefis fırın yanığı lezzetiyle, Belçika çikolatası eşliğinde sunulur." },
  { id: "t2", category: "tatli", name: "Waffle", price: 250, tag: null, image: "images/menu/waffle.jpg",
    description: "Taze çilek, muz ve bol Belçika çikolatası ile hazırlanan çıtır lezzet şöleni." },
  { id: "t3", category: "tatli", name: "Tiramisu", price: 250, tag: "İmza Lezzet", image: "images/menu/tiramisu.jpg",
    description: "Orijinal İtalyan espressosu ile ıslatılmış savoyer bisküvileri ve özel mascarpone kreması dokusuyla." },
  { id: "t4", category: "tatli", name: "İbiza", price: 250, tag: null, image: "images/menu/ibiza.jpg",
    description: "Taze çilek ve muzlu, bisküvi tabanlı hafif ve özel rulo pasta sunumuyla." },
  { id: "t5", category: "tatli", name: "Trileçe", price: 150, tag: null, image: "images/menu/trilece.jpg",
    description: "Karamel, frambuaz veya Lotus seçenekleriyle sunulan, üç farklı sütle ıslatılmış hafif sütlü tatlı." },
  { id: "t6", category: "tatli", name: "Magnolia", price: 180, tag: "Çok Satan", image: "images/menu/magnolia.jpg",
    description: "Muzlu, çilekli veya Oreolu seçenekleriyle, taze ev yapımı pastacı kreması katmanları ve çıtır bisküvi." },
  { id: "t7", category: "tatli", name: "Supangle", price: 150, tag: null, image: "images/menu/supangle.jpg",
    description: "Yoğun bitter çikolatalı ve kek tabanlı, geleneksel Türk tatlısı lezzeti." },
  { id: "t8", category: "tatli", name: "Profiterol", price: 150, tag: null, image: "images/menu/profiterol.jpg",
    description: "İçi özel pastacı kreması dolgulu şu hamurları, üzerinde enfes ılık Belçika çikolatası sosuyla." },
  { id: "t9", category: "tatli", name: "Sütlaç", price: 150, tag: null, image: "images/menu/sutlac.jpg",
    description: "Taş fırında fırınlanmış, üzeri nar gibi kızarmış geleneksel hafif sütlü tatlı." },
  { id: "t10", category: "tatli", name: "Spoonful", price: 250, tag: "Yeni", image: "images/menu/spoonful.jpg",
    description: "Kaşık kaşık mutluluk veren, sıcak servis edilen akışkan yoğun çikolata dolgulu gurme tatlı." },
  { id: "t11", category: "tatli", name: "Ekler (4 Adet)", price: 180, tag: null, image: "images/menu/ekler.jpg",
    description: "Çikolatalı veya meyveli seçenekleriyle, çıtır çıtır şu hamuru arası enfes krema dolgusu." },
  { id: "t12", category: "tatli", name: "Kurabiye (150 gr)", price: 120, tag: null, image: "images/menu/kurabiye.jpg",
    description: "Günlük taze hazırlanan, tereyağlı tatlı ve tuzlu butik kurabiye çeşitleri." },
  { id: "t13", category: "tatli", name: "Markiz", price: 100, tag: null, image: "images/menu/markiz.jpg",
    description: "Çilekli veya çikolatalı, ağızda eriyen kıvamı ile özel porsiyonluk tasarım lezzet." },
  { id: "t14", category: "tatli", name: "İzmir Bomba", price: 80, tag: null, image: "images/menu/izmir_bomba.jpg",
    description: "İncecik çıtır hamur içerisinde fırından yeni çıkmış, akışkan sıcak çikolata bombası." },
  { id: "t15", category: "tatli", name: "Malaga", price: 250, tag: null, image: "images/menu/malaga.jpg",
    description: "Taze bütün muz ve nefis krema dolgusu üzerine bol sütlü çikolata kaplamalı ve fıstıklı imza pasta." },

  // ---------- İÇECEKLER ----------
  { id: "i1", category: "icecek", name: "Türk Kahvesi", price: 100, tag: null, image: "images/menu/turk_kahvesi.jpg",
    description: "Geleneksel bakır cezvede pişirilmiş, lokum ve su eşliğinde sunulan taze çekilmiş kahve keyfi." },
  { id: "i2", category: "icecek", name: "Menengiç Kahvesi", price: 100, tag: null, image: "images/menu/menengic_kahvesi.jpg",
    description: "Kafeinsiz, yabani antep fıstığı (çitlembik) ağacı meyvelerinden üretilen aromatik ve sütlü lezzet." },
  { id: "i3", category: "icecek", name: "Dibek Kahvesi", price: 100, tag: null, image: "images/menu/dibek_kahvesi.jpg",
    description: "Havanda dövülerek hazırlanan, kakule ve çeşitli bitki karışımlarıyla zenginleştirilmiş yumuşak içimli kahve." },
  { id: "i4", category: "icecek", name: "Americano", price: 120, tag: null, image: "images/menu/americano.jpg",
    description: "Double espresso şotunun sıcak su ile buluşması. İsteğe göre sıcak veya buzlu servis edilir." },
  { id: "i5", category: "icecek", name: "Mocha", price: 150, tag: "Popüler", image: "images/menu/mocha.jpg",
    description: "Yoğun espresso, kadifemsi süt köpüğü ve eritilmiş Belçika çikolatasının eşsiz uyumu." },
  { id: "i6", category: "icecek", name: "Cafe Latte", price: 150, tag: null, image: "images/menu/cafe_latte.jpg",
    description: "Tek şot espresso üzerine bol kadifemsi sıcak süt ve süt köpüğü. Sıcak veya soğuk tercih edilebilir." },
  { id: "i7", category: "icecek", name: "Espresso", price: 100, tag: null, image: "images/menu/espresso.jpg",
    description: "İnce öğütülmüş kahve çekirdeklerinden yüksek basınçla demlenen yoğun ve kremalı İtalyan klasiği." },
  { id: "i8", category: "icecek", name: "Taze Çay", price: 30, tag: null, image: "images/menu/taze_cay.jpg",
    description: "Doğu Karadeniz'in seçkin yapraklarından harmanlanmış, tavşan kanı demlenmiş geleneksel lezzet." },
  { id: "i9", category: "icecek", name: "Oralet", price: 30, tag: null, image: "images/menu/oralet.jpg",
    description: "Kivi, portakal veya karadut aromalı seçenekleriyle nostaljik, meyve aromalı sıcak içecek." },
  { id: "i10", category: "icecek", name: "Su", price: 20, tag: null, image: "images/menu/su.jpg",
    description: "Ferahlatıcı, berrak ve soğuk doğal kaynak suyu." },
  { id: "i11", category: "icecek", name: "Kutu Kola / Fanta", price: 100, tag: null, image: "images/menu/kutu_kola_fanta.jpg",
    description: "Buzlu bardak ve limon dilimi eşliğinde soğuk kutu içecek seçenekleri." },
  { id: "i12", category: "icecek", name: "Lipton Ice Tea", price: 100, tag: null, image: "images/menu/lipton_ice_tea.jpg",
    description: "Şeftali, limon veya mango aromalı serinletici, meyveli soğuk çay." },
  { id: "i13", category: "icecek", name: "Maden Suyu (Soda)", price: 30, tag: null, image: "images/menu/maden_suyu.jpg",
    description: "Sade doğal maden suyu veya karadut, limon, elma gibi meyve aromalı soda seçenekleri." },
  { id: "i14", category: "icecek", name: "Limonata", price: 100, tag: "Ev Yapımı", image: "images/menu/limonata.jpg",
    description: "Taze sıkılmış nane yapraklı ev yapımı limonata veya karadut özlü soğuk limonata." }
];

// Şubeye özel fiyatlar. Burada yazmayan ürünler Afilli fiyatıyla başlar;
// gerçek fiyatlar yönetim panelinden (Şube: Onessa) girilir.
window.AFILLI_BRANCH_PRICE_OVERRIDES = {
  afilli: {},
  onessa: {}
};

// Ortak yardımcılar (menü ve panel)
window.AfilliShared = (function () {
  function getBranchId() {
    const branches = (window.AFILLI_CONFIG && window.AFILLI_CONFIG.branches) || {};
    const fromPage = window.AFILLI_BRANCH;
    const fromQuery = new URLSearchParams(location.search).get("sube");
    const id = fromPage || fromQuery || "afilli";
    return branches[id] ? id : "afilli";
  }

  function getBranch(id) {
    const branches = (window.AFILLI_CONFIG && window.AFILLI_CONFIG.branches) || {};
    return branches[id || getBranchId()] || branches.afilli;
  }

  function branchUrl(id) {
    const cfg = window.AFILLI_CONFIG || {};
    const b = getBranch(id);
    return (cfg.siteUrl || "/") + (b.path || "");
  }

  // Bir şubenin yayınlanmış (yerel) menüsü: kategoriler + şube fiyatlarıyla ürünler.
  function getDefaultMenu(branchId) {
    const overrides = (window.AFILLI_BRANCH_PRICE_OVERRIDES || {})[branchId] || {};
    return {
      categories: window.AFILLI_DEFAULT_CATEGORIES.map(c => ({ ...c })),
      products: window.AFILLI_DEFAULT_PRODUCTS.map((p, i) => ({
        ...p,
        price: overrides[p.id] != null ? overrides[p.id] : p.price,
        sort_order: i + 1
      }))
    };
  }

  // Liste ekranında küçük görseli (256px), detayda büyük görseli kullan.
  function thumbFor(src) {
    if (!src || typeof src !== "string") return src;
    if (src.startsWith("data:")) return src;
    // Yerel optimize görseller: images/menu/x.jpg -> images/menu/thumb/x.jpg
    let m = src.match(/^(.*images\/menu\/)([^/]+)$/);
    if (m) return m[1] + "thumb/" + m[2];
    // Panelden Supabase'e yüklenen görseller: .../menu-items/x.jpg -> .../menu-items/thumb/x.jpg
    m = src.match(/^(https?:\/\/.+\/menu-items\/)([^/]+)$/);
    if (m) return m[1] + "thumb/" + m[2];
    return src;
  }

  // Eski sürümden kalan görsel yollarını yeni optimize dosyalara eşle.
  const LEGACY = {
    "images/magnolya .png": "images/menu/magnolia.jpg",
    "images/supangle.avif": "images/menu/supangle.jpg",
    "images/profiterol .jpeg": "images/menu/profiterol.jpg",
    "images/malaga.jpeg": "images/menu/malaga.jpg",
    "images/mocha.jpg": "images/menu/mocha.jpg",
    "images/latte.jpg": "images/menu/cafe_latte.jpg",
    "images/espresso.webp": "images/menu/espresso.jpg",
    "images/kola fanat.jpg": "images/menu/kutu_kola_fanta.jpg",
    "images/lipton.jpg": "images/menu/lipton_ice_tea.jpg",
    "images/maden suyu .webp": "images/menu/maden_suyu.jpg",
    "images/limonata.jpg": "images/menu/limonata.jpg"
  };
  function normalizeImage(src) {
    if (!src) return src;
    const clean = src.replace(/^\.\.\//, "");
    if (LEGACY[clean]) return LEGACY[clean];
    const png = clean.match(/^images\/([a-z_]+)\.png$/);
    if (png) return "images/menu/" + png[1] + ".jpg";
    return src;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(price) {
    const n = Number(price);
    if (!isFinite(n)) return "";
    return n.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺";
  }

  // Eski etiketlerdeki "✨ " önekini temizle.
  function cleanTag(tag) {
    if (!tag) return null;
    const t = String(tag).replace(/^[\s✨⭐🔥]+/u, "").trim();
    return t || null;
  }

  function createClient() {
    const cfg = window.AFILLI_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !window.supabase) return null;
    try {
      return window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    } catch (e) {
      console.error("Supabase başlatılamadı:", e);
      return null;
    }
  }

  return {
    getBranchId, getBranch, branchUrl, getDefaultMenu,
    thumbFor, normalizeImage, escapeHtml, formatPrice, cleanTag, createClient
  };
})();
