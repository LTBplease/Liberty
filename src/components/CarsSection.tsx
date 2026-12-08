import { Expand } from 'lucide-react';
import type { CarProfile, LocalizedContent } from '../data/brandData';
import { EditorialImage } from './EditorialImage';

interface CarsSectionProps {
  content: LocalizedContent;
  onInspectCar: (car: CarProfile) => void;
}

export function CarsSection({ content, onInspectCar }: CarsSectionProps) {
  return (
    <section
      id="cars"
      aria-labelledby="cars-heading"
      className="scroll-mt-20 bg-[#101010] py-24 text-[#F3EFE4] md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#B49A67] uppercase">
            {content.cars.kicker}
          </p>
          <h2
            id="cars-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#F3EFE4] text-balance sm:text-5xl"
          >
            {content.cars.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#D8D0BF]">
            {content.cars.intro}
          </p>
        </div>

        {/* Alternating Editorial Spreads */}
        <div className="space-y-24">
          {content.cars.items.map((car, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={car.id}
                aria-labelledby={`car-title-${car.id}`}
                className="grid grid-cols-1 items-stretch gap-10 border-t border-[#B49A67]/25 pt-14 lg:grid-cols-12 lg:gap-14"
              >
                {/* Photographic Frame */}
                <div
                  className={`relative overflow-hidden border border-[#F3EFE4]/15 bg-[#263D30]/30 lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] h-full w-full">
                    <EditorialImage
                      src={car.image}
                      alt={car.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectCar(car)}
                    aria-label={`${content.cars.inspectAriaPrefix} ${car.name} ${car.model}`}
                    className="absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-2 border border-[#B49A67]/70 bg-[#101010]/85 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#F3EFE4] uppercase backdrop-blur-sm transition-colors hover:bg-[#B49A67] hover:text-[#101010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.cars.inspectButton}</span>
                  </button>
                </div>

                {/* Editorial Profile */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.2em] text-[#B49A67] uppercase">
                      <span>{car.generation}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.character}</span>
                    </div>

                    <h3
                      id={`car-title-${car.id}`}
                      className="mt-4 font-serif text-4xl font-medium tracking-[0.08em] text-[#F3EFE4] uppercase sm:text-5xl"
                    >
                      {car.name}
                    </h3>
                    <p className="mt-1 font-serif text-xl italic text-[#D8D0BF]">
                      {car.model}
                    </p>

                    <div
                      aria-hidden="true"
                      className="my-6 h-px w-12 bg-[#B49A67]/70"
                    />

                    <p className="text-[15px] leading-[1.8] text-[#D8D0BF]">
                      {car.narrative}
                    </p>
                  </div>

                  {/* Clean Unboxed Specification Ledger */}
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#F3EFE4]/15 pt-6">
                    {car.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#F3EFE4]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
