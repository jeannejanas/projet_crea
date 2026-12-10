import { Dna, Target, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ChartCard from './ChartCard';

const CARD_ICONS = [Dna, Target, Clock];

export default function IndicationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="indication"
      className="border-b border-[#D3B9FF]/60 bg-gradient-to-b from-[#FAF8FC] to-[#F5F0FF]/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.indication.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
              {t.indication.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A3B63]">
              {t.indication.intro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {t.indication.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx];
              return (
                <div
                  key={card.title}
                  className="h-full rounded-2xl border border-[#D3B9FF] bg-white p-6 flex flex-col justify-start shadow-[0_8px_24px_-18px_rgba(61,42,92,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(61,42,92,0.18)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] text-[#3D2A5C] shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 font-display text-lg sm:text-xl font-bold text-[#3D2A5C]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A3B63]">
                    {card.body}
                  </p>
                </div>
              );
            })}

            <ChartCard chartNumber={5} variant="grid-card" />
          </div>

          <p className="mt-6 rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] px-5 py-4 text-sm sm:text-base font-medium text-[#3D2A5C]">
            {t.indication.precision}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
