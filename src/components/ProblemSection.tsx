import { CalendarClock, FlaskConical, Bus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ChartCard from './ChartCard';

const CONSTRAINT_ICONS = [CalendarClock, FlaskConical, Bus];

export default function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section
      id="probleme"
      className="border-b border-[#D3B9FF]/60 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 lg:gap-x-10 lg:gap-y-6 items-start">
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <p className="text-sm font-semibold text-[#5E4785]">
                {t.problem.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
                {t.problem.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3B63]">
                {t.problem.lead}
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 space-y-6">
              <div className="rounded-2xl border border-[#D3B9FF]/80 bg-[#FAF8FC] p-6 sm:p-8 shadow-[0_8px_24px_-18px_rgba(61,42,92,0.1)]">
                <h3 className="font-display text-lg font-semibold text-[#3D2A5C]">
                  {t.problem.cardTitle}
                </h3>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {t.problem.constraints.map((item, idx) => {
                    const Icon = CONSTRAINT_ICONS[idx];
                    return (
                      <div
                        key={item.number}
                        className="rounded-xl border border-[#D3B9FF]/70 bg-white p-4 space-y-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3B9FF]"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F0FF] border border-[#D3B9FF] text-[#3D2A5C]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="font-display text-xs font-bold text-[#6B5393] tabular-nums">
                            {item.number}
                          </span>
                        </div>
                        <p className="font-display text-sm font-semibold text-[#3D2A5C]">
                          {item.title}
                        </p>
                        <p className="text-sm leading-relaxed text-[#4A3B63]">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[#D3B9FF] bg-[#F5F0FF] p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#3D2A5C]">
                  {t.problem.highlightTitle}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#3D2A5C]">
                  {t.problem.highlightBody}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 w-full">
              <ChartCard chartNumber={7} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
