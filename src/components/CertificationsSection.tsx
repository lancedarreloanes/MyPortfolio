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
      className="border-b border-emerald-800/20 py-14 sm:py-16 dark:border-green-500/20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
          CREDENTIALS
        </h2>
        <span className="font-mono text-xs tracking-wider text-emerald-700/75 dark:text-green-500/70">
          &gt;&gt; CLEARANCE_FILE_05
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['ALL', 'DEVELOPMENT', 'CLOUD & DEVOPS', 'SYSTEMS & DATA', 'EVENTS'] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider transition ${
                filter === cat
                  ? 'border-emerald-700 bg-emerald-700 text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black'
                  : 'border-emerald-800/25 bg-white text-slate-700 hover:border-emerald-600 dark:border-green-500/25 dark:bg-black/60 dark:text-green-400 dark:hover:border-green-400'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <p className="mt-4 font-mono text-[11px] tracking-wider text-slate-500 dark:text-green-500/70">
        [ SHOWING {certs.length} OF {CERTIFICATIONS_DATA.length} RECORDS ]
      </p>

      {/* 4-Column Certificate Grid */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelectedCert(cert)}
            className="group cyber-panel flex flex-col justify-between border p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-[0_0_20px_rgba(34,197,94,0.16)] dark:hover:border-[#22C55E]"
          >
            <div>
              {/* Certificate Visual Thumbnail */}
              <div className="relative mb-3 aspect-[4/2.7] overflow-hidden border border-emerald-800/20 bg-gradient-to-br from-slate-100 to-emerald-50 p-3 dark:border-green-500/25 dark:from-[#07120A] dark:to-[#040906]">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <Award className="h-5 w-5 text-emerald-700 dark:text-[#22C55E]" />
                      <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-wider text-emerald-700/80 dark:text-green-400/80">
                        {cert.credentialId}
                      </div>
                      <div className="mt-0.5 line-clamp-2 font-mono text-[11px] font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <h3 className="font-mono text-xs font-bold leading-snug text-emerald-800 uppercase group-hover:underline dark:text-[#22C55E]">
                {cert.title}
              </h3>
            </div>

            <div className="mt-2 font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-zinc-400">
              {cert.issuer} · {cert.issuedDate}
            </div>
          </button>
        ))}
      </div>

      {/* Technical Skills Readout */}
      <div className="section-divider my-10 text-emerald-700/70 dark:text-green-500/60">
        TECHNICAL SKILLS
      </div>

      <div className="cyber-panel space-y-5 border p-6">
        {TECHNICAL_SKILLS_DETAIL.map((group) => (
          <div key={group.groupTitle}>
            <h3 className="font-mono text-xs font-bold tracking-widest text-emerald-700 dark:text-[#22C55E]">
              {group.groupTitle}
            </h3>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              {group.rows.map((row) => (
                <li key={row.label} className="text-slate-700 dark:text-zinc-300">
                  <span className="font-semibold text-emerald-700 dark:text-[#22C55E]">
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
            className="cyber-panel w-full max-w-2xl border border-emerald-600/40 p-6 shadow-2xl dark:border-[#22C55E]/50"
          >
            <div className="flex items-center justify-between border-b border-emerald-800/20 pb-3 dark:border-green-500/25">
              <span className="font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                CREDENTIAL_RECORD // {selectedCert.credentialId}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 items-center justify-center border border-emerald-800/30 text-slate-700 hover:bg-emerald-500/10 dark:border-green-500/35 dark:text-green-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="mb-4 max-h-80 w-full border border-emerald-800/25 object-contain dark:border-green-500/30"
                />
              ) : (
                <div className="mb-4 border border-emerald-800/25 bg-emerald-500/5 p-6 dark:border-green-500/30 dark:bg-green-500/5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
                      {selectedCert.issuer}
                    </span>
                    <Award className="h-6 w-6 text-emerald-600 dark:text-[#22C55E]" />
                  </div>
                  <h4 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">
                    {selectedCert.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs text-slate-600 dark:text-zinc-400">
                    Awarded to {PROFILE_DATA.fullName} · {selectedCert.issuedDate}
                  </p>
                </div>
              )}

              <p className="text-sm text-slate-600 dark:text-zinc-300">{selectedCert.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-emerald-700/30 px-2.5 py-0.5 font-mono text-[11px] text-emerald-800 dark:border-green-500/35 dark:text-green-300"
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
                    className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-4 py-2 font-mono text-xs font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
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
