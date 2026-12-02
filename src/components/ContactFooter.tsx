import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showForm, setShowForm] = useState(false);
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
    <footer id="contact" className="py-14 sm:py-16">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
          CONTACT
        </h2>
        <span className="font-mono text-xs tracking-wider text-emerald-700/75 dark:text-green-500/70">
          &gt;&gt; SECURE_CHANNEL_06
        </span>
      </div>

      {/* Intro Box */}
      <div className="cyber-panel max-w-2xl border p-5">
        <p className="font-mono text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
          Open to software engineering, full-stack web development, and capstone collaborations.
          Reach out through any channel below.
        </p>
      </div>

      {/* Stacked Channel Cards */}
      <div className="mt-6 max-w-2xl space-y-3">
        <a
          href={PROFILE_DATA.socials.github}
          target="_blank"
          rel="noreferrer"
          className="cyber-panel group flex items-center justify-between border p-4 transition hover:border-emerald-600 dark:hover:border-[#22C55E]"
        >
          <div className="flex items-center gap-6">
            <span className="w-16 font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
              GIT //
            </span>
            <div>
              <div className="font-mono text-sm font-bold text-slate-950 dark:text-white">
                {PROFILE_DATA.socials.githubHandle}
              </div>
              <div className="font-mono text-[11px] text-emerald-700/80 dark:text-green-400/75">
                Repositories, CMI Careband &amp; live source builds
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-emerald-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#22C55E]" />
        </a>

        <a
          href={PROFILE_DATA.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="cyber-panel group flex items-center justify-between border p-4 transition hover:border-emerald-600 dark:hover:border-[#22C55E]"
        >
          <div className="flex items-center gap-6">
            <span className="w-16 font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
              IN //
            </span>
            <div>
              <div className="font-mono text-sm font-bold text-slate-950 dark:text-white">
                {PROFILE_DATA.socials.linkedinHandle}
              </div>
              <div className="font-mono text-[11px] text-emerald-700/80 dark:text-green-400/75">
                Professional network &amp; endorsements
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-emerald-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#22C55E]" />
        </a>

        <div className="cyber-panel flex flex-wrap items-center justify-between gap-3 border p-4">
          <a href={`mailto:${PROFILE_DATA.socials.email}`} className="flex items-center gap-6">
            <span className="w-16 font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
              MAIL //
            </span>
            <div>
              <div className="font-mono text-sm font-bold text-slate-950 dark:text-white">
                {PROFILE_DATA.socials.email}
              </div>
              <div className="font-mono text-[11px] text-emerald-700/80 dark:text-green-400/75">
                Direct correspondence
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 border border-emerald-700/35 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-500/10 dark:border-green-500/35 dark:text-[#22C55E]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3" />
                  COPIED
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  COPY
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3 py-1.5 font-mono text-[11px] font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
            >
              <Mail className="h-3 w-3" />
              {showForm ? 'CLOSE' : 'MESSAGE'}
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="cyber-panel mt-4 max-w-2xl border p-5">
          {submitted ? (
            <div className="space-y-3 font-mono text-xs text-emerald-800 dark:text-green-300">
              <p className="font-bold">&gt;&gt; MESSAGE DRAFT PREPARED FOR {name.toUpperCase()}</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${PROFILE_DATA.socials.email}?subject=${encodeURIComponent(
                    `Portfolio message from ${name}`
                  )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                  className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3.5 py-2 font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
                >
                  OPEN IN MAIL APP
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="border border-emerald-700/35 px-3 py-2 text-slate-700 dark:border-green-500/35 dark:text-zinc-300"
                >
                  RESET
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="border border-emerald-800/25 bg-white px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-emerald-600 dark:border-green-500/30 dark:bg-black/70 dark:text-white dark:focus:border-[#22C55E]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="border border-emerald-800/25 bg-white px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-emerald-600 dark:border-green-500/30 dark:bg-black/70 dark:text-white dark:focus:border-[#22C55E]"
                />
              </div>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message about a project, CMI Careband, or role..."
                className="w-full border border-emerald-800/25 bg-white px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-emerald-600 dark:border-green-500/30 dark:bg-black/70 dark:text-white dark:focus:border-[#22C55E]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-4 py-2 font-mono text-xs font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
              >
                <Send className="h-3.5 w-3.5" />
                PREPARE MESSAGE
              </button>
            </form>
          )}
        </div>
      )}

      <div className="section-divider my-10 text-emerald-700/60 dark:text-green-500/45" />

      <p className="font-mono text-[11px] tracking-widest text-emerald-700/75 uppercase dark:text-green-500/60">
        {PROFILE_DATA.fullName} // {PROFILE_DATA.location} // {new Date().getFullYear()}
      </p>

      {/* Bottom Persistent Status Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-800/20 pt-5 font-mono text-[11px] tracking-wider dark:border-green-500/20">
        <span className="text-slate-600 dark:text-zinc-400">
          © {new Date().getFullYear()} {PROFILE_DATA.fullName.toUpperCase()} // ALL RIGHTS RESERVED
        </span>

        <div className="flex flex-wrap items-center gap-4 text-emerald-700 dark:text-[#22C55E]">
          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GITHUB
          </a>
          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            LINKEDIN
          </a>
          <a href={`mailto:${PROFILE_DATA.socials.email}`} className="hover:underline">
            EMAIL
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-emerald-700/80 dark:text-green-500/75">
            STATUS: ONLINE // PH_MODE
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-1 border border-emerald-700/35 px-2.5 py-1 text-emerald-800 hover:bg-emerald-500/10 dark:border-green-500/40 dark:text-[#22C55E]"
          >
            <ArrowUp className="h-3 w-3" />
            TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
