import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FolderGit2,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'ALL' | ProjectItem['category'];

function ProjectCard({
  project,
  defaultExpanded = true,
  onZoomImage,
}: {
  project: ProjectItem;
  defaultExpanded?: boolean;
  onZoomImage: (img: { src: string; alt: string; title: string }) => void;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="cyber-panel border p-6 transition hover:border-emerald-600/50 dark:hover:border-green-400/55">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-mono text-lg font-extrabold tracking-tight text-slate-950 uppercase sm:text-xl dark:text-white">
            {project.title}
          </h4>
          <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-[#22C55E]">
            ROLE: {project.role}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="border border-emerald-700/30 px-2 py-0.5 text-slate-700 dark:border-green-500/30 dark:text-zinc-300">
            {project.year}
          </span>
          {project.statusBadge && (
            <span className="border border-emerald-700/45 bg-emerald-500/10 px-2.5 py-0.5 font-bold text-emerald-800 dark:border-green-500/45 dark:text-[#22C55E]">
              {project.statusBadge}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-700 hover:underline dark:text-[#22C55E]"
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
            <p className="font-mono text-xs italic text-slate-700 dark:text-zinc-200">
              {project.subtitle}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {project.summary}
            </p>
          </div>

          <ul className="space-y-1.5">
            {project.builtHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 font-mono text-xs text-slate-700 dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#22C55E]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-emerald-700/30 bg-emerald-500/5 px-2.5 py-0.5 font-mono text-[11px] text-emerald-800 dark:border-green-500/35 dark:text-green-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Multi-screenshot grid */}
          {project.screenshots.length > 0 && (
            <div
              className={`grid gap-3 ${
                project.screenshots.length === 1
                  ? 'sm:grid-cols-2'
                  : project.screenshots.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {project.screenshots.map((shot) => (
                <button
                  key={shot.alt}
                  type="button"
                  onClick={() =>
                    onZoomImage({ src: shot.src, alt: shot.alt, title: project.title })
                  }
                  className="group relative overflow-hidden border border-emerald-800/25 bg-black text-left dark:border-green-500/30"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 border border-green-500/40 bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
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
                className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-white transition hover:bg-emerald-800 dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black dark:hover:bg-green-400"
              >
                LIVE DEMO
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.docsAnchor && (
              <a
                href={project.docsAnchor}
                className="inline-flex items-center gap-1.5 border border-emerald-700/45 bg-emerald-500/10 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-green-500/45 dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-black"
              >
                <BookOpen className="h-3.5 w-3.5" />
                CAPSTONE DOCS
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-emerald-700/40 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-slate-800 transition hover:border-emerald-600 dark:border-green-500/35 dark:text-zinc-200 dark:hover:border-green-400"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-emerald-700 dark:text-[#22C55E]" />
                GITHUB REPOSITORY
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('ALL');
  const [zoomedShot, setZoomedShot] = useState<{ src: string; alt: string; title: string } | null>(
    null
  );

  useEffect(() => {
    if (!zoomedShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedShot(null);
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
      className="border-b border-emerald-800/20 py-14 sm:py-16 dark:border-green-500/20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
            PROJECTS
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-600 dark:text-zinc-400">
            Showing {filtered.length} of {PROJECTS_DATA.length} builds (including CMI Careband &amp;
            QuickFill)
          </p>
        </div>
        <span className="font-mono text-xs tracking-wider text-emerald-700/75 dark:text-green-500/70">
          &gt;&gt; TECHNICAL_WORK_03
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {(['ALL', 'Capstone', 'Full-Stack', 'Frontend', 'Systems'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider uppercase transition ${
              filter === cat
                ? 'border-emerald-700 bg-emerald-700 text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black'
                : 'border-emerald-800/25 bg-white text-slate-700 hover:border-emerald-600 dark:border-green-500/25 dark:bg-black/60 dark:text-green-400 dark:hover:border-green-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {featuredProjects.length > 0 && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
            <span className="inline-block h-2 w-2 bg-emerald-600 dark:bg-[#22C55E]" />
            FEATURED / CAPSTONE PROJECT
          </h3>
          {featuredProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              defaultExpanded
              onZoomImage={setZoomedShot}
            />
          ))}
        </div>
      )}

      {otherProjects.length > 0 && (
        <>
          <div className="section-divider my-10 text-emerald-700/70 dark:text-green-500/60">
            OTHER PROJECTS
          </div>
          <div className="space-y-4">
            {otherProjects.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                defaultExpanded
                onZoomImage={setZoomedShot}
              />
            ))}
          </div>
        </>
      )}

      {/* Lightbox Modal */}
      {zoomedShot && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedShot(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl border border-green-500/40 bg-[#040805]"
          >
            <div className="flex items-center justify-between border-b border-green-500/25 px-4 py-3 font-mono text-xs text-white">
              <span>{zoomedShot.title}</span>
              <button
                type="button"
                onClick={() => setZoomedShot(null)}
                aria-label="Close zoom modal"
                className="inline-flex h-7 w-7 items-center justify-center border border-green-500/40 text-green-400 hover:bg-green-500/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomedShot.src}
              alt={zoomedShot.alt}
              className="max-h-[78vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
