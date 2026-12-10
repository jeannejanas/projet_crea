import { useEffect, useState } from 'react';
import { BarChart3, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

export type ChartNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type ChartCardSize = 'default' | 'compact' | 'portrait';
export type ChartCardVariant = 'default' | 'grid-card';

interface ChartCardProps {
  chartNumber: ChartNumber;
  size?: ChartCardSize;
  variant?: ChartCardVariant;
  className?: string;
}

export default function ChartCard({
  chartNumber,
  size = 'default',
  variant = 'default',
  className = '',
}: ChartCardProps) {
  const { lang, t } = useLanguage();
  const chart = t.charts.items[chartNumber];

  const baseUrl = import.meta.env.BASE_URL;
  const frSrc = `${baseUrl}graphiques/graphique-${chartNumber}.png`;
  const enSrc = `${baseUrl}graphiques/graphique-${chartNumber}-en.jpeg`;

  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const preferredSrc = lang === 'en' && !failedSrcs[enSrc] ? enSrc : frSrc;
  const hasError = Boolean(failedSrcs[preferredSrc]);
  const activeSrc = preferredSrc;

  const handleImageError = () => {
    setFailedSrcs((prev) =>
      prev[activeSrc] ? prev : { ...prev, [activeSrc]: true },
    );
  };

  const isGridCard = variant === 'grid-card';

  const sizeWrapperClass = isGridCard
    ? 'h-full w-full'
    : size === 'portrait'
      ? 'w-full lg:max-w-md lg:mx-auto'
      : size === 'compact'
        ? 'w-full lg:max-w-xl lg:mx-auto'
        : className.includes('flex-1')
          ? 'w-full'
          : 'h-full w-full';

  const imgSizeClass = isGridCard
    ? 'max-h-36 w-auto max-w-full h-auto mx-auto block object-contain rounded-lg transition-transform duration-200 group-hover:scale-[1.02]'
    : size === 'portrait'
      ? 'w-auto max-w-full h-auto mx-auto block rounded-xl transition-transform duration-200 group-hover:scale-[1.01]'
      : 'w-full max-w-full h-auto mx-auto block rounded-xl transition-transform duration-200 group-hover:scale-[1.01]';

  const hasCaption = chart.caption.trim() !== '';

  return (
    <>
      <Reveal className={`${sizeWrapperClass} ${className}`.trim()}>
        <figure
          className={
            isGridCard
              ? 'h-full rounded-2xl border border-[#D3B9FF] bg-white p-6 flex flex-col justify-start shadow-[0_8px_24px_-18px_rgba(61,42,92,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(61,42,92,0.18)]'
              : 'h-full flex flex-col rounded-2xl border border-[#D3B9FF] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(61,42,92,0.12)]'
          }
        >
          {isGridCard && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] text-[#3D2A5C] shrink-0">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </div>
          )}

          <h3
            className={
              isGridCard
                ? 'mt-3.5 font-display text-lg sm:text-xl font-bold text-[#3D2A5C]'
                : 'font-display text-base sm:text-lg font-semibold text-[#3D2A5C]'
            }
          >
            {chart.title}
          </h3>

          {!hasError ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`${t.charts.enlargeAria} : ${chart.title}`}
              className={`group relative flex-1 flex items-center justify-center w-full overflow-hidden rounded-xl border border-[#EDE4FF] bg-[#FAF8FC] p-2 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C] ${
                isGridCard ? 'mt-3' : 'mt-4'
              }`}
            >
              <img
                src={activeSrc}
                alt={chart.title}
                loading="lazy"
                onError={handleImageError}
                className={imgSizeClass}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D3B9FF] bg-white/90 text-[#3D2A5C] opacity-80 transition-opacity group-hover:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>
          ) : (
            <div className="mt-4 flex-1 flex flex-col items-center justify-center rounded-xl border border-[#D3B9FF] bg-[#F5F0FF] px-6 py-10 text-center">
              <p className="font-display text-sm font-semibold text-[#3D2A5C]">
                {chart.title}
              </p>
              <p className="mt-1.5 text-sm text-[#4A3B63]">
                {t.charts.unavailable}
              </p>
            </div>
          )}

          {hasCaption && (
            <figcaption
              className={
                isGridCard
                  ? 'mt-3 text-xs leading-relaxed text-[#5E4785]'
                  : 'mt-4 text-xs sm:text-sm leading-relaxed text-[#5E4785]'
              }
            >
              {chart.caption}
            </figcaption>
          )}
        </figure>
      </Reveal>

      {lightboxOpen && !hasError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={chart.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1E1430]/80 backdrop-blur-xs p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#D3B9FF] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#EDE4FF]">
              <p className="font-display text-base sm:text-lg font-semibold text-[#3D2A5C]">
                {chart.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t.charts.closeAria}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D3B9FF] bg-[#F5F0FF] text-[#3D2A5C] hover:bg-[#D3B9FF]/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex justify-center bg-[#FAF8FC] rounded-xl p-2">
              <img
                src={activeSrc}
                alt={chart.title}
                className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-lg"
              />
            </div>

            {hasCaption && (
              <p className="mt-3 text-xs sm:text-sm text-[#5E4785]">
                {chart.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
