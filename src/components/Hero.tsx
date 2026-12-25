import { ArrowRight, Phone } from 'lucide-react';
import { HERO_PROOF_STATS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';

export function Hero() {
  return (
    <section id="top" className="bg-white border-b border-[#ECE4DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#C2410C] mb-4">
              {SCHOOL_INFO.trust} <span aria-hidden="true">·</span> Ahmedabad
            </p>

            <h1
              className="font-display font-semibold tracking-tight text-[#1F1712] leading-[1.08] mb-6"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Gurukul values that ground you. Academics that carry you forward.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C4D42] max-w-xl mb-8">
              CBSE education from {SCHOOL_INFO.gradesOpen} ({SCHOOL_INFO.streams}) on
              Chandkheda–Zundal Road, guided by our motto{' '}
              <span className="font-devanagari font-semibold text-[#9A3412]">
                {SCHOOL_INFO.mottoDevanagari}
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                Apply for {SCHOOL_INFO.session}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`tel:${SCHOOL_INFO.primaryPhoneTel}`}
                className="inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-[#1F1712] hover:text-[#C2410C] border-b border-[#ECE4DC] hover:border-[#C2410C] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 rounded-sm"
              >
                <Phone className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                {SCHOOL_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          {/* Right campus photograph */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#FFF7F0] border border-[#ECE4DC]">
              <img
                src={SCHOOL_IMAGES.campusMain}
                alt="Puna International School campus building at Shree Swaminarayan Gurukul, Zundal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white">
                <p className="font-display text-lg sm:text-xl font-medium">
                  {SCHOOL_INFO.addressShort}
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-1">
                  {SCHOOL_INFO.board} <span aria-hidden="true">·</span> {SCHOOL_INFO.gradesOpen}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width verified proof strip */}
      <div className="border-t border-[#ECE4DC] bg-[#FAF7F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#ECE4DC]">
          {HERO_PROOF_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 sm:py-7 ${
                idx % 2 === 1 ? 'pl-5 sm:pl-7 border-l border-[#ECE4DC] lg:border-l-0' : 'pr-4 lg:pr-7'
              } ${idx >= 2 ? 'lg:pl-7' : ''}`}
            >
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#C2410C] tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[#1F1712] mt-1">{stat.label}</p>
              <p className="text-xs text-[#5C4D42] mt-0.5">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
