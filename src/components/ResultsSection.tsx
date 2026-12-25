import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import {
  SCIENCE_BATCH_SUMMARY,
  SCIENCE_TOPPERS_2026,
  SCHOOL_IMAGES,
} from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

type ResultTab = 'science' | 'comm-hum' | 'posters';

interface ResultsSectionProps {
  onOpenImage: (src: string, title: string, description: string) => void;
}

export function ResultsSection({ onOpenImage }: ResultsSectionProps) {
  const [activeTab, setActiveTab] = useState<ResultTab>('science');

  return (
    <section id="results" className="bg-white py-20 lg:py-28 border-b border-[#ECE4DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C2410C] mb-3">
              Board Examination Results
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#1F1712] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Proven CBSE performance across Science, Commerce & Humanities
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Board result views"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#FAF7F4] border border-[#ECE4DC] rounded-xl"
          >
            {[
              { id: 'science' as ResultTab, label: 'XII Science 2026' },
              { id: 'comm-hum' as ResultTab, label: 'XII Comm. & Hum.' },
              { id: 'posters' as ResultTab, label: 'Official Posters' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                    selected
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#5C4D42] hover:text-[#1F1712] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* XII Science 2026 Tab */}
        {activeTab === 'science' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 overflow-x-auto border border-[#ECE4DC] rounded-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF7F4] border-b border-[#ECE4DC] text-xs font-semibold text-[#5C4D42]">
                    <th className="py-3.5 px-5 w-16">Rank</th>
                    <th className="py-3.5 px-5">Student Name</th>
                    <th className="py-3.5 px-5 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE4DC]">
                  {SCIENCE_TOPPERS_2026.map((student) => (
                    <tr
                      key={student.name}
                      className="hover:bg-[#FFF7F0]/60 transition-colors"
                    >
                      <td className="py-3 px-5 text-sm text-[#5C4D42] tabular-nums">
                        {student.rank}
                      </td>
                      <td className="py-3 px-5 text-sm sm:text-[15px] font-medium text-[#1F1712]">
                        {student.name}
                      </td>
                      <td className="py-3 px-5 text-sm sm:text-[15px] font-semibold text-[#C2410C] text-right tabular-nums">
                        {student.percentage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="border border-[#ECE4DC] rounded-2xl p-6 sm:p-7 bg-[#FAF7F4]">
                <h3 className="font-display text-xl font-semibold text-[#1F1712] mb-5">
                  Batch 2026 Score Summary
                </h3>
                <div className="divide-y divide-[#ECE4DC]">
                  {SCIENCE_BATCH_SUMMARY.map((item) => (
                    <div
                      key={item.range}
                      className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-sm font-medium text-[#5C4D42]">
                        {item.range}
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#C2410C] tabular-nums">
                        {item.count}{' '}
                        <span className="font-sans text-xs font-medium text-[#5C4D42]">
                          {item.unit}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenImage(
                    SCHOOL_IMAGES.scienceResultBanner,
                    'Class XII Science — Batch 2026 Results',
                    'Official school result banner celebrating 13 top performers and 191 students scoring 80% and above.'
                  )
                }
                className="group relative block w-full rounded-2xl overflow-hidden border border-[#ECE4DC] bg-[#FFF7F0] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                <ResilientImage
                  src={SCHOOL_IMAGES.scienceResultBanner}
                  alt="Official Class XII Science Batch 2026 result banner"
                  fallbackTitle="XII Science 2026 Banner"
                  className="w-full h-56 sm:h-64 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="p-4 bg-white border-t border-[#ECE4DC] flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#1F1712]">
                    View official Science poster
                  </span>
                  <Maximize2 className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* XII Commerce & Humanities Tab */}
        {activeTab === 'comm-hum' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  onOpenImage(
                    SCHOOL_IMAGES.commHumResultBanner,
                    '100% Result — XII Commerce & Humanities (2025–26)',
                    'Official celebration poster honoring the graduating Commerce and Humanities batch for a 100% CBSE pass result.'
                  )
                }
                className="group block w-full rounded-2xl overflow-hidden border border-[#ECE4DC] bg-[#FFF7F0] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                <ResilientImage
                  src={SCHOOL_IMAGES.commHumResultBanner}
                  alt="Puna International School 100 percent result celebration for Class XII Commerce and Humanities 2025-26"
                  fallbackTitle="100% Result Banner"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-display text-5xl sm:text-6xl font-semibold text-[#C2410C] tabular-nums tracking-tight">
                  100%
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1712] mt-2">
                  Class XII Commerce & Humanities (2025–26)
                </h3>
              </div>

              <p className="text-base leading-relaxed text-[#5C4D42]">
                A proud milestone achieved together by our students, dedicated faculty,
                and supportive parent community in the CBSE Senior Secondary examinations.
              </p>

              <div className="divide-y divide-[#ECE4DC] border-t border-b border-[#ECE4DC]">
                <div className="py-4">
                  <p className="text-sm font-semibold text-[#1F1712]">To Our Students</p>
                  <p className="text-sm text-[#5C4D42] mt-1">
                    Hard work, consistent preparation, and discipline throughout the academic year.
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-sm font-semibold text-[#1F1712]">To Our Teachers</p>
                  <p className="text-sm text-[#5C4D42] mt-1">
                    Clear guidance, mentoring, and unwavering commitment to every learner.
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-sm font-semibold text-[#1F1712]">To Our Parents</p>
                  <p className="text-sm text-[#5C4D42] mt-1">
                    Constant trust, cooperation, and partnership with the Gurukul family.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Official Posters Tab */}
        {activeTab === 'posters' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: SCHOOL_IMAGES.admissionBanner,
                title: 'Admission Open 2027–2028',
                caption: 'Nursery to XI · Science, Commerce & Humanities',
                desc: 'Official school admission announcement. Contact 099259 91800 or 093134 81215.',
              },
              {
                src: SCHOOL_IMAGES.commHumResultBanner,
                title: '12th Comm. & Hum. 2025–26',
                caption: '100% CBSE Board Result',
                desc: 'Celebrating a perfect 100% pass result for our Commerce and Humanities batch.',
              },
              {
                src: SCHOOL_IMAGES.scienceResultBanner,
                title: '12th Science Batch 2026',
                caption: '55 Students Above 90%',
                desc: 'Highlighting our Science toppers led by Tirth Patel (96.40%).',
              },
            ].map((poster) => (
              <button
                key={poster.title}
                type="button"
                onClick={() => onOpenImage(poster.src, poster.title, poster.desc)}
                className="group rounded-2xl overflow-hidden border border-[#ECE4DC] bg-white text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                <div className="w-full aspect-[4/3] bg-[#FAF7F4] overflow-hidden">
                  <ResilientImage
                    src={poster.src}
                    alt={poster.title}
                    fallbackTitle={poster.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-[#1F1712]">
                      {poster.title}
                    </p>
                    <p className="text-sm text-[#5C4D42] mt-0.5">{poster.caption}</p>
                  </div>
                  <Maximize2
                    className="w-4 h-4 text-[#C2410C] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
