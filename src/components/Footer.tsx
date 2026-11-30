import React from 'react';
import { Github, Mail, ArrowUp, Lock } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const tNav = PORTFOLIO_CONTENT[language].nav;
  const f = PORTFOLIO_CONTENT[language].footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#050505] border-t border-slate-200 dark:border-neutral-900 py-12 text-slate-600 dark:text-neutral-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Title */}
        <div className="text-center md:text-left flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff9500] to-[#ff5722] text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
            SI
          </div>
          <div>
            <a href="#home" className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              {PERSONAL_INFO.shortName} <span className="text-[#ff5500]">Atika</span>
            </a>
            <p className="text-xs text-slate-500 dark:text-neutral-400">{f.subtitle}</p>
          </div>
        </div>

        {/* Center: Clean Nav links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-neutral-400">
          <a href="#home" className="hover:text-[#ff5500] transition-colors">
            {tNav.home}
          </a>
          <a href="#about" className="hover:text-[#ff5500] transition-colors">
            {tNav.about}
          </a>
          <a href="#services" className="hover:text-[#ff5500] transition-colors">
            {tNav.services}
          </a>
          <a href="#portfolio" className="hover:text-[#ff5500] transition-colors">
            {tNav.portfolio}
          </a>
          <a href="#resume" className="hover:text-[#ff5500] transition-colors">
            {tNav.resume}
          </a>
          <a href="#contact" className="hover:text-[#ff5500] transition-colors">
            {tNav.contact}
          </a>
        </div>

        {/* Right: Social & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
            aria-label="GitHub @azr1306"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2.5 text-slate-600 dark:text-neutral-300 hover:text-[#ff5500] hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
            aria-label={`Email ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 bg-slate-100 dark:bg-neutral-900 hover:bg-[#ffa800] hover:text-slate-950 text-slate-600 dark:text-neutral-300 rounded-xl transition-colors cursor-pointer ml-1"
            aria-label={f.backToTop}
            title={f.backToTop}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-8 pt-6 border-t border-slate-100 dark:border-neutral-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 dark:text-neutral-500 gap-2">
        <p>
          © {new Date().getFullYear()} {f.rights}
        </p>
        <p className="flex items-center gap-1.5">
          <Lock className="w-3 h-3" />
          <span>{f.vercelNote}</span>
        </p>
      </div>
    </footer>
  );
};
