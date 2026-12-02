import { ArrowRight, BookOpen, Globe, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { HoverPortrait } from './HoverPortrait';

export function HeroSection({ onOpenDocsModal }: { onOpenDocsModal: () => void }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern py-16 sm:py-24 lg:py-28 dark:border-white/10"
    >
      {/* Atmospheric gradient aura */}
      <div aria-hidden="true" className="ambient-hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial intro */}
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 backdrop-blur-md dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
              {PROFILE_DATA.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/75 dark:text-zinc-400">
              <MapPin className="h-3 w-3" />
              {PROFILE_DATA.location}
            </span>
          </div>

          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            {PROFILE_DATA.name} · {PROFILE_DATA.role}
          </p>

          <h1 className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-700 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:leading-[1.08] dark:from-white dark:via-zinc-100 dark:to-zinc-400">
            {PROFILE_DATA.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400">
            {PROFILE_DATA.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#capstone-docs"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-950/15 transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:shadow-white/5 dark:hover:bg-zinc-200"
            >
              <BookOpen className="h-4 w-4" />
              Explore Capstone Docs
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenDocsModal}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs backdrop-blur-md transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white dark:border-white/15 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-zinc-800"
            >
              Open Docs Reader
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white/85 text-slate-700 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE_DATA.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white/85 text-slate-700 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              {PROFILE_DATA.socials.website && (
                <a
                  href={PROFILE_DATA.socials.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Personal website"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white/85 text-slate-700 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Globe className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Glassmorphic Quick Facts Bento */}
          <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PROFILE_DATA.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="glass-card rounded-2xl border border-slate-200/80 px-4 py-3.5 shadow-xs transition hover:-translate-y-0.5 dark:border-white/10"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right hoverable dual portrait */}
        <div className="lg:col-span-5">
          <HoverPortrait
            defaultPrimarySrc={PROFILE_DATA.portraitPrimary}
            defaultHoverSrc={PROFILE_DATA.portraitHover}
            altPrimary={PROFILE_DATA.portraitAltPrimary}
            altHover={PROFILE_DATA.portraitAltHover}
            idleBadge={PROFILE_DATA.portraitBadgeIdle}
            hoverBadge={PROFILE_DATA.portraitBadgeHover}
          />
        </div>
      </div>
    </section>
  );
}
