import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolioData';
import HydroVisionDemoModal from './HydroVisionDemoModal';
import PlantDiseaseDemoModal from './PlantDiseaseDemoModal';

const FILTER_TABS: ProjectCategory[] = ['All', 'AI/ML', 'Full Stack', 'Web'];

export default function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hydroDemoOpen, setHydroDemoOpen] = useState(false);
  const [plantDemoOpen, setPlantDemoOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeTab));
  }, [activeTab]);

  const getCount = (tab: ProjectCategory) =>
    tab === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.categories.includes(tab)).length;

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-teal-400">
              03 / Selected Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-3 text-slate-400">
              End-to-end machine learning systems, IEEE research implementations, and web
              applications structured by problem, stack, and measurable outcome.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-900/90 border border-slate-800"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-300 hover:text-teal-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {getCount(tab)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="card-surface card-hover p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/12 border border-teal-400/25 flex items-center justify-center text-teal-300 shrink-0">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400">{project.subtitle}</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border bg-teal-500/15 text-teal-300 border-teal-400/30">
                    <Sparkles className="w-3 h-3" />
                    {project.highlightBadge}
                  </span>
                </div>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl bg-slate-900/75 border border-slate-800/80 px-3 py-2.5"
                    >
                      <p className="text-[11px] font-mono uppercase text-slate-400">
                        {metric.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-teal-300 mt-0.5 truncate">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Problem / Result */}
                <div className="mt-5 space-y-3.5 text-sm">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 block mb-1">
                      Problem
                    </span>
                    <p className="text-slate-300 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-teal-300 block mb-1">
                      Result &amp; Impact
                    </span>
                    <p className="text-slate-300 leading-relaxed">{project.result}</p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-5">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    <Layers className="w-3.5 h-3.5 text-teal-400" />
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900 text-slate-200 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-[11px] font-mono text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-slate-900 text-slate-200 border border-slate-700/80 hover:border-teal-400/50 hover:text-teal-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {project.id === 'hydrovision-ai' ? (
                    <button
                      type="button"
                      onClick={() => setHydroDemoOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </button>
                  ) : project.id === 'plant-disease-detection' ? (
                    <button
                      type="button"
                      onClick={() => setPlantDemoOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </button>
                  ) : project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-teal-500/15 text-teal-300 border border-teal-400/30 hover:bg-teal-500/25 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-teal-500/15 text-teal-300 border border-teal-400/30 hover:bg-teal-500/25 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Project Overview
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Demo / Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#0c1427] border border-teal-400/30 p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-teal-300 uppercase tracking-wider">
                  Project Demo &amp; Architecture Summary
                </span>
                <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-slate-400">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <p className="text-xs font-mono text-cyan-300 uppercase mb-1">Problem Solved</p>
                <p className="leading-relaxed">{selectedProject.problem}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <p className="text-xs font-mono text-teal-300 uppercase mb-1">Key Outcome</p>
                <p className="leading-relaxed flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{selectedProject.result}</span>
                </p>
              </div>

              <p className="text-xs text-slate-400 bg-teal-500/5 border border-teal-400/20 rounded-lg px-3.5 py-2.5">
                Note: Replace the placeholder GitHub/live deployment URLs in{' '}
                <code className="text-teal-300 font-mono">src/data/portfolioData.ts</code> once
                hosted on Render, Vercel, or Hugging Face Spaces.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 text-slate-100 hover:bg-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Open Repository
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <HydroVisionDemoModal
        open={hydroDemoOpen}
        onClose={() => setHydroDemoOpen(false)}
      />
      <PlantDiseaseDemoModal
        open={plantDemoOpen}
        onClose={() => setPlantDemoOpen(false)}
      />
    </section>
  );
}
