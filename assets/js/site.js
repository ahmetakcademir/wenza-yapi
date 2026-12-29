/* Venza Yapı — vitrin, iki aşamalı menü, marka şeridi ve keşif formu. Bağımlılık yok. */
(() => {
  'use strict';
  const d = document, h = d.documentElement, IO = 'IntersectionObserver' in window;
  const mqAz = matchMedia('(prefers-reduced-motion: reduce)'), az = () => mqAz.matches;
  const klavye = (el) => { try { return el.matches(':focus-visible'); } catch (_) { return true; } };
  // Siteye başka sayfadan giren, sonra ana sayfaya geçince açılış ekranını görmesin (giris.js).
  try { sessionStorage.setItem('giris', '1'); } catch (_) { /* depolama kapalı */ }
  const kodla = (s) => encodeURIComponent(new URLSearchParams([['', s]]).get(''));

  // Masaüstü kısayolu, sayfadaki iletişim seçeneklerini ve formu örtmesin.
  const hizli = d.querySelector('.quick');
  if (IO && hizli) {
    const gorunen = new Set();
    const izle = new IntersectionObserver((satirlar) => {
      for (const { target, isIntersecting } of satirlar) {
        if (isIntersecting) gorunen.add(target);
        else gorunen.delete(target);
      }
      hizli.classList.toggle('cagri-gorunur', gorunen.size > 0);
    });
    d.querySelectorAll('.cagri-dugmeler, #ulasim, .bilgi, footer.alt').forEach((el) => izle.observe(el));
  }

  /* ——— Telefon menüsü: tam ekran iki aşamalı hizmet listesi ——— */
  const menuDug = d.querySelector('.menu-ac');
  const menu = d.getElementById('menu');
  if (menuDug && menu) {
    let acik = false, kapaTimer = 0;
    const arka = [d.querySelector('.atla'), d.querySelector('main'), d.querySelector('footer'), d.querySelector('.quick'), d.querySelector('.navline'), d.querySelector('.ust-serit')].filter(Boolean);
    const arkaGizle = (gizli) => {
      arka.forEach((el) => {
        el.inert = gizli;
        if (gizli) el.setAttribute('aria-hidden', 'true');
        else el.removeAttribute('aria-hidden');
      });
    };
    const odaklanabilir = () => [...menu.querySelectorAll('a[href], button, summary')].filter((el) => el.offsetParent !== null);
    const ac = () => {
      clearTimeout(kapaTimer);
      acik = true;
      menu.hidden = false;
      menu.scrollTop = 0;
      menu.inert = false;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (acik) menu.classList.add('acik'); }));
      menuDug.setAttribute('aria-expanded', 'true');
      h.classList.add('menu-acik');
      menu.querySelector('.menu-kapat')?.focus({ preventScroll: true });
      arkaGizle(true);
    };
    const kapa = (odakGeri = true) => {
      clearTimeout(kapaTimer);
      acik = false;
      menu.classList.remove('acik');
      menu.inert = true;
      arkaGizle(false);
      menuDug.setAttribute('aria-expanded', 'false');
      h.classList.remove('menu-acik');
      kapaTimer = setTimeout(() => { if (!acik) menu.hidden = true; }, az() ? 0 : 300);
      if (odakGeri) menuDug.focus({ preventScroll: true });
    };
    menuDug.addEventListener('click', () => (acik ? kapa() : ac()));
    menu.querySelector('.menu-kapat')?.addEventListener('click', () => kapa());
    menu.addEventListener('click', (e) => { if (e.target.closest('a[href]')) kapa(false); });
    d.addEventListener('click', (e) => { if (acik && !menu.contains(e.target) && !menuDug.contains(e.target)) kapa(false); });
    d.addEventListener('keydown', (e) => {
      if (!acik) return;
      if (e.key === 'Escape') { kapa(); return; }
      if (e.key !== 'Tab') return;
      const liste = odaklanabilir();
      const ilk = liste[0], son = liste[liste.length - 1];
      if (!ilk || !son) return;
      if (e.shiftKey && d.activeElement === ilk) { e.preventDefault(); son.focus(); }
      else if (!e.shiftKey && d.activeElement === son) { e.preventDefault(); ilk.focus(); }
    });
    matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches && acik) kapa(false); });
  }

  /* ——— Masaüstü iki aşamalı Hizmetler paneli ——— */
  const kolDug = d.querySelector('.kol-ac');
  const kolListe = d.getElementById('kol-liste');
  if (kolDug && kolListe) {
    const kol = kolDug.closest('.kol');
    const grupDugmeleri = [...kolListe.querySelectorAll('.kol-grup')];
    const altPaneller = [...kolListe.querySelectorAll('.kol-alt')];
    const solOgeler = [...kolListe.querySelectorAll('.kol-gruplar button, .kol-gruplar a')];

    const grupGoster = (id) => {
      grupDugmeleri.forEach((btn) => {
        const etkin = btn.dataset.grup === id;
        btn.classList.toggle('etkin', etkin);
        btn.setAttribute('aria-expanded', String(etkin));
      });
      altPaneller.forEach((p) => { p.hidden = p.id !== 'alt-' + id; });
    };

    const ayarla = (ac, odak) => {
      kolListe.hidden = !ac;
      kolDug.setAttribute('aria-expanded', String(ac));
      if (!ac && odak) kolDug.focus({ preventScroll: true });
    };

    kolDug.addEventListener('click', () => ayarla(kolListe.hidden));
    kolDug.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (kolListe.hidden) ayarla(true);
        solOgeler[0]?.focus();
      } else if (e.key === 'ArrowUp' && !kolListe.hidden) {
        e.preventDefault();
        ayarla(false, true);
      }
    });

    grupDugmeleri.forEach((btn) => {
      btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') grupGoster(btn.dataset.grup); });
      btn.addEventListener('click', () => { grupGoster(btn.dataset.grup); d.getElementById('alt-' + btn.dataset.grup)?.querySelector('a')?.focus(); });
    });

    kolListe.addEventListener('keydown', (e) => {
      const aktif = d.activeElement;
      const solIdx = solOgeler.indexOf(aktif);
      if (solIdx !== -1) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          solOgeler[(solIdx + 1) % solOgeler.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          solOgeler[(solIdx - 1 + solOgeler.length) % solOgeler.length]?.focus();
        } else if (e.key === 'ArrowRight' && aktif.dataset.grup) {
          e.preventDefault();
          grupGoster(aktif.dataset.grup);
          d.getElementById('alt-' + aktif.dataset.grup)?.querySelector('a')?.focus();
        }
        return;
      }
      const aktifPanel = altPaneller.find((p) => !p.hidden && p.contains(aktif));
      if (aktifPanel) {
        const baglar = [...aktifPanel.querySelectorAll('a[href]')];
        const idx = baglar.indexOf(aktif);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          baglar[(idx + 1) % baglar.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          baglar[(idx - 1 + baglar.length) % baglar.length]?.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const grupId = aktifPanel.id.slice(4);
          grupDugmeleri.find((b) => b.dataset.grup === grupId)?.focus();
        }
      }
    });

    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !kolListe.hidden) { e.preventDefault(); ayarla(false, true); } });
    kol.addEventListener('focusout', (e) => { if (e.relatedTarget && !kol.contains(e.relatedTarget)) ayarla(false); });
    d.addEventListener('click', (e) => { if (!kolListe.hidden && !kol.contains(e.target)) ayarla(false); });
    kolListe.addEventListener('click', (e) => { if (e.target.closest('a[href]')) ayarla(false); });
    matchMedia('(max-width: 1023px)').addEventListener('change', (e) => { if (e.matches && !kolListe.hidden) ayarla(false); });
  }

  /* ——— İki sıra marka şeridi: ekran dışında, sekme gizliyken ve hareket azaltmada durur (üzerine gelince CSS durdurur) ——— */
  const ms = d.querySelector('[data-marka-serit]');
  if (ms) {
    let gorunur = !IO;
    const guncelle = () => ms.classList.toggle('dur', !gorunur || d.hidden || az());
    guncelle();
    if (IO) new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; guncelle(); }).observe(ms);
    d.addEventListener('visibilitychange', guncelle);
    mqAz.addEventListener('change', guncelle);
  }

  /* ——— Vitrin: 4 sn otomatik, elle seçimden sonra 8 sn bekleme ——— */
  const v = d.querySelector('[data-vitrin]');
  if (v) vitrin(v);

  function vitrin(v) {
    const sekmeler = [...v.querySelectorAll('[role="tab"]')];
    const paneller = sekmeler.map((s) => d.getElementById(s.getAttribute('aria-controls')));
    const duyuru = v.querySelector('[data-duyuru]');
    const waBaglar = [...d.querySelectorAll('[data-wa-kalip]')].map(a => ({ a, genel: a.href }));
    const duraklat = v.querySelector('.pause');
    const n = paneller.length;
    paneller.forEach((p) => {
      const img = p.querySelector('img');
      const hata = () => img.classList.add('hata');
      img.addEventListener('error', hata);
      if (img.complete && !img.naturalWidth) hata();
    });
    const SURE = 4000, ELLE_SONRA = 8000;
    let i = 0, otoTimer, bitis, bosta;
    let uzerinde = false, odakta = false, gorunur = !IO, durdu = false;

    function otoKur(bekle = SURE) {
      clearTimeout(otoTimer);
      if (az() || durdu || uzerinde || odakta || !gorunur || d.hidden || h.classList.contains('menu-acik') || h.classList.contains('giris-acik')) return;
      otoTimer = setTimeout(() => goster(i + 1, true), bekle);
    }

    function temizle() {
      clearTimeout(bitis);
      paneller.forEach((p) => p.classList.remove('leaving', 'arriving'));
    }

    function baglantilar() {
      const p = paneller[i], hizmetAd = p.querySelector('h2').textContent;
      waBaglar.forEach(({ a, genel }) => {
        a.href = gorunur ? `${genel.split('?')[0]}?text=${kodla(a.dataset.waKalip.replace('{ad}', hizmetAd))}` : genel;
      });
    }

    function hazirla(j) {
      paneller[(j + n) % n].querySelector('img').loading = 'eager';
    }

    function goster(hedef, oto = false) {
      const yeni = (hedef + n) % n;
      if (i === yeni) return;
      temizle();
      const onceki = paneller[i], p = paneller[yeni];
      const odagiTasi = onceki.contains(d.activeElement);
      hazirla(yeni);
      onceki.classList.remove('current');
      onceki.inert = true;
      p.inert = false;
      p.removeAttribute('aria-hidden');
      p.classList.add('current');
      if (!az()) {
        onceki.classList.add('leaving');
        p.classList.add('arriving');
        bitis = setTimeout(temizle, 900);
      }
      i = yeni;
      sekmeler.forEach((s, j) => {
        s.setAttribute('aria-selected', String(j === i));
        s.tabIndex = j === i ? 0 : -1;
      });
      if (odagiTasi) sekmeler[i].focus({ preventScroll: true });
      onceki.setAttribute('aria-hidden', 'true');
      if (!oto && duyuru) duyuru.textContent = p.querySelector('h2').textContent;
      baglantilar();
      clearTimeout(bosta);
      if (!az() && !durdu) bosta = setTimeout(() => hazirla(i + 1), 900);
      otoKur(oto ? SURE : ELLE_SONRA);
    }

    addEventListener('giris-bitti', () => otoKur());
    baglantilar();
    if (!az()) bosta = setTimeout(() => hazirla(1), 600);
    v.querySelector('.prev')?.addEventListener('click', () => goster(i - 1));
    v.querySelector('.next')?.addEventListener('click', () => goster(i + 1));
    sekmeler.forEach((s, j) => {
      s.addEventListener('click', () => goster(j));
      s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hazirla(j); });
    });
    v.querySelector('[role="tablist"]')?.addEventListener('keydown', (e) => {
      const hedef = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
      if (!Object.prototype.hasOwnProperty.call(hedef, e.key)) return;
      e.preventDefault();
      goster(hedef[e.key]);
      sekmeler[i].focus({ preventScroll: true });
    });
    duraklat.hidden = az();
    duraklat.addEventListener('click', () => {
      durdu = !durdu;
      duraklat.classList.toggle('off', durdu);
      duraklat.setAttribute('aria-label', durdu ? duraklat.dataset.oynat : duraklat.dataset.durdur);
      if (!durdu) odakta = uzerinde = false;
      otoKur();
    });
    v.addEventListener('pointerdown', () => otoKur(ELLE_SONRA));
    v.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { uzerinde = true; clearTimeout(otoTimer); } });
    v.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { uzerinde = false; otoKur(); } });
    v.addEventListener('focusin', (e) => { if (klavye(e.target)) { odakta = true; clearTimeout(otoTimer); } });
    v.addEventListener('focusout', (e) => { if (!v.contains(e.relatedTarget)) { odakta = false; otoKur(); } });
    d.addEventListener('visibilitychange', () => otoKur());
    if (menuDug) new MutationObserver(() => otoKur()).observe(menuDug, { attributeFilter: ['aria-expanded'] });
    if (IO) {
      new IntersectionObserver(([g]) => {
        gorunur = g.isIntersecting && g.intersectionRatio >= 0.35;
        baglantilar();
        otoKur();
      }, { threshold: 0.35 }).observe(v);
    } else otoKur();
    mqAz.addEventListener('change', () => {
      duraklat.hidden = az();
      clearTimeout(bosta);
      temizle();
      otoKur();
    });

    // Parmakla yatay kaydırma: dikey kaydırma tarayıcıda kalır (touch-action: pan-y).
    let x0 = null, y0 = 0, kaydi = false, kaydiTimer = 0;
    v.addEventListener('pointerdown', (e) => {
      kaydi = false;
      clearTimeout(kaydiTimer);
      if (e.pointerType === 'mouse' || e.target.closest('button,a')) return;
      x0 = e.clientX; y0 = e.clientY;
    });
    v.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        kaydi = true;
        clearTimeout(kaydiTimer);
        kaydiTimer = setTimeout(() => { kaydi = false; }, 0);
        goster(i + (dx < 0 ? 1 : -1));
      }
    });
    v.addEventListener('pointercancel', () => { x0 = null; kaydi = false; clearTimeout(kaydiTimer); });
    v.addEventListener('click', (e) => { if (kaydi) { e.preventDefault(); kaydi = false; clearTimeout(kaydiTimer); } }, true);
  }

  /* ——— Keşif formu: WhatsApp'ta hazır mesaj; e-posta yedeği ——— */
  d.querySelectorAll('form[data-wa]').forEach((f) => {
    let L;
    try { L = JSON.parse(f.dataset.wa); } catch (_) { return; }
    if (!L || !L.selam || !L.ad || !L.konu || !L.not || !L.baslik) return;
    const metin = f.querySelector('input[name="text"]');
    const konu = f.querySelector('[data-alan="konu"]');
    const istek = new URLSearchParams(location.search).get('konu');
    if (istek && konu && [...konu.options].some((o) => o.value && o.value === istek)) konu.value = istek;
    // Dil değişiminde sadece seçili hizmeti taşı. Ad ve not URL'ye girmez.
    if (konu) {
      const baglar = d.querySelectorAll('.dil a[hreflang]');
      const dilBaglariniGuncelle = () => {
        const secim = konu.value ? '?konu=' + encodeURIComponent(konu.value) : '';
        const hedef = secim || location.hash === '#kesif' ? '#kesif' : '';
        baglar.forEach((a) => { a.href = a.pathname + secim + hedef; });
      };
      dilBaglariniGuncelle();
      konu.addEventListener('change', dilBaglariniGuncelle);
      window.addEventListener('hashchange', dilBaglariniGuncelle);
    }
    const deger = (ad) => {
      const alan = f.querySelector(`[data-alan="${ad}"]`);
      if (!alan?.value) return '';
      return (alan.selectedOptions?.[0]?.textContent || alan.value).trim();
    };
    const derle = () => {
      let s = L.selam;
      if (deger('ad')) s += `\n${L.ad}: ${deger('ad')}`;
      if (deger('konu')) s += `\n${L.konu}: ${deger('konu')}`;
      if (deger('not')) s += `\n${L.not}: ${deger('not')}`;
      return s;
    };
    if (metin) f.addEventListener('submit', () => { metin.value = derle(); });
    const ep = f.querySelector('[data-eposta]');
    if (ep) {
      const epostaGuncelle = () => {
        ep.href = `mailto:${ep.dataset.eposta}?subject=${kodla(L.baslik)}&body=${kodla(derle())}`;
      };
      epostaGuncelle();
      f.addEventListener('input', epostaGuncelle);
      f.addEventListener('change', epostaGuncelle);
      ep.addEventListener('click', epostaGuncelle);
    }
  });
})();
