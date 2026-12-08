import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE, type LocalizedContent } from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  content: LocalizedContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label={content.hero.ariaLabel}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#101010]"
    >
      {/* Background Photographic Frame */}
      <div className="absolute inset-0">
        <EditorialImage
          src={HERO_IMAGE}
          alt={content.hero.imageAlt}
          priority
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#101010]/75 via-[#101010]/45 to-[#101010]/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#10291D]/25 mix-blend-multiply"
        />
      </div>

      {/* Centered Brand Identity */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center">
        <p className="text-xs font-medium tracking-[0.34em] text-[#B49A67] uppercase sm:text-sm">
          {content.brand.established}
        </p>

        <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-medium tracking-[0.16em] text-[#F3EFE4] uppercase text-balance sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
          {content.brand.name}
        </h1>

        <div
          aria-hidden="true"
          className="my-7 h-px w-20 bg-[#B49A67]/80"
        />

        <p className="max-w-2xl font-serif text-2xl font-normal italic tracking-wide text-[#F3EFE4] text-balance sm:text-3xl">
          {content.brand.mainSloganQuoted}
        </p>

        <div className="mt-10">
          <a
            href="#story"
            className="inline-flex min-h-[48px] items-center justify-center border border-[#B49A67] bg-[#101010]/55 px-8 py-3.5 text-xs font-medium tracking-[0.22em] text-[#F3EFE4] uppercase backdrop-blur-sm transition-colors duration-200 hover:bg-[#B49A67] hover:text-[#101010] whitespace-nowrap sm:min-w-[272px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67]"
          >
            {content.hero.ctaLabel}
          </a>
        </div>
      </div>

      {/* Refined Scroll Indicator */}
      <a
        href="#story"
        aria-label={content.hero.scrollAriaLabel}
        className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[#D8D0BF] transition-colors duration-200 hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67]"
      >
        <span className="text-[11px] font-medium tracking-[0.3em] uppercase">
          {content.hero.scrollLabel}
        </span>
        <span
          aria-hidden="true"
          className="flex h-10 w-px flex-col items-center justify-end bg-gradient-to-b from-transparent via-[#B49A67]/70 to-[#B49A67]"
        />
        <ArrowDown className="h-3.5 w-3.5 text-[#B49A67] transition-transform duration-200 group-hover:translate-y-0.5" />
      </a>
    </section>
  );
}
