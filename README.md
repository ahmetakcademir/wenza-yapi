# Venza Yapı web sitesi

Venza Yapı (Sarıçam / Adana) için iki dilli (TR/EN), statik tanıtım sitesi: https://venzayapi.com

Bu depodaki dosyalar doğrudan yayına hazırdır; derleme, `npm install`, veritabanı ya da sunucu
kodu gerekmez. Deponun kökü, hostingdeki `public_html` klasörünün içeriğidir.

## Yayın

- Hostinger'da hangi deponun ve dalın bağlı olduğunu kontrol edin. Kaynak `./`, hedef
  `public_html` olmalı. İlk bağlantıdan önce hedef klasörü yedekleyin.
- Ana depo [ahmetakcademir/wenza-yapi](https://github.com/ahmetakcademir/wenza-yapi), dal `main`.
  Hostinger bir fork'a bağlıysa ana depoya gönderilen değişiklikler fork'a kendiliğinden geçmez.
  Yayın onayı alındığında fork sahibinin GitHub'da **Sync fork → Update branch** ile güncellemesi
  gerekir. Çakışma varsa yerel değişiklikleri koruyarak birleştirin. Otomatik yayın kapalıysa
  Hostinger'da bağlı dalı ayrıca dağıtın.
- DNS'te e-posta (MX, SPF, DMARC) ve `google-site-verification` kayıtlarını silmeyin; yoksa
  bilgi@venzayapi.com çalışmaz ve Search Console erişimi kaybolur.
- Hosting panelinde "Force HTTPS" açık olsun. `www`, `/index.html` ve eski `/hakkinda/` adresi
  `.htaccess` ile yeni adrese yönlenir; yayından sonra bu üçünü tarayıcıda deneyin.
- Yayından sonra önbelleği temizleyin. `/yapi-market/`, `/hizmetler/yerden-isitma/` ve
  `/hizmetler/dogalgaz-tesisati/` adresleri 200, bunların eski `/koleksiyonlar/` adresleri
  yeni hedeflere 301 dönmeli. `/wp-sitemap.xml` ve `/sitemap_index.xml` güncel haritaya yönlenmeli.
- Canlı `sitemap.xml` ile bu dalın sürümünü karşılaştırın. Haritada eski `/koleksiyonlar/`
  yolları varsa önce yayını kontrol edin. Sonra yetkili Google Search Console hesabında
  `https://venzayapi.com/sitemap.xml` haritasını gönderin ve URL Denetimi ile yeni adreslere bakın.
- Sunucu Apache veya LiteSpeed olmalı: güvenlik başlıkları (CSP, HSTS vb.), 404 sayfası, önbellek
  süreleri ve `.git`, `.md` gibi dosyalara erişim engeli `.htaccess` içindedir.
- Site HTTPS ister (HSTS `includeSubDomains` ile açık). Alt alan adlarında da SSL olmalı.
- Bağlantılar, site haritası ve paylaşım görseli `https://venzayapi.com` adresine göre yazılmıştır.
  Site Google'a açıktır (`robots.txt` ve `sitemap.xml` hazır).

## Dosyalar

- `index.html` ve klasörler: Türkçe sayfalar; `en/`: İngilizce sayfalar; `404.html`: bulunamadı sayfası
- `assets/css/site.css`, `assets/js/site.js` ve ana sayfaya özel `assets/js/giris.js`
- `assets/img/`: her fotoğrafın farklı ekran boyutları için webp sürümleri
- `assets/fonts/`: Archivo yazı tipi ve lisansı (OFL; lisans dosyası silinmemeli)
- `sitemap.xml`, `robots.txt`, `llms.txt`: arama motorları ve yapay zekâ araçları için

CSS/JS dosyalarının adresindeki `?v=...` ekleri önbellek yenilemek içindir; dosya değişirse
bu ekleri de değiştirin. HTML'de satır içi `style` kullanmayın (CSP engeller).

## İletişim bilgileri (sitede kullanılan)

WhatsApp ve telefon: 0506 062 11 79, ikinci hat 0551 889 17 71 · E-posta: bilgi@venzayapi.com
