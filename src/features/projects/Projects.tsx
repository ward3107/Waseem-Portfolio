import React, { useState, useEffect } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';
import Dimensional3DWord, { fontForLanguage } from '@/shared/three/Dimensional3DWord';
import { useProjects } from '@/features/projects/useProjects';
import { safeHref } from '@/lib/safe';
import type { Project } from '@/types';

// 'All' plus whatever categories the projects data actually uses. Deriving the
// list from the data (rather than a fixed Web/AI/Mobile set) means a category
// with no projects — e.g. Mobile today — never shows a tab that leads to an
// empty grid.
type FilterKey = string;

type ProjectCardProps = {
  project: Project;
  prefersReducedMotion: boolean;
  t: (key: string) => string;
  onSelect: () => void;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  prefersReducedMotion,
  t,
  onSelect,
}) => (
  <motion.button
    type="button"
    initial={prefersReducedMotion ? false : { opacity: 0.72, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    onClick={onSelect}
    className="group flex h-[28rem] w-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white text-start shadow-xl transition-shadow hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900"
    aria-label={`${project.title}. ${t('projects_hint')}`}
  >
    <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-200 dark:bg-slate-800">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        width="600"
        height="400"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src.indexOf('data:') !== 0) {
            img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><rect width='600' height='400' fill='%23483AA0'/><text x='50%25' y='50%25' fill='white' font-family='sans-serif' font-size='32' text-anchor='middle' dominant-baseline='middle'>Project preview</text></svg>";
          }
        }}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute bottom-4 start-4 rounded-full border border-white/30 bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
        {project.category}
      </span>
    </div>

    <div className="flex min-h-0 flex-1 flex-col p-6">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {project.description}
      </p>
      <span className="mt-auto flex items-center pt-5 text-sm font-bold text-brand-blue">
        {t('projects_details')} <ExternalLink size={14} className="ms-1" />
      </span>
    </div>
  </motion.button>
);

type ProjectDetailsModalProps = {
  project: Project;
  dir: string;
  t: (key: string) => string;
  onClose: () => void;
};

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, dir, t, onClose }) => {
  const images = Array.from(new Set([project.image, ...(project.screenshots ?? [])].filter(Boolean)));
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);

  const moveImage = (step: number) => {
    setActiveImage((current) => (current + step + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        dir={dir}
        className="relative grid max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-slate-900 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="relative min-h-[260px] bg-slate-100 dark:bg-slate-800 sm:min-h-[420px]">
          <img
            src={images[activeImage]}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label={t('projects_previous_image')}
                onClick={() => moveImage(-1)}
                className="absolute start-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/75 px-4 py-3 text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >‹</button>
              <button
                type="button"
                aria-label={t('projects_next_image')}
                onClick={() => moveImage(1)}
                className="absolute end-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/75 px-4 py-3 text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >›</button>
              <span aria-live="polite" className="absolute bottom-4 start-4 rounded-full bg-slate-950/75 px-3 py-1 text-xs text-white">
                {activeImage + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col p-7 sm:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <span className="rounded-full bg-brand-purple/10 px-3 py-1.5 text-xs font-bold text-brand-purple">
              {project.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple dark:text-slate-300 dark:hover:bg-slate-800"
            >{t('projects_close')}</button>
          </div>

          <h2 id="project-dialog-title" className="text-3xl font-black leading-tight text-slate-950 dark:text-white sm:text-4xl">
            {project.title}
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tech.map((label) => (
              <span key={label} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {label}
              </span>
            ))}
          </div>

          {images.length > 1 && (
            <div className="mt-7 flex gap-3 overflow-x-auto pb-1" aria-label={t('projects_gallery')}>
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`${t('projects_gallery')} ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple ${activeImage === index ? 'border-brand-purple' : 'border-transparent'}`}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-auto flex flex-wrap gap-3 pt-9">
            {safeHref(project.link) && (
              <a
                href={safeHref(project.link)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-purple px-5 py-3 font-bold text-white shadow-lg shadow-brand-purple/20 transition-transform hover:-translate-y-0.5"
              >
                <ExternalLink size={16} /> {t('projects_demo')}
              </a>
            )}
            {safeHref(project.github) && (
              <a
                href={safeHref(project.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-3 font-bold text-slate-900 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                <Github size={16} /> {t('projects_code')}
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const Projects: React.FC = () => {
  const { t, dir, language } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();

  // Reset flipped card whenever the filter changes so users don't see a flipped
  // card after switching categories.
  useEffect(() => setFlippedId(null), [filter]);

  const { projects: localizedProjects } = useProjects();

  const filteredProjects = filter === 'All'
    ? localizedProjects
    : localizedProjects.filter(p => p.category === filter);

  // Only offer 'All' plus categories that actually have a project, preserving
  // the order they first appear in the data. Label from the matching
  // projects_filter_* key, falling back to the raw category name if a new
  // category has no translation yet.
  const presentCategories = Array.from(new Set(localizedProjects.map((p) => p.category)));
  const labelForCategory = (cat: string): string => {
    const key = `projects_filter_${cat.toLowerCase()}`;
    const label = t(key);
    return label === key ? cat : label;
  };
  const filters: { key: FilterKey; label: string }[] = [
    { key: 'All', label: t('projects_filter_all') },
    ...presentCategories.map((cat) => ({ key: cat, label: labelForCategory(cat) })),
  ];

  return (
    <section id="projects" dir={dir} className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      {/* Background decoration — blur radius reduced from 100 px to blur-3xl. */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row justify-between items-end rtl:items-start mb-16 gap-6">

          {/* Modernized Header with Drop Animation */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.72, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-2xl text-left rtl:text-right"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-black text-slate-900 dark:text-white mb-4 md:mb-6 tracking-tight leading-[0.9]">
              {t('projects_title_1')} <br />
              <Dimensional3DWord
                word={t('projects_title_2')}
                font={fontForLanguage(language)}
                color="#7c5cff"
                depthColor="#2b2168"
                fallbackClassName="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan"
              />
            </h2>
            <div className="h-1.5 w-20 md:w-24 bg-brand-gold rounded-full mb-4 md:mb-6 rtl:ml-auto rtl:mr-0"></div>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
              {t('projects_subtitle')}
            </p>
          </motion.div>

          {/* Filter */}
          <div
            role="tablist"
            aria-label={`${t('projects_title_1')} ${t('projects_title_2')} filters`}
            className="flex flex-wrap gap-2 mt-8 md:mt-0 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            {filters.map((cat) => (
              <button
                key={cat.key}
                role="tab"
                aria-selected={filter === cat.key}
                aria-controls="projects-grid"
                id={`filter-${cat.key.toLowerCase()}`}
                onClick={() => setFilter(cat.key)}
                onKeyDown={(e) => {
                  const buttons = Array.from(e.currentTarget.parentElement?.querySelectorAll('button') || []);
                  const currentIndex = buttons.indexOf(e.currentTarget);
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const nextIndex = e.key === 'ArrowRight'
                      ? Math.min(currentIndex + 1, buttons.length - 1)
                      : Math.max(currentIndex - 1, 0);
                    (buttons[nextIndex] as HTMLButtonElement).focus();
                  }
                }}
                className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 ${filter === cat.key
                    ? 'bg-brand-purple text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:text-brand-purple hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div id="projects-grid" role="tabpanel" aria-live="polite" aria-label={`${t('projects_title_1')} ${t('projects_title_2')} - ${filter === 'All' ? t('projects_filter_all') : t(`projects_filter_${filter.toLowerCase()}`)}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              prefersReducedMotion={prefersReducedMotion}
              t={t}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            dir={dir}
            t={t}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
