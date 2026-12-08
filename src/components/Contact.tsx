import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: 'Kanitha Sri.M',
  email: 'kanithasri05@gmail.com',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate async submission cleanly so the form works interactively out of the box.
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedData(form);
      setForm(INITIAL_FORM);
      setErrors({});
    }, 550);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const socialItems = [
    ...(PROFILE.socials.github
      ? [
          {
            label: 'GitHub',
            handle: 'View Repositories',
            href: PROFILE.socials.github,
            icon: Github,
          },
        ]
      : []),
    ...(PROFILE.socials.linkedin
      ? [
          {
            label: 'LinkedIn',
            handle: 'Connect on LinkedIn',
            href: PROFILE.socials.linkedin,
            icon: Linkedin,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#070c1a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-teal-400">
            06 / Get in Touch
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Contact &amp; Collaborations
          </h2>
          <p className="mt-3 text-slate-400">
            Interested in AI/ML internships, research collaborations, or full-stack builds? Send a
            message or reach out directly via email and social platforms.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-5">
            <div className="card-surface card-hover p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-teal-400">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-base font-medium text-white hover:text-teal-300 transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 hover:border-teal-400/50 text-slate-200 shrink-0 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-teal-400" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Based in {PROFILE.location}. Feel free to reach out anytime.
              </p>
            </div>

            {socialItems.length > 0 && (
              <div className="card-surface p-6 space-y-3">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">
                  Social Profiles
                </h3>
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-teal-400/40 hover:bg-slate-900 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-400/20 flex items-center justify-center text-teal-300">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-400">{item.handle}</p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-300 transition-colors" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card-surface p-6 sm:p-8 space-y-5"
            >
              {submittedData && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-teal-500/10 border border-teal-400/35 text-sm text-teal-200 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Thanks, {submittedData.name}! Your message has been prepared.
                      </p>
                      <p className="text-xs text-teal-200/85 mt-1">
                        You can also send it directly via your mail client if needed.
                      </p>
                    </div>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      submittedData.subject
                    )}&body=${encodeURIComponent(
                      `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
                    )}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-500 text-slate-950 shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Mail
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Ananya Rao"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/40 transition-colors text-sm"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/40 transition-colors text-sm"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship Opportunity / ML Research Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/40 transition-colors text-sm"
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your team, project, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/40 transition-colors text-sm resize-y"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Validates locally &amp; supports one-click mailto handoff.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400 disabled:opacity-60 transition-all shadow-lg shadow-teal-500/20"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
