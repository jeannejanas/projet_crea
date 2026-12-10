import { useState } from 'react';
import {
  Activity,
  BrainCircuit,
  Server,
  ShieldCheck,
  Thermometer,
  Droplet,
  FlaskConical,
  Microscope,
  Scale,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ChartCard from './ChartCard';

const MEASURE_ICONS = [
  Thermometer,
  Droplet,
  Activity,
  FlaskConical,
  Microscope,
];

export default function SolutionSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="solution"
      className="border-b border-[#D3B9FF]/60 bg-gradient-to-b from-[#F5F0FF]/80 to-[#FAF8FC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.solution.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
              {t.solution.title}
            </h2>
          </div>

          {/* Bloc 1 : Le patch + Photo du dispositif + Graphique 9 */}
          <div className="mt-10 rounded-2xl border border-[#D3B9FF] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_-18px_rgba(61,42,92,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 lg:gap-x-8 lg:gap-y-6 items-start">
              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
                {!imageError ? (
                  <div className="overflow-hidden rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] p-2">
                    <img
                      src="/assets/aistudio/Photo_dispositif_160d56f9.png"
                      alt={t.solution.patch.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-auto block rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] p-10 text-center">
                    <Activity className="h-8 w-8 text-[#3D2A5C]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-medium text-[#3D2A5C]">
                      {t.solution.patch.imageAlt}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:row-span-2">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#F5F0FF] border border-[#D3B9FF] px-3 py-1.5 text-xs font-semibold text-[#3D2A5C]">
                  <Activity className="h-3.5 w-3.5 text-[#3D2A5C]" aria-hidden="true" />
                  <span>{t.solution.patch.badge}</span>
                </div>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#3D2A5C]">
                  {t.solution.patch.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4A3B63]">
                  {t.solution.patch.bodyBefore}
                  <strong className="font-semibold text-[#3D2A5C]">
                    {t.solution.patch.motto}
                  </strong>
                  {t.solution.patch.bodyAfter}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EDE4FF]">
                  <p className="text-sm font-semibold text-[#3D2A5C]">
                    {t.solution.patch.measuresLabel}
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {t.solution.patch.measures.map((label, idx) => {
                      const Icon = MEASURE_ICONS[idx];
                      return (
                        <div
                          key={label}
                          className="flex items-center gap-2.5 rounded-xl border border-[#D3B9FF]/80 bg-[#F5F0FF] px-3.5 py-2.5 text-sm font-medium text-[#3D2A5C] sm:last:col-span-2"
                        >
                          <Icon
                            className="h-4 w-4 text-[#5E4785] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5E4785]">
                    {t.solution.patch.measuresNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2 w-full">
                <ChartCard chartNumber={9} />
              </div>
            </div>
          </div>

          {/* Blocs 2 et 3 (L'IA et L'interface clinique) + Graphique 8 côte à côte sur ordinateur */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex-1 rounded-2xl border border-[#D3B9FF]/85 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-18px_rgba(61,42,92,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3B9FF]">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#F5F0FF] border border-[#D3B9FF] px-3 py-1.5 text-xs font-semibold text-[#3D2A5C]">
                  <BrainCircuit className="h-3.5 w-3.5 text-[#3D2A5C]" aria-hidden="true" />
                  <span>{t.solution.ai.badge}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#3D2A5C]">
                  {t.solution.ai.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#4A3B63]">
                  {t.solution.ai.body}
                </p>
              </div>

              <div className="flex-1 rounded-2xl border border-[#D3B9FF]/85 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-18px_rgba(61,42,92,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3B9FF]">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#F5F0FF] border border-[#D3B9FF] px-3 py-1.5 text-xs font-semibold text-[#3D2A5C]">
                  <Server className="h-3.5 w-3.5 text-[#3D2A5C]" aria-hidden="true" />
                  <span>{t.solution.interfaceBlock.badge}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#3D2A5C]">
                  {t.solution.interfaceBlock.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#4A3B63]">
                  {t.solution.interfaceBlock.body}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 w-full">
              <ChartCard chartNumber={8} />
            </div>
          </div>

          {/* Message clé bien visible */}
          <div className="mt-6 rounded-2xl border border-[#D3B9FF] bg-[#3D2A5C] px-6 py-6 sm:px-8 sm:py-7 text-white shadow-[0_14px_34px_-16px_rgba(61,42,92,0.45)]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 border border-white/30">
                <ShieldCheck className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-balance">
                {t.solution.keyMessage}
              </p>
            </div>
          </div>

          {/* Ligne Cadre prévu */}
          <div className="mt-5 rounded-2xl border border-[#D3B9FF] bg-[#F5F0FF] px-6 py-5 sm:px-8">
            <div className="flex items-start gap-3">
              <Scale
                className="h-5 w-5 text-[#3D2A5C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm sm:text-base leading-relaxed text-[#3D2A5C]">
                <strong className="font-semibold">
                  {t.solution.regulatoryLabel}
                </strong>{' '}
                {t.solution.regulatoryBody}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
