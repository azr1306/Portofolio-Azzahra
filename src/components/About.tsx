import React from 'react';
import { Target, Layers, Compass, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface AboutProps {
  language: Language;
}

export const About: React.FC<AboutProps> = ({ language }) => {
  const content = PORTFOLIO_CONTENT[language];
  const a = content.about;
  const skills = content.skills;

  const pillarIcons = [
    <Compass className="w-6 h-6" key="0" />,
    <Layers className="w-6 h-6" key="1" />,
    <Target className="w-6 h-6" key="2" />,
  ];

  const pillarIconClasses = [
    'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
    'bg-orange-50 dark:bg-orange-950/60 text-[#ff5500] dark:text-orange-400',
    'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
  ];

  const pillarHoverBorders = [
    'hover:border-blue-400 dark:hover:border-blue-500/60',
    'hover:border-orange-400 dark:hover:border-orange-500/60',
    'hover:border-emerald-400 dark:hover:border-emerald-500/60',
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-white dark:bg-[#080808] border-y border-slate-200/80 dark:border-neutral-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            {a.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {a.heading}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-neutral-300 text-base sm:text-lg leading-relaxed">
            {a.introBeforeUni}{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">
              {PERSONAL_INFO.university}
            </strong>
            , {a.introAfterUni}
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {a.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className={`bg-[#fcfdfd] dark:bg-[#111111] border border-slate-200/80 dark:border-neutral-800 p-8 rounded-3xl ${pillarHoverBorders[idx]} hover:shadow-lg transition-all duration-300 group`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${pillarIconClasses[idx]}`}
              >
                {pillarIcons[idx]}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="bg-[#f8fafc] dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 rounded-3xl p-8 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 pb-4 border-b border-slate-200 dark:border-neutral-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {a.skillsTitle}
            </h3>
            <span className="text-xs text-orange-600 dark:text-orange-400 font-bold tracking-wider uppercase">
              {a.skillsBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Business Analysis & Systems */}
            <div>
              <h4 className="text-sm font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                {a.skillGroups.business}
              </h4>
              <ul className="space-y-3">
                {skills.businessSystem.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: UI/UX & Design */}
            <div>
              <h4 className="text-sm font-bold text-[#ff5500] dark:text-orange-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff5500] dark:bg-orange-400" />
                {a.skillGroups.uiUx}
              </h4>
              <ul className="space-y-3">
                {skills.uiUx.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#ff5500] dark:text-orange-400 shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Tools & Technical Basis */}
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-neutral-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-800 dark:bg-neutral-300" />
                {a.skillGroups.tools}
              </h4>
              <ul className="space-y-3">
                {skills.technicalTools.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-slate-700 dark:text-neutral-400 shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
