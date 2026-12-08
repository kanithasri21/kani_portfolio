import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE, TIMELINE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-teal-400">
            01 / Background
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About Me &amp; Academic Journey
          </h2>
          <p className="mt-3 text-slate-400">
            Combining strong foundations in Artificial Intelligence &amp; Data Science with
            hands-on full-stack software engineering.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio + Education */}
          <div className="lg:col-span-6 space-y-6">
            <div className="card-surface card-hover p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-lg font-semibold text-white">Profile Overview</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/70">
                  <MapPin className="w-3.5 h-3.5 text-teal-400" />
                  {PROFILE.location}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {PROFILE.summary}
              </p>
              <div className="mt-5 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                {['Time-Series Forecasting', 'Computer Vision', 'Deep Learning', 'Flask & React'].map(
                  (focus) => (
                    <span
                      key={focus}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-teal-500/10 text-teal-300 border border-teal-400/20"
                    >
                      {focus}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Education Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-teal-400" />
                Education
              </div>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="card-surface card-hover p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-semibold text-white">{edu.degree}</h4>
                      <p className="text-sm text-teal-300/90 mt-0.5">{edu.institution}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      <Calendar className="w-3 h-3 text-teal-400" />
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 inline-block px-2.5 py-1 rounded-md">
                    {edu.score}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-slate-300/90 flex items-start gap-2 leading-relaxed"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical Timeline */}
          <div className="lg:col-span-6">
            <div className="card-surface p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white mb-6">Milestones Timeline</h3>
              <div className="relative pl-6 border-l border-slate-800 space-y-7">
                {TIMELINE.map((item) => (
                  <div key={`${item.period}-${item.title}`} className="relative group">
                    {/* Timeline dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#080e1e] border-2 border-teal-400 group-hover:bg-teal-400 group-hover:scale-110 transition-all"
                    />
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 group-hover:border-teal-400/35 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-mono font-semibold text-teal-300">
                          {item.period}
                        </span>
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                          {item.tag}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{item.organization}</p>
                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
