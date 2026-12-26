import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Info,
  Maximize2,
  Menu,
  Play,
  PlaySquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import {
  BrandLogo,
  IndiaFlag,
  InstagramIcon,
  MiniDashboardArt,
  MiniTerminalArt,
  MiniWhatsAppArt,
  PakistanFlag,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './components/Visuals';

/* ============================================================================
 *  SINGLE EDITABLE CONFIGURATION
 *  Update every URL, WhatsApp number, video link, copy, price & ID right here.
 * ============================================================================ */
const SITE_CONFIG = {
  brand: {
    name: 'CodeWithLemon',
    tagline: 'Restaurant POS store',
    id: 'codewithlemon-restaurant-pos',
  },

  nav: [
    { label: 'POS System', href: '#product' },
    { label: 'Setup Video', href: '#installation-guide' },
    { label: "What's Included", href: '#tutorials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Support', href: '#support' },
  ],

  product: {
    category: 'OFFLINE RESTAURANT POS + SETUP VIDEO',
    title: 'CodeWithLemon Restaurant POS',
    price: '999 INR',
    billingNote: 'One-time purchase • No monthly fees',
    badgeLabel: 'Lifetime License',
    description:
      'Offline restaurant billing software with a setup prompt and step-by-step video guide. Install it for restaurants and sell it at your own price.',
    bullets: [
      'Works fully offline on Windows after setup',
      'Cashier, Manager and Owner panels with PIN login',
      'Dine-in, takeaway and delivery orders with slip printing',
      'Menu, sizes, package deals and stock tracking',
      'Sales dashboard, GST and delivery fee settings',
      'License key generator: give clients 30 days, 1 year, lifetime or custom days, locked to their machine',
      'Ready setup prompt for Antigravity IDE and a video walkthrough',
    ],
  },

  media: {
    youtubeUrl: 'https://youtu.be/Xvw8gfIPwAM?si=6CyGj9Ncq4GFJzH9',
    posterSrc: '/video-thumbnail.jpg',
    videoTitle: 'CodeWithLemon Restaurant POS — Demo & Setup',
  },

  checkout: {
    india: {
      label: 'Buy from India • 999 INR',
      url: 'https://framexstudio4.gumroad.com/l/vczada',
    },
    pakistan: {
      label: 'Buy from Pakistan • 999 INR',
      subLabel: 'Order directly via WhatsApp',
      // Automatically uses support.whatsappNumber below!
      whatsappMessage:
        'Hi CodeWithLemon, I want to buy CodeWithLemon Restaurant POS from Pakistan (999 INR). Please share payment details.',
    },
  },

  support: {
    // Powers BOTH the Pakistan checkout button AND the green WhatsApp install help button.
    whatsappNumber: '+923167122897',
    whatsappLabel: 'WhatsApp Support for Install Help',
    whatsappHelpMessage:
      'Hi CodeWithLemon, I need help installing CodeWithLemon Restaurant POS.',
  },

  trustBadges: [
    { icon: 'zap' as const, label: 'Project zip file' },
    { icon: 'refresh' as const, label: 'Setup prompt guide' },
    { icon: 'shield' as const, label: 'Video tutorial' },
  ],

  features: [
    {
      id: 'offline',
      icon: 'offline' as const,
      title: 'Project Zip File',
      description: 'Complete offline Windows restaurant POS source files ready to set up.',
    },
    {
      id: 'video',
      icon: 'video' as const,
      title: 'Setup Prompt Guide',
      description: 'Ready setup prompt for Antigravity IDE to configure everything smoothly.',
    },
    {
      id: 'lifetime',
      icon: 'shield' as const,
      title: 'Video Tutorial',
      description: 'Step-by-step video walkthrough showing installation from start to finish.',
    },
  ],

  highlights: [
    {
      id: 'panels',
      art: 'dashboard' as const,
      title: 'Cashier, Manager & Owner',
      description: 'PIN login, sales dashboard, GST, delivery fees, menu, sizes, deals and stock tracking.',
    },
    {
      id: 'setup',
      art: 'terminal' as const,
      title: 'License Key Generator',
      description: 'Create 30-day, 1-year, lifetime or custom-day keys locked to each client machine.',
    },
    {
      id: 'support',
      art: 'whatsapp' as const,
      title: 'WhatsApp Install Help',
      description: 'Direct support on WhatsApp if you need help during setup.',
    },
  ],

  faqs: [
    {
      q: 'What do I get with my purchase?',
      a: 'You receive the project zip file, the ready setup prompt guide for Antigravity IDE, and the step-by-step video tutorial.',
    },
    {
      q: 'Does it work offline after setup?',
      a: 'Yes. CodeWithLemon Restaurant POS works fully offline on Windows after setup — including dine-in, takeaway and delivery orders with slip printing.',
    },
    {
      q: 'Can I install it for restaurants and sell it myself?',
      a: 'Yes. It includes a license key generator so you can give clients 30 days, 1 year, lifetime or custom days, locked to their machine, and sell it at your own price.',
    },
  ],

  socials: {
    instagram:
      'https://www.instagram.com/codewithlemon1?fqnt=MWt1ZHdncXZrMnU5eA%3D%3D&utm_source=qr',
    youtube: 'https://youtube.com/@codewithlemon1?si=f2P1qIGDRSVawcro',
    tiktok: 'https://www.tiktok.com/@codewithlemon?_r=1&_t=ZS-9CWrEbpPjAP',
  },
};

/* ============================================================================
 *  HELPERS
 * ============================================================================ */
function isConfiguredUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith('[')) return false;
  return /^https?:\/\/.+/i.test(trimmed);
}

