import { useEffect, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, X } from 'lucide-react';
import {
  CERTIFICATIONS_DATA,
  PROFILE_DATA,
  TECHNICAL_SKILLS_DETAIL,
  type CertificationItem,
} from '../data/portfolioData';

type CertFilter = 'ALL' | CertificationItem['category'];

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertFilter>('ALL');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const certs =
    filter === 'ALL'
      ? CERTIFICATIONS_DATA
      : CERTIFICATIONS_DATA.filter((c) => c.category === filter);

  return (
    <section
      id="credentials"
      className="border-b border-stone-900/12 py-14 sm:py-16 dark:border-white/12"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] tracking-[0.26em] text-red-700 uppercase dark:text-red-500">
            認定 // CERTIFICATIONS
          </span>
          <h2 className="mt-1 font-mono text-3xl font-extrabold italic tracking-tight text-stone-950 sm:text-4xl dark:text-white">
            CREDENTIAL<span className="text-red-700 dark:text-red-500">S</span>
          </h2>
        </div>
        <span className="font-mono text-xs tracking-wider text-stone-500 dark:text-zinc-400">
          &gt;&gt; CLEARANCE_FILE_05
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['ALL', 'NETWORKING & CYBER', 'AI & DATA', 'WORKSHOP'] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider transition ${
                filter === cat
                  ? 'border-red-700 bg-red-700 text-white dark:border-red-600 dark:bg-red-600'
                  : 'border-stone-900/20 bg-white text-stone-700 hover:border-red-700 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-red-500'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <p className="mt-4 font-mono text-[11px] tracking-wider text-stone-500 dark:text-zinc-400">
        [ SHOWING {certs.length} OF {CERTIFICATIONS_DATA.length} RECORDS ]
      </p>

      {/* 4-Column Certificate Grid */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelectedCert(cert)}
            className="group anime-panel flex flex-col justify-between border p-4 text-left transition hover:-translate-y-0.5 hover:border-red-700 hover:shadow-[0_0_20px_rgba(220,38,38,0.16)] dark:hover:border-red-500"
          >
            <div>
              <div
                className={`relative mb-3 aspect-[4/2.8] overflow-hidden border border-stone-900/15 dark:border-white/15 ${
                  cert.imageUrl
                    ? 'bg-white'
                    : 'bg-gradient-to-br from-stone-100 to-red-50/60 p-3 dark:from-zinc-950 dark:to-red-950/20'
                }`}
              >
                {cert.imageUrl ? (
                  <>
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />
                    {cert.badgeImageUrl && (
                      <img
                        src={cert.badgeImageUrl}
                        alt={`${cert.title} Verified Badge`}
                        className="absolute right-1.5 bottom-1.5 h-11 w-11 rounded-md border border-stone-900/20 bg-white p-0.5 shadow-md"
                      />
                    )}
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <Award className="h-5 w-5 text-red-700 dark:text-red-500" />
                      <BadgeCheck className="h-4 w-4 text-red-700 dark:text-red-400" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-wider text-red-700 dark:text-red-400">
                        {cert.credentialId}
                      </div>
                      <div className="mt-0.5 line-clamp-2 font-mono text-[11px] font-bold text-stone-900 dark:text-white">
                        {cert.title}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <h3 className="font-mono text-xs font-bold leading-snug text-red-800 uppercase group-hover:underline dark:text-red-400">
                {cert.title}
              </h3>
            </div>

            <div className="mt-2 font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-zinc-400">
              {cert.issuer} · {cert.issuedDate}
            </div>
          </button>
        ))}
      </div>

      {/* Technical Skills Readout */}
      <div className="section-divider my-10 text-stone-500 dark:text-zinc-500">
        技術 // TECHNICAL SKILLS
      </div>

      <div className="anime-panel space-y-5 border p-6">
        {TECHNICAL_SKILLS_DETAIL.map((group) => (
          <div key={group.groupTitle}>
            <h3 className="font-mono text-xs font-bold tracking-widest text-red-700 dark:text-red-500">
              {group.groupTitle}
            </h3>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              {group.rows.map((row) => (
                <li key={row.label} className="text-stone-700 dark:text-zinc-300">
                  <span className="font-semibold text-red-700 dark:text-red-400">
                    &gt;&gt; {row.label}:
                  </span>{' '}
                  {row.items}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="anime-panel w-full max-w-2xl border border-red-700/45 p-6 shadow-2xl dark:border-red-500/50"
          >
            <div className="flex items-center justify-between border-b border-stone-900/15 pb-3 dark:border-white/15">
              <span className="font-mono text-xs font-bold tracking-wider text-red-700 dark:text-red-400">
                CREDENTIAL_RECORD // {selectedCert.credentialId}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 items-center justify-center border border-stone-900/20 text-stone-700 hover:bg-red-700/10 dark:border-white/20 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="mb-4 max-h-[62vh] w-full border border-stone-900/20 bg-white object-contain dark:border-white/15"
                />
              ) : (
                <div className="mb-4 border border-stone-900/20 bg-red-700/5 p-6 dark:border-white/15 dark:bg-red-600/8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-red-700 dark:text-red-400">
                      {selectedCert.issuer}
                    </span>
                    <Award className="h-6 w-6 text-red-700 dark:text-red-500" />
                  </div>
                  <h4 className="mt-3 text-xl font-bold text-stone-950 dark:text-white">
                    {selectedCert.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs text-stone-600 dark:text-zinc-400">
                    Awarded to {PROFILE_DATA.fullName} · {selectedCert.issuedDate}
                  </p>
                </div>
              )}

              {selectedCert.badgeImageUrl && (
                <div className="mb-4 flex items-center gap-3.5 border border-stone-900/15 bg-stone-100/70 p-3 dark:border-white/15 dark:bg-white/5">
                  <img
                    src={selectedCert.badgeImageUrl}
                    alt={`${selectedCert.title} Verified Digital Badge`}
                    className="h-16 w-16 shrink-0 rounded-md bg-white p-0.5 shadow-sm"
                  />
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-red-700 dark:text-red-400">
                      VERIFIED DIGITAL BADGE
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-stone-950 dark:text-white">
                      {selectedCert.title}
                    </div>
                    <div className="font-mono text-[11px] text-stone-600 dark:text-zinc-400">
                      {selectedCert.issuer} · {selectedCert.issuedDate}
                    </div>
                  </div>
                </div>
              )}

              <p className="text-sm text-stone-600 dark:text-zinc-300">{selectedCert.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-stone-900/15 px-2.5 py-0.5 font-mono text-[11px] text-stone-800 dark:border-white/15 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {selectedCert.verifyUrl && (
                <div className="mt-5 flex justify-end">
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-red-700 bg-red-700 px-4 py-2 font-mono text-xs font-bold text-white dark:border-red-600 dark:bg-red-600"
                  >
                    VERIFY CREDENTIAL
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
