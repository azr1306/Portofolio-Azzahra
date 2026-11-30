import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileDown, Sun, Moon, Globe } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language, ThemeMode } from '../types/portfolio';

interface NavbarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCvModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  onOpenCvModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = PORTFOLIO_CONTENT[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.about, href: '#about' },
    { name: t.services, href: '#services' },
    { name: t.portfolio, href: '#portfolio' },
    { name: t.resume, href: '#resume' },
    { name: t.contact, href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 md:px-10 transition-all duration-300 ${
        isScrolled ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-4'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 md:px-8 rounded-2xl flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 border ${
          isScrolled
            ? 'bg-white/60 dark:bg-neutral-950/65 border-white/75 dark:border-white/15 py-2.5 shadow-[0_10px_35px_rgba(15,23,42,0.10)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.65)] ring-1 ring-slate-900/5 dark:ring-white/10'
            : 'bg-white/40 dark:bg-neutral-900/45 border-white/65 dark:border-white/10 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-slate-900/[0.03] dark:ring-white/5'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff9500] to-[#ff5722] text-white flex items-center justify-center font-black text-sm shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform border border-white/40">
            SI
          </div>
          <span className="font-extrabold uppercase tracking-wide text-slate-900 dark:text-white group-hover:text-[#ff6b2b] transition-colors">
            {PERSONAL_INFO.shortName}{' '}
            <span className="text-slate-500 dark:text-neutral-400 font-medium">ATIKA</span>
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-semibold text-slate-700 dark:text-neutral-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-slate-950 dark:hover:text-white transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#ff7a00] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Controls (Language, Theme, Resume CV, Contact CTA) */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          {/* Language Switcher (ID | EN) */}
          <div
            className="flex items-center bg-white/55 dark:bg-white/10 backdrop-blur-md border border-white/75 dark:border-white/15 rounded-full p-0.5 shrink-0 shadow-xs"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('id')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                language === 'id'
                  ? 'bg-white/90 dark:bg-neutral-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-white/90 dark:bg-neutral-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher (Light / Black) */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-white/55 dark:bg-white/10 backdrop-blur-md border border-white/75 dark:border-white/15 text-slate-700 dark:text-amber-400 hover:border-orange-300 dark:hover:border-amber-500/50 transition-all cursor-pointer shrink-0 shadow-xs"
            aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Black Theme'}
            title={theme === 'dark' ? 'Light Theme' : 'Black Theme'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Resume CV Button */}
          <button
            type="button"
            onClick={onOpenCvModal}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-neutral-100 hover:text-[#ff6b2b] dark:hover:text-[#ffa800] bg-white/45 dark:bg-white/10 hover:bg-white/75 dark:hover:bg-white/15 backdrop-blur-md border border-white/70 dark:border-white/15 rounded-full transition-all px-3.5 py-2 cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
          >
            <FileDown className="w-3.5 h-3.5 text-slate-600 dark:text-neutral-300" />
            {t.resumeCv}
          </button>

          {/* Primary Action Button */}
          <a
            href="#contact"
            className="px-4 sm:px-5 py-2 text-xs font-bold text-slate-950 bg-[#ffa800]/90 hover:bg-[#ff9500] backdrop-blur-md border border-amber-200/70 dark:border-amber-300/30 active:scale-95 transition-all rounded-full shadow-md shadow-orange-400/20 hover:shadow-lg flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.contactMe}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls + Hamburger */}
        <div className="flex xl:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onChangeLanguage(language === 'id' ? 'en' : 'id')}
            className="sm:hidden px-2.5 py-1.5 rounded-full bg-white/55 dark:bg-white/10 backdrop-blur-md border border-white/70 dark:border-white/15 text-[11px] font-bold text-slate-700 dark:text-neutral-200 flex items-center gap-1"
            aria-label="Toggle language"
          >
            <Globe className="w-3 h-3" />
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="sm:hidden p-2 rounded-full bg-white/55 dark:bg-white/10 backdrop-blur-md border border-white/70 dark:border-white/15 text-slate-700 dark:text-amber-400"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-700 dark:text-neutral-200 hover:text-[#ff7a00] p-2 rounded-xl bg-white/40 dark:bg-white/10 backdrop-blur-md border border-white/60 dark:border-white/15 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden max-w-7xl mx-auto mt-2 bg-white/75 dark:bg-neutral-950/80 backdrop-blur-2xl backdrop-saturate-150 border border-white/70 dark:border-white/15 rounded-2xl px-6 py-6 shadow-2xl">
          <nav className="flex flex-col gap-3.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-800 dark:text-neutral-100 hover:text-[#ff7a00] transition-colors py-1.5 border-b border-slate-200/50 dark:border-white/10"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCvModal();
                }}
                className="w-full py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-neutral-100 bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/15 border border-white/70 dark:border-white/15 rounded-full transition-all text-center flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <FileDown className="w-4 h-4" />
                {t.resumeCv}
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 text-xs font-bold text-slate-950 bg-[#ffa800]/90 hover:bg-[#ff9500] border border-amber-200/70 rounded-full transition-all text-center flex items-center justify-center gap-1.5 backdrop-blur-md shadow-md shadow-orange-400/20"
              >
                {t.contactMe} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