function buildWhatsAppUrl(rawNumber: string, message: string): string | null {
  const trimmed = rawNumber.trim();
  if (!trimmed || trimmed.startsWith('[')) return null;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function getYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed || trimmed.startsWith('[')) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host.includes('youtube.com')) {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const segments = url.pathname.split('/').filter(Boolean);
      const markerIdx = segments.findIndex((s) =>
        ['embed', 'shorts', 'live'].includes(s)
      );
      if (markerIdx !== -1 && segments[markerIdx + 1]) {
        const candidate = segments[markerIdx + 1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/* ============================================================================
 *  MAIN APP
 * ============================================================================ */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStickyMobileBar, setShowStickyMobileBar] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const buyBoxRef = useRef<HTMLDivElement>(null);

  const youtubeId = getYouTubeVideoId(SITE_CONFIG.media.youtubeUrl);

  const pakistanWhatsAppUrl = buildWhatsAppUrl(
    SITE_CONFIG.support.whatsappNumber,
    SITE_CONFIG.checkout.pakistan.whatsappMessage
  )!;
  const supportWhatsAppUrl = buildWhatsAppUrl(
    SITE_CONFIG.support.whatsappNumber,
    SITE_CONFIG.support.whatsappHelpMessage
  )!;

  // Show compact sticky buy bar on mobile after scrolling past buy box
  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyMobileBar(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Close lightbox / mobile drawer on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-dismiss config toast
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function handleIndiaCheckoutClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!isConfiguredUrl(SITE_CONFIG.checkout.india.url)) {
      e.preventDefault();
      setNotice(
        'Paste your India checkout URL into SITE_CONFIG.checkout.india.url in src/App.tsx to activate this button.'
      );
    }
  }

  function handlePlayInline() {
    if (youtubeId) {
      setVideoPlaying(true);
    } else {
      setNotice('Check SITE_CONFIG.media.youtubeUrl in src/App.tsx — link looks invalid.');
    }
  }

  function handleOpenLightbox() {
    setVideoPlaying(false);
    setLightboxOpen(true);
  }

  function renderYouTubeEmbed(autoplay: boolean) {
    if (!youtubeId) return null;
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=${
          autoplay ? 1 : 0
        }`}
        title={SITE_CONFIG.media.videoTitle}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full border-0 bg-black"
      />
    );
  }

  function renderInlinePlayer() {
    if (videoPlaying && youtubeId) {
      return (
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-black">
          {renderYouTubeEmbed(true)}
        </div>
      );
    }

    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#130F24]">
        <div
          role="button"
          tabIndex={0}
          onClick={handlePlayInline}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePlayInline();
            }
          }}
          aria-label={`Play ${SITE_CONFIG.media.videoTitle}`}
          className="group relative h-full w-full cursor-pointer overflow-hidden select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#6D4AFF]/55"
        >
          <img
            src={SITE_CONFIG.media.posterSrc}
            alt={SITE_CONFIG.media.videoTitle}
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/22" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="play-pulse flex h-15 w-15 items-center justify-center rounded-full bg-white text-[#6D4AFF] transition-transform duration-200 group-hover:scale-110 sm:h-18 sm:w-18">
              <Play className="ml-1 h-6.5 w-6.5 fill-[#6D4AFF] sm:h-7.5 sm:w-7.5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderModalPlayer() {
    return renderYouTubeEmbed(true);
  }

  return (
    <div className="min-h-screen w-full bg-white text-[#131026]">
      {/* ================= FULL-WIDTH STICKY HEADER ================= */}
      <header className="sticky top-0 z-40 w-full border-b border-[#ECE8F5] bg-white/92 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-10">
          {/* Left Brand Logo */}
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-2.5 rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]/50"
          >
            <span className="transition-transform duration-200 group-hover:scale-105">
              <BrandLogo size={38} />
            </span>
            <span className="truncate text-[17.5px] font-extrabold tracking-[-0.03em] text-[#131026] sm:text-[19px]">
              {SITE_CONFIG.brand.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {SITE_CONFIG.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-[14px] font-semibold text-[#3C3752] transition-colors hover:bg-[#F4F0FE] hover:text-[#6D4AFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={supportWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full border border-[#E5E0F2] bg-white px-4 text-[13px] font-bold text-[#1A1630] transition-colors hover:border-[#22C55E] hover:bg-[#F0FDF4] hover:text-[#15803D] xl:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#19B351]" />
              <span>WhatsApp Help</span>
            </a>

            <a
              href="#buy-box"
              className="btn-iris-primary btn-shine hidden h-10 items-center justify-center gap-1.5 rounded-full px-5 text-[13.5px] font-bold text-white md:inline-flex"
            >
              <span>Get Access</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#ECE7FA] bg-[#FBF9FF] text-[#1F1A38] transition-colors hover:bg-[#F1ECFE] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="animate-drawer-in border-t border-[#EFEAF9] bg-white px-4 pb-5 pt-3 shadow-[0_18px_36px_-14px_rgba(20,16,40,0.12)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1280px] flex-col gap-1">
              {SITE_CONFIG.nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-[15px] font-semibold text-[#231E3A] transition-colors hover:bg-[#F4F0FE] hover:text-[#6D4AFF]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-[#9B93B8]" />
                </a>
              ))}
            </nav>
            <div className="mx-auto mt-3 grid max-w-[1280px] grid-cols-1 gap-2 border-t border-[#F0ECFB] pt-3 sm:grid-cols-2">
              <a
                href="#buy-box"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-iris-primary flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-[14.5px] font-bold text-white"
              >
                <span>Buy Now • {SITE_CONFIG.product.price}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={supportWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-whatsapp flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-[14.5px] font-bold text-white"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>WhatsApp Help</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= MAIN FULL-WIDTH CONTENT ================= */}
      <main id="top">
        {/* -------- HERO SECTION (Full-width clean white surface) -------- */}
        <section
          id="product"
          className="w-full border-b border-[#F1EEF7] bg-white"
        >
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 py-7 sm:px-6 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:py-14">
            {/* LEFT / CLEAN 16:9 DEMO VIDEO PLAYER */}
            <div id="installation-guide" className="scroll-mt-24 lg:col-span-7">
              <div className="media-stage-bg relative rounded-2xl p-2.5 sm:p-4">
                {!videoPlaying && (
                  <button
                    type="button"
                    onClick={handleOpenLightbox}
                    aria-label="Expand video player"
                    title="Expand video player"
                    className="absolute right-4.5 top-4.5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#332A58] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-white sm:right-6.5 sm:top-6.5"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                )}

                <div className="aspect-video w-full overflow-hidden rounded-xl shadow-[0_22px_46px_-18px_rgba(24,14,68,0.28)] ring-1 ring-black/5">
                  {renderInlinePlayer()}
                </div>
              </div>
            </div>

            {/* RIGHT / BUY BOX COLUMN */}
            <div id="buy-box" ref={buyBoxRef} className="scroll-mt-24 lg:col-span-5">
              {/* Category Pill */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECFE] px-3 py-1 text-[10.5px] font-bold tracking-[0.07em] text-[#5635E5] sm:text-[11px]">
                <Sparkles className="h-3 w-3 shrink-0" />
                {SITE_CONFIG.product.category}
              </span>

              {/* Title */}
              <h1 className="hero-title mt-3.5 font-extrabold text-[#121024]">
                {SITE_CONFIG.product.title}
              </h1>

              {/* Price Card */}
              <div className="mt-5 rounded-2xl border border-[#ECE6FC] bg-[#FAF8FF] px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[30px] font-extrabold leading-none tracking-[-0.035em] text-[#121024] tabular-nums sm:text-[36px]">
                    {SITE_CONFIG.product.price}
                  </span>
                  <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#5A38E8] shadow-xs ring-1 ring-[#E4DBFC]">
                    {SITE_CONFIG.product.badgeLabel}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] font-semibold text-[#60597C] sm:text-[13px]">
                  {SITE_CONFIG.product.billingNote}
                </p>
              </div>

              {/* Description */}
              <p className="mt-4 text-[15px] leading-[1.6] text-[#3F3A56]">
                {SITE_CONFIG.product.description}
              </p>

              {/* Bullet Points */}
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.product.bullets.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] font-medium text-[#2A2540]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE9FE] text-[#6D4AFF]">
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </span>
                    <span className="leading-[1.45]">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Checkout Buttons */}
              <div className="mt-6 flex flex-col gap-3">
                {/* India Checkout */}
                <a
                  href={SITE_CONFIG.checkout.india.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleIndiaCheckoutClick}
                  className="btn-iris-secondary btn-shine group flex min-h-[54px] w-full flex-col items-center justify-center rounded-xl px-5 py-2.5 text-white active:scale-[0.985]"
                >
                  <span className="flex items-center gap-2.5 text-[15px] font-bold">
                    <IndiaFlag className="h-3.5 w-5" />
                    <span>{SITE_CONFIG.checkout.india.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] font-medium text-violet-100/85">
                    Instant digital checkout
                  </span>
                </a>

                {/* Pakistan Checkout -> Live WhatsApp +923167122897 */}
                <a
                  href={pakistanWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-iris-secondary btn-shine group flex min-h-[54px] w-full flex-col items-center justify-center rounded-xl px-5 py-2.5 text-white active:scale-[0.985]"
                >
                  <span className="flex items-center gap-2.5 text-[15px] font-bold">
                    <PakistanFlag className="h-3.5 w-5" />
                    <span>{SITE_CONFIG.checkout.pakistan.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] font-medium text-violet-100/85">
                    {SITE_CONFIG.checkout.pakistan.subLabel}
                  </span>
                </a>

                <div className="my-0.5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-[#9A93B6]">
                  <span className="h-px flex-1 bg-[#EFEAFA]" />
                  <span>Need help?</span>
                  <span className="h-px flex-1 bg-[#EFEAFA]" />
                </div>

                {/* Green WhatsApp Support -> Live WhatsApp +923167122897 */}
                <a
                  id="support"
                  href={supportWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp btn-shine scroll-mt-24 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-[14.5px] font-bold text-white active:scale-[0.985] sm:text-[15px]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{SITE_CONFIG.support.whatsappLabel}</span>
                </a>
              </div>

              {/* Compact Trust Chips */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {SITE_CONFIG.trustBadges.map((item) => {
                  const Icon =
                    item.icon === 'zap'
                      ? Zap
                      : item.icon === 'refresh'
                        ? RefreshCw
                        : ShieldCheck;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-1 rounded-xl border border-[#EFEBF7] bg-[#FCFBFF] px-2 py-2.5 text-center"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#6D4AFF]" />
                      <span className="text-[10.5px] font-semibold leading-tight text-[#4A4366]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* -------- FEATURES & HIGHLIGHTS BAND (Full-width subtle tint) -------- */}
        <section
          id="tutorials"
          aria-label="Core benefits and product highlights"
          className="scroll-mt-20 w-full border-b border-[#F1EEF7] bg-[#FAF9FC]"
        >
          <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
            {/* 3-Column Feature Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
              {SITE_CONFIG.features.map((feature) => {
                const Icon =
                  feature.icon === 'offline'
                    ? WifiOff
                    : feature.icon === 'video'
                      ? PlaySquare
                      : ShieldCheck;

                return (
                  <article
                    key={feature.id}
                    className="soft-card flex flex-col items-center rounded-2xl px-6 py-7 text-center"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#F4F0FE] text-[#6D4AFF] ring-1 ring-[#E4DBFC]">
                      <Icon className="h-6 w-6 stroke-[1.9]" />
                    </div>
                    <h2 className="mt-4 text-[16.5px] font-extrabold tracking-[-0.015em] text-[#141225]">
                      {feature.title}
                    </h2>
                    <p className="mt-1.5 max-w-[260px] text-[14px] leading-[1.55] text-[#5B5475]">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* 3-Column Supporting Highlight Cards */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-6 lg:grid-cols-3 lg:gap-6">
              {SITE_CONFIG.highlights.map((card, i) => (
                <article
                  key={card.id}
                  className={`soft-card flex items-center gap-4 rounded-2xl p-5 ${
                    i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="h-[84px] w-[108px] shrink-0 overflow-hidden rounded-xl sm:h-[90px] sm:w-[116px]">
                    {card.art === 'dashboard' && <MiniDashboardArt />}
                    {card.art === 'terminal' && <MiniTerminalArt />}
                    {card.art === 'whatsapp' && <MiniWhatsAppArt />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#141225]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.5] text-[#5B5475]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------- COMPACT FAQ SECTION -------- */}
        <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-20 w-full bg-white">
          <div className="mx-auto max-w-[880px] px-4 py-12 pb-28 sm:px-6 sm:py-16 sm:pb-16 lg:px-10">
            <div className="mb-6 flex flex-col items-center text-center">
              <span className="rounded-full bg-[#F3EFFE] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5A38E8]">
                Quick Answers
              </span>
              <h2 className="mt-2.5 text-[24px] font-extrabold tracking-[-0.03em] text-[#141225] sm:text-[28px]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-[#ECE7FA] overflow-hidden rounded-2xl border border-[#EAE6F3] bg-white shadow-[0_8px_24px_-16px_rgba(20,16,40,0.08)]">
              {SITE_CONFIG.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF8FF] sm:px-6"
                    >
                      <span className="text-[14.5px] font-bold text-[#1A1630] sm:text-[15.5px]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 shrink-0 text-[#6D4AFF] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="animate-drawer-in px-5 pb-5 pt-0.5 text-[14px] leading-[1.65] text-[#554E70] sm:px-6">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ================= FULL-WIDTH FOOTER ================= */}
      <footer className="w-full border-t border-[#ECE8F5] bg-[#FAF9FC] pb-20 sm:pb-0">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-7 sm:flex-row sm:px-6 lg:px-10">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <BrandLogo size={28} rounded="rounded-[8px]" />
            <p className="text-[14px] font-medium text-[#565070]">
              <span className="font-extrabold text-[#141225]">{SITE_CONFIG.brand.name}</span>
              <span className="mx-2 text-[#C4BBE0]">•</span>
              <span>{SITE_CONFIG.brand.tagline}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow CodeWithLemon on Instagram"
              title="Instagram — @codewithlemon1"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E3F5] bg-white text-[#2A2444] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#F59E9E] hover:text-[#E1306C] hover:shadow-md"
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>

            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to CodeWithLemon on YouTube"
              title="YouTube — @codewithlemon1"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E3F5] bg-white text-[#2A2444] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FCA5A5] hover:text-[#FF0000] hover:shadow-md"
            >
              <YouTubeIcon className="h-5 w-5" />
            </a>

            <a
              href={SITE_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow CodeWithLemon on TikTok"
              title="TikTok — @codewithlemon"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E3F5] bg-white text-[#2A2444] shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-black hover:shadow-md"
            >
              <TikTokIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* ================= STICKY MOBILE BUY BAR (< md only) ================= */}
      {showStickyMobileBar && (
        <div className="animate-drawer-in fixed inset-x-0 bottom-0 z-40 border-t border-[#E6DDFC] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_-10px_rgba(20,16,40,0.16)] backdrop-blur-lg md:hidden">
          <div className="flex items-center gap-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-[#6D4AFF]">
                {SITE_CONFIG.brand.name}
              </p>
              <p className="text-[16px] font-extrabold leading-tight text-[#141225] tabular-nums">
                {SITE_CONFIG.product.price}
              </p>
            </div>
            <a
              href={supportWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Support"
              className="btn-whatsapp inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href="#buy-box"
              className="btn-iris-primary inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-[14px] font-bold text-white"
            >
              Buy Now
            </a>
          </div>
        </div>
      )}

      {/* ================= EXPANDED VIDEO LIGHTBOX ================= */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded video player"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#100B24]/82 p-3 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative w-full max-w-4xl rounded-2xl border border-white/25 bg-white p-2.5 shadow-2xl sm:p-4"
          >
            <div className="mb-2.5 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2">
                <BrandLogo size={26} rounded="rounded-[8px]" />
                <span className="text-sm font-extrabold text-[#141225]">
                  {SITE_CONFIG.media.videoTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close video"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#18142E] text-white transition-colors hover:bg-[#2A2350]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl">
              {renderModalPlayer()}
            </div>
          </div>
        </div>
      )}

      {/* ================= CONFIG NOTICE TOAST ================= */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="animate-drawer-in fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-2.5 rounded-2xl border border-[#CFC0FA]/40 bg-[#181331]/96 px-4 py-3 text-[13px] font-medium leading-snug text-white shadow-[0_20px_48px_-10px_rgba(16,10,44,0.55)] backdrop-blur-md md:bottom-6"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
          <span className="flex-1">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="rounded-md p-0.5 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
