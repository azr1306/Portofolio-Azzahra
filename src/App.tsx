/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { Language, ThemeMode } from './types/portfolio';

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return saved === 'en' ? 'en' : 'id';
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  // Sync language attribute
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('portfolio_lang', language);
  }, [language]);

  // Global read-only lock protection (prevents text selection, copying, editing, and context menu outside form inputs)
  useEffect(() => {
    const isFormElement = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select';
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (!isFormElement(e.target)) {
        e.preventDefault();
      }
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isFormElement(e.target)) {
        e.preventDefault();
      }
    };

    const handleSelectStart = (e: Event) => {
      if (!isFormElement(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFormElement(e.target)) return;
      if (
        (e.ctrlKey || e.metaKey) &&
        ['c', 'x', 'a', 'u', 's'].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
      }
    };

    // Enforce non-editable state on document root
    document.body.setAttribute('contenteditable', 'false');

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] dark:bg-[#050505] text-slate-800 dark:text-slate-100 flex flex-col font-sans select-none transition-colors duration-300">
      {/* Top Navbar */}
      <Navbar
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCvModal={() => setIsCvOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero language={language} onOpenCvModal={() => setIsCvOpen(true)} />
        <About language={language} />
        <Services language={language} />
        <Portfolio language={language} />
        <Resume language={language} onOpenCvModal={() => setIsCvOpen(true)} />
        <Contact language={language} />
      </main>

      {/* Footer */}
      <Footer language={language} />

      {/* Curriculum Vitae Modal with PDF Download */}
      <CvModal
        isOpen={isCvOpen}
        language={language}
        onClose={() => setIsCvOpen(false)}
      />
    </div>
  );
}
