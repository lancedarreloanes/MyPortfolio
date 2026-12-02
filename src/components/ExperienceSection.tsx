import { LEADERSHIP_DATA, WORK_EXPERIENCE_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-stone-900/12 py-14 sm:py-16 dark:border-white/12"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            経歴 // CHRONICLE
          </span>
          <h2 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            EXPERIENCE<span className="text-red-700 dark:text-red-500">_LOG</span>
          </h2>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
          &gt;&gt; SERVICE_RECORD_02
        </span>
      </div>

      {/* Work Experience */}
      <div>
        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
          <span className="inline-block h-2 w-2 bg-red-700 dark:bg-red-500" />
          WORK EXPERIENCE
        </h3>

        <div className="space-y-4">
          {WORK_EXPERIENCE_DATA.map((item) => (
            <article key={item.id} className="anime-panel border p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-stone-950 dark:text-white">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-xs tracking-wider text-red-700 uppercase dark:text-red-400">
                    {item.organization}
                  </p>
                </div>
                <div className="text-right font-mono text-[11px]">
                  <div className="text-stone-600 dark:text-zinc-400">{item.timeframe}</div>
                  <span className="mt-1 inline-block border border-red-700/35 bg-red-700/10 px-2 py-0.5 text-[10px] font-bold text-red-800 dark:border-red-500/40 dark:text-red-400">
                    {item.badge}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-stone-900/12 pt-4 font-mono text-xs text-stone-700 dark:border-white/12 dark:text-zinc-300">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-red-700 dark:text-red-500">&gt;&gt;</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="section-divider my-10 text-stone-500 dark:text-zinc-500">
        活動 // ACADEMIC &amp; TECH ACTIVITIES
      </div>

      {/* Academic & Tech Activities */}
      <div>
        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
          <span className="inline-block h-2 w-2 bg-red-700 dark:bg-red-500" />
          SCHOOL &amp; TECH ACTIVITIES
        </h3>

        <div className="space-y-4">
          {LEADERSHIP_DATA.map((item) => (
            <article key={item.id} className="anime-panel border p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-stone-950 dark:text-white">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-xs text-red-700 dark:text-red-400">
                    {item.organization} // {item.timeframe}
                  </p>
                </div>
                <span className="border border-red-700/35 bg-red-700/10 px-2.5 py-1 font-mono text-[10px] font-bold text-red-800 dark:border-red-500/40 dark:text-red-400">
                  {item.badge}
                </span>
              </div>

              <ul className="mt-3 space-y-1 text-sm text-stone-600 dark:text-zinc-300">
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
