# Menüyü canlı yapmak (Supabase kurulumu)

> **Durum (30.11.2026):** Proje `afilli-menu` (Frankfurt) kuruldu, şema ve iki şubenin
> başlangıç menüsü yüklendi (`supabase/seed.sql`), yeni kayıtlar kapatıldı ve `config.js`
> bağlandı. **Kalan tek adım: 2. bölümdeki yönetici kullanıcısını oluşturmak.**

Şu an yönetim panelinde yapılan değişiklikler **yalnızca o cihazda** kalıyor; müşterinin
QR ile açtığı menüye gitmiyor. Selahattin abinin "QR'ı yenileyince eski fiyatlar çıkıyor"
şikâyetinin sebebi bu. Aşağıdaki kurulumdan sonra panelde yapılan her fiyat değişikliği
o şubenin QR menüsünde **anında** görünür.

## 1. Proje oluştur
1. https://supabase.com → ücretsiz hesap → **New project** (bölge: Frankfurt).
2. Proje açılınca **SQL Editor → New query**, `supabase/schema.sql` dosyasının tamamını
   yapıştır → **Run**. (Tablolar, erişim kuralları ve görsel klasörü oluşur.)

## 2. Yönetici hesabı
**Authentication → Users → Add user → Create new user**
- E-posta: Selahattin abinin kullanacağı adres
- Şifre: güçlü bir şifre (bunu koda yazmıyoruz)
- "Auto confirm user" işaretli olsun.

Sonra **Authentication → Sign In / Providers → Email** altında *Allow new users to sign up*
seçeneğini **kapat** (başkası hesap açamasın).

## 3. Siteye bağla
**Project Settings → API** sayfasından iki değeri `config.js` içine yaz:

```js
supabaseUrl: "https://xxxx.supabase.co",
supabaseAnonKey: "eyJhbGciOi...",   // "anon public" anahtarı
```

> `anon` anahtarı herkese açık olacak şekilde tasarlanmıştır; güvenliği yukarıdaki RLS
> kuralları sağlar. **service_role** anahtarını asla koda koyma.

Commit + push → GitHub Pages birkaç dakikada yayınlar.

## 4. Menüleri buluta yükle
1. `afillipasta.com/admin/` → Supabase'de oluşturduğun hesapla giriş.
2. Üstteki **Şube** seçiminde *Afilli Pasta & Cafe* seçiliyken çıkan
   **"Menüyü buluta yükle"** butonuna bas. (O cihazda daha önce panelden fiyat
   değiştirildiyse o fiyatlar yüklenir, yoksa yayınlanmış menü.)
3. Şubeyi **Onessa Patisserie** yap, aynı butona bas, ardından Onessa fiyatlarını düzenle.

## Şubeler ve QR kodları
| Şube | Menü adresi | QR |
|---|---|---|
| Afilli Pasta & Cafe | https://afillipasta.com/ | menüde sağ üstteki QR simgesi |
| Onessa Patisserie | https://afillipasta.com/onessa/ | menüde sağ üstteki QR simgesi |

Yeni bir şube eklemek: `config.js` → `branches` içine bir kayıt ekle, `onessa/` klasörünü
kopyalayıp içindeki `window.AFILLI_BRANCH` değerini ve başlıkları değiştir.
