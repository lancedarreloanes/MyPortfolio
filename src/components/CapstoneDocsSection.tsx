import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  ImagePlus,
  Images,
  Layers,
  Maximize2,
  Monitor,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAPSTONE_DATA,
  type CapstoneGalleryItem,
  type CapstoneModule,
} from '../data/portfolioData';

type ChapterId =
  | 'overview'
  | 'visuals'
  | 'what-i-do'
  | 'what-i-built'
  | 'architecture'
  | 'challenges'
  | 'build-log';

interface ChapterMeta {
  id: ChapterId;
  num: string;
  shortLabel: string;
}

const CHAPTERS: ChapterMeta[] = [
  { id: 'overview', num: '01', shortLabel: 'OVERVIEW' },
  { id: 'visuals', num: '02', shortLabel: 'LIVE FRONTEND PICS' },
  { id: 'what-i-do', num: '03', shortLabel: 'WHAT I DO (ROLE)' },
  { id: 'what-i-built', num: '04', shortLabel: 'WHAT I BUILT' },
  { id: 'architecture', num: '05', shortLabel: 'ARCHITECTURE' },
  { id: 'challenges', num: '06', shortLabel: 'CHALLENGES' },
  { id: 'build-log', num: '07', shortLabel: 'BUILD LOG & QA' },
];

