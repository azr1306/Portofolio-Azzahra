import React from 'react';
import { Layout, Briefcase, Users, Layers, ArrowRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface ServicesProps {
  language: Language;
}

const iconMap: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-5 h-5" />,
  Layout: <Layout className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

export const Services: React.FC<ServicesProps> = ({ language }) => {
  const s = PORTFOLIO_CONTENT[language].services;

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-[#f6f8fb] dark:bg-[#050505] relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            {s.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {s.heading}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-neutral-300 text-base sm:text-lg">
            {s.subtitle}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {s.items.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-[#0f0f0f] border border-slate-200/80 dark:border-neutral-800 rounded-3xl p-8 sm:p-10 relative group hover:border-[#ff5500]/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 flex flex-col justify-between"
            >
              <div>
                {/* Top Number & Icon Row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-black font-mono text-slate-300 dark:text-neutral-700 group-hover:text-[#ff5500] transition-colors">
                    {service.number}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#ff5500] dark:text-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {iconMap[service.icon]}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#ff5500] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Detail list */}
                <div className="pt-4 border-t border-slate-100 dark:border-neutral-800">
                  <p className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-neutral-500 mb-3">
                    {s.deliverablesLabel}
                  </p>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-700 dark:text-neutral-300 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500] shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Link to Contact */}
              <div className="mt-8 pt-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5500] hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {s.cta} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
