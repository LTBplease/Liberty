import type { LegalDocument, LocalizedContent } from '../data/brandData';

interface FooterProps {
  content: LocalizedContent;
  onOpenLegal: (docId: LegalDocument['id']) => void;
}

export function Footer({ content, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#B49A67]/25 bg-[#101010] py-16 text-[#F3EFE4]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F3EFE4]/10 pb-12 md:grid-cols-12 md:items-start">
          {/* Brand Wordmark & Slogan */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="font-serif text-2xl font-semibold tracking-[0.2em] text-[#F3EFE4] uppercase"
            >
              {content.brand.name}
            </a>
            <p className="mt-2 text-xs tracking-[0.24em] text-[#B49A67] uppercase">
              {content.brand.established}
            </p>
            <p className="mt-5 font-serif text-xl italic text-[#D8D0BF]">
              {content.brand.mainSloganQuoted}
            </p>
          </div>

          {/* Site Navigation */}
          <nav
            aria-label={content.footer.navigationHeading}
            className="md:col-span-4"
          >
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
              {content.footer.navigationHeading}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-xs tracking-[0.14em] uppercase">
              {content.footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#D8D0BF] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal & Ethos */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
              {content.footer.legalHeading}
            </p>
            <ul className="mt-4 space-y-3 text-xs tracking-[0.14em] uppercase">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('legal-notice')}
                  className="text-left text-[#D8D0BF] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                >
                  {content.footer.legalNoticeLabel}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy-policy')}
                  className="text-left text-[#D8D0BF] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                >
                  {content.footer.privacyPolicyLabel}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#77766F] sm:flex-row sm:items-center">
          <p>{content.footer.copyright}</p>
          <p className="tracking-[0.18em] text-[#D8D0BF]/75 uppercase">
            {content.brand.secondarySlogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
