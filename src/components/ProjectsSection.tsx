import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';

type CategoryFilter = 'All' | ProjectItem['category'];

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const projects =
    filter === 'All' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                03 · All Projects Showcase
              </p>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                {PROJECTS_DATA.length} Builds
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Everything I&apos;ve built & shipped
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              Explore all featured full-stack platforms, frontend workspaces, and developer tools
              with live previews and source repositories.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Full-Stack', 'Frontend', 'Systems'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  filter === cat
                    ? 'bg-slate-950 text-white shadow-xs dark:bg-white dark:text-zinc-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group glass-card flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl dark:border-white/10 dark:hover:border-white/20"
            >
              <div>
                {/* Project Visual Banner */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200/80 bg-zinc-950 dark:border-white/10">
                  <img
                    src={project.thumbnailUrl}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-lg border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                        <Layers className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <span className="absolute top-3 right-3 rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                    {project.year} · {project.role}
                  </span>
                </div>

                <div className="p-6 pb-4">
                  <h3 className="text-xl font-bold leading-snug text-slate-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.builtHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/10">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30 dark:hover:text-white"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
                      rel={project.demoUrl.startsWith('#') ? undefined : 'noreferrer'}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-400 dark:text-zinc-950 dark:hover:bg-sky-300"
                    >
                      Live Preview
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
