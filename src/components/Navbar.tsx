import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/brandData';

interface NavbarProps {
  lang: Language;
  content: LocalizedContent;
  onToggleLanguage: () => void;
}

export function Navbar({ lang, content, onToggleLanguage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 900px)');
    const handleViewportChange = () => {
      if (mediaQuery.matches) {
        setMobileOpen(false);
      }
    };
    handleViewportChange();
    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#B49A67]/20 bg-[#101010]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#101010]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 min-[900px]:h-20 min-[900px]:gap-4 min-[900px]:px-6 xl:gap-6 xl:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="font-serif text-sm font-semibold tracking-[0.14em] text-[#F3EFE4] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67] sm:text-base sm:tracking-[0.16em] xl:text-xl xl:tracking-[0.2em]"
        >
          {content.brand.name}
        </a>

        {/* Zone 2: Single-line navigation links on all PC viewports (>= 900px) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center justify-center min-[900px]:flex min-[900px]:gap-4 lg:gap-5 xl:gap-7"
        >
          {content.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline text-[11px] font-medium tracking-[0.11em] text-[#F3EFE4]/90 uppercase transition-colors duration-150 hover:text-[#B49A67] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67] lg:tracking-[0.13em] xl:text-xs xl:tracking-[0.15em]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Always-visible Language Switch + Primary CTA + Mobile/Tablet-only Drawer Toggle */}
        <div className="flex items-center justify-end gap-2 shrink-0 sm:gap-2.5 xl:gap-3">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={content.nav.toggleAriaLabel}
            title={content.nav.toggleAriaLabel}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-[#F3EFE4]/25 bg-[#101010]/50 px-2.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F3EFE4] uppercase transition-colors duration-150 hover:border-[#B49A67] hover:text-[#B49A67] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67] sm:px-3 xl:min-w-[116px] xl:text-xs xl:tracking-[0.14em]"
          >
            <Globe className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
            <span className="hidden xl:inline">
              {lang === 'fr' ? 'English' : 'Français'}
            </span>
            <span className="xl:hidden">{content.nav.toggleButtonLabel}</span>
          </button>

          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center justify-center border border-[#B49A67]/70 px-3 py-2 text-[11px] font-medium tracking-[0.14em] text-[#F3EFE4] uppercase transition-colors duration-150 hover:bg-[#B49A67] hover:text-[#101010] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67] min-[900px]:px-4 xl:min-w-[104px] xl:px-5 xl:text-xs xl:tracking-[0.18em]"
          >
            {content.nav.inquireLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? content.nav.closeMenuLabel : content.nav.openMenuLabel
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 items-center justify-center text-[#F3EFE4] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67] min-[900px]:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer (hidden on PC >= 900px) */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[#B49A67]/20 bg-[#101010] px-6 py-6 min-[900px]:hidden"
        >
          <ul className="flex flex-col gap-1">
            {content.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#F3EFE4]/10 text-sm font-medium tracking-[0.18em] text-[#F3EFE4] uppercase transition-colors hover:text-[#B49A67]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
