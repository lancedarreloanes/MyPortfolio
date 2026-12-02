import { LEADERSHIP_DATA, WORK_EXPERIENCE_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-emerald-800/20 py-14 sm:py-16 dark:border-green-500/20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
          EXPERIENCE
        </h2>
        <span className="font-mono text-xs tracking-wider text-emerald-700/75 dark:text-green-500/70">
          &gt;&gt; SERVICE_RECORD_02
        </span>
      </div>

      {/* Work Experience */}
      <div>
        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
          <span className="inline-block h-2 w-2 bg-emerald-600 dark:bg-[#22C55E]" />
          WORK EXPERIENCE
        </h3>

        <div className="space-y-4">
          {WORK_EXPERIENCE_DATA.map((item) => (
            <article key={item.id} className="cyber-panel border p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-xs tracking-wider text-emerald-700 uppercase dark:text-green-400">
                    {item.organization}
                  </p>
                </div>
                <div className="text-right font-mono text-[11px]">
                  <div className="text-slate-600 dark:text-zinc-400">{item.timeframe}</div>
                  <span className="mt-1 inline-block border border-emerald-700/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:border-green-500/40 dark:text-[#22C55E]">
                    {item.badge}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-emerald-800/15 pt-4 font-mono text-xs text-slate-700 dark:border-green-500/20 dark:text-zinc-300">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-emerald-700 dark:text-[#22C55E]">&gt;&gt;</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="section-divider my-10 text-emerald-700/70 dark:text-green-500/60">
        LEADERSHIP &amp; ACTIVITIES
      </div>

      {/* Leadership & Activities */}
      <div>
        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
          <span className="inline-block h-2 w-2 bg-emerald-600 dark:bg-[#22C55E]" />
          LEADERSHIP &amp; ACTIVITIES
        </h3>

        <div className="space-y-4">
          {LEADERSHIP_DATA.map((item) => (
            <article key={item.id} className="cyber-panel border p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-xs text-emerald-700 dark:text-green-400">
                    {item.organization} // {item.timeframe}
                  </p>
                </div>
                <span className="border border-emerald-700/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800 dark:border-green-500/40 dark:text-[#22C55E]">
                  {item.badge}
                </span>
              </div>

              <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-zinc-300">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
