// Afilli Pasta & Cafe — site ve şube ayarları
// Hem müşteri menüleri (index.html, onessa/index.html) hem de yönetim paneli
// (admin/) bu dosyayı kullanır.
//
// Supabase bilgileri girildiğinde menüler buluttan okunur ve yönetim panelindeki
// her değişiklik o şubenin QR menüsünü açan herkese anında yansır. Boş bırakılırsa
// menüler, menu-data.js içindeki yayınlanmış listeden gösterilir.
// Kurulum adımları: SUPABASE_SETUP.md

window.AFILLI_CONFIG = {
  supabaseUrl: "https://exgsoyzjufkjyknglrer.supabase.co",      // örn. "https://abcdxyz.supabase.co"
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4Z3NveXpqdWZranlrbmdscmVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNjE1MjUsImV4cCI6MjExMTYzNzUyNX0.V96hEg6Anof5ZwGrmXY5iNvJV2L6UZHF6ONGssUgJkc",  // Project Settings → API → anon public key

  // Her şubenin kendi sayfası, QR kodu, teması ve fiyat listesi var.
  // Boş bırakılan iletişim alanları menüde gösterilmez.
  branches: {
    afilli: {
      id: "afilli",
      name: "Afilli Pasta & Cafe",
      shortName: "Afilli",
      tagline: "Pasta · Kahve · Tatlı",
      path: "",                       // afillipasta.com/
      logo: "images/brand/logo.jpg",
      cover: "images/menu/cafe_cover_design.jpg",
      theme: "afilli",
      phoneDisplay: "0507 765 89 78",
      phoneIntl: "905077658978",
      instagram: "afillipastacafe",
      addressLines: ["Kirazlı, Mevlana Cd. 52D D:58e", "34210 Bağcılar / İstanbul"],
      mapsUrl: "https://maps.google.com/?q=Kirazli+Mevlana+Cd+52D+Bagcilar+Istanbul+Afilli+Cafe"
    },
    onessa: {
      id: "onessa",
      name: "Onessa Patisserie",
      shortName: "Onessa",
      tagline: "Patisserie · Kahve · Tatlı",
      path: "onessa/",                // afillipasta.com/onessa/
      logo: "images/brand/onessa-logo.png",  // logo dosyası eklenince görünür; yoksa yazı logosu kullanılır
      cover: "images/menu/cafe_cover_design.jpg",
      theme: "onessa",
      // TODO: Yeni şubenin iletişim bilgileri gelince doldurun.
      phoneDisplay: "",
      phoneIntl: "",
      instagram: "",
      addressLines: [],
      mapsUrl: ""
    }
  },

  siteUrl: "https://afillipasta.com/"
};
