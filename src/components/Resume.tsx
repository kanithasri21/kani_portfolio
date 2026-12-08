import { useState } from 'react';
import { Download, ExternalLink, Eye, FileText } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS } from '../data/portfolioData';

export default function Resume() {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');

  return (
    <section id="resume" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-teal-400">
              05 / Curriculum Vitae
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Resume
            </h2>
            <p className="mt-3 text-slate-400">
              Preview my resume directly below or download the PDF copy. Replace{' '}
              <code className="text-teal-300 font-mono text-xs">
                public/Kanitha_Sri_Resume.pdf
              </code>{' '}
              anytime with your latest resume file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  viewMode === 'pdf'
                    ? 'bg-teal-500/20 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                PDF Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  viewMode === 'summary'
                    ? 'bg-teal-500/20 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Quick View
              </button>
            </div>

            <a
              href={PROFILE.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-900 text-slate-200 border border-slate-700/80 hover:border-teal-400/50 hover:text-teal-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open PDF
            </a>

            <a
              href={PROFILE.resumeFile}
              download="Kanitha_Sri_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 transition-all shadow-lg shadow-teal-500/20"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="mt-10 card-surface overflow-hidden">
          {viewMode === 'pdf' ? (
            <div className="bg-slate-950/80">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800/80 bg-slate-900/70">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <FileText className="w-4 h-4 text-teal-400" />
                  <span>Kanitha_Sri_Resume.pdf</span>
                </div>
                <span className="text-[11px] text-slate-400">Embedded Document Viewer</span>
              </div>
              <object
                data={`${PROFILE.resumeFile}#view=FitH`}
                type="application/pdf"
                aria-label="Kanitha Sri Resume PDF Preview"
                className="w-full h-[540px] sm:h-[680px] bg-slate-900"
              >
                <iframe
                  src={`${PROFILE.resumeFile}#view=FitH`}
                  title="Kanitha Sri Resume PDF"
                  className="w-full h-[540px] sm:h-[680px] border-0"
                />
              </object>
            </div>
          ) : (
            <div className="p-6 sm:p-10 space-y-6 bg-[#0b1326]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <h3 className="text-2xl font-bold text-white">{PROFILE.name}</h3>
                  <p className="text-sm text-teal-300 mt-0.5">{PROFILE.role}</p>
                </div>
                <div className="text-xs sm:text-sm text-slate-400 space-y-1 sm:text-right">
                  <p>{PROFILE.email}</p>
                  <p>{PROFILE.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-3">
                    Education
                  </h4>
                  <div className="space-y-3">
                    {EDUCATION.map((edu) => (
                      <div key={edu.degree} className="text-sm">
                        <p className="font-semibold text-white">{edu.degree}</p>
                        <p className="text-slate-400">
                          {edu.institution} • {edu.period}
                        </p>
                        <p className="text-teal-300 text-xs mt-0.5">{edu.score}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-3">
                    Key Research &amp; Projects
                  </h4>
                  <div className="space-y-3">
                    {PROJECTS.map((project) => (
                      <div key={project.id} className="text-sm">
                        <p className="font-semibold text-white">
                          {project.title}{' '}
                          <span className="text-xs text-cyan-300 font-normal">
                            ({project.highlightBadge})
                          </span>
                        </p>
                        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                          {project.result}
                        </p>
                        <a
                          href={project.demoUrl ?? '#projects'}
                          target={project.demoUrl ? '_blank' : undefined}
                          rel={project.demoUrl ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1 text-xs text-teal-300 hover:text-teal-200 mt-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {project.demoUrl ? project.demoUrl : 'View Interactive Demo'}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
