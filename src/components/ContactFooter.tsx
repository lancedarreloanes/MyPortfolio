import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { AkatsukiCloudIcon } from './AkatsukiMotifs';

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
        <div>
          <span className="font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            連絡先 // CHANNELS
          </span>
          <h2 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            CONTAC<span className="text-red-700 dark:text-red-500">T</span>
          </h2>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
          &gt;&gt; SECURE_CHANNEL_06
        </span>
      </div>

      {/* Intro Box */}
      <div className="anime-panel max-w-2xl border p-5">
        <p className="font-mono text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
          Open to internships and entry-level opportunities in network engineering, data analytics,
          and IT infrastructure. Reach out through any channel below.
        </p>
      </div>

      {/* Stacked Channel Cards */}
      <div className="mt-6 max-w-2xl space-y-3">
        <a
          href={PROFILE_DATA.socials.github}
          target="_blank"
          rel="noreferrer"
          className="anime-panel group flex items-center justify-between border p-4 transition hover:border-red-700 dark:hover:border-red-500"
        >
          <div className="flex items-center gap-6">
            <span className="w-16 font-mono text-xs font-bold text-red-700 dark:text-red-500">
              GIT //
            </span>
            <div>
              <div className="font-mono text-sm font-bold text-stone-950 dark:text-white">
                {PROFILE_DATA.socials.githubHandle}
              </div>
              <div className="font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                Repositories, CMI Careband &amp; live source builds
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-red-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-red-500" />
        </a>

        {PROFILE_DATA.socials.linkedin && PROFILE_DATA.socials.linkedinHandle && (
          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="anime-panel group flex items-center justify-between border p-4 transition hover:border-red-700 dark:hover:border-red-500"
          >
            <div className="flex items-center gap-6">
              <span className="w-16 font-mono text-xs font-bold text-red-700 dark:text-red-500">
                IN //
              </span>
              <div>
                <div className="font-mono text-sm font-bold text-stone-950 dark:text-white">
                  {PROFILE_DATA.socials.linkedinHandle}
                </div>
                <div className="font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                  Professional network &amp; endorsements
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-red-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-red-500" />
          </a>
        )}

        <div className="anime-panel flex flex-wrap items-center justify-between gap-3 border p-4">
          <a href={`mailto:${PROFILE_DATA.socials.email}`} className="flex items-center gap-6">
            <span className="w-16 font-mono text-xs font-bold text-red-700 dark:text-red-500">
              MAIL //
            </span>
            <div>
              <div className="font-mono text-sm font-bold text-stone-950 dark:text-white">
                {PROFILE_DATA.socials.email}
              </div>
              <div className="font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                Direct correspondence
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 border border-stone-900/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-stone-800 transition hover:border-red-700 dark:border-white/20 dark:text-zinc-200 dark:hover:border-red-500"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-red-600 dark:text-red-400" />
                  COPIED
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-red-700 dark:text-red-500" />
                  COPY
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-red-700 bg-red-700 px-3 py-1.5 font-mono text-[11px] font-bold text-white dark:border-red-600 dark:bg-red-600"
            >
              <Mail className="h-3 w-3" />
              {showForm ? 'CLOSE' : 'MESSAGE'}
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="anime-panel mt-4 max-w-2xl border p-5">
          {submitted ? (
            <div className="space-y-3 font-mono text-xs text-stone-800 dark:text-zinc-200">
              <p className="font-bold text-red-700 dark:text-red-400">
                &gt;&gt; MESSAGE DRAFT PREPARED FOR {name.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${PROFILE_DATA.socials.email}?subject=${encodeURIComponent(
                    `Portfolio message from ${name}`
                  )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                  className="inline-flex items-center gap-1.5 border border-red-700 bg-red-700 px-3.5 py-2 font-bold text-white dark:border-red-600 dark:bg-red-600"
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
                  className="border border-stone-900/20 px-3 py-2 text-stone-700 dark:border-white/20 dark:text-zinc-300"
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
                  className="border border-stone-900/20 bg-white px-3 py-2 font-mono text-xs text-stone-900 outline-none focus:border-red-700 dark:border-white/20 dark:bg-black/70 dark:text-white dark:focus:border-red-500"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="border border-stone-900/20 bg-white px-3 py-2 font-mono text-xs text-stone-900 outline-none focus:border-red-700 dark:border-white/20 dark:bg-black/70 dark:text-white dark:focus:border-red-500"
                />
              </div>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message about a project, CMI Careband, or role..."
                className="w-full border border-stone-900/20 bg-white px-3 py-2 font-mono text-xs text-stone-900 outline-none focus:border-red-700 dark:border-white/20 dark:bg-black/70 dark:text-white dark:focus:border-red-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 border border-red-700 bg-red-700 px-4 py-2 font-mono text-xs font-bold text-white dark:border-red-600 dark:bg-red-600"
              >
                <Send className="h-3.5 w-3.5" />
                PREPARE MESSAGE
              </button>
            </form>
          )}
        </div>
      )}

      {/* Framed Japanese Thank You Sign-off inspired by Itachi Akatsuki reference */}
      <div className="mt-12 flex flex-col items-center justify-center py-6 text-center">
        <AkatsukiCloudIcon className="mb-3 h-7 w-12 opacity-90" />
        <div className="relative border border-stone-900/30 px-10 py-4 dark:border-white/30">
          <span className="pointer-events-none absolute -top-0.5 -left-0.5 h-3 w-3 border-t-2 border-l-2 border-red-700 dark:border-red-500" />
          <span className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-3 w-3 border-r-2 border-b-2 border-red-700 dark:border-red-500" />
          <div className="font-mono text-base font-bold tracking-[0.3em] text-stone-950 dark:text-white">
            ありがとう
          </div>
          <div className="mt-1 font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-400">
            THANK YOU FOR VISITING
          </div>
        </div>
      </div>

      <p className="mt-6 font-mono text-[11px] tracking-widest text-stone-500 uppercase dark:text-zinc-500">
        {PROFILE_DATA.fullName} // {PROFILE_DATA.location} // {new Date().getFullYear()}
      </p>

      {/* Bottom Persistent Status Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-900/15 pt-5 font-mono text-[11px] tracking-wider dark:border-white/15">
        <span className="text-stone-600 dark:text-zinc-400">
          © {new Date().getFullYear()} {PROFILE_DATA.fullName.toUpperCase()} // ALL RIGHTS RESERVED
        </span>

        <div className="flex flex-wrap items-center gap-4 text-red-700 dark:text-red-400">
          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GITHUB
          </a>
          {PROFILE_DATA.socials.linkedin && (
            <a
              href={PROFILE_DATA.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LINKEDIN
            </a>
          )}
          <a href={`mailto:${PROFILE_DATA.socials.email}`} className="hover:underline">
            EMAIL
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-stone-500 dark:text-zinc-400">STATUS: ONLINE // PH_MODE</span>
          <a
            href="#about"
            className="inline-flex items-center gap-1 border border-stone-900/20 px-2.5 py-1 text-stone-800 hover:border-red-700 hover:text-red-700 dark:border-white/20 dark:text-zinc-200 dark:hover:border-red-500 dark:hover:text-red-400"
          >
            <ArrowUp className="h-3 w-3" />
            TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
