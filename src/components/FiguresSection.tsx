import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ChartCard from './ChartCard';

const MAX_RATE_VALUE = 354.9;

export default function FiguresSection() {
  const { t } = useLanguage();

  return (
    <section
      id="chiffres"
      className="border-b border-[#D3B9FF]/60 bg-[#FAF8FC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.figures.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
              {t.figures.title}
            </h2>
          </div>

          {/* 3 grands chiffres conservés tels quels */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.figures.bigNumbers.map((item) => (
              <div
                key={item.value}
                className="rounded-2xl border border-[#D3B9FF] bg-[#F5F0FF] p-6 sm:p-7 shadow-[0_8px_24px_-16px_rgba(61,42,92,0.12)]"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#3D2A5C] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-sm sm:text-base text-[#3D2A5C]/85">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Graphiques France (1 et 3) côte à côte en 2 colonnes égales sur ordinateur */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <ChartCard chartNumber={1} />
            <ChartCard chartNumber={3} />
          </div>

          {/* Comparaison hommes/femmes + source INCa */}
          <div className="mt-6 rounded-2xl border border-[#D3B9FF] bg-white p-6 sm:p-8 shadow-[0_10px_28px_-18px_rgba(61,42,92,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
              <div className="lg:col-span-8">
                <h3 className="font-display text-lg font-semibold text-[#3D2A5C]">
                  {t.figures.comparisonTitle}
                </h3>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {t.figures.incidenceRates.map((rate) => {
                    const widthPct = (rate.value / MAX_RATE_VALUE) * 100;
                    return (
                      <div
                        key={rate.group}
                        className="rounded-xl p-2 -mx-2 transition-colors hover:bg-[#F5F0FF]"
                      >
                        <div className="flex items-baseline justify-between gap-4 text-sm">
                          <span className="font-semibold text-[#3D2A5C]">
                            {rate.group}
                          </span>
                          <span className="font-display text-base font-bold text-[#3D2A5C] tabular-nums">
                            {rate.formatted}{' '}
                            <span className="text-xs font-normal text-[#5E4785]">
                              {t.figures.perUnit}
                            </span>
                          </span>
                        </div>
                        <div className="mt-2 h-4 w-full rounded-md bg-[#F2EBFF] overflow-hidden">
                          <div
                            className="h-full rounded-md bg-[#D3B9FF] border border-[#3D2A5C]/25"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D3B9FF]/70 lg:pl-6 text-xs leading-relaxed text-[#4A3B63] space-y-1">
                <p>{t.figures.prostateNote}</p>
                <p className="font-semibold text-[#3D2A5C]">
                  {t.figures.sourceText}
                </p>
              </div>
            </div>
          </div>

          {/* Sous-blocs : En Europe (Graphique 2) et Un marché potentiel (Graphique 4) */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="flex flex-col gap-4 h-full">
              <h3 className="font-display text-xl font-bold text-[#3D2A5C]">
                {t.figures.europeTitle}
              </h3>
              <ChartCard chartNumber={2} className="flex-1" />
            </div>

            <div className="flex flex-col gap-4 h-full">
              <h3 className="font-display text-xl font-bold text-[#3D2A5C]">
                {t.figures.marketTitle}
              </h3>
              <ChartCard chartNumber={4} className="flex-1" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
