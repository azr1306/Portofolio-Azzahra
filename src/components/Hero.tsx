import React from 'react';
import { Sparkles, ArrowRight, Briefcase, Palette, Building2 } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface HeroProps {
  language: Language;
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const h = PORTFOLIO_CONTENT[language].hero;

  const specialtyIcons = [
    <Briefcase className="w-4 h-4" key="0" />,
    <Palette className="w-4 h-4" key="1" />,
    <Building2 className="w-4 h-4" key="2" />,
  ];

  const specialtyColors = [
    'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400',
    'bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400',
    'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400',
  ];

  const kpiColors = ['#ffa800', '#0ea5e9', '#ff5500'];
  const kpiOffsets = [45, 55, 15];

  return (
    <section
      id="home"
      className="pt-24 pb-12 sm:pt-28 sm:pb-16 bg-[#f6f8fb] dark:bg-[#050505] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Main Hero Card Container */}
        <div className="bg-white dark:bg-[#0d0d0d] rounded-[32px] sm:rounded-[44px] border border-slate-200/80 dark:border-neutral-800 shadow-sm p-6 sm:p-10 lg:p-14 relative overflow-hidden transition-colors duration-300">
          {/* Subtle ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/40 dark:bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-100/40 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
            {/* Left Column: Typographic Hierarchy & Specialties */}
            <div className="lg:col-span-7 space-y-6">
              {/* Top Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffa800] text-slate-950 font-black text-[11px] shadow-sm tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  WOW!
                </div>
                <span className="text-xs font-extrabold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">
                  {h.badgeTop}
                </span>
              </div>

              {/* Main Display Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] text-balance">
                {h.greeting} <br />
                <span className="text-[#ff5500] font-black inline-block">
                  {PERSONAL_INFO.name}
                </span>
              </h1>

              {/* Subtitle Bio */}
              <p className="text-slate-600 dark:text-neutral-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal">
                {h.bioBeforeUni}{' '}
                <strong className="text-[#ff5500] font-semibold">
                  {PERSONAL_INFO.university}
                </strong>{' '}
                {h.bioAfterUni}
              </p>

              {/* Focus & Key Competencies Card */}
              <div className="bg-[#fafbfc] dark:bg-[#141414] border border-slate-200/80 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 max-w-xl shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-neutral-100">
                    {h.specialtiesTitle}
                  </span>
                  <span className="text-[10px] font-bold text-amber-900 dark:text-amber-300 bg-amber-100/90 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full">
                    {h.specialtiesCount}
                  </span>
                </div>

                <div className="space-y-2">
                  {h.specialties.map((spec, idx) => (
                    <a
                      key={idx}
                      href={spec.href}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1a1a1a] border border-slate-100 dark:border-neutral-800 hover:border-orange-300 dark:hover:border-orange-500/50 hover:shadow-xs transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${specialtyColors[idx]}`}
                        >
                          {specialtyIcons[idx]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-neutral-100 group-hover:text-[#ff5500] transition-colors">
                            {spec.title}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                            {spec.desc}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 dark:text-neutral-500 group-hover:text-[#ff5500] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Centered Photo with Decorative Shapes & Floating Cards */}
            <div className="lg:col-span-5 flex justify-center items-center relative py-6">
              <div className="absolute w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-[#1652f0] -right-4 top-1/2 -translate-y-1/2 opacity-90 dark:opacity-75 blur-[1px]" />
              <div className="absolute w-64 sm:w-72 h-64 sm:h-72 rounded-full bg-[#ffa800] -right-10 top-1/3 -translate-y-1/3 opacity-80 dark:opacity-70" />

              <svg
                className="absolute -top-4 right-10 w-20 h-20 text-[#a855f7] opacity-80"
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              >
                <path d="M10,40 Q25,20 40,40 T70,40 T100,40" strokeLinecap="round" />
              </svg>

              {/* Main Photo Card Container — Centered Face Framing */}
              <div className="relative z-10 w-full max-w-[290px] sm:max-w-[320px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white dark:border-neutral-800 bg-blue-600 group">
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt="Azzahra Atika - Mahasiswa Sistem Informasi Universitas Komputama"
                  className="w-full h-[400px] sm:h-[430px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-center">
                  <p className="text-white font-bold text-sm tracking-wide">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-amber-300 text-[11px] font-medium">
                    {h.photoCaptionSub}
                  </p>
                </div>
              </div>

              {/* Floating micro-card 1: Top Right */}
              <div className="absolute top-6 right-2 sm:right-0 z-20 bg-white/95 dark:bg-[#171717]/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-neutral-800 p-2.5 px-3 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                  BA
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-white leading-tight">
                    {h.floatingCards.topTitle}
                  </p>
                  <p className="text-[9px] text-slate-500 dark:text-neutral-400">
                    {h.floatingCards.topSub}
                  </p>
                </div>
              </div>

              {/* Floating micro-card 2: Bottom Left */}
              <div className="absolute bottom-10 -left-2 sm:-left-6 z-20 bg-white/95 dark:bg-[#171717]/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-neutral-800 p-2.5 px-3.5 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#ff5500] text-white flex items-center justify-center text-xs font-bold">
                  UI
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-white leading-tight">
                    {h.floatingCards.leftTitle}
                  </p>
                  <p className="text-[9px] text-slate-500 dark:text-neutral-400">
                    {h.floatingCards.leftSub}
                  </p>
                </div>
              </div>

              {/* Floating micro-card 3: Bottom Right */}
              <div className="absolute -bottom-3 right-0 sm:right-4 z-20 bg-white/95 dark:bg-[#171717]/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-neutral-800 p-2.5 px-3.5 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                  ✓
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-white leading-tight">
                    {h.floatingCards.rightTitle}
                  </p>
                  <p className="text-[9px] text-slate-500 dark:text-neutral-400">
                    {h.floatingCards.rightSub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Circular KPI Metric Badges Below Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 px-4 sm:px-8">
          {h.kpis.map((kpi, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-3 p-4">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-slate-200 dark:stroke-neutral-800"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={kpiColors[idx]}
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    strokeDashoffset={kpiOffsets[idx]}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-black text-slate-900 dark:text-white font-mono tracking-tight">
                    {kpi.value}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{kpi.title}</h3>
                <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">{kpi.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
