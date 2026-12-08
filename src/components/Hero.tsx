import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 bg-grid-navy border-b border-slate-800/60"
    >
      {/* Ambient radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-teal-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[300px] rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/25 text-teal-300 text-xs sm:text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl font-medium text-teal-200/90">
            {PROFILE.role}
          </p>

          <p className="mt-5 text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl">
            {PROFILE.tagline}. I focus on machine learning, computer vision, and Flask-based web
            systems that solve practical problems cleanly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 transition-all shadow-lg shadow-teal-500/20"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumeFile}
              download="Kanitha_Sri_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-slate-900/90 text-slate-100 border border-slate-700/80 hover:border-teal-400/50 hover:text-teal-300 transition-all"
            >
              <Download className="w-4 h-4 text-teal-400" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-teal-300 border border-transparent hover:border-slate-800 hover:bg-slate-900/50 transition-all"
            >
              Contact Me
            </a>
          </div>

          {/* Quick Social Links */}
          <div className="mt-7 flex items-center gap-4 text-sm text-slate-400">
            {PROFILE.socials.github && (
              <>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <span className="text-slate-700">•</span>
              </>
            )}
            {PROFILE.socials.linkedin && (
              <>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <span className="text-slate-700">•</span>
              </>
            )}
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {PROFILE.email}
            </a>
          </div>
        </div>

        {/* Highlight Metrics Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="card-surface card-hover p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-teal-400/90">
                {metric.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-white tracking-tight">{metric.value}</p>
              <p className="mt-1 text-sm text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
