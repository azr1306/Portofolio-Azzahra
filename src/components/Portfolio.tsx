import React, { useState } from 'react';
import { ArrowUpRight, Eye, FileText, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language, Project, ProjectFilterKey } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

interface PortfolioProps {
  language: Language;
}

const ProjectThumbnail: React.FC<{ project: Project; language: Language }> = ({
  project,
}) => {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    const isCertOrPdf =
      project.visualType === 'umkm-pdf' || project.visualType === 'competition-cert';
    return (
      <img
        src={project.image}
        alt={project.title}
        onError={() => setImgError(true)}
        className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
          project.visualType === 'competition-cert'
            ? 'object-contain bg-white'
            : isCertOrPdf
              ? 'object-cover object-top bg-white'
              : 'object-cover object-center'
        }`}
        referrerPolicy="no-referrer"
        loading="lazy"
      />
    );
  }

  return (
    <div className="w-full h-full bg-slate-200 dark:bg-neutral-800 flex flex-col items-center justify-center p-6 text-center">
      <FileText className="w-8 h-8 text-slate-500 dark:text-neutral-400 mb-2" />
      <p className="text-xs font-bold text-slate-700 dark:text-neutral-200 line-clamp-2">
        {project.title}
      </p>
    </div>
  );
};

export const Portfolio: React.FC<PortfolioProps> = ({ language }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const p = PORTFOLIO_CONTENT[language].portfolio;

  const filteredProjects =
    activeFilter === 'all'
      ? p.items
      : p.items.filter((item) => item.categoryKey === activeFilter);

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 bg-white dark:bg-[#080808] border-t border-slate-200/80 dark:border-neutral-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header & Filter Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
              {p.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {p.heading}
            </h2>
            <p className="mt-3 text-slate-600 dark:text-neutral-300 text-sm sm:text-base">
              {p.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 rounded-2xl">
            {p.filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === filter.key
                    ? 'bg-[#ff5500] text-white shadow-sm'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-neutral-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Experience & Projects Grid */}
        <div
          className={`grid gap-8 ${
            filteredProjects.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : filteredProjects.length === 2 || filteredProjects.length === 4
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 hover:border-orange-300 dark:hover:border-orange-500/60 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer flex flex-col group"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-neutral-900">
                <ProjectThumbnail project={project} language={language} />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs z-20">
                  <Eye className="w-4 h-4 text-[#ffa800]" />
                  <span>{p.openDetail}</span>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3 z-20 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm border border-slate-200 dark:border-neutral-700 px-3 py-1 rounded-full text-[11px] font-bold text-slate-800 dark:text-neutral-100 shadow-xs">
                  {project.categoryLabel}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#ff5500] transition-colors leading-snug line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                    {project.overview}
                  </p>
                </div>

                {/* Quick Direct Links (PDF / Canva) */}
                {(project.pdfUrl || project.externalUrl) && (
                  <div className="mt-4 flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.pdfUrl && (
                      <a
                        href={project.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        {project.pdfShortLabel || 'PDF'}
                      </a>
                    )}
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/50 text-[#ff5500] dark:text-orange-300 border border-orange-200 dark:border-orange-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-900/60 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Canva Design
                      </a>
                    )}
                  </div>
                )}

                {/* Bottom Metadata & Button */}
                <div className="pt-5 mt-5 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 dark:text-neutral-400 font-mono font-medium">
                    {project.metrics[0]
                      ? `${project.metrics[0].label}: ${project.metrics[0].value}`
                      : project.period}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#ff5500] group-hover:translate-x-1 transition-transform">
                    {p.learnMore} <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Inspector */}
        <ProjectModal
          project={selectedProject}
          language={language}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
