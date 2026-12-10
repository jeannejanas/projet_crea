import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ChartCard from './ChartCard';

export default function BenefitsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="benefices"
      className="border-b border-[#D3B9FF]/60 bg-gradient-to-b from-[#F5F0FF]/70 to-[#FAF8FC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.benefits.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
              {t.benefits.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A3B63]">
              {t.benefits.lead}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.benefits.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-2xl border border-[#D3B9FF] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_24px_-18px_rgba(61,42,92,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(61,42,92,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#5E4785]">
                      {t.benefits.cardTag}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#F5F0FF] border border-[#D3B9FF] font-display text-xs font-bold text-[#3D2A5C] tabular-nums">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#3D2A5C]">
                    {pillar.audience}
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#4A3B63]">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="text-[#5E4785] font-semibold shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <ChartCard chartNumber={6} size="portrait" className="mt-6" />
        </Reveal>
      </div>
    </section>
  );
}
