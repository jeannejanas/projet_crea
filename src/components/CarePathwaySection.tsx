import { Fragment } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

interface CircuitStep {
  title: string;
  description: string;
}

function CircuitDiagram({
  badge,
  context,
  steps,
}: {
  badge: string;
  context: string;
  steps: CircuitStep[];
}) {
  return (
    <div className="rounded-2xl border border-[#D3B9FF] bg-[#FAF8FC] p-6 sm:p-8 shadow-[0_8px_24px_-18px_rgba(61,42,92,0.1)]">
      <div>
        <span className="inline-block rounded-full border border-[#D3B9FF] bg-[#D3B9FF]/40 px-4 py-1.5 text-sm font-bold text-[#3D2A5C]">
          {badge}
        </span>
        <p className="mt-3 text-base text-[#4A3B63] leading-relaxed">
          {context}
        </p>
      </div>

      <div className="mt-6 flex flex-col lg:flex-row items-stretch gap-3 lg:gap-2">
        {steps.map((step, index) => (
          <Fragment key={step.title + index}>
            <div className="flex-1 min-w-0 rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] p-4 flex flex-col justify-start transition-colors hover:bg-[#EFE6FF]">
              <p className="font-display text-sm font-bold text-[#3D2A5C] leading-snug">
                {step.title}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#3A2D50]">
                {step.description}
              </p>
            </div>

            {index < steps.length - 1 && (
              <div
                className="flex items-center justify-center shrink-0 py-0.5 lg:py-0 lg:px-0.5 text-[#3D2A5C]"
                aria-hidden="true"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D3B9FF]/45 lg:hidden">
                  <ArrowDown className="h-4 w-4" />
                </span>
                <span className="hidden lg:flex h-7 w-7 items-center justify-center rounded-full bg-[#D3B9FF]/45">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default function CarePathwaySection() {
  const { t } = useLanguage();

  return (
    <section
      id="parcours"
      className="border-b border-[#D3B9FF]/60 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.pathway.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
              {t.pathway.title}
            </h2>
          </div>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-10 right-10 h-0.5 bg-[#D3B9FF]"
            />
            <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {t.pathway.fiveSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-2xl border border-[#D3B9FF]/80 bg-[#FAF8FC] p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3B9FF] hover:bg-white"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D3B9FF] font-display text-xs font-bold text-[#3D2A5C] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-semibold text-[#3D2A5C] leading-snug">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A3B63]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-14 space-y-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3D2A5C]">
                {t.pathway.circuitsTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4A3B63]">
                {t.pathway.circuitsSubtitle}
              </p>
            </div>

            <CircuitDiagram
              badge={t.pathway.habitual.badge}
              context={t.pathway.habitual.context}
              steps={t.pathway.habitual.steps}
            />

            <CircuitDiagram
              badge={t.pathway.alert.badge}
              context={t.pathway.alert.context}
              steps={t.pathway.alert.steps}
            />

            <div className="rounded-2xl border border-[#D3B9FF] bg-[#F5F0FF] p-5 sm:p-6 space-y-2">
              <p className="text-sm sm:text-base leading-relaxed text-[#3D2A5C]">
                <strong className="font-semibold">
                  {t.pathway.precisionLabel}
                </strong>{' '}
                {t.pathway.precisionText}
              </p>
              <p className="text-sm text-[#4A3B63]">
                <strong className="font-semibold text-[#3D2A5C]">
                  {t.pathway.noteLabel}
                </strong>{' '}
                {t.pathway.noteText}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
