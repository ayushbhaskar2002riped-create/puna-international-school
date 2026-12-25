import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ACADEMIC_STAGES, type AcademicStage } from '../data/schoolData';

export function AcademicsSection() {
  const [activeId, setActiveId] = useState<AcademicStage['id']>('senior-secondary');

  const activeStage =
    ACADEMIC_STAGES.find((stage) => stage.id === activeId) ?? ACADEMIC_STAGES[3];

  return (
    <section
      id="academics"
      className="bg-[#C2410C] text-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FFEDD5] mb-3">
              Academic Pathways
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-white leading-[1.12]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Nursery to Class XII under one disciplined curriculum
            </h2>
          </div>

          {/* Interactive segmented control for academic stages */}
          <div
            role="tablist"
            aria-label="Academic stages"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#9A3412] rounded-xl"
          >
            {ACADEMIC_STAGES.map((stage) => {
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(stage.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'bg-white text-[#9A3412]'
                      : 'text-[#FFEDD5] hover:text-white hover:bg-[#7C2D12]/60'
                  }`}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active stage editorial panel */}
        <div className="bg-white text-[#1F1712] rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#C2410C] mb-2">
              {activeStage.gradeRange}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1712] leading-snug mb-4"
              style={{ textWrap: 'balance' }}
            >
              {activeStage.heading}
            </h3>
            <p className="text-base leading-relaxed text-[#5C4D42] mb-6">
              {activeStage.summary}
            </p>
            <p className="text-sm text-[#5C4D42] pt-5 border-t border-[#ECE4DC]">
              <span className="font-semibold text-[#1F1712]">Outcome: </span>
              {activeStage.outcomes}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              <p className="text-sm font-semibold text-[#1F1712] mb-4">
                Key Focus Areas
              </p>
              <ul className="divide-y divide-[#ECE4DC] border-t border-b border-[#ECE4DC]">
                {activeStage.focusAreas.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 flex items-start gap-3 text-sm sm:text-[15px] text-[#3E322A]"
                  >
                    <Check
                      className="w-4 h-4 text-[#C2410C] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                Inquire for {activeStage.tabLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
