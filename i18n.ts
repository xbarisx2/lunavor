export type SiteLang = 'tr' | 'en';

export function getInitialLang(): SiteLang {
  if (typeof window === 'undefined') return 'tr';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'tr') return param;
  try {
    const saved = window.localStorage.getItem('lunavor_lang');
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'tr';
}

export function persistLang(lang: SiteLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('lunavor_lang', lang);
  } catch {
    // Ignore storage access errors
  }
  document.documentElement.lang = lang;
  document.title = SITE_COPY[lang].title;
  const url = new URL(window.location.href);
  if (lang === 'en') {
    url.searchParams.set('lang', 'en');
  } else {
    url.searchParams.delete('lang');
  }
  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

interface SpotlightCopy {
  eyebrow: string;
  tagline: string;
  chips: string[];
  cta: string;
}

interface ProductCardCopy {
  meta: string;
  status: string;
  desc: string;
  tags: string[];
  cta: string;
}

interface SiteCopy {
  title: string;
  nav: { label: string; href: string }[];
  searchBtn: string;
  searchAria: string;
  ctaHeader: string;
  mobileWhatsapp: string;
  menuOpen: string;
  menuClose: string;
  hero: {
    beacon: string;
    titleTop: string;
    words: string[];
    titleBottom: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statsAria: string;
    stats: {
      apps: string;
      langsValue: string;
      langsLabel: string;
      marketsValue: string;
      marketsLabel: string;
      questionsLabel: string;
    };
    scrollCue: string;
  };
  deck: {
    aria: string;
    label: string;
    prev: string;
    next: string;
    allList: string;
    preview: string;
    closePreview: string;
    thumbsAria: string;
    footerLeft: string;
    footerRight: string;
    statusLive: string;
    statusTest: string;
    spotlights: Record<number, SpotlightCopy>;
  };
  ribbon: {
    row1: string[];
    row2: string[];
  };
  studio: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    lead: string;
    cell1: {
      tag: string;
      action: string;
      title: string;
      desc: string;
      metaLeft: string;
      metaRight: string;
    };
    cell2: {
      tag: string;
      action: string;
      title: string;
      desc: string;
      specs: { label: string; value: string; width: string }[];
      metaLeft: string;
      metaRight: string;
    };
    cell3: {
      tag: string;
      action: string;
      title: string;
      desc: string;
      run: string;
      running: string;
      runAria: string;
    };
    cell4: {
      tag: string;
      action: string;
      title: string;
      desc: string;
    };
  };
  products: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    lead: string;
    filters: { id: 'all' | 'exam' | 'platform' | 'game'; label: string; count: number }[];
    screensBtn: string;
    playBtn: string;
    cards: Record<
      'takasso' | 'atamacep' | 'geography' | 'delivery' | 'knoway' | 'oyss' | 'cdl' | 'einb' | 'cscs',
      ProductCardCopy
    >;
  };
  work: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    lead: string;
  };
  process: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    lead: string;
    steps: { number: string; title: string; text: string; deliverable: string }[];
    principles: string[];
  };
  contact: {
    eyebrow: string;
    titleTop: string;
    titleEm: string;
    lead: string;
    scopeAria: string;
    scopes: { id: string; label: string; msg: string }[];
    whatsappCta: string;
    form: {
      nameLabel: string;
      namePh: string;
      emailLabel: string;
      emailPh: string;
      msgLabel: string;
      msgPh: string;
      submitIdle: string;
      submitSending: string;
      submitSuccess: string;
      submitError: string;
      statusIdle: string;
      statusSuccess: string;
      statusError: string;
    };
  };
  cmd: {
    aria: string;
    placeholder: string;
    empty: string;
    footerNav: string;
    footerOpen: string;
    footerClose: string;
    items: { label: string; group: string; desc: string; href: string; external: boolean; badge: string }[];
  };
  footer: {
    homeAria: string;
    desc: string;
    status: string;
    colProducts: string;
    colServices: string;
    colContact: string;
    serviceWeb: string;
    serviceMobile: string;
    serviceSoftware: string;
    allMobile: string;
    whatsappLink: string;
    quickSearch: string;
    copyright: string;
    web: string;
    mobile: string;
    software: string;
    backToTop: string;
  };
}

