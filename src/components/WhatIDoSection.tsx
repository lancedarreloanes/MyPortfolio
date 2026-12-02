import { CheckCircle2, Database, Layers, Server, Workflow } from 'lucide-react';
import { CAPABILITIES_DATA, SKILL_GROUPS, type CapabilityItem } from '../data/portfolioData';

function CapabilityIcon({ icon }: { icon: CapabilityItem['icon'] }) {
  const cls = 'h-5 w-5 text-blue-600 dark:text-sky-400';
  switch (icon) {
    case 'layout':
      return <Layers className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'workflow':
      return <Workflow className={cls} />;
  }
}

export function WhatIDoSection() {
  return (
    <section
      id="what-i-do"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            01 · Capabilities & Engineering Craft
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            What I do & how I build
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
            From component design systems to database migrations and CI pipelines, I focus on
            maintainable architectures that ship fast and stay observable in production.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CAPABILITIES_DATA.map((item) => (
            <article
              key={item.id}
              className="group glass-card flex flex-col justify-between rounded-2xl border border-slate-200/90 p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:hover:border-white/20"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-600/15 bg-blue-50 dark:border-sky-400/20 dark:bg-sky-400/10">
                    <CapabilityIcon icon={item.icon} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {item.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/10">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Categorized Core Stack */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 md:grid-cols-3 dark:border-white/10 dark:bg-zinc-900/60">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200/80 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
