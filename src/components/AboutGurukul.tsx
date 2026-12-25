import { GURUKUL_PILLARS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export function AboutGurukul() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Swamiji & Gurukul Heritage Image */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#ECE4DC] bg-[#FFF7F0]">
              <ResilientImage
                src={SCHOOL_IMAGES.swamijiBlessings}
                alt="Swamiji at Shree Swaminarayan Gurukul receiving framed portrait artwork from students"
                fallbackTitle="Shree Swaminarayan Gurukul Heritage"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <p className="font-devanagari text-lg font-semibold">
                  {SCHOOL_INFO.mottoDevanagari}
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                  {SCHOOL_INFO.mottoEnglish}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial copy & 3 pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#C2410C] mb-3">
              About Our Gurukul
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#1F1712] leading-[1.15] mb-5"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Education inspired by Shree Swaminarayan Gurukul
            </h2>
            <p className="text-base leading-relaxed text-[#5C4D42] max-w-2xl mb-10">
              Located on the Chandkheda–Zundal corridor in Ahmedabad, Puna International
              School brings together disciplined CBSE academics and timeless Gurukul values.
              Alongside exam preparation, students grow in humility, stage confidence,
              respect for teachers and parents, and active sportsmanship.
            </p>

            <div className="divide-y divide-[#ECE4DC] border-t border-b border-[#ECE4DC]">
              {GURUKUL_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="text-sm font-semibold text-[#C2410C] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#1F1712]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#5C4D42]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
