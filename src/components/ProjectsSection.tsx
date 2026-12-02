import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'ALL' | ProjectItem['category'];

interface LightboxPayload {
  items: { src: string; alt: string; caption?: string }[];
  index: number;
  title: string;
}

function ProjectCard({
  project,
  defaultExpanded = true,
  onZoomImage,
  onOpenDocsModal,
}: {
  project: ProjectItem;
  defaultExpanded?: boolean;
  onZoomImage: (payload: LightboxPayload) => void;
  onOpenDocsModal?: () => void;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="anime-panel relative border p-6 transition hover:border-red-700/50 dark:hover:border-red-500/55">
      <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-red-700 dark:border-red-500" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-mono text-lg font-extrabold tracking-tight text-stone-950 uppercase sm:text-xl dark:text-white">
            {project.title}
          </h4>
          <p className="mt-1 font-mono text-xs text-red-700 dark:text-red-400">
            ROLE: {project.role}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="border border-stone-900/20 px-2 py-0.5 text-stone-700 dark:border-white/20 dark:text-zinc-300">
            {project.year}
          </span>
          {project.statusBadge && (
            <span className="border border-red-700/45 bg-red-700/10 px-2.5 py-0.5 font-bold text-red-800 dark:border-red-500/45 dark:bg-red-600/15 dark:text-red-400">
              {project.statusBadge}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-red-700 hover:underline dark:text-red-400"
      >
        {expanded ? (
          <>
            <ChevronDown className="h-3.5 w-3.5" />
            [-] COLLAPSE
          </>
        ) : (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            [+] EXPAND DETAILS &amp; SCREENSHOTS
          </>
        )}
      </button>

      {expanded && (
        <div className="mt-4 space-y-4">
          <div>
            {project.subtitle && (
              <p className="font-mono text-xs italic text-stone-700 dark:text-zinc-200">
                {project.subtitle}
              </p>
            )}
            <p
              className={`${
                project.subtitle ? 'mt-1.5' : ''
              } text-sm leading-relaxed text-stone-600 dark:text-zinc-400`}
            >
              {project.summary}
            </p>
          </div>

          {project.builtHighlights.length > 0 && (
            <ul className="space-y-1.5">
              {project.builtHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 font-mono text-xs text-stone-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-500" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-stone-900/15 bg-stone-100/80 px-2.5 py-0.5 font-mono text-[11px] text-stone-800 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Multi-screenshot grid */}
          {project.screenshots.length > 0 && (
            <div
              className={`grid gap-3 ${
                project.screenshots.length <= 2
                  ? 'sm:grid-cols-2'
                  : project.screenshots.length === 6
                    ? 'sm:grid-cols-2 lg:grid-cols-3'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.alt}
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      items: project.screenshots,
                      index: idx,
                      title: project.title,
                    })
                  }
                  className="group relative overflow-hidden border border-stone-900/20 bg-black text-left dark:border-white/15"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="aspect-[2/1] w-full bg-zinc-950 object-contain transition duration-300 group-hover:scale-[1.02]"
                  />
                  {shot.caption && (
                    <span className="block truncate border-t border-white/10 bg-[#08080B] px-2 py-1 font-mono text-[10px] text-zinc-300">
                      {shot.caption}
                    </span>
                  )}
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 border border-red-500/45 bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-red-400" />
                    ZOOM
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
                rel={project.demoUrl.startsWith('#') ? undefined : 'noreferrer'}
                className="inline-flex items-center gap-1.5 border border-red-700 bg-red-700 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-white transition hover:bg-red-800 dark:border-red-600 dark:bg-red-600 dark:hover:bg-red-500"
              >
                LIVE DEMO
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.docsAnchor && onOpenDocsModal && (
              <button
                type="button"
                onClick={onOpenDocsModal}
                className="inline-flex items-center gap-1.5 border border-red-700/45 bg-red-700/10 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-red-800 transition hover:bg-red-700 hover:text-white dark:border-red-500/45 dark:bg-red-600/12 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" />
                CAPSTONE DOCS
              </button>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-stone-900/20 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-stone-800 transition hover:border-red-700 dark:border-white/20 dark:text-zinc-200 dark:hover:border-red-500"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-red-700 dark:text-red-400" />
                GITHUB REPOSITORY
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function ProjectsSection({ onOpenDocsModal }: { onOpenDocsModal: () => void }) {
  const [filter, setFilter] = useState<ProjectFilter>('ALL');
  const [zoomedShot, setZoomedShot] = useState<LightboxPayload | null>(null);

  useEffect(() => {
    if (!zoomedShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedShot(null);
      if (e.key === 'ArrowRight') {
        setZoomedShot((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setZoomedShot((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedShot]);

  const filtered =
    filter === 'ALL' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);

  const featuredProjects = filtered.filter((p) => p.featured);
  const otherProjects = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-stone-900/12 py-14 sm:py-16 dark:border-white/12"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            制作実績 // ARCHIVE
          </span>
          <h2 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            PROJECT<span className="text-red-700 dark:text-red-500">S</span>
          </h2>
          <p className="mt-1 font-mono text-xs text-stone-600 dark:text-zinc-400">
            Showing {filtered.length} of {PROJECTS_DATA.length} builds (including CMI Careband &amp;
            QuickFill)
          </p>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
          &gt;&gt; TECHNICAL_WORK_03
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {(['ALL', 'Capstone', 'Web Apps'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider uppercase transition ${
              filter === cat
                ? 'border-red-700 bg-red-700 text-white dark:border-red-600 dark:bg-red-600'
                : 'border-stone-900/20 bg-white text-stone-700 hover:border-red-700 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-red-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {featuredProjects.length > 0 && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
            <span className="inline-block h-2 w-2 bg-red-700 dark:bg-red-500" />
            FEATURED / CAPSTONE PROJECT
          </h3>
          {featuredProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              defaultExpanded
              onZoomImage={setZoomedShot}
              onOpenDocsModal={onOpenDocsModal}
            />
          ))}
        </div>
      )}

      {otherProjects.length > 0 && (
        <>
          <div className="section-divider my-10 text-stone-500 dark:text-zinc-500">
            その他 // OTHER PROJECTS
          </div>
          <div className="space-y-4">
            {otherProjects.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                defaultExpanded
                onZoomImage={setZoomedShot}
                onOpenDocsModal={onOpenDocsModal}
              />
            ))}
          </div>
        </>
      )}

      {/* Lightbox Modal */}
      {zoomedShot && zoomedShot.items[zoomedShot.index] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedShot(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-white/25 bg-[#08080B]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-3 font-mono text-xs text-white">
              <span className="truncate">
                {zoomedShot.title} —{' '}
                <span className="text-red-400">
                  {zoomedShot.items[zoomedShot.index].caption ??
                    zoomedShot.items[zoomedShot.index].alt}
                </span>{' '}
                ({zoomedShot.index + 1}/{zoomedShot.items.length})
              </span>
              <div className="flex items-center gap-2">
                {zoomedShot.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedShot((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index - 1 + prev.items.length) % prev.items.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous screenshot"
                      className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-zinc-200 hover:border-red-500"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedShot((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
                        )
                      }
                      aria-label="Next screenshot"
                      className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-zinc-200 hover:border-red-500"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setZoomedShot(null)}
                  aria-label="Close zoom modal"
                  className="inline-flex h-7 w-7 items-center justify-center bg-red-600 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img
              src={zoomedShot.items[zoomedShot.index].src}
              alt={zoomedShot.items[zoomedShot.index].alt}
              className="max-h-[78vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
