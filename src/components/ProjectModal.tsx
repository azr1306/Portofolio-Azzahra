import React, { useEffect } from 'react';
import { X, ExternalLink, Check, FileText, Download } from 'lucide-react';
import { Language, Project } from '../types/portfolio';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  language: Language;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, language, onClose }) => {
  const labels = PORTFOLIO_CONTENT[language].portfolio;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-900/70 dark:bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-[#101010] border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#101010]/95 backdrop-blur border-b border-slate-100 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff5500] font-bold">
              {labels.modalCaseStudy}
            </span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-xs text-slate-500 dark:text-neutral-400 font-semibold">
              {project.categoryLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 rounded-full transition-colors cursor-pointer"
            aria-label={labels.modalClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-10 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Main Title & Subtitle */}
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight">
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#ff5500] font-semibold">{project.subtitle}</p>
          </div>

          {/* Visual Container: Gallery / Real Photo / PDF Page Preview */}
          {project.gallery && project.gallery.length > 0 ? (
            <div className="space-y-4">
              <div
                className={`grid gap-4 ${
                  project.gallery.length >= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {project.gallery.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm flex flex-col ${
                      project.gallery && project.gallery.length === 3 && idx === 0
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <div className="bg-slate-50 dark:bg-neutral-950 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title}
                        className={`w-full h-auto ${
                          project.gallery && project.gallery.length === 3 && idx === 0
                            ? 'max-h-[420px]'
                            : 'max-h-[340px]'
                        } object-contain bg-white`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-3.5 border-t border-slate-100 dark:border-neutral-800 bg-white dark:bg-[#141414]">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            project.image && (
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 shadow-sm">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-auto max-h-[480px] ${
                      project.visualType === 'umkm-pdf' ||
                      project.visualType === 'design-canva' ||
                      project.visualType === 'competition-cert'
                        ? 'object-contain bg-white'
                        : 'object-cover'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                {project.extraImage && (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-white shadow-sm">
                    <img
                      src={project.extraImage}
                      alt={`${project.title} - Preview 2`}
                      className="w-full h-auto max-h-[480px] object-contain bg-white"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            )
          )}

          {project.pdfUrl && (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {project.pdfFileTitle || 'Dokumen Lampiran (PDF)'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-neutral-300 mt-1">
                    {project.pdfFileDesc || project.pdfLabel}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {language === 'id' ? 'Buka PDF' : 'Open PDF'}
                </a>
                <a
                  href={project.pdfUrl}
                  download={project.pdfDownloadName || 'Lampiran_AzzahraAtika.pdf'}
                  className="px-4 py-2.5 bg-white dark:bg-neutral-900 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  {language === 'id' ? 'Unduh' : 'Download'}
                </a>
              </div>
            </div>
          )}

          {project.visualType === 'design-canva' && project.externalUrl && (
            <div className="rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'id'
                    ? 'Portofolio Desain & Editing Canva'
                    : 'Canva Design & Visual Editing Portfolio'}
                </p>
                <p className="text-xs font-mono text-[#ff5500] mt-1 break-all">
                  {project.externalUrl}
                </p>
              </div>
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#ff5500] hover:bg-[#e04800] text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-2 shrink-0 shadow-sm"
              >
                {project.externalLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#fafbfc] dark:bg-[#171717] border border-slate-200/90 dark:border-neutral-800 rounded-2xl">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <p className="text-xs text-slate-500 dark:text-neutral-400 uppercase tracking-wider font-bold">
                  {metric.label}
                </p>
                <p className="text-2xl font-black text-[#ff5500] mt-1 font-mono">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Overview Paragraph */}
          <p className="text-sm sm:text-base text-slate-700 dark:text-neutral-300 leading-relaxed">
            {project.overview}
          </p>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                {labels.modalProblemTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-neutral-300 leading-relaxed bg-rose-50/60 dark:bg-rose-950/30 p-4 rounded-xl border border-rose-100 dark:border-rose-900/50">
                {project.problem}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                {labels.modalSolutionTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-neutral-300 leading-relaxed bg-emerald-50/60 dark:bg-emerald-950/30 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/50">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {labels.modalFeaturesTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-300 bg-slate-50 dark:bg-[#171717] p-3.5 rounded-xl border border-slate-200/80 dark:border-neutral-800"
                >
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 dark:border-neutral-800">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                {labels.modalRoleTitle}
              </p>
              <ul className="text-xs text-slate-600 dark:text-neutral-400 space-y-1">
                {project.role.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                {labels.modalToolsTitle}
              </p>
              <ul className="text-xs text-slate-600 dark:text-neutral-400 space-y-1">
                {project.tools.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                {labels.modalDeliverablesTitle}
              </p>
              <ul className="text-xs text-slate-600 dark:text-neutral-400 space-y-1">
                {project.deliverables.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-[#ffa800] hover:bg-[#ff9500] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs"
            >
              {labels.modalClose}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
