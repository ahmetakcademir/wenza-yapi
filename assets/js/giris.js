// Açılış ekranı: yalnız ana sayfada, ziyaret başına bir kez. Hareketin tamamı stil.css içinde (.giris).
// <head> içinde ertelenmeden çalışır; böylece site bir an görünüp sonra kapanmaz. Betik yoksa ekran hiç çıkmaz.
(() => {
  const h = document.documentElement;
  try {
    if (sessionStorage.getItem('giris')) return;
    sessionStorage.setItem('giris', '1');
  } catch { return; }
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  h.classList.add('giris-acik');

  const olaylar = ['pointerdown', 'wheel', 'touchmove', 'keydown'];
  const bitir = () => {
    if (!h.classList.contains('giris-acik')) return;
    clearTimeout(emniyet);
    olaylar.forEach((o) => removeEventListener(o, gec));
    h.classList.remove('giris-acik', 'giris-gec', 'giris-foto', 'giris-basla');
    dispatchEvent(new Event('giris-bitti'));
  };
  const gec = () => { h.classList.add('giris-gec'); setTimeout(bitir, 220); };
  const emniyet = setTimeout(bitir, 9500);
  olaylar.forEach((o) => addEventListener(o, gec, { passive: true }));
  addEventListener('animationend', (e) => { if (e.animationName === 'giris-alt-cik') bitir(); });

  // Fotoğraflar inince başlar; bağlantı yavaşsa 1,2 sn sonra düz renkle başlar, fotoğraf sonradan belirir.
  const ek = matchMedia('(max-width: 699px)').matches ? '-tel' : '';
  const basla = () => h.classList.add('giris-basla');
  setTimeout(basla, 1200);
  Promise.all(['tesisat', 'market'].map((ad) => {
    const i = new Image();
    i.src = `/assets/img/giris-${ad}${ek}.webp?v=2`;
    return i.decode();
  })).then(() => h.classList.add('giris-foto'), () => {}).then(basla);
})();
