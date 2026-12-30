import React, { useState } from 'react';
import {
  ShoppingBag,
  X,
  Check,
  Plus,
  Minus,
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { WebsiteTemplate } from '../types';
import { getDemoSiteContent, DemoItem } from '../data/demoSiteData';
import { ASSETS } from '../data/seedData';

interface BagItem {
  id: string;
  name: string;
  variant?: string;
  price: number;
  qty: number;
}

export const TemplateDemoSite: React.FC<{ template: WebsiteTemplate }> = ({ template }) => {
  const content = getDemoSiteContent(template);
  const { bg, surface, accent, ink } = template.themePalette;
  const heroImg = template.previewImageUrl || ASSETS.heroStudio;

  const [activeTab, setActiveTab] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bName, setBName] = useState('');
  const [bContact, setBContact] = useState('');
  const [bDetail, setBDetail] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const isLight = (() => {
    const hex = bg.replace('#', '');
    if (hex.length !== 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 140;
  })();

  const borderCol = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const mutedInk = isLight ? 'rgba(0,0,0,0.62)' : 'rgba(255,255,255,0.66)';
  const accentText = isLight ? '#FAF9F6' : '#0B0B0D';

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleAddToBag = (item: DemoItem) => {
    const variant = item.variants ? selectedVariants[item.id] || item.variants[0] : undefined;
    const key = `${item.id}-${variant || 'std'}`;
    setBag((prev) => {
      const existing = prev.find((b) => b.id === key);
      if (existing) {
        return prev.map((b) => (b.id === key ? { ...b, qty: b.qty + 1 } : b));
      }
      return [...prev, { id: key, name: item.name, variant, price: item.price, qty: 1 }];
    });
    setCheckoutDone(false);
    showToast(`Added ${item.name}${variant ? ` (${variant})` : ''} to bag`);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((b) => (b.id === id ? { ...b, qty: b.qty + delta } : b))
        .filter((b) => b.qty > 0)
    );
  };

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bName.trim() || !bContact.trim()) return;
    const refCode = `${template.slug.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(refCode);
  };

  const currentItems = content.tabItems[activeTab] || content.tabItems[0];

  return (
    <div style={{ backgroundColor: bg, color: ink }} className="relative min-h-[75vh] font-sans">
      {/* Subtle Live Toast */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 flex items-center gap-2 rounded-md px-4 py-2.5 text-xs shadow-xl"
          style={{ backgroundColor: ink, color: bg }}
        >
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {/* Authentic Business Header */}
      <header
        className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-10 py-5"
        style={{
          borderBottom: `1px solid ${borderCol}`,
          backgroundColor: bg,
        }}
      >
        <div className="flex flex-col">
          <span className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-[0.1em] leading-none">
            {template.name}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-xs tracking-[0.06em]" style={{ color: mutedInk }}>
          {content.navItems.map((nav) => (
            <a
              key={nav}
              href={`#demo-${nav.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('demo-catalog-section');
                if (nav.toLowerCase().includes('visit') || nav.toLowerCase().includes('contact') || nav.toLowerCase().includes('inquire')) {
                  document.getElementById('demo-footer-section')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  el?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hover:opacity-100 opacity-85 transition-opacity cursor-pointer"
            >
              {nav}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {content.isShop && (
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open shopping bag"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-sm px-3 text-xs cursor-pointer transition-opacity hover:opacity-85"
              style={{ border: `1px solid ${borderCol}`, color: ink }}
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">{bagCount}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (content.isShop && bagCount > 0) {
                setBagOpen(true);
              } else if (content.isShop) {
                document.getElementById('demo-catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                setBookingRef(null);
                setBookingOpen(true);
              }
            }}
            className="min-h-[38px] rounded-sm px-4 text-xs font-medium cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
            style={{ backgroundColor: accent, color: accentText }}
          >
            {content.primaryCta}
          </button>
        </div>
      </header>

      {/* HERO SECTION (Full-bleed OR Editorial Split) */}
      {content.heroVariant === 'fullbleed' ? (
        <section className="relative min-h-[460px] sm:min-h-[540px] flex items-end overflow-hidden">
          <img
            src={heroImg}
            alt={template.name}
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          <div className="relative z-10 w-full px-6 sm:px-12 pb-12 sm:pb-16 pt-24 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#E8D5B5]">
              {content.tagline}
            </p>
            <h1 className="mt-3 font-editorial text-4xl sm:text-6xl font-medium leading-[1.04] text-[#F7F3EC]">
              {content.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#E4DED4]">
              {content.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (content.isShop) {
                    document.getElementById('demo-catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setBookingRef(null);
                    setBookingOpen(true);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-6 text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: accent, color: accentText }}
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('demo-catalog-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-[44px] items-center rounded-sm border border-white/40 bg-black/25 px-6 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/45 transition-colors cursor-pointer"
              >
                {content.secondaryCta}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="px-6 sm:px-10 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em]" style={{ color: accent }}>
                {content.tagline}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
                {content.heroTitle}
              </h1>
              <p className="max-w-lg text-sm sm:text-base leading-relaxed" style={{ color: mutedInk }}>
                {content.heroSubtitle}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (content.isShop) {
                      document.getElementById('demo-catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setBookingRef(null);
                      setBookingOpen(true);
                    }
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-6 text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  <span>{content.primaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('demo-catalog-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-[44px] items-center rounded-sm px-6 text-xs font-medium cursor-pointer"
                  style={{ border: `1px solid ${borderCol}`, color: ink }}
                >
                  {content.secondaryCta}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm" style={{ border: `1px solid ${borderCol}` }}>
                <img
                  src={heroImg}
                  alt={template.name}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BRAND STORY & HIGHLIGHTS */}
      <section
        className="px-6 sm:px-10 py-14 sm:py-16"
        style={{ borderTop: `1px solid ${borderCol}`, borderBottom: `1px solid ${borderCol}` }}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: accent }}>
              {content.storyEyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              {content.storyTitle}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed" style={{ color: mutedInk }}>
              {content.storyBody}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 pt-2 lg:pt-0 lg:pl-8" style={{ borderLeft: `0px solid ${borderCol}` }}>
            {content.highlights.map((h) => (
              <div key={h.label} className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.12em]" style={{ color: mutedInk }}>
                  {h.label}
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug">{h.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CATALOG / MENU / LISTINGS / SCHEDULE */}
      <section id="demo-catalog-section" className="px-6 sm:px-10 py-14 sm:py-20" style={{ backgroundColor: surface }}>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
          <div className="space-y-2">
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium">
              {content.sectionTitle}
            </h2>
            <p className="text-sm" style={{ color: mutedInk }}>
              {content.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {content.tabs.map((tab, i) => {
              const active = activeTab === i;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(i)}
                  className="min-h-[38px] rounded-sm px-4 text-xs font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? accent : 'transparent',
                    color: active ? accentText : ink,
                    border: `1px solid ${active ? accent : borderCol}`,
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Item photo cards (dishes, gym zones, products, villas) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {currentItems.map((item) => {
            const activeVariant = item.variants ? selectedVariants[item.id] || item.variants[0] : undefined;
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-sm transition-colors"
                style={{ backgroundColor: bg, border: `1px solid ${borderCol}` }}
              >
                {item.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      {item.tag && (
                        <p className="text-[10px] uppercase tracking-[0.16em]" style={{ color: accent }}>
                          {item.tag}
                        </p>
                      )}
                      <h3 className="font-editorial text-2xl font-medium leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: mutedInk }}>
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-sm tabular-nums whitespace-nowrap shrink-0" style={{ color: accent }}>
                      {item.priceLabel}
                    </span>
                  </div>

                  {/* Interactive variant selector + add button for shops, or reserve row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3" style={{ borderTop: `1px solid ${borderCol}` }}>
                  {item.variants && item.variants.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.variants.map((v) => {
                        const sel = activeVariant === v;
                        return (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setSelectedVariants((prev) => ({ ...prev, [item.id]: v }))}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-sm cursor-pointer transition-colors"
                            style={{
                              backgroundColor: sel ? accent : 'transparent',
                              color: sel ? accentText : mutedInk,
                              border: `1px solid ${sel ? accent : borderCol}`,
                            }}
                          >
                            {v}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-[11px]" style={{ color: mutedInk }}>
                      {content.isShop ? 'In Stock · Ready to Dispatch' : 'Available Upon Inquiry'}
                    </span>
                  )}

                  {content.isShop ? (
                    <button
                      type="button"
                      onClick={() => handleAddToBag(item)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm px-4 text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                      style={{ backgroundColor: accent, color: accentText }}
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setBDetail(`${item.name}`);
                        setBookingRef(null);
                        setBookingOpen(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium cursor-pointer hover:opacity-80"
                      style={{ color: accent }}
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* VISUAL ATMOSPHERE / GALLERY STRIP */}
      {content.galleryImages.length > 0 && (
        <section
          className="px-6 sm:px-10 py-14 sm:py-16"
          style={{ backgroundColor: bg, borderTop: `1px solid ${borderCol}` }}
        >
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em]" style={{ color: accent }}>
                Gallery
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-medium">
                {content.galleryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setBookingRef(null);
                setBookingOpen(true);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium self-start sm:self-auto cursor-pointer hover:opacity-80"
              style={{ color: accent }}
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${
              content.galleryImages.length === 4
                ? 'sm:grid-cols-2 lg:grid-cols-4'
                : content.galleryImages.length === 3
                  ? 'sm:grid-cols-3'
                  : 'sm:grid-cols-2'
            }`}
          >
            {content.galleryImages.map((img) => (
              <figure
                key={img.caption}
                className="group overflow-hidden rounded-sm"
                style={{ backgroundColor: surface, border: `1px solid ${borderCol}` }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.caption}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption
                  className="px-3.5 py-2.5 text-[11px] truncate"
                  style={{ color: mutedInk }}
                >
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* VISIT / CONTACT FOOTER */}
      <footer
        id="demo-footer-section"
        className="px-6 sm:px-10 py-14"
        style={{ backgroundColor: bg, borderTop: `1px solid ${borderCol}` }}
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="font-editorial text-3xl font-semibold tracking-[0.08em]">
              {template.name}
            </p>
            <p className="max-w-sm text-xs leading-relaxed" style={{ color: mutedInk }}>
              {content.footerNote}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs" style={{ color: mutedInk }}>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span>{content.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span>{content.hours}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs" style={{ color: mutedInk }}>
            <div className="flex items-center gap-2.5">
              <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span className="font-mono tabular-nums">{content.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span className="truncate">{content.email}</span>
            </div>
          </div>
        </div>
        <div
          className="mt-10 pt-5 flex flex-wrap items-center justify-between gap-2 text-[11px]"
          style={{ borderTop: `1px solid ${borderCol}`, color: mutedInk }}
        >
          <span>© {new Date().getFullYear()} {template.name}</span>
          <span>Live interactive concept crafted by NEXORA</span>
        </div>
      </footer>

      {/* SLIDE-OVER SHOPPING BAG DRAWER */}
      {bagOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-xs">
          <div
            className="flex h-full w-full max-w-md flex-col shadow-2xl"
            style={{ backgroundColor: bg, color: ink, borderLeft: `1px solid ${borderCol}` }}
          >
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: `1px solid ${borderCol}` }}>
              <h3 className="font-editorial text-2xl font-medium">
                Your Bag <span className="font-mono text-sm ml-1" style={{ color: mutedInk }}>({bagCount})</span>
              </h3>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close shopping bag"
                className="p-1 cursor-pointer opacity-75 hover:opacity-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {checkoutDone ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: `${accent}25`, color: accent }}>
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-editorial text-3xl font-medium">Order Preview Confirmed</h4>
                  <p className="text-xs leading-relaxed" style={{ color: mutedInk }}>
                    In your real website, this step connects smoothly to Razorpay, UPI, Stripe, or direct WhatsApp ordering.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBag([]);
                      setCheckoutDone(false);
                      setBagOpen(false);
                    }}
                    className="mt-2 px-5 py-2.5 text-xs font-medium rounded-sm cursor-pointer"
                    style={{ backgroundColor: accent, color: accentText }}
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : bag.length === 0 ? (
                <p className="py-12 text-center text-sm" style={{ color: mutedInk }}>
                  Your bag is currently empty. Add items from the collection to test the checkout experience.
                </p>
              ) : (
                bag.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: `1px solid ${borderCol}` }}>
                    <div className="space-y-1">
                      <p className="font-editorial text-lg leading-tight font-medium">{item.name}</p>
                      {item.variant && (
                        <p className="text-[11px]" style={{ color: mutedInk }}>
                          Option: {item.variant}
                        </p>
                      )}
                      <div className="flex items-center gap-2 pt-1.5">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="h-6 w-6 inline-flex items-center justify-center rounded-sm cursor-pointer"
                          style={{ border: `1px solid ${borderCol}` }}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs tabular-nums w-5 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="h-6 w-6 inline-flex items-center justify-center rounded-sm cursor-pointer"
                          style={{ border: `1px solid ${borderCol}` }}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="font-mono text-xs tabular-nums">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setBag((prev) => prev.filter((b) => b.id !== item.id))}
                        aria-label={`Remove ${item.name}`}
                        className="opacity-50 hover:opacity-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bag.length > 0 && !checkoutDone && (
              <div className="px-6 py-5 space-y-4" style={{ borderTop: `1px solid ${borderCol}`, backgroundColor: surface }}>
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: mutedInk }}>Subtotal</span>
                  <span className="font-mono tabular-nums font-medium">
                    ₹{bagSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutDone(true)}
                  className="w-full min-h-[44px] rounded-sm text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  Proceed to Demo Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOOKING / ENQUIRY MODAL */}
      {bookingOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div
            className="w-full max-w-md rounded-md p-6 sm:p-8 shadow-2xl space-y-5"
            style={{ backgroundColor: bg, color: ink, border: `1px solid ${borderCol}` }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-tight">
                {content.bookingTitle}
              </h3>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Close modal"
                className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingRef ? (
              <div className="space-y-4 py-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: `${accent}25`, color: accent }}>
                  <Check className="h-5 w-5" />
                </div>
                <p className="font-editorial text-2xl">Request Received</p>
                <p className="text-xs leading-relaxed" style={{ color: mutedInk }}>
                  Preview reference <span className="font-mono">{bookingRef}</span>. When customized for your business, this form sends leads directly to your email, WhatsApp, and admin dashboard.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBookingOpen(false);
                    setBName('');
                    setBContact('');
                    setBDetail('');
                    setBookingRef(null);
                  }}
                  className="px-5 py-2.5 text-xs font-medium rounded-sm cursor-pointer"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] mb-1.5" style={{ color: mutedInk }}>
                    Full Name
                  </label>
                  <input
                    required
                    value={bName}
                    onChange={(e) => setBName(e.target.value)}
                    placeholder="Your name"
                    className="min-h-[42px] w-full rounded-sm px-3.5 text-sm focus:outline-none"
                    style={{ backgroundColor: surface, border: `1px solid ${borderCol}`, color: ink }}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] mb-1.5" style={{ color: mutedInk }}>
                    Phone or Email
                  </label>
                  <input
                    required
                    value={bContact}
                    onChange={(e) => setBContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="min-h-[42px] w-full rounded-sm px-3.5 text-sm focus:outline-none"
                    style={{ backgroundColor: surface, border: `1px solid ${borderCol}`, color: ink }}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] mb-1.5" style={{ color: mutedInk }}>
                    {content.bookingFieldLabel}
                  </label>
                  <input
                    value={bDetail}
                    onChange={(e) => setBDetail(e.target.value)}
                    placeholder="Optional notes"
                    className="min-h-[42px] w-full rounded-sm px-3.5 text-sm focus:outline-none"
                    style={{ backgroundColor: surface, border: `1px solid ${borderCol}`, color: ink }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-sm text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  {content.bookingSubmitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
