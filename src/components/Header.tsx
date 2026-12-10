import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuOpen &&
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header
      ref={menuContainerRef}
      className="sticky top-0 z-50 bg-[#FAF8FC]/92 backdrop-blur-md border-b border-[#D3B9FF]/70"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        {/* Zone 1 : Logo à gauche + texte ONCORYTHM alignés verticalement au centre */}
        <a
          href="#accueil"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D2A5C] rounded-md"
        >
          <img
            src="/projet_crea/assets/logo_oncorythm_square.png"
            alt={t.header.logoAlt}
            referrerPolicy="no-referrer"
            className="h-14 md:h-16 w-auto object-contain rounded-full shrink-0"
          />
          <span className="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#3D2A5C] whitespace-nowrap shrink-0">
            ONCORYTHM
          </span>
        </a>

        {/* Zone 2 : Navigation principale sur ordinateur */}
        <nav
          aria-label={t.header.navAriaPrimary}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A3B63]"
        >
          {t.header.primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#3D2A5C] underline-offset-8 decoration-[#D3B9FF] decoration-2 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D2A5C] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3 : Sélecteur FR | EN juste avant le bouton Menu à droite */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.header.langAriaLabel}
            className="inline-flex items-center rounded-lg border border-[#D3B9FF] bg-white p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`rounded-md px-2 sm:px-2.5 py-1.5 min-h-[34px] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3D2A5C] ${
                lang === 'fr'
                  ? 'bg-[#3D2A5C] text-white'
                  : 'text-[#4A3B63] hover:text-[#3D2A5C] hover:bg-[#F5F0FF]'
              }`}
            >
              FR
            </button>
            <span
              aria-hidden="true"
              className="px-0.5 text-xs text-[#B69AE8] select-none"
            >
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2 sm:px-2.5 py-1.5 min-h-[34px] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3D2A5C] ${
                lang === 'en'
                  ? 'bg-[#3D2A5C] text-white'
                  : 'text-[#4A3B63] hover:text-[#3D2A5C] hover:bg-[#F5F0FF]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="oncorythm-menu-drawer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[#D3B9FF] bg-[#F5F0FF] px-3 sm:px-4 py-2 min-h-[40px] text-sm font-semibold text-[#3D2A5C] hover:bg-[#D3B9FF]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-[#3D2A5C]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-[#3D2A5C]" aria-hidden="true" />
            )}
            <span>{t.header.menuLabel}</span>
          </button>
        </div>
      </div>

      {/* Menu déroulant complet */}
      {menuOpen && (
        <div
          id="oncorythm-menu-drawer"
          className="border-t border-[#D3B9FF]/70 bg-white shadow-[0_14px_34px_-18px_rgba(61,42,92,0.22)]"
        >
          <nav
            aria-label={t.header.navAriaFull}
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
          >
            {t.header.fullMenuNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center rounded-lg px-3.5 py-2.5 min-h-[44px] text-sm font-medium text-[#3D2A5C] hover:bg-[#F5F0FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
