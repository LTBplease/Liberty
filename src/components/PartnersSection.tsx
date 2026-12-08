import type { LocalizedContent } from '../data/brandData';

interface PartnersSectionProps {
  content: LocalizedContent;
}

export function PartnersSection({ content }: PartnersSectionProps) {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="scroll-mt-20 bg-[#D8D0BF] py-24 text-[#101010] md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.26em] text-[#263D30] uppercase">
              {content.partners.kicker}
            </p>
            <h2
              id="partners-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#10291D] text-balance sm:text-5xl"
            >
              {content.partners.heading}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#101010]/85">
              {content.partners.paragraphs[0]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#263D30]">
              {content.partners.paragraphs[1]}
            </p>
          </div>

          {/* Right Dedicated Collaboration Showcase Area */}
          <div className="lg:col-span-6">
            <div className="border border-[#10291D]/25 bg-[#F3EFE4] p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B49A67]/40 pb-5">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#263D30] uppercase">
                  {content.partners.cardKicker}
                </span>
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#77766F] uppercase">
                  {content.partners.cardStatus}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-3xl font-semibold tracking-[0.06em] text-[#10291D] sm:text-4xl">
                  {content.partners.partnerName}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#101010]/80">
                  {content.partners.partnerDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#10291D]/10 pt-5 text-xs text-[#263D30]">
                <span>{content.partners.cardFooterLeft}</span>
                <span className="tracking-[0.18em] uppercase text-[#77766F]">
                  {content.partners.cardFooterRight}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
