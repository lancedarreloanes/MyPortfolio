import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card grid gap-10 rounded-3xl border border-slate-200/90 p-6 shadow-sm sm:p-10 lg:grid-cols-12 dark:border-white/10">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              05 · Contact & Collaboration
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
              Interested in discussing my capstone architecture, full-stack React roles, or
              engineering collaborations? Reach out directly or copy my email below.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 font-mono text-xs font-semibold text-slate-800 transition hover:border-slate-300 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-white/30"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Copied {PROFILE_DATA.socials.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    {PROFILE_DATA.socials.email}
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE_DATA.socials.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Mail App
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE_DATA.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="flex h-full flex-col justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 text-sm text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-bold">
                  <Check className="h-5 w-5" />
                  Message draft ready!
                </div>
                <p className="mt-2 leading-relaxed opacity-90">
                  Thanks, {name}. Since this is a static React build, connect a backend form
                  endpoint (Formspree, Resend, or custom API) or send directly via your mail client.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PROFILE_DATA.socials.email}?subject=${encodeURIComponent(
                      `Portfolio inquiry from ${name}`
                    )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-400 dark:text-zinc-950"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Mail Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-lg border border-emerald-700/30 px-3.5 py-2 text-xs font-semibold dark:border-emerald-300/30"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about my capstone, tech stack, or open roles..."
                    className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 dark:bg-sky-400 dark:text-zinc-950 dark:hover:bg-sky-300"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-zinc-500">
          <p>
            © {new Date().getFullYear()} {PROFILE_DATA.name}. Built with React 19, TypeScript,
            Tailwind CSS & Vite.
          </p>
          <p className="font-mono text-[11px]">
            Edit content in <span className="text-slate-700 dark:text-zinc-300">src/data/portfolioData.ts</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
