import { useState } from 'react';
import type { LocalizedContent } from '../data/brandData';

interface ExpertiseSectionProps {
  content: LocalizedContent;
}

export function ExpertiseSection({ content }: ExpertiseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    content.expertise.items[0].id
  );

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-20 bg-[#10291D] py-24 text-[#F3EFE4] md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#B49A67]/30 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.26em] text-[#B49A67] uppercase">
              {content.expertise.kicker}
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#F3EFE4] text-balance sm:text-5xl"
            >
              {content.expertise.heading}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-[#D8D0BF] lg:col-span-5">
            {content.expertise.disclaimer}
          </p>
        </div>

        {/* Asymmetric 5-Card Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {content.expertise.items.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col justify-between border p-8 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67] ${spanClass} ${
                  isSelected
                    ? 'border-[#B49A67] bg-[#263D30]/75'
                    : 'border-[#F3EFE4]/15 bg-[#101010]/35 hover:border-[#B49A67]/60 hover:bg-[#263D30]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#B49A67]/25 pb-4">
                    <span className="font-serif text-2xl font-medium text-[#B49A67] tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.18em] text-[#D8D0BF]/80 uppercase">
                      {item.categoryNote}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-medium tracking-wide text-[#F3EFE4] sm:text-[1.7rem]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.75] text-[#D8D0BF]">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-7 space-y-2 border-t border-[#F3EFE4]/10 pt-5 text-xs text-[#F3EFE4]/85">
                  {item.focusPoints.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5">
                      <span aria-hidden="true" className="text-[#B49A67]">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