export function CapstoneDocsContent({ inModal = false }: { inModal?: boolean }) {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('overview');
  const [showAllChapters, setShowAllChapters] = useState(false);
  const [moduleFilter, setModuleFilter] = useState<'ALL' | CapstoneModule['category']>('ALL');
  const [selectedNodeId, setSelectedNodeId] = useState(CAPSTONE_DATA.architecture.nodes[0].id);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const [galleryItems, setGalleryItems] = useState<CapstoneGalleryItem[]>(
    CAPSTONE_DATA.visualGallery
  );
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'gallery' | 'live-embed'>('gallery');
  const [customLiveUrl, setCustomLiveUrl] = useState(CAPSTONE_DATA.liveFrontendEmbedUrl ?? '');
  const uploadedUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      uploadedUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setSelectedImageIdx((prev) => (prev + 1) % galleryItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedImageIdx((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, galleryItems.length]);

  const selectedNode =
    CAPSTONE_DATA.architecture.nodes.find((n) => n.id === selectedNodeId) ??
    CAPSTONE_DATA.architecture.nodes[0];

  const filteredModules =
    moduleFilter === 'ALL'
      ? CAPSTONE_DATA.whatIBuilt.modules
      : CAPSTONE_DATA.whatIBuilt.modules.filter((m) => m.category === moduleFilter);

  const activeIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const activeVisual = galleryItems[selectedImageIdx] ?? galleryItems[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CAPSTONE_DATA.architecture.codeSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleAddScreenshot = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const added: CapstoneGalleryItem[] = [];
    Array.from(files).forEach((file, idx) => {
      const objectUrl = URL.createObjectURL(file);
      uploadedUrlsRef.current.push(objectUrl);
      added.push({
        id: `custom-${Date.now()}-${idx}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        category: 'Live Frontend',
        caption: 'Uploaded live frontend / capstone documentation screenshot.',
        imageUrl: objectUrl,
        alt: file.name,
        tags: ['Custom Upload', 'Live Preview'],
      });
    });
    setGalleryItems((prev) => {
      const next = [...prev, ...added];
      setSelectedImageIdx(prev.length);
      return next;
    });
    setPreviewTab('gallery');
  };

  const shouldRender = (id: ChapterId) => showAllChapters || activeChapter === id;

  return (
    <div className="space-y-6">
      {/* Capstone Status Banner */}
      <div className="cyber-panel border border-emerald-700/35 p-4 font-mono text-xs dark:border-[#22C55E]/40">
        <span className="font-bold text-emerald-700 dark:text-[#22C55E]">
          [ {CAPSTONE_DATA.status} ]{' '}
        </span>
        <span className="text-slate-700 dark:text-zinc-300">{CAPSTONE_DATA.readyNotice}</span>
      </div>

      {/* Capstone Header Card */}
      <div className="cyber-panel border p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="border border-emerald-700/35 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-800 dark:border-green-500/40 dark:text-[#22C55E]">
              {CAPSTONE_DATA.codename}
            </span>
            <span className="border border-emerald-700/25 px-2.5 py-1 text-slate-700 dark:border-green-500/25 dark:text-zinc-300">
              {CAPSTONE_DATA.timeline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllChapters((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-emerald-700/35 px-3 py-1.5 font-mono text-[11px] font-bold text-slate-800 transition hover:border-emerald-600 dark:border-green-500/35 dark:text-green-300"
            >
              <Layers className="h-3.5 w-3.5" />
              {showAllChapters ? 'FOCUSED CHAPTERS' : 'READ ALL CHAPTERS'}
            </button>
            <a
              href={CAPSTONE_DATA.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3 py-1.5 font-mono text-[11px] font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
            >
              <Globe className="h-3.5 w-3.5" />
              LIVE FRONTEND
            </a>
            <a
              href={CAPSTONE_DATA.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-emerald-700/35 px-3 py-1.5 font-mono text-[11px] font-bold text-slate-800 dark:border-green-500/35 dark:text-zinc-200"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-emerald-700 dark:text-[#22C55E]" />
              REPO
            </a>
          </div>
        </div>

        <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          {CAPSTONE_DATA.title}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {CAPSTONE_DATA.tagline}
        </p>

        <dl className="mt-5 grid gap-3 border-t border-emerald-800/15 pt-4 font-mono text-xs sm:grid-cols-3 dark:border-green-500/20">
          <div>
            <dt className="text-[10px] tracking-wider text-emerald-700/80 uppercase dark:text-green-500/70">
              [ MY ROLE ]
            </dt>
            <dd className="mt-1 font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.role}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-wider text-emerald-700/80 uppercase dark:text-green-500/70">
              [ TIMELINE ]
            </dt>
            <dd className="mt-1 font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.timeline}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-wider text-emerald-700/80 uppercase dark:text-green-500/70">
              [ SCOPE ]
            </dt>
            <dd className="mt-1 font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.teamStructure}
            </dd>
          </div>
        </dl>
      </div>

      {/* Live Frontend & Documentation Visuals Panel */}
      <div className="cyber-panel border p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
              <Images className="h-4 w-4" />
              LIVE FRONTEND &amp; DOCUMENTATION VISUALS
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
              Preview screenshots, zoom full-screen, or embed your deployed capstone URL.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-emerald-800/25 p-0.5 font-mono text-[11px] dark:border-green-500/30">
              <button
                type="button"
                onClick={() => setPreviewTab('gallery')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-bold transition ${
                  previewTab === 'gallery'
                    ? 'bg-emerald-700 text-white dark:bg-[#22C55E] dark:text-black'
                    : 'text-slate-700 dark:text-green-400'
                }`}
              >
                <Images className="h-3.5 w-3.5" />
                SCREENSHOTS ({galleryItems.length})
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('live-embed')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-bold transition ${
                  previewTab === 'live-embed'
                    ? 'bg-emerald-700 text-white dark:bg-[#22C55E] dark:text-black'
                    : 'text-slate-700 dark:text-green-400'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                LIVE EMBED
              </button>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 border border-emerald-700/40 bg-emerald-500/10 px-3 py-2 font-mono text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-green-500/40 dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-black">
              <ImagePlus className="h-3.5 w-3.5" />
              ADD DOC PICS
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={handleAddScreenshot}
              />
            </label>
          </div>
        </div>

        {previewTab === 'gallery' ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="group relative overflow-hidden border border-emerald-800/30 bg-black dark:border-green-500/35">
                <img
                  src={activeVisual.imageUrl}
                  alt={activeVisual.alt}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full screen image preview"
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 border border-green-500/40 bg-black/80 px-3 py-1 font-mono text-[11px] font-bold text-white hover:bg-black"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#22C55E]" />
                  ZOOM
                </button>
                <div className="border-t border-green-500/25 bg-[#040805] px-4 py-3 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#22C55E]">
                      {activeVisual.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeVisual.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-green-500/30 px-2 py-0.5 font-mono text-[10px] text-green-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h5 className="mt-1 text-sm font-bold">{activeVisual.title}</h5>
                  <p className="mt-0.5 text-xs text-zinc-400">{activeVisual.caption}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 lg:col-span-4">
              {galleryItems.map((item, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`flex items-center gap-3 border p-2.5 text-left transition ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-500/10 dark:border-[#22C55E] dark:bg-green-500/10'
                        : 'border-emerald-800/20 hover:border-emerald-600/50 dark:border-green-500/20 dark:hover:border-green-400/50'
                    }`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      className="h-14 w-22 shrink-0 border border-emerald-800/20 object-cover dark:border-green-500/25"
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-[#22C55E]">
                        {item.category}
                      </span>
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="line-clamp-2 text-[11px] text-slate-500 dark:text-zinc-400">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="url"
                value={customLiveUrl}
                onChange={(e) => setCustomLiveUrl(e.target.value)}
                placeholder="Paste your live CMI Careband frontend URL (https://...)"
                className="min-w-[260px] flex-1 border border-emerald-800/25 bg-white px-3.5 py-2 font-mono text-xs text-slate-900 outline-none focus:border-emerald-600 dark:border-green-500/30 dark:bg-black/70 dark:text-white dark:focus:border-[#22C55E]"
              />
              {customLiveUrl && (
                <a
                  href={customLiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3.5 py-2 font-mono text-xs font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
                >
                  OPEN TAB
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {customLiveUrl.startsWith('https://') || customLiveUrl.startsWith('http://') ? (
              <div className="overflow-hidden border border-emerald-800/30 bg-white dark:border-green-500/30 dark:bg-black">
                <iframe
                  title="Live Capstone Frontend Preview"
                  src={customLiveUrl}
                  className="h-[440px] w-full"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="flex h-56 flex-col items-center justify-center border border-dashed border-emerald-800/35 p-6 text-center font-mono dark:border-green-500/35">
                <Monitor className="h-7 w-7 text-emerald-700 dark:text-[#22C55E]" />
                <p className="mt-2.5 text-xs font-bold text-slate-900 dark:text-white">
                  LIVE FRONTEND EMBED READY
                </p>
                <p className="mt-1 max-w-md text-[11px] text-slate-500 dark:text-zinc-400">
                  Paste a live HTTPS URL above or set liveFrontendEmbedUrl in portfolioData.ts.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Two-Column Documentation Index & Chapters */}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        <aside className={`lg:col-span-4 ${inModal ? '' : 'lg:sticky lg:top-8'}`}>
          <div className="cyber-panel border p-4">
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[11px]">
              <span className="font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                DOCS_INDEX
              </span>
              <span className="text-slate-500 dark:text-zinc-500">{CHAPTERS.length} CHAPTERS</span>
            </div>

            <nav className="space-y-1" aria-label="Capstone documentation chapters">
              {CHAPTERS.map((chapter) => {
                const isSelected = !showAllChapters && activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      setShowAllChapters(false);
                      setActiveChapter(chapter.id);
                    }}
                    className={`flex w-full items-center gap-3 border px-3 py-2 text-left font-mono text-xs transition ${
                      isSelected
                        ? 'border-emerald-700 bg-emerald-700 font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black'
                        : 'border-transparent text-slate-700 hover:border-emerald-800/25 hover:bg-emerald-500/5 dark:text-zinc-300 dark:hover:border-green-500/30'
                    }`}
                  >
                    <span>{chapter.num}</span>
                    <span className="truncate">{chapter.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="space-y-5 lg:col-span-8">
          {shouldRender('overview') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <FileText className="h-4 w-4" />
                CHAPTER 01 // OVERVIEW &amp; PROBLEM STATEMENT
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="border border-emerald-800/20 p-4 dark:border-green-500/20">
                  <h5 className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                    &gt;&gt; PROBLEM STATEMENT
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {CAPSTONE_DATA.overview.problemStatement}
                  </p>
                </div>
                <div className="border border-emerald-800/20 p-4 dark:border-green-500/20">
                  <h5 className="font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
                    &gt;&gt; SOLUTION APPROACH
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {CAPSTONE_DATA.overview.solutionApproach}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CAPSTONE_DATA.overview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-emerald-800/20 p-3 dark:border-green-500/20"
                  >
                    <div className="font-mono text-base font-extrabold text-emerald-700 dark:text-[#22C55E]">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                      {metric.label}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {shouldRender('visuals') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <Images className="h-4 w-4" />
                CHAPTER 02 // LIVE FRONTEND &amp; UI SCREENSHOTS
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedImageIdx(idx);
                      setLightboxOpen(true);
                    }}
                    className="group overflow-hidden border border-emerald-800/25 text-left transition hover:border-emerald-600 dark:border-green-500/25 dark:hover:border-[#22C55E]"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="p-3 font-mono text-xs">
                      <div className="text-[10px] text-emerald-700 dark:text-[#22C55E]">
                        {item.category}
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white">{item.title}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {shouldRender('what-i-do') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <Wrench className="h-4 w-4" />
                CHAPTER 03 // MY ROLE &amp; WHAT I DO
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                {CAPSTONE_DATA.whatIDo.intro}
              </p>

              <div className="mt-4 space-y-3">
                {CAPSTONE_DATA.whatIDo.responsibilities.map((resp) => (
                  <div
                    key={resp.area}
                    className="border border-emerald-800/20 p-4 dark:border-green-500/20"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-bold text-slate-950 dark:text-white">{resp.area}</span>
                      <span className="font-bold text-emerald-700 dark:text-[#22C55E]">
                        {resp.ownershipPercent}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-zinc-900">
                      <div
                        className="h-full bg-emerald-600 dark:bg-[#22C55E]"
                        style={{ width: `${resp.ownershipPercent}%` }}
                      />
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-zinc-400">
                      {resp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {shouldRender('what-i-built') && (
            <section className="cyber-panel border p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                  <Sparkles className="h-4 w-4" />
                  CHAPTER 04 // WHAT I BUILT
                </div>

                <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {(['ALL', 'Frontend', 'Backend', 'Hardware / IoT', 'Security'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setModuleFilter(cat)}
                        className={`border px-2.5 py-1 font-bold ${
                          moduleFilter === cat
                            ? 'border-emerald-700 bg-emerald-700 text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black'
                            : 'border-emerald-800/25 text-slate-600 dark:border-green-500/25 dark:text-green-400'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {filteredModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="border border-emerald-800/20 p-4 dark:border-green-500/20"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-bold text-slate-950 dark:text-white">{mod.name}</span>
                      <span className="border border-emerald-700/35 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:border-green-500/40 dark:text-[#22C55E]">
                        {mod.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{mod.summary}</p>
                    <ul className="mt-2 space-y-1">
                      {mod.keyDetails.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 font-mono text-xs text-slate-700 dark:text-zinc-300"
                        >
                          <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-emerald-700 dark:text-[#22C55E]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {shouldRender('architecture') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <Code2 className="h-4 w-4" />
                CHAPTER 05 // SYSTEM ARCHITECTURE
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                {CAPSTONE_DATA.architecture.intro}
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {CAPSTONE_DATA.architecture.nodes.map((node) => {
                  const active = node.id === selectedNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`border p-3 text-left transition ${
                        active
                          ? 'border-emerald-600 bg-emerald-500/10 dark:border-[#22C55E] dark:bg-green-500/15'
                          : 'border-emerald-800/20 hover:border-emerald-600/40 dark:border-green-500/20'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-[#22C55E]">
                        {node.layer}
                      </span>
                      <div className="mt-1 text-xs font-bold text-slate-950 dark:text-white">
                        {node.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                        {node.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border border-emerald-800/25 p-4 dark:border-green-500/25">
                <h5 className="font-mono text-xs font-bold text-emerald-700 dark:text-[#22C55E]">
                  {selectedNode.layer} — {selectedNode.title}
                </h5>
                <ul className="mt-2.5 space-y-1">
                  {selectedNode.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-mono text-xs text-slate-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-[#22C55E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-xs text-slate-600 dark:text-zinc-400">
                  &gt;&gt; FLOW: {selectedNode.dataFlow}
                </p>
              </div>

              <div className="mt-4 overflow-hidden border border-green-500/30 bg-[#020503] text-zinc-100">
                <div className="flex items-center justify-between border-b border-green-500/20 px-3.5 py-2 font-mono text-[11px]">
                  <span className="text-green-400">{CAPSTONE_DATA.architecture.codeSnippetTitle}</span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 border border-green-500/35 px-2 py-0.5 text-[10px] text-green-300 hover:bg-green-500/15"
                  >
                    {copiedSnippet ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedSnippet ? 'COPIED' : 'COPY'}
                  </button>
                </div>
                <pre className="overflow-x-auto p-3.5 font-mono text-xs text-green-200">
                  <code>{CAPSTONE_DATA.architecture.codeSnippet}</code>
                </pre>
              </div>
            </section>
          )}

          {shouldRender('challenges') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <ShieldCheck className="h-4 w-4" />
                CHAPTER 06 // CHALLENGES &amp; TRADE-OFFS
              </div>
              <div className="mt-4 space-y-3">
                {CAPSTONE_DATA.challenges.map((item) => (
                  <div
                    key={item.title}
                    className="border border-emerald-800/20 p-4 dark:border-green-500/20"
                  >
                    <h5 className="font-mono text-xs font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h5>
                    <div className="mt-2 grid gap-3 text-xs sm:grid-cols-3">
                      <div>
                        <span className="font-mono font-bold text-rose-500">CHALLENGE:</span>
                        <p className="mt-1 text-slate-600 dark:text-zinc-400">{item.problem}</p>
                      </div>
                      <div>
                        <span className="font-mono font-bold text-emerald-700 dark:text-[#22C55E]">
                          SOLUTION:
                        </span>
                        <p className="mt-1 text-slate-600 dark:text-zinc-400">{item.solution}</p>
                      </div>
                      <div>
                        <span className="font-mono font-bold text-emerald-700 dark:text-green-300">
                          OUTCOME:
                        </span>
                        <p className="mt-1 text-slate-600 dark:text-zinc-300">{item.outcome}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {shouldRender('build-log') && (
            <section className="cyber-panel border p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-700 dark:text-[#22C55E]">
                <BookOpen className="h-4 w-4" />
                CHAPTER 07 // BUILD LOG &amp; VERIFICATION
              </div>
              <div className="mt-4 space-y-3">
                {CAPSTONE_DATA.buildLog.map((m) => (
                  <div
                    key={m.phase}
                    className="border-l-2 border-emerald-600 pl-4 dark:border-[#22C55E]"
                  >
                    <div className="font-mono text-[11px] font-bold text-emerald-700 dark:text-[#22C55E]">
                      {m.phase} · {m.timeframe}
                    </div>
                    <div className="text-sm font-bold text-slate-950 dark:text-white">
                      {m.title}
                    </div>
                    {m.highlights.map((h) => (
                      <p key={h} className="font-mono text-xs text-slate-600 dark:text-zinc-400">
                        &gt;&gt; {h}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {!showAllChapters && (
            <div className="flex items-center justify-between gap-3 font-mono text-xs">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveChapter(CHAPTERS[Math.max(0, activeIndex - 1)].id)}
                className="inline-flex items-center gap-1 border border-emerald-800/30 px-3 py-1.5 font-bold text-slate-800 disabled:opacity-40 dark:border-green-500/35 dark:text-green-300"
              >
                <ChevronLeft className="h-4 w-4" />
                PREV
              </button>
              <span className="text-slate-500 dark:text-green-500/70">
                {activeIndex + 1} / {CHAPTERS.length}
              </span>
              <button
                type="button"
                disabled={activeIndex === CHAPTERS.length - 1}
                onClick={() =>
                  setActiveChapter(CHAPTERS[Math.min(CHAPTERS.length - 1, activeIndex + 1)].id)
                }
                className="inline-flex items-center gap-1 border border-emerald-800/30 px-3 py-1.5 font-bold text-slate-800 disabled:opacity-40 dark:border-green-500/35 dark:text-green-300"
              >
                NEXT
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && activeVisual && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-green-500/40 bg-[#040805]"
          >
            <div className="flex items-center justify-between border-b border-green-500/25 px-4 py-3 font-mono text-xs text-white">
              <span>{activeVisual.title}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIdx(
                      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="inline-flex h-7 w-7 items-center justify-center border border-green-500/35 text-green-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIdx((prev) => (prev + 1) % galleryItems.length)
                  }
                  aria-label="Next screenshot"
                  className="inline-flex h-7 w-7 items-center justify-center border border-green-500/35 text-green-400"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="inline-flex h-7 w-7 items-center justify-center bg-[#22C55E] text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img
              src={activeVisual.imageUrl}
              alt={activeVisual.alt}
              className="max-h-[75vh] w-full object-contain"
            />
            <p className="border-t border-green-500/20 px-4 py-2.5 font-mono text-xs text-zinc-400">
              {activeVisual.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function CapstoneDocsSection({ onOpenDocsModal }: { onOpenDocsModal: () => void }) {
  return (
    <section
      id="capstone-docs"
      className="border-b border-emerald-800/20 py-14 sm:py-16 dark:border-green-500/20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2 className="font-mono text-3xl font-extrabold italic tracking-tight text-emerald-700 sm:text-4xl dark:text-[#22C55E]">
            CAPSTONE_DOCS
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-600 dark:text-zinc-400">
            Structured documentation template ready for CMI Careband — add full capstone writeup
            anytime
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenDocsModal}
            className="inline-flex items-center gap-1.5 border border-emerald-700/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-600 hover:text-white dark:border-green-500/45 dark:text-[#22C55E] dark:hover:bg-[#22C55E] dark:hover:text-black"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            EXPAND READER
          </button>
          <span className="hidden font-mono text-xs tracking-wider text-emerald-700/75 sm:inline dark:text-green-500/70">
            &gt;&gt; CAPSTONE_ARCHIVE_04
          </span>
        </div>
      </div>

      <CapstoneDocsContent />
    </section>
  );
}
