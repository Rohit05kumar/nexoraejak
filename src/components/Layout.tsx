import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../lib/config';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Templates', to: '/templates' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { siteSettings } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const waHref = buildWhatsAppLink(
    `Hello ${siteSettings.brandName}, I would like to discuss a website project.`,
    siteSettings.whatsappNumber
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F5F0E8]">
      {/* Sticky Single-Row Header */}
      <header className="sticky top-0 z-50 border-b border-[#26262B]/90 bg-[#0B0B0D]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Clean single-element wordmark */}
          <Link
            to="/"
            className="font-editorial text-2xl font-semibold tracking-[0.22em] text-[#F5F0E8] hover:text-[#C8A97E] transition-colors whitespace-nowrap shrink-0"
            aria-label={`${siteSettings.brandName} Home`}
          >
            {siteSettings.brandName}
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.02em]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F5F0E8] font-medium'
                      : 'text-[#B8B1A6] hover:text-[#F5F0E8]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-[-2px] left-0 right-0 h-[1px] bg-[#C8A97E]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action + compact mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-quote"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C8A97E] px-4 py-2 text-[13px] font-medium text-[#0B0B0D] transition-colors hover:bg-[#D9BE97] whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#26262B] bg-[#151518] text-[#F5F0E8] hover:border-[#C8A97E]/60 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Compact dropdown menu below header (NOT a full-screen drawer) */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#26262B] bg-[#111114] px-5 py-4"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] rounded-md px-3 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#1C1C20] text-[#C8A97E] font-medium'
                        : 'text-[#B8B1A6] hover:bg-[#18181C] hover:text-[#F5F0E8]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-[#26262B]">
              <Link
                to="/request-quote"
                className="flex w-full min-h-[44px] items-center justify-center rounded-md bg-[#C8A97E] px-4 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors"
              >
                Start a Project
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#26262B] bg-[#0B0B0D]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                className="inline-block font-editorial text-3xl font-semibold tracking-[0.22em] text-[#F5F0E8]"
              >
                {siteSettings.brandName}
              </Link>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C8A97E]">
                {siteSettings.tagline}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#B8B1A6]">
                A web development studio building refined, responsive websites and custom digital
                experiences tailored to growing businesses and independent brands.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E8]">
                Pages
              </p>
              <ul className="space-y-2.5 text-sm text-[#B8B1A6]">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-[#C8A97E] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E8]">
                Capabilities
              </p>
              <ul className="space-y-2.5 text-sm text-[#B8B1A6]">
                <li>
                  <Link to="/services#business-websites" className="hover:text-[#C8A97E] transition-colors">
                    Business Websites
                  </Link>
                </li>
                <li>
                  <Link to="/services#restaurant-websites" className="hover:text-[#C8A97E] transition-colors">
                    Restaurant Websites
                  </Link>
                </li>
                <li>
                  <Link to="/services#ecommerce-websites" className="hover:text-[#C8A97E] transition-colors">
                    E-commerce
                  </Link>
                </li>
                <li>
                  <Link to="/services#custom-web-applications" className="hover:text-[#C8A97E] transition-colors">
                    Custom Web Apps
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct contact */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E8]">
                Enquiries
              </p>
              <ul className="space-y-3 text-sm text-[#B8B1A6]">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#C8A97E] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteSettings.contactEmail}`}
                    className="hover:text-[#F5F0E8] transition-colors truncate"
                  >
                    {siteSettings.contactEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C8A97E] shrink-0" aria-hidden="true" />
                  <span>{siteSettings.location}</span>
                </li>
                {waHref && (
                  <li>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#C8A97E] hover:text-[#D9BE97] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                )}
              </ul>
              <div className="pt-2">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 border-b border-[#C8A97E] pb-1 text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[#26262B] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#8A8378]">
            <p>© {new Date().getFullYear()} NEXORA. All rights reserved.</p>
            <p>Portfolio concepts labelled as demo projects</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
