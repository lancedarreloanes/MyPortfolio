import { useState } from 'react';
import {
  ArrowDownToLine,
  ChevronDown,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react';
import { EDUCATION_DATA, EVENTS_DATA, PROFILE_DATA } from '../data/portfolioData';
import { HoverPortrait } from './HoverPortrait';

export function AboutSection() {
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const [nameRevealed, setNameRevealed] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-emerald-800/20 py-12 sm:py-16 dark:border-green-500/20"
    >
      {/* Top Section Heading */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
          ABOUT_ME
        </h1>
        <span className="font-mono text-xs tracking-wider text-emerald-700/75 dark:text-green-500/70">
          &gt;&gt; PERSONNEL_FILE_01
        </span>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Column 1: Hoverable Portrait */}
        <div className="lg:col-span-4">
          <HoverPortrait
            defaultPrimarySrc={PROFILE_DATA.portraitPrimary}
            defaultHoverSrc={PROFILE_DATA.portraitHover}
            altPrimary={PROFILE_DATA.portraitAltPrimary}
            altHover={PROFILE_DATA.portraitAltHover}
            idleBadge={PROFILE_DATA.portraitBadgeIdle}
            hoverBadge={PROFILE_DATA.portraitBadgeHover}
          />
        </div>

        {/* Column 2: Personnel Card */}
        <div className="cyber-panel relative flex flex-col justify-between border p-6 transition hover:border-emerald-600/60 lg:col-span-4 dark:hover:border-[#22C55E]/70">
          <Maximize2
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 h-3.5 w-3.5 text-emerald-700/50 dark:text-green-500/45"
          />
          <div className="space-y-5">
            <div>
              <span className="font-mono text-[11px] tracking-wider text-emerald-700/80 dark:text-green-500/75">
                [ NAME ]
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xl font-extrabold tracking-tight sm:text-2xl">
                <span
                  className={`transition-colors duration-200 ${
                    nameRevealed
                      ? 'text-emerald-700 dark:text-[#22C55E]'
                      : 'text-slate-950 dark:text-white'
                  }`}
                >
                  {PROFILE_DATA.firstName}
                </span>
                <button
                  type="button"
                  onMouseEnter={() => setNameRevealed(true)}
                  onMouseLeave={() => setNameRevealed(false)}
                  onFocus={() => setNameRevealed(true)}
                  onBlur={() => setNameRevealed(false)}
                  onClick={() => setNameRevealed((prev) => !prev)}
                  aria-pressed={nameRevealed}
                  aria-label="Classified surname field. Hover or focus to reveal HABER."
                  className={`inline-flex min-w-[164px] cursor-pointer items-center font-mono font-extrabold tracking-tight transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    nameRevealed
                      ? 'justify-start bg-transparent px-0 py-0.5 text-emerald-700 dark:text-[#22C55E]'
                      : 'justify-center bg-emerald-700 px-2 py-0.5 text-white dark:bg-[#22C55E] dark:text-black'
                  }`}
                >
                  {nameRevealed ? PROFILE_DATA.revealedLastName : PROFILE_DATA.badgeText}
                </button>
              </div>
            </div>

            <div>
              <span className="font-mono text-[11px] tracking-wider text-emerald-700/80 dark:text-green-500/75">
                [ TARGET ROLE ]
              </span>
              <p className="mt-1 border-l-2 border-emerald-600 pl-3 font-sans text-sm font-medium text-slate-800 dark:border-[#22C55E] dark:text-zinc-200">
                {PROFILE_DATA.targetRole}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] tracking-wider text-emerald-700/80 dark:text-green-500/75">
                [ AFFILIATIONS ]
              </span>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                {PROFILE_DATA.affiliations.map((aff) => (
                  <li
                    key={aff.label}
                    className="flex flex-wrap items-center gap-2 text-slate-700 dark:text-zinc-300"
                  >
                    <span className="text-emerald-700 dark:text-[#22C55E]">&gt;&gt;</span>
                    <span>{aff.label}</span>
                    {aff.tag && (
                      <span className="border border-emerald-700/35 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800 dark:border-green-500/40 dark:text-[#22C55E]">
                        {aff.tag}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-emerald-800/15 pt-4 dark:border-green-500/20">
            <span className="font-mono text-[11px] tracking-wider text-emerald-700/80 dark:text-green-500/75">
              [ CONTACT ]
            </span>
            <div className="mt-2 space-y-1 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-zinc-300">
                <span className="text-emerald-700 dark:text-[#22C55E]">@</span>
                <a href={`mailto:${PROFILE_DATA.socials.email}`} className="hover:underline">
                  {PROFILE_DATA.socials.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-zinc-300">
                <span className="text-emerald-700 dark:text-[#22C55E]">IN</span>
                <span className="truncate">{PROFILE_DATA.socials.linkedinHandle}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-zinc-300">
                <span className="text-emerald-700 dark:text-[#22C55E]">GIT</span>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {PROFILE_DATA.socials.githubHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Professional Summary + Technical Stack */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="cyber-panel border p-5">
            <h2 className="font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
              {PROFILE_DATA.professionalSummary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="#credentials"
                className="inline-flex items-center gap-1.5 border border-emerald-700/40 bg-emerald-500/10 px-3 py-2 font-mono text-[11px] font-bold tracking-wider text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-green-500/45 dark:bg-green-500/10 dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-black"
              >
                &gt;&gt; VIEW CREDENTIALS
              </a>
              <a
                href="#capstone-docs"
                className="inline-flex items-center gap-1.5 border border-emerald-700/40 px-3 py-2 font-mono text-[11px] font-bold tracking-wider text-slate-800 transition hover:border-emerald-600 dark:border-green-500/35 dark:text-zinc-200 dark:hover:border-green-400"
              >
                <ArrowDownToLine className="h-3.5 w-3.5 text-emerald-700 dark:text-[#22C55E]" />
                CAPSTONE DOCS
              </a>
            </div>
          </div>

          <div className="cyber-panel flex-1 border p-5">
            <h2 className="font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
              TECHNICAL STACK
            </h2>
            <div className="mt-4 space-y-3.5">
              {PROFILE_DATA.technicalStack.map((group) => (
                <div key={group.label}>
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 dark:text-green-500/70">
                    {group.label}
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-emerald-700/25 bg-emerald-500/5 px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:border-green-500/30 dark:bg-green-500/5 dark:text-green-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education Subsection */}
      <div className="section-divider my-10 text-emerald-700/70 dark:text-green-500/60">
        EDUCATION
      </div>

      <div>
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
          <span className="inline-block h-2 w-2 bg-emerald-600 dark:bg-[#22C55E]" />
          EDUCATION
        </h2>

        <div className="cyber-panel border p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-800/15 pb-4 dark:border-green-500/20">
            <div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-[#22C55E]">
                &gt;&gt; {EDUCATION_DATA.institution}
              </p>
            </div>
            <div className="text-right font-mono text-[11px]">
              <div className="font-bold text-emerald-700 dark:text-[#22C55E]">
                [ {EDUCATION_DATA.statusBadge} ]
              </div>
              <div className="mt-1 text-slate-600 dark:text-zinc-400">
                TIMELINE: {EDUCATION_DATA.timeline}
              </div>
              <div className="text-slate-600 dark:text-zinc-400">
                LOCATION: {EDUCATION_DATA.location}
              </div>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 font-mono text-xs text-slate-700 dark:text-zinc-300">
            {EDUCATION_DATA.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="text-emerald-700 dark:text-[#22C55E]">&gt;&gt;</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Capstone / Featured Highlight with 4-Photo Strip */}
          <div className="mt-6 border-t border-emerald-800/15 pt-5 dark:border-green-500/20">
            <p className="font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
              &gt;&gt; Featured Project / Capstone:{' '}
              <span className="text-slate-950 dark:text-white">
                {EDUCATION_DATA.capstoneTeaserTitle}
              </span>
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
              {EDUCATION_DATA.capstoneTeaserSummary}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {EDUCATION_DATA.teaserImages.map((img) => (
                <div
                  key={img.alt}
                  className="overflow-hidden border border-emerald-800/25 bg-black/90 dark:border-green-500/30"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[16/10] w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="mt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 border border-emerald-700/40 bg-emerald-500/10 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-green-500/45 dark:bg-green-500/10 dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-black"
              >
                [ &gt;&gt; VIEW ALL PROJECTS &amp; CMI CAREBAND ]
              </a>
            </div>
          </div>

          <div className="mt-5 border-t border-emerald-800/15 pt-4 dark:border-green-500/20">
            <span className="font-mono text-[10px] tracking-wider text-slate-500 dark:text-green-500/70">
              KEY MODULES:
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {EDUCATION_DATA.keyModules.map((mod) => (
                <span
                  key={mod}
                  className="border border-emerald-700/25 bg-emerald-500/5 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-green-500/30 dark:text-green-300"
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Events & Honors Subsection */}
      <div className="section-divider my-10 text-emerald-700/70 dark:text-green-500/60">
        HONORS &amp; EVENTS
      </div>

      <div>
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
          <span className="inline-block h-2 w-2 bg-emerald-600 dark:bg-[#22C55E]" />
          COMPETITIONS, HACKATHONS &amp; EVENTS
        </h2>

        <div className="space-y-3">
          {EVENTS_DATA.map((ev) => {
            const open = expandedEventId === ev.id;
            return (
              <div key={ev.id} className="cyber-panel border p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-base font-bold text-slate-950 dark:text-white">
                      <span className="font-mono text-emerald-700 dark:text-[#22C55E]">
                        &gt;&gt;
                      </span>
                      {ev.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-green-400">
                      {ev.dateAndRole}
                    </p>
                  </div>
                  <span className="border border-emerald-700/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-800 dark:border-green-500/40 dark:text-[#22C55E]">
                    {ev.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-slate-600 dark:text-zinc-400">{ev.summary}</p>

                {ev.images && ev.images.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedEventId(open ? null : ev.id)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 hover:underline dark:text-[#22C55E]"
                    >
                      {open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                      <ImageIcon className="h-3 w-3" />
                      {open ? '[-] HIDE PICTURES' : '[+] PRESS TO VIEW PICTURES'}
                    </button>

                    {open && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        {ev.images.map((img) => (
                          <img
                            key={img.alt}
                            src={img.src}
                            alt={img.alt}
                            className="aspect-[16/10] w-full border border-emerald-800/25 object-cover dark:border-green-500/30"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
