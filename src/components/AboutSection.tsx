import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { EDUCATION_DATA, EVENTS_DATA, PROFILE_DATA } from '../data/portfolioData';
import { AkatsukiCloudIcon } from './AkatsukiMotifs';
import { HoverPortrait } from './HoverPortrait';

export function AboutSection() {
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const [nameRevealed, setNameRevealed] = useState(false);
  const [defenseLightboxIdx, setDefenseLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (defenseLightboxIdx === null) return;
    const total = EDUCATION_DATA.teaserImages.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDefenseLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setDefenseLightboxIdx((prev) => (prev === null ? null : (prev + 1) % total));
      }
      if (e.key === 'ArrowLeft') {
        setDefenseLightboxIdx((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [defenseLightboxIdx]);

  return (
    <section
      id="about"
      className="border-b border-stone-900/12 py-12 sm:py-16 dark:border-white/12"
    >
      {/* Top Section Heading */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            <AkatsukiCloudIcon className="h-3.5 w-6" />
            <span>暁 // PROFILE_DOSSIER</span>
          </span>
          <h1 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            ABOUT_<span className="text-red-700 dark:text-red-500">ME</span>
          </h1>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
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
          />
        </div>

        {/* Column 2: Personnel Card */}
        <div className="anime-panel relative flex flex-col justify-between border p-6 transition hover:border-red-700/45 lg:col-span-4 dark:hover:border-red-500/50">
          <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-red-700 dark:border-red-500" />
          <Maximize2
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 h-3.5 w-3.5 text-stone-400 dark:text-zinc-500"
          />

          <div className="space-y-5">
            <div>
              <span className="font-mono text-[11px] tracking-wider text-red-700 dark:text-red-500">
                [ NAME ]
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xl font-extrabold tracking-tight sm:text-2xl">
                <span
                  className={`transition-colors duration-200 ${
                    nameRevealed
                      ? 'text-red-700 dark:text-red-500'
                      : 'text-stone-950 dark:text-white'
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
                  className={`inline-flex min-w-[164px] cursor-pointer items-center font-mono font-extrabold tracking-tight transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                    nameRevealed
                      ? 'justify-start bg-transparent px-0 py-0.5 text-red-700 dark:text-red-500'
                      : 'justify-center bg-red-700 px-2 py-0.5 text-white dark:bg-red-600 dark:text-white'
                  }`}
                >
                  {nameRevealed ? PROFILE_DATA.revealedLastName : PROFILE_DATA.badgeText}
                </button>
              </div>
            </div>

            <div>
              <span className="font-mono text-[11px] tracking-wider text-red-700 dark:text-red-500">
                [ TARGET ROLE ]
              </span>
              <p className="mt-1 border-l-2 border-red-700 pl-3 font-sans text-sm font-medium text-stone-800 dark:border-red-500 dark:text-zinc-200">
                {PROFILE_DATA.targetRole}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] tracking-wider text-red-700 dark:text-red-500">
                [ AFFILIATIONS ]
              </span>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                {PROFILE_DATA.affiliations.map((aff) => (
                  <li
                    key={aff.label}
                    className="flex flex-wrap items-center gap-2 text-stone-700 dark:text-zinc-300"
                  >
                    <span className="text-red-700 dark:text-red-500">&gt;&gt;</span>
                    <span>{aff.label}</span>
                    {aff.tag && (
                      <span className="border border-red-700/35 px-1.5 py-0.5 text-[9px] font-bold text-red-800 dark:border-red-500/45 dark:text-red-400">
                        {aff.tag}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-stone-900/12 pt-4 dark:border-white/12">
            <span className="font-mono text-[11px] tracking-wider text-red-700 dark:text-red-500">
              [ CONTACT ]
            </span>
            <div className="mt-2 space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-stone-700 dark:text-zinc-300">
                <span className="w-6 shrink-0 text-red-700 dark:text-red-500">@</span>
                <a
                  href={`mailto:${PROFILE_DATA.socials.email}`}
                  className="truncate transition hover:text-red-700 hover:underline dark:hover:text-red-400"
                >
                  {PROFILE_DATA.socials.email}
                </a>
              </div>
              {PROFILE_DATA.socials.linkedin && PROFILE_DATA.socials.linkedinHandle && (
                <div className="flex items-center gap-2 text-stone-700 dark:text-zinc-300">
                  <span className="w-6 shrink-0 text-red-700 dark:text-red-500">IN</span>
                  <a
                    href={PROFILE_DATA.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate transition hover:text-red-700 hover:underline dark:hover:text-red-400"
                  >
                    {PROFILE_DATA.socials.linkedinHandle}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2 text-stone-700 dark:text-zinc-300">
                <span className="w-6 shrink-0 text-red-700 dark:text-red-500">GIT</span>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="truncate transition hover:text-red-700 hover:underline dark:hover:text-red-400"
                >
                  {PROFILE_DATA.socials.githubHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Professional Summary + Technical Stack */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="anime-panel relative border p-5">
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-red-700 dark:border-red-500" />
            <h2 className="font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {PROFILE_DATA.professionalSummary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="#credentials"
                className="inline-flex items-center gap-1.5 border border-red-700/45 bg-red-700/10 px-3 py-2 font-mono text-[11px] font-bold tracking-wider text-red-800 transition hover:bg-red-700 hover:text-white dark:border-red-500/50 dark:bg-red-600/12 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
              >
                &gt;&gt; VIEW CREDENTIALS
              </a>
              <a
                href={PROFILE_DATA.socials.resumeUrl ?? '/Lance_Darrel_Haber_Resume.pdf'}
                download="Lance_Darrel_Haber_Resume.pdf"
                className="inline-flex items-center gap-1.5 border border-stone-900/20 px-3 py-2 font-mono text-[11px] font-bold tracking-wider text-stone-800 transition hover:border-red-700 hover:text-red-700 dark:border-white/20 dark:text-zinc-200 dark:hover:border-red-500 dark:hover:text-red-400"
              >
                <ArrowDownToLine className="h-3.5 w-3.5 text-red-700 dark:text-red-500" />
                DOWNLOAD RESUME
              </a>
            </div>
          </div>

          <div className="anime-panel flex-1 border p-5">
            <h2 className="font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
              TECHNICAL STACK
            </h2>
            <div className="mt-4 space-y-3.5">
              {PROFILE_DATA.technicalStack.map((group) => (
                <div key={group.label}>
                  <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-400">
                    {group.label}
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-stone-900/15 bg-stone-100/80 px-2 py-0.5 font-mono text-[11px] text-stone-800 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200"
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
      <div className="section-divider my-10 text-stone-500 dark:text-zinc-500">
        学歴 // EDUCATION
      </div>

      <div>
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
          <span className="inline-block h-2 w-2 bg-red-700 dark:bg-red-500" />
          EDUCATION
        </h2>

        <div className="anime-panel border p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-900/12 pb-4 dark:border-white/12">
            <div>
              <h3 className="text-xl font-bold text-stone-950 dark:text-white">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="mt-1 font-mono text-xs text-red-700 dark:text-red-400">
                &gt;&gt; {EDUCATION_DATA.institution}
              </p>
            </div>
            <div className="text-right font-mono text-[11px]">
              <div className="font-bold text-red-700 dark:text-red-500">
                [ {EDUCATION_DATA.statusBadge} ]
              </div>
              <div className="mt-1 text-stone-600 dark:text-zinc-400">
                TIMELINE: {EDUCATION_DATA.timeline}
              </div>
              <div className="text-stone-600 dark:text-zinc-400">
                LOCATION: {EDUCATION_DATA.location}
              </div>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 font-mono text-xs text-stone-700 dark:text-zinc-300">
            {EDUCATION_DATA.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="text-red-700 dark:text-red-500">&gt;&gt;</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Capstone / Featured Highlight with 4-Photo Strip */}
          <div className="mt-6 border-t border-stone-900/12 pt-5 dark:border-white/12">
            <p className="font-mono text-xs font-bold text-red-700 dark:text-red-500">
              &gt;&gt; Featured Project / Capstone:{' '}
              <span className="text-stone-950 dark:text-white">
                {EDUCATION_DATA.capstoneTeaserTitle}
              </span>
            </p>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-zinc-400">
              {EDUCATION_DATA.capstoneTeaserSummary}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {EDUCATION_DATA.teaserImages.map((img, idx) => (
                <button
                  key={img.alt}
                  type="button"
                  onClick={() => setDefenseLightboxIdx(idx)}
                  aria-label={`Zoom ${img.alt}`}
                  className="group relative overflow-hidden border border-stone-900/20 bg-black/90 text-left transition hover:border-red-700/60 dark:border-white/15 dark:hover:border-red-500/60"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[4/3] w-full object-cover object-center transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 border border-red-500/45 bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-red-400" />
                    ZOOM
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 border border-red-700/45 bg-red-700/10 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-red-800 transition hover:bg-red-700 hover:text-white dark:border-red-500/45 dark:bg-red-600/12 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
              >
                [ &gt;&gt; VIEW ALL PROJECTS &amp; CMI CAREBAND ]
              </a>
            </div>
          </div>

          <div className="mt-5 border-t border-stone-900/12 pt-4 dark:border-white/12">
            <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-400">
              KEY MODULES:
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {EDUCATION_DATA.keyModules.map((mod) => (
                <span
                  key={mod}
                  className="border border-stone-900/15 bg-stone-100/80 px-2.5 py-1 font-mono text-[11px] text-stone-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-300"
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Seminars, Workshops & Events Subsection */}
      <div className="section-divider my-10 text-stone-500 dark:text-zinc-500">
        実績 // SEMINARS &amp; EVENTS
      </div>

      <div>
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
          <span className="inline-block h-2 w-2 bg-red-700 dark:bg-red-500" />
          SEMINARS, WORKSHOPS &amp; ADDITIONAL STUDIES
        </h2>

        <div className="space-y-3">
          {EVENTS_DATA.map((ev) => {
            const open = expandedEventId === ev.id;
            return (
              <div key={ev.id} className="anime-panel border p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-base font-bold text-stone-950 dark:text-white">
                      <span className="font-mono text-red-700 dark:text-red-500">&gt;&gt;</span>
                      {ev.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-red-700 dark:text-red-400">
                      {ev.dateAndRole}
                    </p>
                  </div>
                  <span className="border border-red-700/35 bg-red-700/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-red-800 dark:border-red-500/40 dark:text-red-400">
                    {ev.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-stone-600 dark:text-zinc-400">{ev.summary}</p>

                {ev.images && ev.images.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedEventId(open ? null : ev.id)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-red-700 hover:underline dark:text-red-400"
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
                            className="aspect-[16/10] w-full border border-stone-900/20 object-cover dark:border-white/15"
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

      {/* Capstone Defense Photos Lightbox */}
      {defenseLightboxIdx !== null && EDUCATION_DATA.teaserImages[defenseLightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setDefenseLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-red-500/40 bg-[#070709]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5 font-mono text-xs text-white">
              <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 text-red-500">&gt;&gt;</span>
                <span className="truncate font-bold">
                  {EDUCATION_DATA.teaserImages[defenseLightboxIdx].alt}
                </span>
                <span className="shrink-0 text-zinc-400">
                  ({defenseLightboxIdx + 1} / {EDUCATION_DATA.teaserImages.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDefenseLightboxIdx(null)}
                className="inline-flex items-center gap-1 border border-white/20 px-2.5 py-1 text-[11px] hover:border-red-500 hover:text-red-400"
              >
                <X className="h-3.5 w-3.5" />
                ESC
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black">
              <img
                src={EDUCATION_DATA.teaserImages[defenseLightboxIdx].src}
                alt={EDUCATION_DATA.teaserImages[defenseLightboxIdx].alt}
                className="max-h-[78vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setDefenseLightboxIdx(
                    (defenseLightboxIdx - 1 + EDUCATION_DATA.teaserImages.length) %
                      EDUCATION_DATA.teaserImages.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 border border-white/25 bg-black/80 p-2 text-white hover:border-red-500 hover:text-red-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setDefenseLightboxIdx(
                    (defenseLightboxIdx + 1) % EDUCATION_DATA.teaserImages.length
                  )
                }
                aria-label="Next photo"
                className="absolute right-3 border border-white/25 bg-black/80 p-2 text-white hover:border-red-500 hover:text-red-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
