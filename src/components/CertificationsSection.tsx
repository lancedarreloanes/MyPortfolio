import { useEffect, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, Eye, X } from 'lucide-react';
import {
  CERTIFICATIONS_DATA,
  PROFILE_DATA,
  type CertificationItem,
} from '../data/portfolioData';

type CertFilter = 'All' | CertificationItem['category'];

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertFilter>('All');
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
    filter === 'All'
      ? CERTIFICATIONS_DATA
      : CERTIFICATIONS_DATA.filter((c) => c.category === filter);

  return (
    <section
      id="certifications"
      className="border-b border-slate-200/80 bg-slate-100/50 py-16 sm:py-24 dark:border-white/10 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                04 · Certifications & Verified Credentials
              </p>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                {CERTIFICATIONS_DATA.length} Earned
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Certs & continuous technical training
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              Verified credentials across React frontend engineering, cloud infrastructure,
              backend APIs, and web application security.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                'All',
                'Frontend & Web',
                'Cloud & DevOps',
                'Backend & Data',
                'Security & Systems',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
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

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {certs.map((cert) => (
            <article
              key={cert.id}
              className="glass-card flex flex-col justify-between rounded-3xl border border-slate-200/90 p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg dark:border-white/10 dark:hover:border-white/20"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-600/20 bg-blue-50 text-blue-600 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                        {cert.issuer} · {cert.issuedDate}
                      </span>
                      <h3 className="text-base font-bold leading-snug text-slate-950 sm:text-lg dark:text-white">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                  <BadgeCheck
                    aria-label="Verified credential"
                    className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {cert.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">
                  ID: {cert.credentialId}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-300 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview Cert
                  </button>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Digital Certificate Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-zinc-950"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                Verified Certificate Preview
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="mb-5 w-full rounded-2xl border border-slate-200 object-contain dark:border-white/10"
                />
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 p-6 sm:p-8 dark:border-white/15 dark:from-zinc-900 dark:via-zinc-950 dark:to-sky-950/40">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                      {selectedCert.issuer}
                    </span>
                    <Award className="h-7 w-7 text-amber-500" />
                  </div>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                    Certificate of Completion
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-slate-950 dark:text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-zinc-300">
                    Awarded to <span className="font-semibold">{PROFILE_DATA.name}</span> · Issued{' '}
                    {selectedCert.issuedDate}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-zinc-400">
                    <span>Credential ID: {selectedCert.credentialId}</span>
                    <span>Category: {selectedCert.category}</span>
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Add your scanned PDF/PNG certificate image via <code className="font-mono">imageUrl</code> in{' '}
                  <code className="font-mono">portfolioData.ts</code>.
                </p>
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-sky-400 dark:text-zinc-950"
                >
                  Open Issuer Link
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
