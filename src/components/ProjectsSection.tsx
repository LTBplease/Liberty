import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type {
  LocalizedContent,
  ProjectCategoryId,
  ProjectStudy,
} from '../data/brandData';
import { filterProjectStudies } from '../utils/contactValidation';
import { EditorialImage } from './EditorialImage';

interface ProjectsSectionProps {
  content: LocalizedContent;
  onSelectStudy: (study: ProjectStudy) => void;
}

export function ProjectsSection({
  content,
  onSelectStudy,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const visibleStudies = filterProjectStudies(
    content.projects.studies,
    activeCategory
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 bg-[#F3EFE4] py-24 text-[#101010] md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header & Functional Filter Bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#10291D]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.26em] text-[#263D30] uppercase">
              {content.projects.kicker}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#10291D] text-balance sm:text-5xl"
            >
              {content.projects.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#101010]/75">
              {content.projects.intro}
            </p>
          </div>

          <div
            role="group"
            aria-label={content.projects.filterAriaLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {content.projects.categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291D] ${
                    isActive
                      ? 'border-[#10291D] bg-[#10291D] text-[#F3EFE4]'
                      : 'border-[#10291D]/25 bg-transparent text-[#10291D] hover:border-[#10291D]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Portfolio Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {visibleStudies.map((study, index) => {
            const isHeroFrame = activeCategory === 'all' && index === 0;

            return (
              <article
                key={study.id}
                className={`group flex flex-col border border-[#10291D]/15 bg-[#F3EFE4] transition-colors duration-200 hover:border-[#B49A67] ${
                  isHeroFrame ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  aria-label={`${content.projects.openFullViewPrefix} ${study.title}`}
                  className="relative block w-full overflow-hidden bg-[#101010] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291D]"
                >
                  <div className={isHeroFrame ? 'aspect-[16/9]' : 'aspect-[4/3]'}>
                    <EditorialImage
                      src={study.image}
                      alt={study.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#263D30]">
                      <div className="flex items-center gap-2 font-medium tracking-[0.18em] uppercase">
                        <span>{study.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{study.year}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#10291D] sm:text-3xl">
                      {study.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-[#101010]/80">
                      {study.caption}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#10291D]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectStudy(study)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#10291D] uppercase transition-colors hover:text-[#263D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291D]"
                    >
                      <span>{content.projects.viewStudyButton}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
