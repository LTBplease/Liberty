import { STORY_IMAGE, type LocalizedContent } from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface StorySectionProps {
  content: LocalizedContent;
}

export function StorySection({ content }: StorySectionProps) {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="scroll-mt-20 bg-[#F3EFE4] py-24 text-[#101010] md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Editorial Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#263D30] uppercase">
            {content.story.kicker}
          </p>
          <h2
            id="story-heading"
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#10291D] text-balance sm:text-5xl"
          >
            {content.story.heading}
          </h2>
        </div>

        {/* 12-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-6 text-[15px] leading-[1.8] text-[#101010]/85 md:text-base">
              {content.story.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Secondary Slogan Framed by Hairline Horizontal Rules */}
            <div className="mt-10 border-y border-[#B49A67]/60 py-6">
              <p className="font-serif text-2xl font-medium italic tracking-wide text-[#10291D] sm:text-3xl">
                {content.brand.secondarySloganQuoted}
              </p>
              <p className="mt-2 text-xs font-medium tracking-[0.22em] text-[#263D30] uppercase">
                {content.story.ethosCaption}
              </p>
            </div>
          </div>

          <figure className="flex flex-col justify-between lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#10291D]/15 bg-[#10291D]">
              <EditorialImage
                src={STORY_IMAGE}
                alt={content.story.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#263D30]">
              <span>{content.story.figureCaptionLeft}</span>
              <span className="tracking-[0.16em] uppercase text-[#77766F]">
                {content.story.figureCaptionRight}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
