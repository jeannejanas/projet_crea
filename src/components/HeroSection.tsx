import { ArrowRight, Activity, Server, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const PRINCIPLE_ICONS = [Activity, Server, ShieldCheck];

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-[#D3B9FF]/60 bg-gradient-to-b from-[#FAF8FC] via-[#FAF8FC] to-[#F5F0FF] py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#D3B9FF]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[-8%] h-[320px] w-[320px] rounded-full bg-[#D3B9FF]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#5E4785] mb-4">
              {t.hero.eyebrow}
            </p>

            <div className="flex items-center gap-4 sm:gap-6">
              <img
                src={`${import.meta.env.BASE_URL}assets/logo_oncorythm_square.png`}
                alt={t.header.logoAlt}
                referrerPolicy="no-referrer"
                className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 object-contain rounded-full shrink-0"
              />
              <h1 className="flex-1 min-w-0 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#3D2A5C] leading-[1.12] text-balance">
                {t.hero.title}
              </h1>
            </div>

            <p className="mt-6 text-lg sm:text-xl text-[#3D2A5C]/90 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#3D2A5C] px-7 py-3.5 min-h-[44px] text-base font-semibold text-white shadow-sm hover:bg-[#2F1F4A] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
              </a>
              <a
                href="#solution"
                className="inline-flex items-center rounded-xl border border-[#D3B9FF] bg-white px-6 py-3.5 min-h-[44px] text-base font-semibold text-[#3D2A5C] hover:bg-[#F5F0FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D3B9FF] bg-white/95 p-6 sm:p-7 shadow-[0_14px_40px_-18px_rgba(61,42,92,0.16)] space-y-5">
              <div className="pb-4 border-b border-[#EDE4FF]">
                <p className="font-display text-base font-bold text-[#3D2A5C]">
                  {t.hero.cardTitle}
                </p>
                <p className="mt-1 text-sm text-[#5E4785]">
                  {t.hero.cardSubtitle}
                </p>
              </div>

              {t.hero.principles.map((item, idx) => {
                const Icon = PRINCIPLE_ICONS[idx];
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D3B9FF] bg-[#F5F0FF] text-[#3D2A5C]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-[#3D2A5C]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#4A3B63]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
