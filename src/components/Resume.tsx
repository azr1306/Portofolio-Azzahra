import React, { useState } from 'react';
import {
  GraduationCap,
  Download,
  MapPin,
  CheckCircle,
  Eye,
  Loader2,
  Award,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import { downloadCvPdf } from '../utils/generateCvPdf';

interface ResumeProps {
  language: Language;
  onOpenCvModal: () => void;
}

export const Resume: React.FC<ResumeProps> = ({ language, onOpenCvModal }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const r = PORTFOLIO_CONTENT[language].resume;

  const handleDirectDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadCvPdf(language);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="resume"
      className="py-20 sm:py-24 bg-[#f6f8fb] dark:bg-[#050505] border-t border-slate-200/80 dark:border-neutral-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
              {r.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {r.heading}
            </h2>
            <p className="mt-3 text-slate-600 dark:text-neutral-300 text-sm sm:text-base">
              {r.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="px-5 py-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 hover:border-orange-300 text-slate-800 dark:text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <Eye className="w-4 h-4" />
              {r.previewCvBtn}
            </button>

            <button
              type="button"
              onClick={handleDirectDownload}
              disabled={isDownloading}
              className="px-6 py-3 bg-[#ffa800] hover:bg-[#ff9500] active:scale-95 disabled:opacity-60 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {r.downloadPdfBtn}
            </button>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="relative border-l-2 border-slate-200 dark:border-neutral-800 ml-4 md:ml-6 pl-6 md:pl-10 space-y-8">
          {r.education.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Pin Indicator */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#050505] border-4 border-[#ff5500] group-hover:scale-125 transition-transform shadow-xs" />

              {/* Education Card */}
              <div className="bg-white dark:bg-[#0f0f0f] border border-slate-200/90 dark:border-neutral-800 group-hover:border-orange-300 dark:group-hover:border-orange-500/60 rounded-3xl p-6 sm:p-10 transition-all shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono font-bold text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60 px-3 py-1 rounded-full border border-orange-100 dark:border-orange-900">
                    {r.statusPrefix} {item.period}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-neutral-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 mb-2">
                  <div className="p-2.5 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#ff5500] dark:text-orange-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      {item.institution}
                    </h3>
                    <p className="text-sm font-bold text-[#ff5500] dark:text-orange-400">
                      {item.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-neutral-300 leading-relaxed my-4">
                  {item.description}
                </p>

                {/* Focus Points */}
                <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-neutral-500 mb-2">
                    {r.focusLabel}
                  </p>
                  {item.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-300"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Practical & Competition Experience Showcase */}
        <div className="mt-16 sm:mt-20">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              {r.experiencesBadge}
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {r.experiencesTitle}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-neutral-300">
              {r.experiencesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {r.experiences.map((exp, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#0f0f0f] border border-slate-200/90 dark:border-neutral-800 hover:border-orange-300 dark:hover:border-orange-500/60 rounded-3xl overflow-hidden transition-all shadow-sm flex flex-col"
              >
                <div className="relative aspect-video bg-white dark:bg-neutral-900 overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className={`w-full h-full ${
                      exp.isCertificate
                        ? 'object-contain bg-white'
                        : 'object-cover object-center'
                    }`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm border border-slate-200 dark:border-neutral-700 px-3 py-1 rounded-full text-[11px] font-bold text-slate-800 dark:text-neutral-100 shadow-xs">
                    {exp.badge}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono font-bold text-[#ff5500] uppercase tracking-wider mb-1">
                      {exp.period}
                    </p>
                    <h4 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {exp.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500 dark:text-neutral-400 mt-1">
                      {exp.organizer}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-300 leading-relaxed mt-3">
                      {exp.description}
                    </p>
                  </div>

                  {exp.pdfUrl && (
                    <div className="pt-3 border-t border-slate-100 dark:border-neutral-800">
                      <a
                        href={exp.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff5500] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {r.viewPdfCertLabel}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
