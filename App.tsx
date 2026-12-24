import React, { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  Globe2,
  Instagram,
  Mail,
  Menu,
  Play,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTACT_EMAIL, EMAIL_LINK, INSTAGRAM_LINK, PROJECTS, WHATSAPP_LINK } from './constants.tsx';
import { getInitialLang, persistLang, SITE_COPY, type SiteLang } from './i18n.ts';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';
type ProductFilter = 'all' | 'exam' | 'platform' | 'game';

const FILTER_TABS: { id: ProductFilter; label: string; count: number }[] = [
  { id: 'all', label: 'Tümü', count: 9 },
  { id: 'exam', label: 'Eğitim & Sınav', count: 5 },
  { id: 'platform', label: 'Pazar & Kariyer', count: 2 },
  { id: 'game', label: 'Oyun', count: 2 },
];

const navItems = [
  { label: 'Hizmetler', href: '#services' },
  { label: 'Mobil ürünler', href: '#mobile-products' },
  { label: 'Çalışmalar', href: '#work' },
  { label: 'Süreç', href: '#process' },
  { label: 'İletişim', href: '#contact' },
];

const serviceCards = [
  {
    number: '01',
    title: 'Web sitesi',
    description: 'İşletmenizi anlatan, hızlı ve her ekranda rahat kullanılan web siteleri.',
    features: ['Kurumsal site ve portfolyo', 'Mobil uyum ve SEO temeli'],
    href: '/web-sitesi/',
    icon: <Globe2 size={22} strokeWidth={1.5} />,
  },
  {
    number: '02',
    title: 'Mobil uygulama',
    description: 'Fikrinizi günlük hayatta kullanılan bir mobil ürüne dönüştürelim.',
    features: ['Android ve iOS geliştirme', 'Tasarım, test ve yayın hazırlığı'],
    href: '/mobil-uygulama/',
    icon: <Smartphone size={22} strokeWidth={1.5} />,
  },
  {
    number: '03',
    title: 'Özel yazılım',
    description: 'İşinizi kolaylaştıran, ihtiyacınıza göre planlanmış yazılım çözümleri.',
    features: ['Yönetim paneli ve entegrasyon', 'İş akışınıza özel geliştirme'],
    href: '/yazilim-gelistirme/',
    icon: <Code2 size={22} strokeWidth={1.5} />,
  },
];

const processSteps = [
  { number: '01', title: 'Dinleriz', text: 'Fikri, ihtiyacı ve ulaşmak istediğiniz kişiyi netleştiririz.', deliverable: 'Keşif & Kapsam' },
  { number: '02', title: 'Planlarız', text: 'Kapsamı, deneyimi ve yayın hedefini sade bir yol haritasına çeviririz.', deliverable: 'UI/UX & Mimari' },
  { number: '03', title: 'Üretiriz', text: 'Tasarım ve geliştirmeyi aynı hedef etrafında birlikte ilerletiriz.', deliverable: 'Kod & Test' },
  { number: '04', title: 'Yayınlarız', text: 'Test, mağaza hazırlığı ve teslim adımlarını tamamlarız.', deliverable: 'Mağaza & Canlı Yayın' },
];

const takasso = PROJECTS.find((project) => project.title === 'Takasso') ?? PROJECTS[0];
const atamacep = PROJECTS.find((project) => project.title === 'AtamaCep')!;
const geography = PROJECTS.find((project) => project.id === 6)!;
const deliveryRush = PROJECTS.find((project) => project.id === 7)!;
const knoway = PROJECTS.find((project) => project.id === 8)!;
const oyss = PROJECTS.find((project) => project.id === 9)!;
const cdl = PROJECTS.find((project) => project.id === 10)!;
const einb = PROJECTS.find((project) => project.id === 11)!;
const cscs = PROJECTS.find((project) => project.id === 12)!;
const featuredProducts = [
  { project: takasso, href: '#takasso', theme: 'takasso', description: 'İkinci el alışveriş', status: 'Yayında' },
  { project: atamacep, href: '/atamacep/', theme: 'atamacep', description: 'KPSS ve kamu ilanları', status: 'Yayında' },
  { project: geography, href: '#kpss-cografya', theme: 'geography', description: 'Haritalarla öğren', status: 'Yayında' },
  { project: deliveryRush, href: '#delivery-rush', theme: 'delivery', description: 'Şehrin ritmini yakala', status: 'Yayında' },
  { project: knoway, href: '#knoway', theme: 'knoway', description: 'Hatırla. Yolunu bul.', status: 'Yayında' },
  { project: oyss, href: '/oyss/', theme: 'oyss', description: 'MEB yazılı & açık uçlu', status: 'Kapalı test' },
  { project: cdl, href: '/cdl-prep/', theme: 'cdl', description: 'ABD CDL sınavı · 6 dil', status: 'Kapalı test' },
  { project: einb, href: '/einbuergerungstest/', theme: 'einb', description: 'Almanya vatandaşlık · 6 dil', status: 'Kapalı test' },
  { project: cscs, href: '/cscs-test/', theme: 'cscs', description: 'UK şantiye güvenliği · 6 dil', status: 'Kapalı test' },
];

function ExamPortfolioVisual({
  className,
  iconUrl,
  brand,
  eyebrow,
  titleTop,
  titleBottom,
  topics,
}: {
  className: string;
  iconUrl: string;
  brand: string;
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  topics: string[];
}) {
  return (
    <div className={`exam-card-art ${className}`}>
      <div className="exam-card-art__pattern" aria-hidden="true" />
      <div className="app-card-brand"><img src={iconUrl} alt={`${brand} resmî uygulama simgesi`} width="48" height="48" loading="lazy" decoding="async" /><span>{brand}</span></div>
      <div className="exam-card-art__copy"><span>{eyebrow}</span><strong>{titleTop}<br /><em>{titleBottom}</em></strong></div>
      <img className="exam-card-art__icon" src={iconUrl} alt={`${brand} uygulama logosu`} width="240" height="240" loading="lazy" decoding="async" />
      <div className="exam-card-art__topics">{topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
    </div>
  );
}

function OyssPortfolioVisual() {
  return (
    <ExamPortfolioVisual
      className="oyss-card-art"
      iconUrl={oyss.imageUrl}
      brand="OYSS Yazılı Koçum"
      eyebrow="MEB 2027 · %100 Ücretsiz"
      titleTop="Yazılıya hazırlan."
      titleBottom="Açık uçlu çöz."
      topics={['1.120+ Soru', '7 Günlük Plan', '32 Playlist']}
    />
  );
}

function CdlPortfolioVisual() {
  return (
    <ExamPortfolioVisual
      className="cdl-card-art"
      iconUrl={cdl.imageUrl}
      brand="CDL Prep 2027"
      eyebrow="US FMCSA · 6 Languages"
      titleTop="Pass CDL."
      titleBottom="In your language."
      topics={['250 Questions', 'Pre-Trip', '1-Tap Translate']}
    />
  );
}

function EinbuergerungPortfolioVisual() {
  return (
    <ExamPortfolioVisual
      className="einb-card-art"
      iconUrl={einb.imageUrl}
      brand="Einbürgerungstest 2027"
      eyebrow="BAMF · 16 Bundesländer"
      titleTop="Sicher bestehen."
      titleBottom="In 6 Sprachen."
      topics={['275 Fragen', '16 Länder', 'DE · TR · AR']}
    />
  );
}

function CscsPortfolioVisual() {
  return (
    <ExamPortfolioVisual
      className="cscs-card-art"
      iconUrl={cscs.imageUrl}
      brand="CSCS Test 2027"
      eyebrow="UK CITB HS&E · 6 Languages"
      titleTop="Get site ready."
      titleBottom="Pass first time."
      topics={['275 Questions', '20 UK Signs', 'Timed Mocks']}
    />
  );
}

function KnoWayPortfolioVisual() {
  return (
    <div className="knoway-card-art">
      <div className="knoway-card-art__grid" aria-hidden="true" />
      <div className="app-card-brand"><img src={knoway.imageUrl} alt="KnoWay resmî uygulama simgesi" width="48" height="48" loading="lazy" decoding="async" /><span>KnoWay</span></div>
      <div className="knoway-card-art__copy"><span>Hafıza · Dikkat · Keşif</span><strong>Hatırla.<br /><em>Yolunu bul.</em></strong></div>
      <div className="knoway-card-art__portal"><img src={knoway.imageUrl} alt="Yeşil bir geçidin önündeki astronot: KnoWay oyun logosu" width="240" height="240" loading="lazy" decoding="async" /></div>
      <div className="knoway-card-art__sequence" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((tile) => <i key={tile} />)}</div>
    </div>
  );
}

