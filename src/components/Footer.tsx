import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-[#050a16] border-t border-slate-800/80 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300">
            <Terminal className="w-4 h-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
            <p className="text-xs text-slate-400">
              B.Tech AI &amp; Data Science • Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <a href="#about" className="hover:text-teal-300 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-teal-300 transition-colors">
            Projects
          </a>
          <a href="#resume" className="hover:text-teal-300 transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-teal-300 transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          {PROFILE.socials.github && (
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {PROFILE.socials.linkedin && (
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="p-2 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-300 hover:bg-teal-500/25 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