export const SITE_COPY: Record<SiteLang, SiteCopy> = {
  tr: {
    title: 'Lunavor | Web Sitesi, Mobil Uygulama ve Özel Yazılım',
    nav: [
      { label: 'Hizmetler', href: '#services' },
      { label: 'Mobil ürünler', href: '#mobile-products' },
      { label: 'Çalışmalar', href: '#work' },
      { label: 'Süreç', href: '#process' },
      { label: 'İletişim', href: '#contact' },
    ],
    searchBtn: 'Ara',
    searchAria: 'Hızlı arama aç (Ctrl+K)',
    ctaHeader: 'Proje konuşalım',
    mobileWhatsapp: "WhatsApp'tan konuşalım",
    menuOpen: 'Menüyü aç',
    menuClose: 'Menüyü kapat',
    hero: {
      beacon: '2027 Serisi · 9 Mobil Ürün · TR · US · DE · UK',
      titleTop: 'Fikrinizi',
      words: ['mobil ürüne', 'web deneyimine', 'özel yazılıma'],
      titleBottom: 'dönüştürelim.',
      lead: 'Alışverişten eğitime, kariyerden oyuna kendi mobil ürünlerimizi geliştiriyor; bu deneyimi işletmenize özel web sitelerine ve yazılım çözümlerine taşıyoruz.',
      ctaPrimary: 'Proje konuşalım',
      ctaSecondary: 'Mobil ürünlerimizi gör',
      statsAria: 'Lunavor özet metrikleri',
      stats: {
        apps: 'Mobil ürün',
        langsValue: '6 Dil',
        langsLabel: 'Global destek',
        marketsValue: '4 Pazar',
        marketsLabel: 'TR · US · DE · UK',
        questionsLabel: 'Sınav sorusu',
      },
      scrollCue: 'Keşfet',
    },
    deck: {
      aria: 'Lunavor interaktif ürün kataloğu',
      label: 'Lunavor · Canlı Katalog',
      prev: 'Önceki ürün',
      next: 'Sonraki ürün',
      allList: 'Tüm liste',
      preview: 'Önizle',
      closePreview: 'Önizlemeyi kapat',
      thumbsAria: 'Ekran görüntüleri',
      footerLeft: '9 bağımsız mobil ürün · TR · US · DE · UK',
      footerRight: 'Tüm kataloğu gör',
      statusLive: 'Yayında',
      statusTest: 'Kapalı test',
      spotlights: {
        1: {
          eyebrow: 'Pazar Yeri · Mobil & Web',
          tagline: 'İkinci el ürünleri keşfet, hızlı ilan ver ve satıcılarla doğrudan mesajlaş.',
          chips: ['Android & Web', 'Doğrudan mesaj', 'Yerel keşif'],
          cta: 'Takasso’yu aç',
        },
        5: {
          eyebrow: 'KPSS & Kamu İlan Takibi',
          tagline: 'KPSS ve KPSS’siz kamu personel alımlarını filtrele, son başvuru tarihlerini kaçırma.',
          chips: ['Canlı ilanlar', 'Kadro detayı', 'Bildirimler'],
          cta: 'AtamaCep’i keşfet',
        },
        9: {
          eyebrow: 'MEB 2027 · %100 Ücretsiz',
          tagline: '1.000+ test, 120 MEB rubrikli açık uçlu soru, 32 YouTube playlist, 7 günlük plan ve ortalama hesaplayıcı.',
          chips: ['1.120+ soru', 'Açık uçlu rubrik', '7 günlük plan'],
          cta: 'OYSS’yi keşfet',
        },
        10: {
          eyebrow: 'US FMCSA · 6 Languages',
          tagline: '250 ABD ticari ehliyet sorusu, tek tıkla 6 dilde çeviri ve Pre-Trip kontrol rehberi.',
          chips: ['250 soru', '6 dil çeviri', 'Pre-Trip'],
          cta: 'CDL Prep’i keşfet',
        },
        11: {
          eyebrow: 'Almanya BAMF · 16 Bundesländer',
          tagline: '16 eyalet dahil 275 soru, 33 soruluk sınav simülasyonu ve AR RTL dahil 6 dilde çeviri.',
          chips: ['275 soru', '16 eyalet', 'DE · TR · AR'],
          cta: 'İncele',
        },
        12: {
          eyebrow: 'UK CITB HS&E · 6 Languages',
          tagline: '275 şantiye güvenliği sorusu, 50 soruluk denemeler ve 20 ISO 7010 güvenlik levhası.',
          chips: ['275 soru', '20 levha', '6 dil çeviri'],
          cta: 'CSCS Test’i keşfet',
        },
        6: {
          eyebrow: 'Eğitim · İnteraktif Haritalar',
          tagline: 'Türkiye coğrafyasını interaktif haritalarla keşfet, konumları öğren ve hızla tekrar et.',
          chips: ['Haritalar', 'Konu tekrar', 'Android'],
          cta: 'Ürünü incele',
        },
        7: {
          eyebrow: 'Mobil Oyun · Motosiklet & Kurye',
          tagline: 'Şehir trafiğini aş, kurye görevlerini tamamla ve motorunu yükselterek hız rekoru kır.',
          chips: ['Yarış oyunu', 'Görevler', 'Android'],
          cta: 'Oyunu incele',
        },
        8: {
          eyebrow: 'Mobil Oyun · Hafıza & Bulmaca',
          tagline: 'Minimalist bir dünyada dizileri hatırla, refleksini test et ve astronotunla yolunu bul.',
          chips: ['Hafıza', 'Bulmaca', 'Android'],
          cta: 'Oyunu incele',
        },
      },
    },
    ribbon: {
      row1: ['LUNAVOR STUDIO', 'MOBİL ÜRÜNLER', 'GLOBAL YAYIN', 'ÖZEL YAZILIM'],
      row2: ['OYSS', 'ATAMACEP', 'TAKASSO', 'CDL PREP', 'CSCS TEST', 'EINBÜRGERUNG', 'DELIVERY RUSH', 'KNOWAY'],
    },
    studio: {
      eyebrow: '02 / LUNAVOR STÜDYO',
      titleTop: 'Tasarlıyor, geliştiriyor,',
      titleEm: 'yayına alıyoruz.',
      lead: 'Kendi mobil ürünlerimizi sıfırdan geliştirip yayınlıyor; aynı mühendislik disiplinini işletmenizin web ve yazılım projelerine taşıyoruz.',
      cell1: {
        tag: '01 · MOBİL ÜRÜN',
        action: 'İncele',
        title: 'Kendi ürünlerimizi geliştiriyor, aynı disiplinle sizinkini kuruyoruz.',
        desc: 'Flutter ve modern Android/iOS mimarisiyle çevrimdışı çalışan, abonelik ve reklam altyapısı hazır, mağaza onaylı ürünler.',
        metaLeft: 'Flutter · Play Billing 8.x · AdMob · Offline-First',
        metaRight: '9 ürün · 4 pazar',
      },
      cell2: {
        tag: '02 · WEB & ARAMA',
        action: 'İncele',
        title: 'Hızlı açılan web siteleri ve temiz arama temeli.',
        desc: 'Gereksiz ağırlık taşımayan mimari, yapılandırılmış veri ve hem Google hem yapay zekâ aramalarına uyumlu teknik altyapı.',
        specs: [
          { label: 'İlk Boyama', value: '~0.4 sn', width: '94%' },
          { label: 'JS Paketi', value: '66 kB gzip', width: '96%' },
          { label: 'Arama & Yapay Zekâ', value: 'Schema · llms.txt', width: '100%' },
          { label: 'Animasyon Motoru', value: 'Saf GPU · 0 Takılma', width: '100%' },
        ],
        metaLeft: 'Core Web Vitals · Structured Data',
        metaRight: 'Google + AI Hazır',
      },
      cell3: {
        tag: '03 · YAYIN HATTI',
        action: 'İncele',
        title: 'Tek komutla derleme, test ve mağaza yayını.',
        desc: 'Otomatik sürüm oluşturma, Play Developer API entegrasyonu ve işletmenize özel yönetim panelleri.',
        run: 'Çalıştır',
        running: 'Çalışıyor…',
        runAria: 'Dağıtım simülasyonunu çalıştır',
      },
      cell4: {
        tag: '04 · YERELLEŞTİRME',
        action: 'Ürünler',
        title: 'Tek çekirdekle 8 dilde, 4 pazarda yayın.',
        desc: 'Aşağıdan bir dil seçerek canlı metin yönünü gör — Arapça dahil tam RTL destekli çekirdek yerelleştirme.',
      },
    },
    products: {
      eyebrow: '03 / LUNAVOR MOBİL ÜRÜNLERİ',
      titleTop: 'Kendi ürünlerimiz.',
      titleEm: 'Farklı dünyalar.',
      lead: 'Alışveriş, kariyer, oyun ve Türkiye’den global pazarlara uzanan 2027 sınav hazırlık uygulamaları. Lunavor çatısı altında geliştirilen 9 bağımsız mobil ürün.',
      filters: [
        { id: 'all', label: 'Tümü', count: 9 },
        { id: 'exam', label: 'Eğitim & Sınav', count: 5 },
        { id: 'platform', label: 'Pazar & Kariyer', count: 2 },
        { id: 'game', label: 'Oyun', count: 2 },
      ],
      screensBtn: 'Ekranlar',
      playBtn: 'Google Play',
      cards: {
        takasso: {
          meta: 'İkinci el alışveriş uygulaması',
          status: 'Yayında',
          desc: 'İkinci el ürünleri keşfetmek, ilan vermek ve satıcılarla doğrudan mesajlaşmak için geliştirdiğimiz pazar yeri uygulaması.',
          tags: ['Mobil uygulama', 'Web platformu'],
          cta: 'Takasso’yu keşfet',
        },
        atamacep: {
          meta: 'KPSS ve kamu ilan takibi',
          status: 'Yayında',
          desc: 'AtamaCep, Lunavor’un Android için geliştirdiği bağımsız KPSS ve kamu ilanı takip uygulamasıdır. İlanları filtrele, başvuru koşullarını incele ve son tarihleri takip et.',
          tags: ['Mobil uygulama', 'Google Play'],
          cta: 'AtamaCep’i keşfet',
        },
        geography: {
          meta: 'Eğitim · İnteraktif haritalar',
          status: 'Yayında',
          desc: 'Türkiye coğrafyasını interaktif haritalarla öğrenmek, konumları bulmak ve bilgileri tekrar etmek için geliştirdiğimiz KPSS hazırlık uygulaması.',
          tags: ['Eğitim uygulaması', 'Android'],
          cta: 'Google Play’de incele',
        },
        delivery: {
          meta: 'Mobil oyun · Motosiklet ve kurye',
          status: 'Yayında',
          desc: 'Motosikletinle şehir trafiğini aş, kurye görevlerini tamamla ve motorunu geliştir. Sürüş ile teslimat heyecanını birleştiren mobil oyunumuz.',
          tags: ['Yarış oyunu', 'Android'],
          cta: 'Google Play’de incele',
        },
        knoway: {
          meta: 'Mobil oyun · Hafıza ve bulmaca',
          status: 'Yayında',
          desc: 'Hafızanı test et, dizileri hatırla ve astronotunla engelleri aş. Minimalist bir dünyada dikkat, hatırlama ve koşuyu bir araya getiren mobil bulmaca oyunumuz.',
          tags: ['Hafıza oyunu', 'Android'],
          cta: 'Google Play’de incele',
        },
        oyss: {
          meta: 'MEB yazılı ve açık uçlu hazırlık',
          status: 'Kapalı test',
          desc: '1.000+ test, 120 MEB rubrikli açık uçlu soru, 32 YouTube oynatma listesi, 7 günlük kişisel plan, yerel bildirimler ve Takdir/Teşekkür hesaplayıcı. %100 ücretsiz.',
          tags: ['Ücretsiz + AdMob', 'Android'],
          cta: 'OYSS’yi keşfet',
        },
        cdl: {
          meta: 'ABD ticari ehliyet · 6 dil',
          status: 'Kapalı test',
          desc: 'FMCSA uyumlu 250 soru, tek dokunuşla 6 dilde anında çeviri (EN, ES, TR, UK, RU, PL), Pre-Trip kontrol rehberi ve zamanlı deneme sınavları.',
          tags: ['6 Dil', 'Android'],
          cta: 'CDL Prep’i keşfet',
        },
        einb: {
          meta: 'Almanya vatandaşlık sınavı · 6 dil',
          status: 'Kapalı test',
          desc: '16 eyalet dahil 275 soru, 33 soruluk sınav simülasyonu ve 6 dilde (DE, TR, EN, AR RTL, UK, RU) anında çeviri ile Almanya vatandaşlık sınavına hazırlan.',
          tags: ['16 Bundesländer', 'Android'],
          cta: 'Einbürgerungstest’i keşfet',
        },
        cscs: {
          meta: 'İngiltere şantiye güvenliği · 6 dil',
          status: 'Kapalı test',
          desc: '275 CITB HS&E sorusu, 50 soruluk zamanlı denemeler, 20 BS EN ISO 7010 güvenlik levhası ve 6 dilde (EN, TR, PL, RO, ES, UK) anında çeviri.',
          tags: ['6 Dil', 'Android'],
          cta: 'CSCS Test’i keşfet',
        },
      },
    },
    work: {
      eyebrow: '04 / WEB SİTESİ PROJELERİ',
      titleTop: 'İşletmelere özel',
      titleEm: 'web deneyimleri.',
      lead: 'Alüminyum, ahşap ve dekorasyon sektörleri için geliştirdiğimiz kurumsal web siteleri ve hizmet portfolyoları.',
    },
    process: {
      eyebrow: '05 / NASIL ÇALIŞIYORUZ?',
      titleTop: 'Az gürültü.',
      titleEm: 'Çok netlik.',
      lead: 'İhtiyacı anlayıp sade bir planla tasarım, geliştirme, test ve yayın adımlarını birlikte yürütürüz.',
      steps: [
        { number: '01', title: 'Dinleriz', text: 'Fikri, ihtiyacı ve ulaşmak istediğiniz kişiyi netleştiririz.', deliverable: 'Keşif & Kapsam' },
        { number: '02', title: 'Planlarız', text: 'Kapsamı, deneyimi ve yayın hedefini sade bir yol haritasına çeviririz.', deliverable: 'UI/UX & Mimari' },
        { number: '03', title: 'Üretiriz', text: 'Tasarım ve geliştirmeyi aynı hedef etrafında birlikte ilerletiriz.', deliverable: 'Kod & Test' },
        { number: '04', title: 'Yayınlarız', text: 'Test, mağaza hazırlığı ve teslim adımlarını tamamlarız.', deliverable: 'Mağaza & Canlı Yayın' },
      ],
      principles: ['SEO temeli', 'Mobil uyum', 'Bakımı kolay kod', 'Güvenli başlangıç'],
    },
    contact: {
      eyebrow: '06 / BİRLİKTE ÜRETELİM',
      titleTop: 'Bir sonraki',
      titleEm: 'ürün ne?',
      lead: 'İhtiyacını seç — mesajın otomatik hazırlansın. Doğrudan form veya WhatsApp’tan bize ulaş.',
      scopeAria: 'Proje türü seç',
      scopes: [
        { id: 'web', label: 'Web Sitesi', msg: 'Merhaba Lunavor, işletmem için hızlı ve SEO/GEO uyumlu bir web sitesi yaptırmak istiyorum.' },
        { id: 'mobile', label: 'Mobil Uygulama', msg: 'Merhaba Lunavor, Android ve iOS için sıfırdan bir mobil uygulama geliştirmek istiyorum.' },
        { id: 'software', label: 'Özel Yazılım', msg: 'Merhaba Lunavor, iş akışımıza özel yazılım veya otomasyon paneli hakkında görüşmek istiyorum.' },
        { id: 'exam', label: 'Çok Dilli 2027 App', msg: 'Merhaba Lunavor, çok dilli eğitim/sınav uygulaması veya yayın desteği hakkında bilgi almak istiyorum.' },
      ],
      whatsappCta: 'WhatsApp’tan başlat',
      form: {
        nameLabel: 'Ad soyad / Firma',
        namePh: 'Adınızı yazın',
        emailLabel: 'E-posta adresi',
        emailPh: 'example@mail.com',
        msgLabel: 'Proje detayları',
        msgPh: 'Projenizden ve hedefinizden bahsedin...',
        submitIdle: 'Mesajı gönder',
        submitSending: 'Gönderiliyor...',
        submitSuccess: 'Mesaj alındı ✓',
        submitError: 'Tekrar deneyin',
        statusIdle: 'Formu doldurarak doğrudan bize ulaşabilirsiniz.',
        statusSuccess: 'Teşekkürler, en kısa sürede dönüş yapacağız.',
        statusError: 'Mesaj gönderilemedi. E-posta ile de ulaşabilirsiniz.',
      },
    },
    cmd: {
      aria: 'Hızlı komut paleti',
      placeholder: 'Uygulama, hizmet veya iletişim ara… (OYSS, CDL, Web)',
      empty: 'Sonuç bulunamadı.',
      footerNav: '↑↓ gezin',
      footerOpen: '↵ aç',
      footerClose: 'ESC kapat',
      items: [
        { label: 'Takasso', group: 'Mobil Ürünler', desc: 'İkinci el pazar yeri · Mobil & Web', href: 'https://takasso.com.tr/', external: true, badge: 'Yayında' },
        { label: 'AtamaCep', group: 'Mobil Ürünler', desc: 'KPSS ve kamu ilan takibi', href: '/atamacep/', external: false, badge: 'Yayında' },
        { label: 'OYSS Yazılı Koçum', group: 'Mobil Ürünler', desc: 'MEB açık uçlu yazılı & test · %100 Ücretsiz', href: '/oyss/', external: false, badge: 'Kapalı test' },
        { label: 'CDL Prep 2027', group: 'Mobil Ürünler', desc: 'ABD ticari ehliyet · 6 dil', href: '/cdl-prep/', external: false, badge: 'Kapalı test' },
        { label: 'Einbürgerungstest 2027', group: 'Mobil Ürünler', desc: 'Almanya vatandaşlık sınavı · 16 eyalet', href: '/einbuergerungstest/', external: false, badge: 'Kapalı test' },
        { label: 'CSCS Test 2027', group: 'Mobil Ürünler', desc: 'İngiltere şantiye güvenliği · 20 levha', href: '/cscs-test/', external: false, badge: 'Kapalı test' },
        { label: 'KPSS Coğrafya', group: 'Mobil Ürünler', desc: 'İnteraktif Türkiye haritaları', href: '#kpss-cografya', external: false, badge: 'Yayında' },
        { label: 'Delivery Rush', group: 'Mobil Ürünler', desc: 'Motosiklet & kurye oyunu', href: '#delivery-rush', external: false, badge: 'Yayında' },
        { label: 'KnoWay', group: 'Mobil Ürünler', desc: 'Hafıza & bulmaca oyunu', href: '#knoway', external: false, badge: 'Yayında' },
        { label: 'Web Sitesi Geliştirme', group: 'Hizmetler', desc: '120fps web, SEO & GEO altyapısı', href: '/web-sitesi/', external: false, badge: 'Hizmet' },
        { label: 'Mobil Uygulama Geliştirme', group: 'Hizmetler', desc: 'Flutter, Play Billing & AdMob', href: '/mobil-uygulama/', external: false, badge: 'Hizmet' },
        { label: 'Özel Yazılım & Otomasyon', group: 'Hizmetler', desc: 'Yönetim panelleri & Play API yayın hattı', href: '/yazilim-gelistirme/', external: false, badge: 'Hizmet' },
        { label: 'WhatsApp ile Proje Konuş', group: 'İletişim', desc: 'Hızlı görüşme başlat', href: 'https://wa.me/905050627876', external: true, badge: 'Canlı' },
        { label: 'E-posta Gönder', group: 'İletişim', desc: 'lunavor.app@gmail.com', href: 'mailto:lunavor.app@gmail.com', external: false, badge: 'Mail' },
      ],
    },
    footer: {
      homeAria: 'Lunavor ana sayfa',
      desc: 'Kişiye ve işletmeye özel web siteleri, mobil uygulamalar ve ölçeklenebilir yazılım çözümleri.',
      status: 'Tüm sistemler aktif · 9 mobil ürün',
      colProducts: 'Mobil Ürünler',
      colServices: 'Hizmetler',
      colContact: 'İletişim',
      serviceWeb: 'Web Sitesi',
      serviceMobile: 'Mobil Uygulama',
      serviceSoftware: 'Özel Yazılım',
      allMobile: 'Tüm Mobil Ürünler',
      whatsappLink: 'WhatsApp · Proje Konuşalım',
      quickSearch: 'Hızlı Arama',
      copyright: '© 2026 Lunavor. Tüm hakları saklıdır.',
      web: 'Web',
      mobile: 'Mobil',
      software: 'Yazılım',
      backToTop: 'Yukarı çık',
    },
  },
  en: {
    title: 'Lunavor | Web Sites, Mobile Apps & Custom Software',
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Mobile Apps', href: '#mobile-products' },
      { label: 'Work', href: '#work' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
    searchBtn: 'Search',
    searchAria: 'Open quick search (Ctrl+K)',
    ctaHeader: 'Start a project',
    mobileWhatsapp: 'Chat on WhatsApp',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    hero: {
      beacon: '2027 Lineup · 9 Mobile Products · TR · US · DE · UK',
      titleTop: 'Turn your idea into a',
      words: ['mobile product', 'web experience', 'custom software'],
      titleBottom: 'that ships.',
      lead: 'We design, build, and publish our own mobile products from commerce to education — and bring the same engineering rigor to your web and software projects.',
      ctaPrimary: 'Start a project',
      ctaSecondary: 'Explore mobile apps',
      statsAria: 'Lunavor key metrics',
      stats: {
        apps: 'Mobile apps',
        langsValue: '6 Langs',
        langsLabel: 'Global support',
        marketsValue: '4 Markets',
        marketsLabel: 'TR · US · DE · UK',
        questionsLabel: 'Exam questions',
      },
      scrollCue: 'Explore',
    },
    deck: {
      aria: 'Lunavor interactive product catalog',
      label: 'Lunavor · Live Catalog',
      prev: 'Previous product',
      next: 'Next product',
      allList: 'Full list',
      preview: 'Preview',
      closePreview: 'Close preview',
      thumbsAria: 'Screenshots',
      footerLeft: '9 independent mobile products · TR · US · DE · UK',
      footerRight: 'Browse full catalog',
      statusLive: 'Live',
      statusTest: 'Closed beta',
      spotlights: {
        1: {
          eyebrow: 'Marketplace · Mobile & Web',
          tagline: 'Discover local second-hand deals, list items fast, and message sellers directly.',
          chips: ['Android & Web', 'Direct chat', 'Local discovery'],
          cta: 'Open Takasso',
        },
        5: {
          eyebrow: 'KPSS & Public Sector Jobs',
          tagline: 'Filter Turkish civil service openings with or without KPSS and never miss a deadline.',
          chips: ['Live listings', 'Role details', 'Alerts'],
          cta: 'Explore AtamaCep',
        },
        9: {
          eyebrow: 'MEB 2027 · 100% Free',
          tagline: '1,000+ quiz items, 120 rubric-graded open-ended questions, 32 video playlists, 7-day plan, and GPA calculator.',
          chips: ['1,120+ items', 'Open-ended', '7-day plan'],
          cta: 'Explore OYSS',
        },
        10: {
          eyebrow: 'US FMCSA · 6 Languages',
          tagline: '250 US commercial driver questions, 1-tap translation in 6 languages, and Pre-Trip inspection guide.',
          chips: ['250 questions', '6 languages', 'Pre-Trip'],
          cta: 'Explore CDL Prep',
        },
        11: {
          eyebrow: 'Germany BAMF · 16 States',
          tagline: '275 questions across 16 federal states, 33-question exam simulator, and 6-language translation with AR RTL.',
          chips: ['275 questions', '16 states', 'DE · TR · AR'],
          cta: 'Explore app',
        },
        12: {
          eyebrow: 'UK CITB HS&E · 6 Languages',
          tagline: '275 site safety questions, 50-question timed mocks, and 20 ISO 7010 UK safety signs.',
          chips: ['275 questions', '20 UK signs', '6 languages'],
          cta: 'Explore CSCS Test',
        },
        6: {
          eyebrow: 'Education · Interactive Maps',
          tagline: 'Learn Turkish geography with interactive maps, location drills, and quick revision sets.',
          chips: ['Maps', 'Quick review', 'Android'],
          cta: 'View product',
        },
        7: {
          eyebrow: 'Mobile Game · Moto & Courier',
          tagline: 'Weave through city traffic, finish courier drops, and upgrade your bike to beat your best time.',
          chips: ['Racing game', 'Missions', 'Android'],
          cta: 'View game',
        },
        8: {
          eyebrow: 'Mobile Game · Memory & Puzzle',
          tagline: 'Memorize paths, sharpen your focus, and guide your astronaut across a minimalist world.',
          chips: ['Memory', 'Puzzle', 'Android'],
          cta: 'View game',
        },
      },
    },
    ribbon: {
      row1: ['LUNAVOR STUDIO', 'MOBILE PRODUCTS', 'GLOBAL LAUNCH', 'CUSTOM SOFTWARE'],
      row2: ['OYSS', 'ATAMACEP', 'TAKASSO', 'CDL PREP', 'CSCS TEST', 'EINBÜRGERUNG', 'DELIVERY RUSH', 'KNOWAY'],
    },
    studio: {
      eyebrow: '02 / LUNAVOR STUDIO',
      titleTop: 'Designed, engineered,',
      titleEm: 'shipped globally.',
      lead: 'We build and publish our own mobile apps from scratch — and apply the exact same engineering discipline to client web and software systems.',
      cell1: {
        tag: '01 · MOBILE PRODUCTS',
        action: 'Explore',
        title: 'We ship our own apps — and build yours to the same bar.',
        desc: 'Offline-first Flutter and Android/iOS architecture with native billing, policy-compliant ads, and store-ready releases.',
        metaLeft: 'Flutter · Play Billing 8.x · AdMob · Offline-First',
        metaRight: '9 apps · 4 markets',
      },
      cell2: {
        tag: '02 · WEB & SEARCH',
        action: 'Explore',
        title: 'Fast websites built for Google and AI search.',
        desc: 'Zero-bloat architecture, rich structured data, and technical foundations engineered for speed and discoverability.',
        specs: [
          { label: 'First Paint', value: '~0.4 s', width: '94%' },
          { label: 'JS Bundle', value: '66 kB gzip', width: '96%' },
          { label: 'Search & AI', value: 'Schema · llms.txt', width: '100%' },
          { label: 'Motion Engine', value: 'Pure GPU · 0 Jank', width: '100%' },
        ],
        metaLeft: 'Core Web Vitals · Structured Data',
        metaRight: 'Google + AI Ready',
      },
      cell3: {
        tag: '03 · RELEASE PIPELINE',
        action: 'Explore',
        title: 'One-command build, test, and Play rollout.',
        desc: 'Automated signed bundles, Play Developer API deployment, and custom admin dashboards for your team.',
        run: 'Run',
        running: 'Running…',
        runAria: 'Run deployment simulation',
      },
      cell4: {
        tag: '04 · LOCALIZATION',
        action: 'Products',
        title: 'One codebase, 8 languages, 4 markets.',
        desc: 'Pick a language below to preview live text direction — including full Arabic RTL core layout support.',
      },
    },
    products: {
      eyebrow: '03 / LUNAVOR MOBILE PRODUCTS',
      titleTop: 'Our own products.',
      titleEm: 'Built for scale.',
      lead: 'Marketplaces, career trackers, mobile games, and multilingual 2027 exam prep apps launched across Turkey, US, Germany, and the UK.',
      filters: [
        { id: 'all', label: 'All', count: 9 },
        { id: 'exam', label: 'Education & Exams', count: 5 },
        { id: 'platform', label: 'Market & Careers', count: 2 },
        { id: 'game', label: 'Games', count: 2 },
      ],
      screensBtn: 'Screens',
      playBtn: 'Google Play',
      cards: {
        takasso: {
          meta: 'Second-hand marketplace app',
          status: 'Live',
          desc: 'A local marketplace app for discovering pre-owned items, posting listings in seconds, and chatting directly with sellers.',
          tags: ['Mobile app', 'Web platform'],
          cta: 'Open Takasso',
        },
        atamacep: {
          meta: 'KPSS & civil service job tracker',
          status: 'Live',
          desc: 'Independent Android tracker for Turkish public sector recruitment. Filter postings, verify role requirements, and track deadlines.',
          tags: ['Mobile app', 'Google Play'],
          cta: 'Explore AtamaCep',
        },
        geography: {
          meta: 'Education · Interactive maps',
          status: 'Live',
          desc: 'Exam preparation app helping learners master Turkish geography through interactive maps, pins, and rapid recall drills.',
          tags: ['Education app', 'Android'],
          cta: 'View on Google Play',
        },
        delivery: {
          meta: 'Mobile game · Moto & courier',
          status: 'Live',
          desc: 'Navigate busy streets on your motorbike, complete courier missions, and upgrade your ride for top delivery scores.',
          tags: ['Racing game', 'Android'],
          cta: 'View on Google Play',
        },
        knoway: {
          meta: 'Mobile game · Memory & puzzle',
          status: 'Live',
          desc: 'Test your memory, recall tile sequences, and guide your astronaut past obstacles in a calm minimalist puzzle runner.',
          tags: ['Memory game', 'Android'],
          cta: 'View on Google Play',
        },
        oyss: {
          meta: 'MEB written & open-ended prep',
          status: 'Closed beta',
          desc: '1,000+ quiz items, 120 rubric-graded open-ended questions, 32 curated YouTube playlists, 7-day study plan, local reminders, and GPA calculator. 100% free.',
          tags: ['Free + AdMob', 'Android'],
          cta: 'Explore OYSS',
        },
        cdl: {
          meta: 'US commercial driver exam · 6 langs',
          status: 'Closed beta',
          desc: '250 FMCSA-aligned questions, 1-tap translation in 6 languages (EN, ES, TR, UK, RU, PL), Pre-Trip guide, and timed mock exams.',
          tags: ['6 Languages', 'Android'],
          cta: 'Explore CDL Prep',
        },
        einb: {
          meta: 'German citizenship test · 6 langs',
          status: 'Closed beta',
          desc: '275 questions covering all 16 Bundesländer, 33-question exam simulations, and instant translation in DE, TR, EN, AR (RTL), UK, and RU.',
          tags: ['16 States', 'Android'],
          cta: 'Explore Einbürgerung',
        },
        cscs: {
          meta: 'UK site safety test · 6 langs',
          status: 'Closed beta',
          desc: '275 CITB HS&E questions, 50-question timed mocks, 20 BS EN ISO 7010 UK safety signs, and 1-tap translation in 6 languages.',
          tags: ['6 Languages', 'Android'],
          cta: 'Explore CSCS Test',
        },
      },
    },
    work: {
      eyebrow: '04 / CLIENT WEB PROJECTS',
      titleTop: 'Custom web experiences',
      titleEm: 'for real businesses.',
      lead: 'Corporate websites and service portfolios crafted for aluminum, timber, and architectural interior brands.',
    },
    process: {
      eyebrow: '05 / HOW WE WORK',
      titleTop: 'Less noise.',
      titleEm: 'More shipping.',
      lead: 'A clear, lean workflow from discovery to architecture, build, QA, and store launch.',
      steps: [
        { number: '01', title: 'Listen', text: 'Clarify the goal, target audience, and core product value.', deliverable: 'Discovery & Scope' },
        { number: '02', title: 'Plan', text: 'Turn the brief into a clean roadmap, UX flow, and release target.', deliverable: 'UI/UX & Architecture' },
        { number: '03', title: 'Build', text: 'Design and engineering move together toward one shippable standard.', deliverable: 'Code & QA' },
        { number: '04', title: 'Launch', text: 'Complete testing, store readiness, and production rollout.', deliverable: 'Store & Live Launch' },
      ],
      principles: ['SEO foundation', 'Mobile-first', 'Maintainable code', 'Secure launch'],
    },
    contact: {
      eyebrow: '06 / WORK TOGETHER',
      titleTop: 'What should we',
      titleEm: 'build next?',
      lead: 'Pick a scope below to pre-fill your message. Reach us via the form or jump straight into WhatsApp.',
      scopeAria: 'Select project scope',
      scopes: [
        { id: 'web', label: 'Website', msg: 'Hi Lunavor, I would like a fast, SEO & GEO-ready website for my business.' },
        { id: 'mobile', label: 'Mobile App', msg: 'Hi Lunavor, I want to build an Android and iOS mobile app from scratch.' },
        { id: 'software', label: 'Custom Software', msg: 'Hi Lunavor, I would like to discuss custom software or automation dashboards for our team.' },
        { id: 'exam', label: 'Multilingual 2027 App', msg: 'Hi Lunavor, I want to learn more about multilingual exam/education apps or publishing support.' },
      ],
      whatsappCta: 'Start on WhatsApp',
      form: {
        nameLabel: 'Full name / Company',
        namePh: 'Enter your name',
        emailLabel: 'Email address',
        emailPh: 'you@company.com',
        msgLabel: 'Project details',
        msgPh: 'Tell us about your project and timeline...',
        submitIdle: 'Send message',
        submitSending: 'Sending...',
        submitSuccess: 'Message received ✓',
        submitError: 'Try again',
        statusIdle: 'Submit the form to reach our team directly.',
        statusSuccess: 'Thanks! We will get back to you shortly.',
        statusError: 'Could not send right now. Please email us instead.',
      },
    },
    cmd: {
      aria: 'Quick command palette',
      placeholder: 'Search apps, services, or contact… (OYSS, CDL, Web)',
      empty: 'No matching results.',
      footerNav: '↑↓ navigate',
      footerOpen: '↵ open',
      footerClose: 'ESC close',
      items: [
        { label: 'Takasso', group: 'Mobile Apps', desc: 'Second-hand marketplace · Mobile & Web', href: 'https://takasso.com.tr/', external: true, badge: 'Live' },
        { label: 'AtamaCep', group: 'Mobile Apps', desc: 'Turkish public sector job tracker', href: '/atamacep/', external: false, badge: 'Live' },
        { label: 'OYSS Yazılı Koçum', group: 'Mobile Apps', desc: 'Open-ended school exam prep · 100% Free', href: '/oyss/', external: false, badge: 'Beta' },
        { label: 'CDL Prep 2027', group: 'Mobile Apps', desc: 'US commercial driver exam · 6 langs', href: '/cdl-prep/', external: false, badge: 'Beta' },
        { label: 'Einbürgerungstest 2027', group: 'Mobile Apps', desc: 'German citizenship exam · 16 states', href: '/einbuergerungstest/', external: false, badge: 'Beta' },
        { label: 'CSCS Test 2027', group: 'Mobile Apps', desc: 'UK site safety test · 20 signs', href: '/cscs-test/', external: false, badge: 'Beta' },
        { label: 'KPSS Coğrafya', group: 'Mobile Apps', desc: 'Interactive Turkish geography maps', href: '#kpss-cografya', external: false, badge: 'Live' },
        { label: 'Delivery Rush', group: 'Mobile Apps', desc: 'Motorbike & courier arcade game', href: '#delivery-rush', external: false, badge: 'Live' },
        { label: 'KnoWay', group: 'Mobile Apps', desc: 'Memory & puzzle runner game', href: '#knoway', external: false, badge: 'Live' },
        { label: 'Website Development', group: 'Services', desc: '120fps web, SEO & AI GEO setup', href: '/web-sitesi/', external: false, badge: 'Service' },
        { label: 'Mobile App Development', group: 'Services', desc: 'Flutter, Play Billing & AdMob', href: '/mobil-uygulama/', external: false, badge: 'Service' },
        { label: 'Custom Software & CI/CD', group: 'Services', desc: 'Dashboards & Play API rollout pipeline', href: '/yazilim-gelistirme/', external: false, badge: 'Service' },
        { label: 'Chat on WhatsApp', group: 'Contact', desc: 'Start a quick conversation', href: 'https://wa.me/905050627876', external: true, badge: 'Live' },
        { label: 'Send Email', group: 'Contact', desc: 'lunavor.app@gmail.com', href: 'mailto:lunavor.app@gmail.com', external: false, badge: 'Mail' },
      ],
    },
    footer: {
      homeAria: 'Lunavor home',
      desc: 'Custom websites, independent mobile products, and scalable software built to ship.',
      status: 'All systems operational · 9 mobile apps',
      colProducts: 'Mobile Products',
      colServices: 'Services',
      colContact: 'Contact',
      serviceWeb: 'Websites',
      serviceMobile: 'Mobile Apps',
      serviceSoftware: 'Custom Software',
      allMobile: 'All Mobile Apps',
      whatsappLink: 'WhatsApp · Start a Project',
      quickSearch: 'Quick Search',
      copyright: '© 2026 Lunavor. All rights reserved.',
      web: 'Web',
      mobile: 'Mobile',
      software: 'Software',
      backToTop: 'Back to top',
    },
  },
};