function GeographyPortfolioVisual() {
  return (
    <div className="geography-card-art">
      <div className="geography-card-art__contours" aria-hidden="true" />
      <div className="app-card-brand"><img src={geography.imageUrl} alt="KPSS Coğrafya resmî uygulama simgesi" width="48" height="48" loading="lazy" decoding="async" /><span>KPSS Coğrafya</span></div>
      <div className="geography-card-art__copy"><span>Türkiye’yi keşfet</span><strong>Haritada öğren.<br /><em>Akılda kalsın.</em></strong></div>
      <img className="geography-card-art__icon" src={geography.imageUrl} alt="Dağlar ve konum işaretli KPSS Coğrafya logosu" width="240" height="240" loading="lazy" decoding="async" />
      <div className="geography-card-art__topics"><span>Haritalar</span><span>Konular</span><span>Tekrar</span></div>
    </div>
  );
}

function DeliveryRushPortfolioVisual() {
  return (
    <div className="delivery-card-art">
      <img className="delivery-card-art__cover" src="/media/delivery-rush-cover.webp" alt="Delivery Rush mağaza görseli: şehir trafiğinde motosikletli kurye" width="526" height="296" loading="lazy" decoding="async" />
      <div className="app-card-brand"><img src={deliveryRush.imageUrl} alt="Delivery Rush resmî uygulama simgesi" width="48" height="48" loading="lazy" decoding="async" /><span>Delivery Rush</span></div>
      <div className="delivery-card-art__copy"><span>Şehir seni bekliyor</span><strong>Yola çık.<br /><em>Teslimatı tamamla.</em></strong></div>
      <span className="delivery-card-art__label">Motosiklet · Trafik · Kurye</span>
    </div>
  );
}

