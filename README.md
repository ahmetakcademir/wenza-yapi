# Venza Yapı web sitesi

Venza Yapı (Sarıçam / Adana) için iki dilli (TR/EN), statik tanıtım sitesi: https://venzayapi.com

Bu depodaki dosyalar doğrudan yayına hazırdır; derleme, `npm install`, veritabanı ya da sunucu
kodu gerekmez. Deponun kökü, hostingdeki `public_html` klasörünün içeriğidir.

## Yayın

- Bu depo size davetle açıldıysa önce GitHub'da **Fork** ile kendi hesabınıza kopyalayın (kopya da
  gizli kalır). Hosting uygulamasını yalnız deponun sahibi kurabildiği için bağlantı kendi kopyanızla yapılır.
- Hostinger: hPanel → Gelişmiş → GIT → "GitHub ile devam edin" → depoyu ve `main` dalını seçin,
  kaynak klasör `./`, hedef `public_html`. Sonraki her güncelleme kendiliğinden yayınlanır.
- İlk bağlamadan önce `public_html` klasörünü yedekleyin: depoda olmayan dosyalar silinebilir.
- venzayapi.com'da şu an eski WordPress sitesi yayında. Geçmeden önce dosyalarını ve veritabanını yedekleyin.
- DNS'te e-posta (MX, SPF, DMARC) ve `google-site-verification` kayıtlarını silmeyin; yoksa
  bilgi@venzayapi.com çalışmaz ve Search Console erişimi kaybolur.
- Hosting panelinde "Force HTTPS" açık olsun. `www`, `/index.html` ve eski `/hakkinda/` adresi
  `.htaccess` ile yeni adrese yönlenir; yayından sonra bu üçünü tarayıcıda deneyin.
- Yayından sonra Google Search Console'da `https://venzayapi.com/sitemap.xml` haritasını gönderin.
- Sunucu Apache veya LiteSpeed olmalı: güvenlik başlıkları (CSP, HSTS vb.), 404 sayfası, önbellek
  süreleri ve `.git`, `.md` gibi dosyalara erişim engeli `.htaccess` içindedir.
- Site HTTPS ister (HSTS `includeSubDomains` ile açık). Alt alan adlarında da SSL olmalı.
- Bağlantılar, site haritası ve paylaşım görseli `https://venzayapi.com` adresine göre yazılmıştır.
  Site Google'a açıktır (`robots.txt` ve `sitemap.xml` hazır).
- Yayından sonra CDN/önbellek varsa temizlenmeli.

## Dosyalar

- `index.html` ve klasörler: Türkçe sayfalar; `en/`: İngilizce sayfalar; `404.html`: bulunamadı sayfası
- `assets/css/site.css`, `assets/js/site.js`: tek stil ve tek betik dosyası (dış bağımlılık yok)
- `assets/img/`: her fotoğrafın farklı ekran boyutları için webp sürümleri
- `assets/fonts/`: Archivo yazı tipi ve lisansı (OFL; lisans dosyası silinmemeli)
- `sitemap.xml`, `robots.txt`, `llms.txt`: arama motorları ve yapay zekâ araçları için

CSS/JS dosyalarının adresindeki `?v=...` ekleri önbellek yenilemek içindir; dosya değişirse
bu ekleri de değiştirin. HTML'de satır içi `style` kullanmayın (CSP engeller).

## İletişim bilgileri (sitede kullanılan)

WhatsApp ve telefon: 0506 062 11 79, ikinci hat 0551 889 17 71 · E-posta: bilgi@venzayapi.com
