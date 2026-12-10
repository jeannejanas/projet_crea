import {
  Stethoscope,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Microscope,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

const VALUE_ICONS = [
  Stethoscope,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Microscope,
];

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="qui-sommes-nous"
      className="border-b border-[#D3B9FF]/60 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C]">
              {t.about.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A3B63]">
              {t.about.intro}
            </p>
          </div>

          <div className="mt-12">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3D2A5C]">
              {t.about.valuesTitle}
            </h3>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.about.values.map((val, idx) => {
                const Icon = VALUE_ICONS[idx];
                return (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-[#D3B9FF] bg-[#FAF8FC] p-6 sm:p-7 shadow-[0_8px_24px_-18px_rgba(61,42,92,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F0FF]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] text-[#3D2A5C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-[#3D2A5C]">
                      {val.title}
                    </h4>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A3B63]">
                      {val.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