function AtamaCepPortfolioVisual() {
  return (
    <div className="atamacep-card-art">
      <div className="atamacep-card-art__copy">
        <div className="atamacep-card-art__brand"><img src={atamacep.imageUrl} alt="AtamaCep resmî uygulama simgesi" width="72" height="72" loading="lazy" decoding="async" /><span>AtamaCep</span></div>
        <span className="atamacep-card-art__eyebrow">Pusuk ile keşfet</span>
        <strong>Kamu ilanları.<br /><em>Yeni fırsatlar.</em></strong>
      </div>
      <div className="atamacep-card-art__mascot">
        <img src="/media/atamacep-pusuk.png" alt="AtamaCep’in büyüteç tutan tilki maskotu Pusuk" width="635" height="824" loading="lazy" decoding="async" />
        <span>Pusuk <small>AtamaCep’in takip arkadaşı</small></span>
      </div>
    </div>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`}>
      <span className="brand-mark" aria-hidden="true">
        <img src="/lunavor-mark.svg?v=4" alt="" width="48" height="48" decoding="async" />
      </span>
      <span className="brand-name">Lunavor</span>
    </span>
  );
}

function TakassoPortfolioVisual() {
  return (
    <div className="takasso-card-art">
      <div className="takasso-card-art__grid" aria-hidden="true" />
      <div className="takasso-card-art__topline">
        <span className="takasso-card-art__wordmark"><img src={takasso.imageUrl} alt="Takasso resmî logosu" width="56" height="56" loading="lazy" decoding="async" />Takasso</span>
        <span className="takasso-card-art__status">mobil · web</span>
      </div>
      <div className="takasso-card-art__copy"><span>yakınındaki</span><strong>fırsatlar.</strong></div>
      <div className="takasso-card-art__orbit" aria-hidden="true" />
      <div className="takasso-card-art__icon">
        <img src={takasso.imageUrl} alt="Takasso uygulama simgesi" width="260" height="260" loading="lazy" decoding="async" />
      </div>
      <div className="takasso-card-art__panel">
        <div><span>keşfet</span><strong>İlanlar</strong></div>
        <div><span>iletişim</span><strong>Mesajlaş</strong></div>
        <div><span>hızlı</span><strong>Doğrudan</strong></div>
      </div>
    </div>
  );
}

const STUDIO_PILLARS = [
  { num: '01', title: 'Uçtan Uca Ürün', desc: 'Tasarım, geliştirme ve mağaza yayını tek ekipte.' },
  { num: '02', title: '6 Dilde Global', desc: 'TR, EN, DE, ES, AR (RTL), UK ve RU yerelleştirme.' },
  { num: '03', title: 'Doğrudan Ödeme', desc: 'Play Billing 8.x & AdMob ile aracı komisyonsuz gelir.' },
  { num: '04', title: '120fps Performans', desc: 'Hafif mimari, GPU animasyonları ve SEO/GEO temeli.' },
];

const SCOPE_OPTIONS = [
  {
    id: 'web',
    label: 'Web Sitesi',
    msg: 'Merhaba Lunavor, işletmem için hızlı ve SEO/GEO uyumlu bir web sitesi yaptırmak istiyorum.',
  },
  {
    id: 'mobile',
    label: 'Mobil Uygulama',
    msg: 'Merhaba Lunavor, Android ve iOS için sıfırdan bir mobil uygulama geliştirmek istiyorum.',
  },
  {
    id: 'software',
    label: 'Özel Yazılım',
    msg: 'Merhaba Lunavor, iş akışımıza özel yazılım veya otomasyon paneli hakkında görüşmek istiyorum.',
  },
  {
    id: 'exam',
    label: 'Çok Dilli 2027 App',
    msg: 'Merhaba Lunavor, çok dilli eğitim/sınav uygulaması veya yayın desteği hakkında bilgi almak istiyorum.',
  },
];

const APP_GALLERIES: Record<number, { playUrl?: string; screens: { src: string; caption: string }[] }> = {
  5: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.lunavor.atamacep',
    screens: [
      { src: '/media/atamacep-showcase-home.png', caption: 'Ana sayfa, günlük ilan özeti ve Pusuk' },
      { src: '/media/atamacep-showcase-ilanlar.png', caption: 'Canlı kamu ilanları & akıllı filtreleme' },
      { src: '/media/atamacep-showcase-bildirimler.png', caption: 'Anlık başvuru ve sınav bildirimleri' },
    ],
  },
  9: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.lunavor.oysskocum',
    screens: [
      { src: '/media/oyss-web-panel.png', caption: 'Yazılı Hazırlık Endeksi & Günün Sorusu' },
      { src: '/media/oyss-web-acik-uclu.png', caption: '120 MEB rubrikli açık uçlu soru' },
      { src: '/media/oyss-web-kartlar.png', caption: '7 günlük plan & yerel bildirimler' },
      { src: '/media/oyss-web-pomodoro.png', caption: '32 YouTube playlist & kontrol listesi' },
      { src: '/media/oyss-web-hesaplayici.png', caption: 'Takdir / Teşekkür hesaplayıcı' },
    ],
  },
  10: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.lunavor.cdlprep2027',
    screens: [
      { src: '/media/cdl-web-mock.png', caption: 'Zamanlı CDL deneme sınavları' },
      { src: '/media/cdl-web-translate.png', caption: '6 dilde tek tıkla çeviri' },
      { src: '/media/cdl-web-pretrip.png', caption: 'Pre-Trip kontrol rehberi' },
    ],
  },
  11: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.lunavor.einbuergerung2027',
    screens: [
      { src: '/media/einb-web-exam.png', caption: '33 soruluk sınav simülasyonu' },
      { src: '/media/einb-web-translate.png', caption: '6 dilde çeviri (AR RTL dahil)' },
      { src: '/media/einb-web-states.png', caption: '16 Bundesländer seçici' },
    ],
  },
  12: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.lunavor.cscspass',
    screens: [
      { src: '/media/cscs-web-mock.png', caption: '50 soruluk zamanlı denemeler' },
      { src: '/media/cscs-web-translate.png', caption: '6 dilde anında çeviri' },
      { src: '/media/cscs-web-signs.png', caption: '20 BS EN ISO 7010 levha' },
    ],
  },
  7: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.deliveryrush.game',
    screens: [
      { src: '/media/delivery-rush-cover.webp', caption: 'Şehir trafiğinde kurye aksiyonu' },
    ],
  },
};

type SpotlightItem = (typeof CATALOG_SPOTLIGHTS)[number];

const handleCard3DTilt = (event: React.MouseEvent<HTMLElement>) => {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  el.style.setProperty('--mx', `${x}px`);
  el.style.setProperty('--my', `${y}px`);
  if (!window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
    const px = x / rect.width;
    const py = y / rect.height;
    el.style.setProperty('--rx', `${((0.5 - py) * 4.5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * 4.5).toFixed(2)}deg`);
  }
};

const handleCard3DReset = (event: React.MouseEvent<HTMLElement>) => {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
};

function AppQuickViewModal({ item, onClose, lang }: { item: SpotlightItem | null; onClose: () => void; lang: SiteLang }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const t = SITE_COPY[lang];

  useEffect(() => {
    setScreenIdx(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;
  const gallery = APP_GALLERIES[item.id];
  const screens = gallery?.screens ?? (item.previewUrl ? [{ src: item.previewUrl, caption: item.title }] : []);
  const activeScreen = screens[screenIdx];
  const local = t.deck.spotlights[item.id] ?? item;
  const localStatus = item.status === 'Yayında' ? t.deck.statusLive : t.deck.statusTest;

  return (
    <div className="qv-backdrop" role="dialog" aria-modal="true" aria-label={`${item.title} ${t.deck.preview}`} onClick={onClose}>
      <div className="qv-modal" onClick={(e) => e.stopPropagation()} style={{ '--qv-accent': item.accent } as React.CSSProperties}>
        <button type="button" className="qv-close" onClick={onClose} aria-label={t.deck.closePreview}><X size={18} /></button>

        <div className="qv-grid">
          <div className="qv-stage">
            {activeScreen ? (
              <>
                <div className={item.previewWide ? 'qv-frame-wide' : 'qv-frame-phone'}>
                  <img key={activeScreen.src} src={activeScreen.src} alt={activeScreen.caption} decoding="async" />
                </div>
                <p className="qv-caption">{activeScreen.caption}</p>
                {screens.length > 1 && (
                  <div className="qv-thumbs" role="tablist" aria-label={t.deck.thumbsAria}>
                    {screens.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        role="tab"
                        aria-selected={i === screenIdx}
                        className={`qv-thumb ${i === screenIdx ? 'qv-thumb--active' : ''}`}
                        onClick={() => setScreenIdx(i)}
                      >
                        <img src={s.src} alt={s.caption} decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="qv-empty-icon"><img src={item.iconUrl} alt={item.title} width="128" height="128" /></div>
            )}
          </div>

          <div className="qv-info">
            <div className="qv-head">
              <img src={item.iconUrl} alt="" width="56" height="56" />
              <div>
                <span className="qv-badge">{localStatus}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
            <p className="qv-eyebrow">{local.eyebrow}</p>
            <p className="qv-desc">{local.tagline}</p>
            <div className="qv-chips">
              {local.chips.map((c) => <span key={c}>{c}</span>)}
            </div>
            <div className="qv-actions">
              <a
                className="qv-cta"
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={onClose}
              >
                {local.cta} <ArrowUpRight size={16} />
              </a>
              {gallery?.playUrl && (
                <a className="qv-secondary" href={gallery.playUrl} target="_blank" rel="noopener noreferrer">
                  Google Play <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const handleCardSpotlight = (event: React.MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

const CATALOG_SPOTLIGHTS = [
  {
    id: 1,
    title: 'Takasso',
    eyebrow: 'Pazar Yeri · Mobil & Web',
    tagline: 'İkinci el ürünleri keşfet, hızlı ilan ver ve satıcılarla doğrudan mesajlaş.',
    status: 'Yayında',
    chips: ['Android & Web', 'Doğrudan mesaj', 'Yerel keşif'],
    href: 'https://takasso.com.tr/',
    external: true,
    iconUrl: '/media/takasso-app-icon-512.jpg',
    previewUrl: '',
    previewAlt: '',
    previewWide: false,
    accent: '#efb879',
    glow: 'rgba(239, 184, 121, 0.24)',
    cta: 'Takasso’yu aç',
  },
  {
    id: 5,
    title: 'AtamaCep',
    eyebrow: 'KPSS & Kamu İlan Takibi',
    tagline: 'KPSS ve KPSS’siz kamu personel alımlarını filtrele, son başvuru tarihlerini kaçırma.',
    status: 'Yayında',
    chips: ['Canlı ilanlar', 'Kadro detayı', 'Bildirimler'],
    href: '/atamacep/',
    external: false,
    iconUrl: '/media/atamacep-icon-512.png',
    previewUrl: '/media/atamacep-showcase-home.png',
    previewAlt: 'AtamaCep ana sayfa, günlük ilan özeti ve Pusuk arayüzü',
    previewWide: false,
    accent: '#e6ca8d',
    glow: 'rgba(230, 202, 141, 0.24)',
    cta: 'AtamaCep’i keşfet',
  },
  {
    id: 9,
    title: 'OYSS Yazılı Koçum',
    eyebrow: 'MEB 2027 · %100 Ücretsiz',
    tagline: '1.000+ test, 120 MEB rubrikli açık uçlu soru, 32 YouTube playlist, 7 günlük plan ve ortalama hesaplayıcı.',
    status: 'Kapalı test',
    chips: ['1.120+ soru', 'Açık uçlu rubrik', '7 günlük plan'],
    href: '/oyss/',
    external: false,
    iconUrl: '/media/oyss-icon-512.png',
    previewUrl: '/media/oyss-web-panel.png',
    previewAlt: 'OYSS Yazılı Koçum v2.2.1 ana ekranı ve Yazılı Hazırlık Endeksi',
    previewWide: false,
    accent: '#5eead4',
    glow: 'rgba(94, 234, 212, 0.24)',
    cta: 'OYSS’yi keşfet',
  },
  {
    id: 10,
    title: 'CDL Prep 2027',
    eyebrow: 'US FMCSA · 6 Languages',
    tagline: '250 ABD ticari ehliyet sorusu, tek tıkla 6 dilde çeviri ve Pre-Trip kontrol rehberi.',
    status: 'Kapalı test',
    chips: ['250 soru', '6 dil çeviri', 'Pre-Trip'],
    href: '/cdl-prep/',
    external: false,
    iconUrl: '/media/cdl-icon-512.png',
    previewUrl: '/media/cdl-web-mock.png',
    previewAlt: 'CDL Prep 2027 deneme sınavı ekranı',
    previewWide: false,
    accent: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.24)',
    cta: 'CDL Prep’i keşfet',
  },
  {
    id: 11,
    title: 'Einbürgerungstest 2027',
    eyebrow: 'Almanya BAMF · 16 Bundesländer',
    tagline: '16 eyalet dahil 275 soru, 33 soruluk sınav simülasyonu ve AR RTL dahil 6 dilde çeviri.',
    status: 'Kapalı test',
    chips: ['275 soru', '16 eyalet', 'DE · TR · AR'],
    href: '/einbuergerungstest/',
    external: false,
    iconUrl: '/media/einb-icon-512.png',
    previewUrl: '/media/einb-web-exam.png',
    previewAlt: 'Einbürgerungstest 2027 sınav simülasyonu ekranı',
    previewWide: false,
    accent: '#f5c354',
    glow: 'rgba(245, 195, 84, 0.22)',
    cta: 'İncele',
  },
  {
    id: 12,
    title: 'CSCS Test 2027',
    eyebrow: 'UK CITB HS&E · 6 Languages',
    tagline: '275 şantiye güvenliği sorusu, 50 soruluk denemeler ve 20 ISO 7010 güvenlik levhası.',
    status: 'Kapalı test',
    chips: ['275 soru', '20 levha', '6 dil çeviri'],
    href: '/cscs-test/',
    external: false,
    iconUrl: '/media/cscs-icon-512.png',
    previewUrl: '/media/cscs-web-mock.png',
    previewAlt: 'CSCS Test 2027 deneme sınavı ekranı',
    previewWide: false,
    accent: '#facc15',
    glow: 'rgba(250, 204, 21, 0.24)',
    cta: 'CSCS Test’i keşfet',
  },
  {
    id: 6,
    title: 'KPSS Coğrafya',
    eyebrow: 'Eğitim · İnteraktif Haritalar',
    tagline: 'Türkiye coğrafyasını interaktif haritalarla keşfet, konumları öğren ve hızla tekrar et.',
    status: 'Yayında',
    chips: ['Haritalar', 'Konu tekrar', 'Android'],
    href: '#kpss-cografya',
    external: false,
    iconUrl: '/media/kpss-cografya-icon.webp',
    previewUrl: '',
    previewAlt: '',
    previewWide: false,
    accent: '#9cc8bf',
    glow: 'rgba(156, 200, 191, 0.24)',
    cta: 'Ürünü incele',
  },
  {
    id: 7,
    title: 'Delivery Rush',
    eyebrow: 'Mobil Oyun · Motosiklet & Kurye',
    tagline: 'Şehir trafiğini aş, kurye görevlerini tamamla ve motorunu yükselterek hız rekoru kır.',
    status: 'Yayında',
    chips: ['Yarış oyunu', 'Görevler', 'Android'],
    href: '#delivery-rush',
    external: false,
    iconUrl: '/media/delivery-rush-icon.webp',
    previewUrl: '/media/delivery-rush-cover.webp',
    previewAlt: 'Delivery Rush kapak görseli',
    previewWide: true,
    accent: '#a0bee8',
    glow: 'rgba(160, 190, 232, 0.24)',
    cta: 'Oyunu incele',
  },
  {
    id: 8,
    title: 'KnoWay',
    eyebrow: 'Mobil Oyun · Hafıza & Bulmaca',
    tagline: 'Minimalist bir dünyada dizileri hatırla, refleksini test et ve astronotunla yolunu bul.',
    status: 'Yayında',
    chips: ['Hafıza', 'Bulmaca', 'Android'],
    href: '#knoway',
    external: false,
    iconUrl: '/media/knoway-icon.webp',
    previewUrl: '',
    previewAlt: '',
    previewWide: false,
    accent: '#9dddbb',
    glow: 'rgba(157, 221, 187, 0.24)',
    cta: 'Oyunu incele',
  },
];

const AUTO_ADVANCE_MS = 4500;
const HERO_WORDS = ['mobil ürüne', 'web deneyimine', 'özel yazılıma'];

function HeroCatalogDeck({ onQuickView, lang }: { onQuickView: (item: SpotlightItem) => void; lang: SiteLang }) {
  const [activeIndex, setActiveIndex] = useState(2); // Start on OYSS (live screenshot!) or Takasso? Let's start on OYSS or AtamaCep — actually index 1 (AtamaCep) or 2 (OYSS) looks insane with a real phone screenshot immediately on load!
  const [paused, setPaused] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const t = SITE_COPY[lang];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % CATALOG_SPOTLIGHTS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const onDeckMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el || rafRef.current) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 6;
      const rx = (0.5 - py) * 5;
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });
  };

  const onDeckLeave = () => {
    setPaused(false);
    const el = deckRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  const active = CATALOG_SPOTLIGHTS[activeIndex];
  const activeCopy = t.deck.spotlights[active.id] ?? active;
  const activeStatus = active.status === 'Yayında' ? t.deck.statusLive : t.deck.statusTest;
  const goPrev = () => setActiveIndex((i) => (i - 1 + CATALOG_SPOTLIGHTS.length) % CATALOG_SPOTLIGHTS.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % CATALOG_SPOTLIGHTS.length);

  return (
    <div
      ref={deckRef}
      id="product-showcase"
      className="catalog-deck"
      style={{ '--spotlight-accent': active.accent, '--spotlight-glow': active.glow } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseMove={onDeckMove}
      onMouseLeave={onDeckLeave}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="catalog-deck__chrome">
        <div className="catalog-deck__dots" aria-hidden="true"><span /><span /><span /></div>
        <div className="catalog-deck__label"><Sparkles size={12} aria-hidden="true" /> {t.deck.label}</div>
        <div className="catalog-deck__controls">
          <span className="catalog-deck__counter">{String(activeIndex + 1).padStart(2, '0')} / {String(CATALOG_SPOTLIGHTS.length).padStart(2, '0')}</span>
          <button type="button" className="catalog-nav-btn" onClick={goPrev} aria-label={t.deck.prev}><ArrowLeft size={13} /></button>
          <button type="button" className="catalog-nav-btn" onClick={goNext} aria-label={t.deck.next}><ArrowRight size={13} /></button>
        </div>
      </div>

      <div className="catalog-stage">
        <div className="catalog-stage__glow" aria-hidden="true" />
        <div key={active.id} className="catalog-stage__grid catalog-stage__content--enter">
          <div className="catalog-stage__content">
            <div className="catalog-stage__head">
              <div className="catalog-stage__icon-wrap">
                <img src={active.iconUrl} alt={`${active.title} icon`} width="64" height="64" decoding="async" />
              </div>
              <div className="catalog-stage__meta">
                <span className={`catalog-status ${active.status === 'Kapalı test' ? 'catalog-status--test' : ''}`}>{activeStatus}</span>
                <p className="catalog-stage__eyebrow">{activeCopy.eyebrow}</p>
              </div>
            </div>

            <div className="catalog-stage__body">
              <h2>{active.title}</h2>
              <p>{activeCopy.tagline}</p>
            </div>

            <div className="catalog-stage__chips">
              {activeCopy.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>

            <div className="catalog-stage__actions">
              <a
                className="catalog-cta"
                href={active.href}
                target={active.external ? '_blank' : undefined}
                rel={active.external ? 'noopener noreferrer' : undefined}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                {activeCopy.cta} <ArrowUpRight size={16} />
              </a>
              <a className="catalog-secondary-link" href="#mobile-products">{t.deck.allList} <ArrowRight size={14} /></a>
              <button type="button" className="catalog-qv-btn" onClick={() => onQuickView(active)}>
                <Eye size={13} aria-hidden="true" /> {t.deck.preview}
              </button>
            </div>
          </div>

          <div className="catalog-stage__preview" aria-label={`${active.title} ${t.deck.preview}`} onClick={() => onQuickView(active)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onQuickView(active); } }}>
            {active.previewUrl ? (
              <div className={active.previewWide ? 'catalog-preview-wide' : 'catalog-preview-phone'}>
                <img src={active.previewUrl} alt={active.previewAlt} loading="eager" decoding="async" />
              </div>
            ) : (
              <div className="catalog-preview-pedestal">
                <div className="catalog-preview-pedestal__ring" />
                <img src={active.iconUrl} alt="" width="128" height="128" decoding="async" />
              </div>
            )}
          </div>
        </div>

        <div className="catalog-progress" aria-hidden="true">
          <span
            key={`${active.id}-${paused ? 'p' : 'r'}`}
            className={paused ? 'is-paused' : 'is-running'}
            style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }}
          />
        </div>
      </div>

      <div className="catalog-dock" role="tablist" aria-label={t.deck.aria}>
        {CATALOG_SPOTLIGHTS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const itemStatus = item.status === 'Yayında' ? t.deck.statusLive : t.deck.statusTest;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${item.title} — ${itemStatus}`}
              title={item.title}
              className={`catalog-dock__item ${isActive ? 'catalog-dock__item--active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <img src={item.iconUrl} alt="" width="40" height="40" decoding="async" />
            </button>
          );
        })}
      </div>

      <a className="catalog-deck__footer" href="#mobile-products">
        <span>{t.deck.footerLeft}</span>
        <span>{t.deck.footerRight} <ArrowUpRight size={14} /></span>
      </a>
    </div>
  );
}

const BENTO_LANGS = [
  { code: 'TR', name: 'Türkçe', dir: 'ltr', sample: 'Sınavına kendi dilinde hazırlan — tek tıkla anında çeviri.' },
  { code: 'EN', name: 'English', dir: 'ltr', sample: 'Prepare for your exam in your own language — 1-tap instant translation.' },
  { code: 'DE', name: 'Deutsch', dir: 'ltr', sample: 'Bereite dich in deiner Sprache vor — Sofort-Übersetzung mit einem Tipp.' },
  { code: 'ES', name: 'Español', dir: 'ltr', sample: 'Prepárate para tu examen en tu idioma — traducción instantánea.' },
  { code: 'AR', name: 'العربية · RTL', dir: 'rtl', sample: 'استعد لامتحانك بلغتك الأم — ترجمة فورية بضغطة واحدة.' },
  { code: 'UK', name: 'Українська', dir: 'ltr', sample: 'Готуйтеся до іспиту рідною мовою — миттєвий переклад.' },
  { code: 'RU', name: 'Русский', dir: 'ltr', sample: 'Готовьтесь к экзамену на родном языке — перевод в один клик.' },
  { code: 'PL', name: 'Polski', dir: 'ltr', sample: 'Przygotuj się do egzaminu w swoim języku — szybkie tłumaczenie.' },
];

const COMMAND_ITEMS = [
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
  { label: 'WhatsApp ile Proje Konuş', group: 'İletişim', desc: 'Hızlı görüşme başlat', href: WHATSAPP_LINK, external: true, badge: 'Canlı' },
  { label: 'E-posta Gönder', group: 'İletişim', desc: CONTACT_EMAIL, href: EMAIL_LINK, external: false, badge: 'Mail' },
];

const handleMagneticMove = (event: React.MouseEvent<HTMLElement>) => {
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
  const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
  el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
};

const handleMagneticLeave = (event: React.MouseEvent<HTMLElement>) => {
  event.currentTarget.style.transform = '';
};

const TERMINAL_STEPS = [
  { text: '$ lunavor deploy --all --track=alpha', cls: '' },
  { text: '› building signed appbundles (0 errors)...', cls: 'is-dim' },
  { text: '✓ oyss v2.2.1+17 → alpha [completed]', cls: 'is-ok' },
  { text: '✓ cdl v1.6.0+7 → alpha [completed]', cls: 'is-ok' },
  { text: '✓ einb v1.6.0+7 → alpha [completed]', cls: 'is-ok' },
  { text: '✓ cscs v1.6.0+9 → alpha [completed]', cls: 'is-ok' },
  { text: '› 4/4 apps live via Play API v3', cls: 'is-pulse' },
];

function InteractiveDeployTerminal({ lang }: { lang: SiteLang }) {
  const [stepCount, setStepCount] = useState(TERMINAL_STEPS.length);
  const [running, setRunning] = useState(false);
  const t = SITE_COPY[lang];

  const replay = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (running) return;
    setRunning(true);
    setStepCount(1);
    let current = 1;
    const timer = window.setInterval(() => {
      current++;
      setStepCount(current);
      if (current >= TERMINAL_STEPS.length) {
        window.clearInterval(timer);
        setRunning(false);
      }
    }, 340);
  };

  return (
    <div className="bento-terminal">
      <div className="bento-terminal__bar">
        <div className="bento-terminal__dots" aria-hidden="true"><i /><i /><i /></div>
        <span>deploy.mjs</span>
        <button type="button" className="bento-run-btn" onClick={replay} disabled={running} aria-label={t.studio.cell3.runAria}>
          <Play size={10} fill="currentColor" aria-hidden="true" /> {running ? t.studio.cell3.running : t.studio.cell3.run}
        </button>
      </div>
      <div className="bento-terminal__lines">
        {TERMINAL_STEPS.slice(0, stepCount).map((line, i) => (
          <p key={i} className={line.cls}>
            {line.text}
            {i === stepCount - 1 && <span className="bento-cursor">_</span>}
          </p>
        ))}
      </div>
    </div>
  );
}

function CommandPalette({ open, onClose, lang }: { open: boolean; onClose: () => void; lang: SiteLang }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const t = SITE_COPY[lang];

  const filtered = t.cmd.items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        const item = filtered[selected];
        if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer');
        else window.location.href = item.href;
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  if (!open) return null;

  return (
    <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label={t.cmd.aria} onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            className="cmd-input"
            type="text"
            placeholder={t.cmd.placeholder}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
          />
          <button type="button" className="cmd-esc" onClick={onClose}>ESC</button>
        </div>
        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <p className="cmd-empty">{t.cmd.empty}</p>
          ) : (
            filtered.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`cmd-item ${idx === selected ? 'cmd-item--active' : ''}`}
                onMouseEnter={() => setSelected(idx)}
                onClick={onClose}
              >
                <div className="cmd-item__copy">
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </div>
                <span className="cmd-item__badge">{item.badge}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))
          )}
        </div>
        <div className="cmd-footer">
          <span>{t.cmd.footerNav}</span>
          <span>{t.cmd.footerOpen}</span>
          <span>{t.cmd.footerClose}</span>
        </div>
      </div>
    </div>
  );
}

const getCleanDomain = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let tabVisible = !document.hidden;
    const mouse = { x: -9999, y: -9999 };
    const ripples: { x: number; y: number; r: number; alpha: number; hue: string }[] = [];
    const COUNT = window.innerWidth < 768 ? 26 : 52;

    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00024,
      vy: (Math.random() - 0.5) * 0.00024,
      r: 1.1 + Math.random() * 1.7,
      hue: i % 3 === 0 ? '226, 232, 240' : i % 3 === 1 ? '186, 230, 253' : '148, 163, 184',
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onPointerDown = (e: PointerEvent) => {
      const hue = ripples.length % 2 === 0 ? '226, 232, 240' : '156, 239, 255';
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.42, hue });
      // Gently push nearby particles outward
      for (const p of particles) {
        const dx = p.x * width - e.clientX;
        const dy = p.y * height - e.clientY;
        const d = Math.hypot(dx, dy);
        if (d > 1 && d < 220) {
          const force = (1 - d / 220) * 0.0014;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
      }
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onVis = () => {
      tabVisible = !document.hidden;
      if (tabVisible && !rafId) rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      if (!tabVisible) { rafId = 0; return; }
      ctx.clearRect(0, 0, width, height);

      // Draw expanding click ripples
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        rp.r += 5.2;
        rp.alpha *= 0.945;
        if (rp.alpha < 0.02) { ripples.splice(k, 1); continue; }
        ctx.strokeStyle = `rgba(${rp.hue}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Gentle velocity damping back to ambient drift
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.00055) { p.vx *= 0.97; p.vy *= 0.97; }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * width;
        const py = p.y * height;

        const mdx = px - mouse.x;
        const mdy = py - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 185) {
          ctx.strokeStyle = `rgba(156, 239, 255, ${(1 - md / 185) * 0.34})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qx = q.x * width;
          const qy = q.y * height;
          const dist = Math.hypot(px - qx, py - qy);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(148, 197, 255, ${(1 - dist / 140) * 0.14})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${p.hue}, 0.78)`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('mouseout', onLeave, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('mouseout', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas hero-canvas--global" aria-hidden="true" />;
}

function useCountUp(target: number, duration = 1150) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let rafId = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => { if (rafId) window.cancelAnimationFrame(rafId); };
  }, [target, duration]);
  return value;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" aria-hidden="true" />
      {children}
    </p>
  );
}

