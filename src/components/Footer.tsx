import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_EMAIL } from '../config/contact';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#FAF8FC] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D3B9FF]/70">
          <div className="flex items-center gap-3">
            <img
              src="/projet_crea/assets/logo_oncorythm_square.png"
              alt={t.header.logoAlt}
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain rounded-full shrink-0"
            />
            <span className="font-display text-lg font-bold tracking-tight text-[#3D2A5C] whitespace-nowrap">
              ONCORYTHM
            </span>
          </div>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-sm font-semibold text-[#3D2A5C] hover:underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#4A3B63]">
          <p className="font-medium text-[#3D2A5C]">{t.footer.copyright}</p>
          <p className="text-xs sm:text-sm text-[#4A3B63]">
            {t.footer.formNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
