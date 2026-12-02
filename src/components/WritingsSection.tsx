import { ArrowUpRight, BookMarked, PenLine } from 'lucide-react';
import { PROFILE_DATA, WRITINGS_DATA } from '../data/portfolioData';

export function WritingsSection() {
  const linkedinArticlesUrl = PROFILE_DATA.socials.linkedin
    ? `${PROFILE_DATA.socials.linkedin.replace(/\/$/, '')}/recent-activity/all/`
    : 'https://www.linkedin.com';

  return (
    <section
      id="writings"
      className="border-b border-stone-900/12 py-14 sm:py-16 dark:border-white/12"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            記事 // LINKEDIN BLOGS &amp; NOTES
          </span>
          <h2 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            WRITING<span className="text-red-700 dark:text-red-500">S</span>
          </h2>
          <p className="mt-1 font-mono text-xs text-stone-600 dark:text-zinc-400">
            Technical notes, reflections, and articles published on LinkedIn
          </p>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
          &gt;&gt; PUBLICATIONS_LOG_04
        </span>
      </div>

      {/* LinkedIn Articles Hub Card */}
      <div className="anime-panel relative border p-6">
        <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-red-700 dark:border-red-500" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-red-700 dark:text-red-400">
              <PenLine className="h-3.5 w-3.5" />
              <span>LINKEDIN // ARTICLES &amp; TECHNICAL BLOGS</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-stone-950 dark:text-white">
              Networking, Data Analytics &amp; Engineering Notes on LinkedIn
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
              I share study notes, hands-on lab takeaways, and build reflections around network
              infrastructure, Cisco Packet Tracer labs, SQL &amp; data visualization, and systems
              like CMI Careband directly on my LinkedIn profile.
            </p>
          </div>

          <a
            href={linkedinArticlesUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 border border-red-700 bg-red-700 px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition hover:bg-red-800 dark:border-red-600 dark:bg-red-600 dark:hover:bg-red-500"
          >
            READ ON LINKEDIN
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Topics covered */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-900/12 pt-4 dark:border-white/12">
          <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-400">
            TOPICS:
          </span>
          {[
            'Network Engineering',
            'Data Analytics & SQL',
            'Cyber Threat Management',
            'IoT Telemetry',
          ].map((topic) => (
            <span
              key={topic}
              className="border border-stone-900/15 bg-stone-100/80 px-2.5 py-0.5 font-mono text-[11px] text-stone-800 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Published LinkedIn Articles Grid (automatically displays added blog links) */}
      {WRITINGS_DATA.length > 0 && (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {WRITINGS_DATA.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="anime-panel group relative flex flex-col justify-between border p-5 transition hover:-translate-y-0.5 hover:border-red-700/60 dark:hover:border-red-500/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="border border-red-700/35 bg-red-700/10 px-2 py-0.5 font-bold text-red-800 dark:border-red-500/40 dark:bg-red-600/15 dark:text-red-400">
                    {post.platform}
                  </span>
                  <span className="text-stone-500 dark:text-zinc-400">
                    {post.publishedDate}
                    {post.readTime ? ` · ${post.readTime}` : ''}
                  </span>
                </div>

                <h4 className="mt-3 flex items-start gap-2 text-base font-bold text-stone-950 group-hover:text-red-700 dark:text-white dark:group-hover:text-red-400">
                  <BookMarked className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-500" />
                  <span>{post.title}</span>
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
                  {post.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-900/12 pt-3 dark:border-white/12">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-stone-900/15 px-2 py-0.5 font-mono text-[10px] text-stone-600 dark:border-white/15 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-red-700 dark:text-red-400">
                  READ
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
