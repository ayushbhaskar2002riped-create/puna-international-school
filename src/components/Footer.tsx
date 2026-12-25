import { SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="bg-[#9A3412] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/20">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight">
              {SCHOOL_INFO.name}
            </p>
            <p className="text-sm text-[#FFEDD5] mt-1">{SCHOOL_INFO.trust}</p>
            <p className="font-devanagari text-base text-white mt-4">
              {SCHOOL_INFO.mottoDevanagari}
            </p>
            <p className="text-xs text-[#FFEDD5]/90 mt-0.5">{SCHOOL_INFO.mottoEnglish}</p>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white mb-3">Location & Contact</p>
            <p className="text-sm text-[#FFEDD5] leading-relaxed">{SCHOOL_INFO.address}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold tabular-nums">
              <a
                href={`tel:${SCHOOL_INFO.primaryPhoneTel}`}
                className="text-white hover:text-[#FFEDD5] underline underline-offset-4 transition-colors"
              >
                {SCHOOL_INFO.primaryPhoneDisplay}
              </a>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <a
                href={`tel:${SCHOOL_INFO.secondaryPhoneTel}`}
                className="text-white hover:text-[#FFEDD5] underline underline-offset-4 transition-colors"
              >
                {SCHOOL_INFO.secondaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white mb-3">Explore</p>
            <ul className="space-y-2 text-sm text-[#FFEDD5]">
              {[
                { label: 'About Our Gurukul', href: '#about' },
                { label: 'Academics & Streams', href: '#academics' },
                { label: 'Board Results', href: '#results' },
                { label: 'Campus Gallery', href: '#campus' },
                { label: 'Admissions & Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FFEDD5]">
          <p>
            © 2026 {SCHOOL_INFO.name}, {SCHOOL_INFO.trust}. All rights reserved.
          </p>
          <p>
            {SCHOOL_INFO.board} <span aria-hidden="true">·</span> {SCHOOL_INFO.gradesOpen}
          </p>
        </div>
      </div>
    </footer>
  );
}
