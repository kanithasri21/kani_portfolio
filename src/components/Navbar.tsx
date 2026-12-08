import { useEffect, useState } from 'react';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = ['hero', ...NAV_LINKS.map((link) => link.href.slice(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080e1e]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_8px_30px_rgba(2,6,23,0.55)]'
          : 'bg-[#080e1e]/70 backdrop-blur-md border-b border-slate-800/40'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-slate-100 font-semibold tracking-tight group"
        >
          <span className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300 group-hover:border-teal-300/60 group-hover:bg-teal-500/25 transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="text-base sm:text-lg">
            Kanitha <span className="text-teal-400">Sri</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-teal-300 bg-teal-500/10'
                    : 'text-slate-300 hover:text-teal-300 hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={PROFILE.resumeFile}
            download="Kanitha_Sri_Resume.pdf"
            className="ml-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 transition-all shadow-sm shadow-teal-500/20"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-teal-300 hover:bg-slate-800/70 border border-slate-800 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800/80 bg-[#0a1226]/95 backdrop-blur-xl px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-teal-300 bg-teal-500/10 border border-teal-500/20'
                    : 'text-slate-300 hover:text-teal-300 hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={PROFILE.resumeFile}
            download="Kanitha_Sri_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950"
          >
            <Download className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