function App() {
  const [siteLang, setSiteLang] = useState<SiteLang>(() => getInitialLang());
  const t = SITE_COPY[siteLang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<SpotlightItem | null>(null);
  const [selectedScope, setSelectedScope] = useState<string>('mobile');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [activeLangCode, setActiveLangCode] = useState(() => (getInitialLang() === 'en' ? 'EN' : 'TR'));
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [productFilter, setProductFilter] = useState<ProductFilter>('all');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const siteRootRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    persistLang(siteLang);
    setActiveLangCode(siteLang === 'en' ? 'EN' : 'TR');
  }, [siteLang]);

  const countApps = useCountUp(9, 950);
  const countLangs = useCountUp(6, 1050);
  const countMarkets = useCountUp(4, 1100);
  const countQuestions = useCountUp(1210, 1400);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        setShowTopBtn(y > 600);
        const bar = scrollBarRef.current;
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          bar.style.transform = `scaleX(${pct})`;
        }
        if (siteRootRef.current) {
          const p = Math.min(y * 0.12, 72);
          siteRootRef.current.style.setProperty('--hero-parallax', `${p.toFixed(1)}px`);
          siteRootRef.current.style.setProperty('--scroll-shift', `${y.toFixed(0)}px`);
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Trailing ambient cursor aura (desktop only, zero React re-renders)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const aura = auraRef.current;
    if (!aura) return;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.35;
    let cx = tx;
    let cy = ty;
    let rafId = 0;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      aura.style.transform = `translate3d(${(cx - 260).toFixed(1)}px, ${(cy - 260).toFixed(1)}px, 0)`;
      rafId = window.requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  // Scroll-spy active nav link
  useEffect(() => {
    const ids = ['services', 'mobile-products', 'work', 'process', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 },
    );
    els.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const wordTimer = window.setInterval(() => {
      setHeroWordIndex((i) => (i + 1) % HERO_WORDS.length);
    }, 2800);
    return () => window.clearInterval(wordTimer);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [productFilter]);

  const showCategory = (category: Exclude<ProductFilter, 'all'>) =>
    productFilter === 'all' || productFilter === category;

  const openQuickViewById = (id: number) => {
    const item = CATALOG_SPOTLIGHTS.find((entry) => entry.id === id);
    if (item) setQuickViewItem(item);
  };

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/xknadjzo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `Lunavor proje iletişimi: ${formState.name}`,
        }),
      });

      if (!response.ok) throw new Error('Form gönderilemedi');
      setFormState({ name: '', email: '', message: '' });
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div className="lunavor-site" ref={siteRootRef}>
      <HeroCanvas />
      <div className="cursor-aura" ref={auraRef} aria-hidden="true" />
      <div className="scroll-progress" ref={scrollBarRef} aria-hidden="true" />
      <a className="skip-link" href="#main-content">İçeriğe geç</a>

      <header className={`site-header ${menuOpen ? 'site-header--open' : ''} ${scrolled ? 'site-header--scrolled' : ''}`}>
        <a className="site-header__brand" href="#top" aria-label={t.footer.homeAria}>
          <BrandMark />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection && item.href === `#${activeSection}` ? 'is-active' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <div className="lang-switch" role="group" aria-label="Language / Dil">
            <button type="button" className={siteLang === 'tr' ? 'is-active' : undefined} aria-pressed={siteLang === 'tr'} onClick={() => setSiteLang('tr')}>TR</button>
            <button type="button" className={siteLang === 'en' ? 'is-active' : undefined} aria-pressed={siteLang === 'en'} onClick={() => setSiteLang('en')}>EN</button>
          </div>
          <button type="button" className="cmd-trigger" onClick={() => setCmdOpen(true)} aria-label={t.searchAria}>
            <Search size={13} aria-hidden="true" />
            <span>{t.searchBtn}</span>
            <kbd>⌘K</kbd>
          </button>
          <a className="icon-link" href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={17} strokeWidth={1.7} />
          </a>
          <a className="icon-link" href={EMAIL_LINK} aria-label="Email">
            <Mail size={17} strokeWidth={1.7} />
          </a>
          <a className="header-cta" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave}>{t.ctaHeader} <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile menu">
            <div className="mobile-lang-row">
              <span>{siteLang === 'tr' ? 'Dil / Language' : 'Language / Dil'}</span>
              <div className="lang-switch" role="group" aria-label="Language / Dil">
                <button type="button" className={siteLang === 'tr' ? 'is-active' : undefined} aria-pressed={siteLang === 'tr'} onClick={() => setSiteLang('tr')}>TR</button>
                <button type="button" className={siteLang === 'en' ? 'is-active' : undefined} aria-pressed={siteLang === 'en'} onClick={() => setSiteLang('en')}>EN</button>
              </div>
            </div>
            {t.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}<ArrowUpRight size={17} /></a>
            ))}
            <a className="mobile-nav__whatsapp" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>{t.mobileWhatsapp}<ArrowUpRight size={17} /></a>
            <a className="mobile-nav__mail" href={EMAIL_LINK} onClick={closeMenu}>{CONTACT_EMAIL}</a>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section id="top" className="hero section-frame">
          <div className="hero__horizon" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="hero__glow hero__glow--one" aria-hidden="true" />
          <div className="hero__glow hero__glow--two" aria-hidden="true" />

          <div className="hero__content hero__content--enter">
            <div className="hero-beacon">
              <span className="hero-beacon__dot" aria-hidden="true" />
              <span>{t.hero.beacon}</span>
            </div>
            <h1>
              {t.hero.titleTop}<br />
              <span className="kinetic-slot">
                <em key={`${siteLang}-${t.hero.words[heroWordIndex]}`} className="kinetic-word">
                  {t.hero.words[heroWordIndex]}
                </em>
              </span><br />
              <span className="hero-outline">{t.hero.titleBottom}</span>
            </h1>
            <p className="hero__lead">{t.hero.lead}</p>
            <div className="hero__actions">
              <a className="button button--primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave}>{t.hero.ctaPrimary} <ArrowUpRight size={17} /></a>
              <a className="button button--ghost" href="#mobile-products">{t.hero.ctaSecondary} <ChevronRight size={17} /></a>
            </div>
            <div className="hero__stats" aria-label={t.hero.statsAria}>
              <div><strong>{countApps}+</strong><span>{t.hero.stats.apps}</span></div>
              <div><strong>{countLangs} {siteLang === 'en' ? 'Langs' : 'Dil'}</strong><span>{t.hero.stats.langsLabel}</span></div>
              <div><strong>{countMarkets} {siteLang === 'en' ? 'Markets' : 'Pazar'}</strong><span>{t.hero.stats.marketsLabel}</span></div>
              <div><strong>{countQuestions.toLocaleString(siteLang === 'en' ? 'en-US' : 'tr-TR')}+</strong><span>{t.hero.stats.questionsLabel}</span></div>
            </div>
          </div>

          <div className="hero__visual" aria-label={t.deck.aria}>
            <HeroCatalogDeck onQuickView={setQuickViewItem} lang={siteLang} />
          </div>

          <a className="hero__scroll" href="#services"><span>{t.hero.scrollCue}</span><span className="hero__scroll-line" /></a>
        </section>

        <section id="kinetic-ribbon" className="kinetic-ribbon" aria-hidden="true">
          <div className="kinetic-ribbon__row kinetic-ribbon__row--left">
            <span>
              {[...t.ribbon.row1, ...t.ribbon.row1].map((label, i) => (
                <React.Fragment key={`${label}-${i}`}>{label} <i>✦</i> </React.Fragment>
              ))}
            </span>
          </div>
          <div className="kinetic-ribbon__row kinetic-ribbon__row--right">
            <span>
              {[...t.ribbon.row2, ...t.ribbon.row2.slice(0, 4)].map((label, i) => (
                <React.Fragment key={`${label}-${i}`}>{label} <i>·</i> </React.Fragment>
              ))}
            </span>
          </div>
        </section>

        <section id="services" className="answer-section section-frame bento-studio" aria-labelledby="services-title">
          <div className="section-intro" data-reveal="">
            <div><Eyebrow>{t.studio.eyebrow}</Eyebrow><h2 id="services-title">{t.studio.titleTop}<br /><em>{t.studio.titleEm}</em></h2></div>
            <p>{t.studio.lead}</p>
          </div>

          <div className="studio-matrix-frame" data-reveal="">
            <div className="studio-matrix">
              <div className="studio-cell studio-cell--wide" onMouseMove={handleCardSpotlight}>
                <div className="studio-cell__head">
                  <span className="studio-cell__tag">{t.studio.cell1.tag}</span>
                  <a className="studio-cell__arrow" href="/mobil-uygulama/">{t.studio.cell1.action} <ArrowUpRight size={14} /></a>
                </div>
                <h3>{t.studio.cell1.title}</h3>
                <p>{t.studio.cell1.desc}</p>
                <div className="studio-app-rail" role="group" aria-label={t.deck.preview}>
                  {CATALOG_SPOTLIGHTS.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="studio-app-chip"
                      onClick={() => setQuickViewItem(item)}
                      title={`${item.title} — ${t.deck.preview}`}
                    >
                      <img src={item.iconUrl} alt="" width="24" height="24" loading="lazy" decoding="async" />
                      <span>{item.title}</span>
                      <i className={item.status === 'Yayında' ? 'is-live' : 'is-test'} aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <div className="studio-cell__meta">
                  <span>{t.studio.cell1.metaLeft}</span>
                  <b>{t.studio.cell1.metaRight}</b>
                </div>
              </div>

              <div className="studio-cell studio-cell--narrow" onMouseMove={handleCardSpotlight}>
                <div className="studio-cell__head">
                  <span className="studio-cell__tag">{t.studio.cell2.tag}</span>
                  <a className="studio-cell__arrow" href="/web-sitesi/">{t.studio.cell2.action} <ArrowUpRight size={14} /></a>
                </div>
                <h3>{t.studio.cell2.title}</h3>
                <p>{t.studio.cell2.desc}</p>
                <dl className="studio-specs">
                  {t.studio.cell2.specs.map((spec) => (
                    <div className="studio-spec-row" key={spec.label}>
                      <div className="studio-spec-row__top">
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                      <span className="studio-spec-bar" aria-hidden="true">
                        <i style={{ width: spec.width }} />
                      </span>
                    </div>
                  ))}
                </dl>
                <div className="studio-cell__meta">
                  <span>{t.studio.cell2.metaLeft}</span>
                  <b>{t.studio.cell2.metaRight}</b>
                </div>
              </div>

              <div className="studio-cell studio-cell--narrow" onMouseMove={handleCardSpotlight}>
                <div className="studio-cell__head">
                  <span className="studio-cell__tag">{t.studio.cell3.tag}</span>
                  <a className="studio-cell__arrow" href="/yazilim-gelistirme/">{t.studio.cell3.action} <ArrowUpRight size={14} /></a>
                </div>
                <h3>{t.studio.cell3.title}</h3>
                <p>{t.studio.cell3.desc}</p>
                <InteractiveDeployTerminal lang={siteLang} />
              </div>

              <div className="studio-cell studio-cell--wide" onMouseMove={handleCardSpotlight}>
                <div className="studio-cell__head">
                  <span className="studio-cell__tag">{t.studio.cell4.tag}</span>
                  <a className="studio-cell__arrow" href="#mobile-products">{t.studio.cell4.action} <ArrowUpRight size={14} /></a>
                </div>
                <h3>{t.studio.cell4.title}</h3>
                <p>{t.studio.cell4.desc}</p>
                <div className="studio-lang-tabs" role="tablist" aria-label="Language preview selector">
                  {BENTO_LANGS.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      role="tab"
                      aria-selected={activeLangCode === lang.code}
                      className={`studio-lang-tab ${activeLangCode === lang.code ? 'studio-lang-tab--active' : ''}`}
                      onClick={() => setActiveLangCode(lang.code)}
                    >
                      {lang.code}
                    </button>
                  ))}
                </div>
                {(() => {
                  const currentLang = BENTO_LANGS.find((l) => l.code === activeLangCode) ?? BENTO_LANGS[0];
                  return (
                    <div key={currentLang.code} className="studio-lang-specimen" dir={currentLang.dir}>
                      <div className="studio-lang-specimen__meta">
                        <span>{currentLang.name}</span>
                        <b>{currentLang.dir.toUpperCase()}</b>
                      </div>
                      <p>{currentLang.sample}</p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>

        <section id="mobile-products" className="mobile-projects section-frame" aria-labelledby="mobile-projects-title">
          <div className="mobile-projects__heading" data-reveal=""><div><Eyebrow>{t.products.eyebrow}</Eyebrow><h2 id="mobile-projects-title">{t.products.titleTop}<br /><em>{t.products.titleEm}</em></h2></div><p>{t.products.lead}</p></div>
          <div className="filter-bar" role="tablist" aria-label={t.products.eyebrow} data-reveal="">
            {t.products.filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={productFilter === tab.id}
                className={`filter-pill ${productFilter === tab.id ? 'filter-pill--active' : ''}`}
                onClick={() => setProductFilter(tab.id)}
              >
                {tab.label} <span>{tab.count}</span>
              </button>
            ))}
          </div>
          <div className="mobile-projects__grid">
            {showCategory('platform') && (
            <article id="takasso" className="mobile-project mobile-project--takasso" aria-labelledby="takasso-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><TakassoPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.takasso.meta}</span><b>{t.products.cards.takasso.status}</b></div><h3 id="takasso-title">Takasso</h3><p>{t.products.cards.takasso.desc}</p><div className="tag-row">{t.products.cards.takasso.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href={takasso.url} target="_blank" rel="noopener noreferrer">{t.products.cards.takasso.cta} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('platform') && (
            <article id="atamacep" className="mobile-project mobile-project--atamacep" aria-labelledby="atamacep-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><AtamaCepPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.atamacep.meta}</span><b>{t.products.cards.atamacep.status}</b></div><h3 id="atamacep-title">AtamaCep</h3><p>{t.products.cards.atamacep.desc}</p><div className="tag-row">{t.products.cards.atamacep.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href="/atamacep/">{t.products.cards.atamacep.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(5)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button><a className="text-link" href="https://play.google.com/store/apps/details?id=com.lunavor.atamacep" target="_blank" rel="noopener noreferrer">{t.products.playBtn} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('exam') && (
            <article id="kpss-cografya" className="mobile-project mobile-project--geography" aria-labelledby="geography-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><GeographyPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.geography.meta}</span><b>{t.products.cards.geography.status}</b></div><h3 id="geography-title">KPSS Coğrafya <span>Haritalarla</span></h3><p>{t.products.cards.geography.desc}</p><div className="tag-row">{t.products.cards.geography.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href={geography.url} target="_blank" rel="noopener noreferrer" aria-label={geography.linkLabel}>{t.products.cards.geography.cta} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('game') && (
            <article id="delivery-rush" className="mobile-project mobile-project--delivery" aria-labelledby="delivery-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><DeliveryRushPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.delivery.meta}</span><b>{t.products.cards.delivery.status}</b></div><h3 id="delivery-title">Delivery Rush</h3><p>{t.products.cards.delivery.desc}</p><div className="tag-row">{t.products.cards.delivery.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href={deliveryRush.url} target="_blank" rel="noopener noreferrer" aria-label={deliveryRush.linkLabel}>{t.products.cards.delivery.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(7)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button></div></div>
            </article>
            )}
            {showCategory('game') && (
            <article id="knoway" className={`mobile-project mobile-project--knoway ${productFilter === 'all' ? 'mobile-project--wide' : ''}`} aria-labelledby="knoway-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><KnoWayPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.knoway.meta}</span><b>{t.products.cards.knoway.status}</b></div><h3 id="knoway-title">KnoWay</h3><p>{t.products.cards.knoway.desc}</p><div className="tag-row">{t.products.cards.knoway.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href={knoway.url} target="_blank" rel="noopener noreferrer" aria-label={knoway.linkLabel}>{t.products.cards.knoway.cta} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('exam') && (
            <article id="oyss" className="mobile-project mobile-project--oyss" aria-labelledby="oyss-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><OyssPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.oyss.meta}</span><b>{t.products.cards.oyss.status}</b></div><h3 id="oyss-title">OYSS Yazılı Koçum</h3><p>{t.products.cards.oyss.desc}</p><div className="tag-row">{t.products.cards.oyss.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href="/oyss/">{t.products.cards.oyss.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(9)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button><a className="text-link" href="https://play.google.com/store/apps/details?id=com.lunavor.oysskocum" target="_blank" rel="noopener noreferrer">{t.products.playBtn} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('exam') && (
            <article id="cdl-prep" className="mobile-project mobile-project--cdl" aria-labelledby="cdl-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><CdlPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.cdl.meta}</span><b>{t.products.cards.cdl.status}</b></div><h3 id="cdl-title">CDL Prep 2027</h3><p>{t.products.cards.cdl.desc}</p><div className="tag-row">{t.products.cards.cdl.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href="/cdl-prep/">{t.products.cards.cdl.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(10)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button><a className="text-link" href="https://play.google.com/store/apps/details?id=com.lunavor.cdlprep2027" target="_blank" rel="noopener noreferrer">{t.products.playBtn} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('exam') && (
            <article id="einbuergerungstest" className="mobile-project mobile-project--einb" aria-labelledby="einb-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><EinbuergerungPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.einb.meta}</span><b>{t.products.cards.einb.status}</b></div><h3 id="einb-title">Einbürgerungstest 2027</h3><p>{t.products.cards.einb.desc}</p><div className="tag-row">{t.products.cards.einb.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href="/einbuergerungstest/">{t.products.cards.einb.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(11)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button><a className="text-link" href="https://play.google.com/store/apps/details?id=com.lunavor.einbuergerung2027" target="_blank" rel="noopener noreferrer">{t.products.playBtn} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
            {showCategory('exam') && (
            <article id="cscs-test" className="mobile-project mobile-project--cscs" aria-labelledby="cscs-title" data-reveal="" onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
              <div className="mobile-project__art"><CscsPortfolioVisual /></div>
              <div className="mobile-project__body"><div className="mobile-project__meta"><span>{t.products.cards.cscs.meta}</span><b>{t.products.cards.cscs.status}</b></div><h3 id="cscs-title">CSCS Test 2027</h3><p>{t.products.cards.cscs.desc}</p><div className="tag-row">{t.products.cards.cscs.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="mobile-project__actions"><a className="card-pill-cta" href="/cscs-test/">{t.products.cards.cscs.cta} <ArrowUpRight size={15} /></a><button type="button" className="card-qv-btn" onClick={() => openQuickViewById(12)}><Eye size={14} aria-hidden="true" /> {t.products.screensBtn}</button><a className="text-link" href="https://play.google.com/store/apps/details?id=com.lunavor.cscspass" target="_blank" rel="noopener noreferrer">{t.products.playBtn} <ArrowUpRight size={15} /></a></div></div>
            </article>
            )}
          </div>
        </section>

        <section id="work" className="work-section section-frame section-frame--light">
          <div className="work-section__heading" data-reveal=""><div><Eyebrow>{t.work.eyebrow}</Eyebrow><h2>{t.work.titleTop}<br /><em>{t.work.titleEm}</em></h2></div><p>{t.work.lead}</p></div>
          <div className="work-grid">
            {PROJECTS.filter((project) => project.kind !== 'mobile').map((project, index) => (
              <article className={`work-card work-card--web work-card--browser ${index === 2 ? 'work-card--wide' : ''}`} key={project.id} data-reveal="" style={{ transitionDelay: `${index * 70}ms` }} onMouseMove={handleCard3DTilt} onMouseLeave={handleCard3DReset}>
                <div className="work-browser-bar" aria-hidden="true">
                  <div className="work-browser-bar__dots"><i /><i /><i /></div>
                  <span>{getCleanDomain(project.url)}</span>
                  <ExternalLink size={12} />
                </div>
                <a href={project.url} target={project.url.startsWith('https://') ? '_blank' : undefined} rel={project.url.startsWith('https://') ? 'noopener noreferrer' : undefined} aria-label={project.linkLabel ?? `${project.title} projesini görüntüle`}>
                  {project.status && <span className="work-card__status">{project.status}</span>}
                  <div className="work-card__image">
                    <img src={project.imageUrl} alt={project.imageAlt ?? `${project.title} web sitesi projesi için temsili sektör görseli`} width="1200" height="800" sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 1200px" loading="lazy" decoding="async" />
                  </div>
                  <div className="work-card__overlay"><span>{project.category}</span><h3>{project.title}</h3><span className="work-card__arrow">{project.url.startsWith('https://') ? <ExternalLink size={17} /> : <ArrowUpRight size={17} />}</span></div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="process-section section-frame">
          <div className="process-section__heading" data-reveal=""><Eyebrow>{t.process.eyebrow}</Eyebrow><h2>{t.process.titleTop}<br /><em>{t.process.titleEm}</em></h2><p>{t.process.lead}</p></div>
          <div className="process-timeline-wrap">
            <div className="process-timeline-beam" aria-hidden="true" />
            <div className="process-list">
              {t.process.steps.map((step, index) => (
                <div
                  className="process-row"
                  key={step.number}
                  data-reveal=""
                  style={{ transitionDelay: `${index * 60}ms` }}
                  onMouseMove={handleCardSpotlight}
                >
                  <div className="process-node" aria-hidden="true" />
                  <span className="process-row__number">{step.number}</span><h3>{step.title}</h3><p>{step.text}</p>
                  <div className="process-row__foot"><span>{step.deliverable}</span><ArrowUpRight size={16} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="principles"><span><Check size={15} /> {t.process.principles[0]}</span><span><Check size={15} /> {t.process.principles[1]}</span><span><Check size={15} /> {t.process.principles[2]}</span><span><ShieldCheck size={15} /> {t.process.principles[3]}</span></div>
        </section>

        <section id="contact" className="contact-section-wrap section-frame section-frame--accent">
          {(() => {
            const activeScope = t.contact.scopes.find((s) => s.id === selectedScope) ?? t.contact.scopes[1];
            const dynamicWhatsapp = `https://wa.me/905050627876?text=${encodeURIComponent(activeScope.msg)}`;
            return (
              <div className="contact-shell" data-reveal="">
                <div className="contact-section__intro">
                  <Eyebrow>{t.contact.eyebrow}</Eyebrow>
                  <h2>{t.contact.titleTop}<br /><em>{t.contact.titleEm}</em></h2>
                  <p>{t.contact.lead}</p>
                  <div className="scope-chips" role="group" aria-label={t.contact.scopeAria}>
                    {t.contact.scopes.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`scope-chip ${selectedScope === opt.id ? 'scope-chip--active' : ''}`}
                        onClick={() => {
                          setSelectedScope(opt.id);
                          setFormState((prev) => ({ ...prev, message: opt.msg }));
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="contact-links-row">
                    <a className="contact-email" href={EMAIL_LINK}><Mail size={17} />{CONTACT_EMAIL}</a>
                    <a className="contact-whatsapp" href={dynamicWhatsapp} target="_blank" rel="noopener noreferrer"><span>{t.contact.whatsappCta}</span><ArrowUpRight size={17} /></a>
                  </div>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-field"><label htmlFor="contact-name">{t.contact.form.nameLabel}</label><input id="contact-name" name="name" type="text" placeholder={t.contact.form.namePh} required value={formState.name} onChange={(event) => setFormState({ ...formState, name: event.target.value })} /></div>
                  <div className="form-field"><label htmlFor="contact-email">{t.contact.form.emailLabel}</label><input id="contact-email" name="email" type="email" placeholder={t.contact.form.emailPh} required value={formState.email} onChange={(event) => setFormState({ ...formState, email: event.target.value })} /></div>
                  <div className="form-field"><label htmlFor="contact-message">{t.contact.form.msgLabel}</label><textarea id="contact-message" name="message" rows={4} placeholder={t.contact.form.msgPh} required value={formState.message} onChange={(event) => setFormState({ ...formState, message: event.target.value })} /></div>
                  <button className={`submit-button submit-button--${formStatus}`} type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? t.contact.form.submitSending : formStatus === 'success' ? t.contact.form.submitSuccess : formStatus === 'error' ? t.contact.form.submitError : <>{t.contact.form.submitIdle} <Send size={17} /></>}</button>
                  <p className="form-status" aria-live="polite">{formStatus === 'success' ? t.contact.form.statusSuccess : formStatus === 'error' ? t.contact.form.statusError : t.contact.form.statusIdle}</p>
                </form>
              </div>
            );
          })()}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#top" aria-label={t.footer.homeAria}><BrandMark /></a>
              <p>{t.footer.desc}</p>
              <span className="footer-status"><i aria-hidden="true" />{t.footer.status}</span>
              <div className="site-footer__links">
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
                <a href={EMAIL_LINK} aria-label="Email"><Mail size={17} /></a>
              </div>
            </div>

            <div className="footer-col">
              <h3>{t.footer.colProducts}</h3>
              <nav aria-label={t.footer.colProducts}>
                <a href="/atamacep/">AtamaCep</a>
                <a href="/oyss/">OYSS Yazılı Koçum</a>
                <a href="/cdl-prep/">CDL Prep 2027</a>
                <a href="/einbuergerungstest/">Einbürgerungstest 2027</a>
                <a href="/cscs-test/">CSCS Test 2027</a>
              </nav>
            </div>

            <div className="footer-col">
              <h3>{t.footer.colServices}</h3>
              <nav aria-label={t.footer.colServices}>
                <a href="/web-sitesi/">{t.footer.serviceWeb}</a>
                <a href="/mobil-uygulama/">{t.footer.serviceMobile}</a>
                <a href="/yazilim-gelistirme/">{t.footer.serviceSoftware}</a>
                <a href="#mobile-products">{t.footer.allMobile}</a>
              </nav>
            </div>

            <div className="footer-col">
              <h3>{t.footer.colContact}</h3>
              <nav aria-label={t.footer.colContact}>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">{t.footer.whatsappLink}</a>
                <a href={EMAIL_LINK}>{CONTACT_EMAIL}</a>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer">Instagram</a>
              </nav>
              <button type="button" className="footer-cmd-btn" onClick={() => setCmdOpen(true)}>
                <Search size={13} aria-hidden="true" /> {t.footer.quickSearch} <kbd>⌘K</kbd>
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.copyright}</span>
            <span className="footer-bottom__markets">TR · US · DE · UK</span>
            <nav className="site-footer__service-links" aria-label={t.footer.colServices}>
              <a href="/web-sitesi/">{t.footer.web}</a>
              <a href="/mobil-uygulama/">{t.footer.mobile}</a>
              <a href="/yazilim-gelistirme/">{t.footer.software}</a>
            </nav>
          </div>

          <div className="footer-wordmark" aria-hidden="true">LUNAVOR</div>
        </div>
      </footer>
      <button
        type="button"
        className={`back-to-top ${showTopBtn ? 'back-to-top--visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t.footer.backToTop}
      >
        <ArrowUp size={18} />
      </button>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} lang={siteLang} />
      <AppQuickViewModal item={quickViewItem} onClose={() => setQuickViewItem(null)} lang={siteLang} />
    </div>
  );
}

export default App;
