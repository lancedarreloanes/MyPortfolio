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
  title: string;
  shortLabel: string;
}

const CHAPTERS: ChapterMeta[] = [
  { id: 'overview', num: '01', title: 'Overview & Problem Statement', shortLabel: 'Overview' },
  { id: 'visuals', num: '02', title: 'Live Frontend & Screenshots', shortLabel: 'Live Frontend Pics' },
  { id: 'what-i-do', num: '03', title: 'My Role & What I Do', shortLabel: 'What I Do' },
  { id: 'what-i-built', num: '04', title: 'What I Built (Core Modules)', shortLabel: 'What I Built' },
  { id: 'architecture', num: '05', title: 'System Architecture & Data Flow', shortLabel: 'Architecture' },
  { id: 'challenges', num: '06', title: 'Challenges & Trade-Offs', shortLabel: 'Challenges' },
  { id: 'build-log', num: '07', title: 'Build Log & Verification', shortLabel: 'Build Log & QA' },
];

export function CapstoneDocsContent({ inModal = false }: { inModal?: boolean }) {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('overview');
  const [showAllChapters, setShowAllChapters] = useState(false);
  const [moduleFilter, setModuleFilter] = useState<'All' | CapstoneModule['category']>('All');
  const [selectedNodeId, setSelectedNodeId] = useState(CAPSTONE_DATA.architecture.nodes[0].id);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Live frontend gallery & lightbox state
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
    moduleFilter === 'All'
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
        caption: 'Custom live frontend / capstone documentation screenshot uploaded in browser preview.',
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
    <div className="space-y-8">
      {/* Capstone Hero Header Card */}
      <div className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-sm sm:p-8 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-600/20 bg-blue-50 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
              {CAPSTONE_DATA.codename}
            </span>
            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              {CAPSTONE_DATA.status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllChapters((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Layers className="h-3.5 w-3.5" />
              {showAllChapters ? 'Focused Chapter View' : 'Read All Chapters'}
            </button>
            <a
              href={CAPSTONE_DATA.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-400 dark:text-zinc-950 dark:hover:bg-sky-300"
            >
              <Globe className="h-3.5 w-3.5" />
              Live Frontend
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
            <a
              href={CAPSTONE_DATA.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-300 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              Repository
            </a>
          </div>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          {CAPSTONE_DATA.title}
        </h3>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
          {CAPSTONE_DATA.tagline}
        </p>

        <dl className="mt-6 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-white/10">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
              My Role
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
              Timeline
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.timeline}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
              Scope
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {CAPSTONE_DATA.teamStructure}
            </dd>
          </div>
        </dl>
      </div>

      {/* Prominent Live Frontend & Visual Gallery Strip (Always accessible, also Chapter 02) */}
      <div className="glass-card rounded-3xl border border-slate-200/90 p-5 shadow-sm sm:p-7 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              <Images className="h-4 w-4" />
              Live Frontend & Documentation Visuals
            </div>
            <h4 className="mt-1 text-lg font-bold text-slate-950 sm:text-xl dark:text-white">
              Interactive screenshots, architecture view & live embed
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-[#FAF9F6] p-1 dark:border-white/10 dark:bg-zinc-950">
              <button
                type="button"
                onClick={() => setPreviewTab('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  previewTab === 'gallery'
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <Images className="h-3.5 w-3.5" />
                Screenshots ({galleryItems.length})
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('live-embed')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  previewTab === 'live-embed'
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                Live Frontend Embed
              </button>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-600/25 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400/20">
              <ImagePlus className="h-3.5 w-3.5" />
              Add Doc Pics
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
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* Featured Visual Viewport */}
            <div className="lg:col-span-8">
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-lg dark:border-white/10">
                <img
                  src={activeVisual.imageUrl}
                  alt={activeVisual.alt}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full screen image preview"
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/85"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom
                </button>
                <div className="border-t border-white/10 bg-zinc-950/95 px-4 py-3.5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-sky-400">
                      {activeVisual.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeVisual.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h5 className="mt-1 text-sm font-bold sm:text-base">{activeVisual.title}</h5>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{activeVisual.caption}</p>
                </div>
              </div>
            </div>

            {/* Thumbnail Selector Column */}
            <div className="flex flex-col gap-3 lg:col-span-4">
              {galleryItems.map((item, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`group flex items-center gap-3 rounded-2xl border p-2.5 text-left transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/25 dark:border-sky-400 dark:bg-sky-400/10 dark:ring-sky-400/25'
                        : 'border-slate-200/80 bg-[#FAF9F6] hover:border-slate-300 dark:border-white/10 dark:bg-zinc-950 dark:hover:border-white/20'
                    }`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      className="h-16 w-24 shrink-0 rounded-xl border border-slate-200/70 object-cover dark:border-white/10"
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                        {item.category}
                      </span>
                      <p className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-zinc-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500 dark:text-zinc-400">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              })}

              <div className="mt-auto rounded-2xl border border-dashed border-slate-300/90 bg-[#FAF9F6] p-3.5 text-[11px] text-slate-600 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-400">
                <p className="font-semibold text-slate-800 dark:text-zinc-200">
                  Add permanent documentation pics:
                </p>
                <p className="mt-1">
                  Drop screenshots into{' '}
                  <code className="rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[10px] dark:bg-zinc-800">
                    public/images/capstone/
                  </code>{' '}
                  and list them in{' '}
                  <code className="rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[10px] dark:bg-zinc-800">
                    visualGallery
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="url"
                value={customLiveUrl}
                onChange={(e) => setCustomLiveUrl(e.target.value)}
                placeholder="Paste your live capstone frontend URL (e.g. https://your-capstone.vercel.app)"
                className="min-w-[260px] flex-1 rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2 font-mono text-xs text-slate-900 outline-none focus:border-blue-600 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-400"
              />
              {customLiveUrl && (
                <a
                  href={customLiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
                >
                  Open Tab
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {customLiveUrl.startsWith('https://') || customLiveUrl.startsWith('http://') ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-zinc-950">
                <iframe
                  title="Live Capstone Frontend Preview"
                  src={customLiveUrl}
                  className="h-[440px] w-full"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#FAF9F6] p-6 text-center dark:border-white/15 dark:bg-zinc-950">
                <Monitor className="h-8 w-8 text-blue-600 dark:text-sky-400" />
                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Live Frontend Embed Ready
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-zinc-400">
                  Enter your deployed capstone URL above (or set{' '}
                  <code className="font-mono">liveFrontendEmbedUrl</code> in{' '}
                  <code className="font-mono">portfolioData.ts</code>) to render the interactive app
                  directly inside your documentation.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Two-column Documentation Shell */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Sticky Table of Contents Sidebar */}
        <aside className={`lg:col-span-4 ${inModal ? '' : 'lg:sticky lg:top-22'}`}>
          <div className="glass-card rounded-2xl border border-slate-200/90 p-4 shadow-xs dark:border-white/10">
            <div className="mb-3 flex items-center justify-between px-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Documentation Index
              </span>
              <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                {CHAPTERS.length} Chapters
              </span>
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
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? 'bg-slate-950 font-semibold text-white shadow-xs dark:bg-white dark:text-zinc-950'
                        : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isSelected
                          ? 'text-sky-300 dark:text-blue-600'
                          : 'text-slate-400 dark:text-zinc-500'
                      }`}
                    >
                      {chapter.num}
                    </span>
                    <span className="truncate">{chapter.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-3 text-xs text-slate-600 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400">
              <p className="font-semibold text-slate-800 dark:text-zinc-200">
                Customize Your Capstone
              </p>
              <p className="mt-1 leading-relaxed">
                Edit{' '}
                <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[11px] dark:bg-zinc-800">
                  src/data/portfolioData.ts
                </code>{' '}
                to update chapters, screenshots, metrics, and diagram nodes.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Documentation Reader Canvas */}
        <div className="space-y-6 lg:col-span-8">
          {/* Chapter 01: Overview */}
          {shouldRender('overview') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <FileText className="h-4 w-4" />
                Chapter 01 · Overview & Problem Statement
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Why we built it & measurable impact
              </h4>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-4 dark:border-white/10 dark:bg-zinc-950/80">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    The Problem
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {CAPSTONE_DATA.overview.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-4 dark:border-white/10 dark:bg-zinc-950/80">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    The Solution
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {CAPSTONE_DATA.overview.solutionApproach}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Target Users
                </h5>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {CAPSTONE_DATA.overview.targetUsers.map((user) => (
                    <li
                      key={user}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-slate-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {user}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CAPSTONE_DATA.overview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-3.5 dark:border-white/10 dark:bg-zinc-950"
                  >
                    <div className="text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                      {metric.label}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-zinc-400">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Chapter 02: Visual Showcase Chapter Summary */}
          {shouldRender('visuals') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <Images className="h-4 w-4" />
                Chapter 02 · Live Frontend & UI Documentation
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Visual walkthrough of the shipped application
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Click any visual card below to inspect the live frontend interface, light/dark
                field views, and architectural flow in full-screen zoom mode.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedImageIdx(idx);
                      setLightboxOpen(true);
                    }}
                    className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAF9F6] text-left transition hover:-translate-y-0.5 hover:border-blue-500/50 dark:border-white/10 dark:bg-zinc-950 dark:hover:border-sky-400/50"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="p-3">
                      <span className="font-mono text-[10px] font-semibold text-blue-600 dark:text-sky-400">
                        {item.category}
                      </span>
                      <h5 className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-zinc-100">
                        {item.title}
                      </h5>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Chapter 03: What I Do */}
          {shouldRender('what-i-do') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <Wrench className="h-4 w-4" />
                Chapter 03 · My Role & What I Do
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Engineering ownership & daily execution
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {CAPSTONE_DATA.whatIDo.intro}
              </p>

              <div className="mt-6 space-y-4">
                {CAPSTONE_DATA.whatIDo.responsibilities.map((resp) => (
                  <div
                    key={resp.area}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-4 sm:p-5 dark:border-white/10 dark:bg-zinc-950"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                        {resp.area}
                      </h5>
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-sky-400">
                        {resp.ownershipPercent}% Ownership
                      </span>
                    </div>

                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-500 dark:from-sky-400 dark:to-emerald-400"
                        style={{ width: `${resp.ownershipPercent}%` }}
                      />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {resp.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {resp.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Chapter 04: What I Built */}
          {shouldRender('what-i-built') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                    <Sparkles className="h-4 w-4" />
                    Chapter 04 · What I Built
                  </div>
                  <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                    Core production modules delivered
                  </h4>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Frontend', 'Backend', 'Security', 'Infrastructure'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setModuleFilter(cat)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          moduleFilter === cat
                            ? 'bg-slate-950 text-white dark:bg-white dark:text-zinc-950'
                            : 'border border-slate-200 bg-[#FAF9F6] text-slate-600 hover:text-slate-950 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {CAPSTONE_DATA.whatIBuilt.intro}
              </p>

              <div className="mt-6 grid gap-4">
                {filteredModules.map((mod) => (
                  <article
                    key={mod.id}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 dark:border-white/10 dark:bg-zinc-950"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-blue-600/20 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                          {mod.category}
                        </span>
                        <h5 className="text-base font-bold text-slate-950 dark:text-white">
                          {mod.name}
                        </h5>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <Check className="h-3 w-3" />
                        {mod.status}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {mod.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {mod.keyDetails.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-zinc-300"
                        >
                          <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-sky-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {mod.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Chapter 05: Interactive Architecture */}
          {shouldRender('architecture') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <Code2 className="h-4 w-4" />
                Chapter 05 · Interactive System Architecture
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                How data flows across tiers
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {CAPSTONE_DATA.architecture.intro}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {CAPSTONE_DATA.architecture.nodes.map((node) => {
                  const active = node.id === selectedNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/80 shadow-xs ring-1 ring-blue-600/30 dark:border-sky-400 dark:bg-sky-400/10 dark:ring-sky-400/30'
                          : 'border-slate-200 bg-[#FAF9F6] hover:border-slate-300 dark:border-white/10 dark:bg-zinc-950 dark:hover:border-white/25'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                        {node.layer}
                      </span>
                      <span className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">
                        {node.title}
                      </span>
                      <span className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
                        {node.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 dark:border-white/10 dark:bg-zinc-950">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold text-blue-600 dark:text-sky-400">
                      {selectedNode.layer}
                    </span>
                    <h5 className="text-lg font-bold text-slate-950 dark:text-white">
                      {selectedNode.title}
                    </h5>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {selectedNode.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs text-slate-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    Data Flow:{' '}
                  </span>
                  {selectedNode.dataFlow}
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-zinc-950 text-zinc-100">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {CAPSTONE_DATA.architecture.codeSnippetTitle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition hover:bg-white/10"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-100">
                  <code>{CAPSTONE_DATA.architecture.codeSnippet}</code>
                </pre>
              </div>
            </section>
          )}

          {/* Chapter 06: Challenges & Trade-offs */}
          {shouldRender('challenges') && (
            <section className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <ShieldCheck className="h-4 w-4" />
                Chapter 06 · Challenges & Engineering Decisions
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Hard problems solved during the build
              </h4>

              <div className="mt-5 space-y-4">
                {CAPSTONE_DATA.challenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 dark:border-white/10 dark:bg-zinc-950"
                  >
                    <h5 className="text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h5>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                          Challenge
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                          {item.problem}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                          Engineering Fix
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                          {item.solution}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Outcome
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                          {item.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Chapter 07: Build Log & Verification */}
          {shouldRender('build-log') && (
            <section
              id="capstone-verification"
              className="glass-card rounded-3xl border border-slate-200/90 p-6 shadow-xs sm:p-8 dark:border-white/10"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <BookOpen className="h-4 w-4" />
                Chapter 07 · Build Log & Verification
              </div>
              <h4 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Development timeline & QA verification
              </h4>

              <ol className="mt-6 space-y-4 border-l border-slate-200 pl-5 dark:border-white/15">
                {CAPSTONE_DATA.buildLog.map((milestone) => (
                  <li key={milestone.phase} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 dark:border-zinc-900 dark:bg-sky-400" />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-600 dark:text-sky-400">
                        {milestone.phase}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-zinc-500">
                        · {milestone.timeframe}
                      </span>
                    </div>
                    <h5 className="mt-1 text-base font-bold text-slate-950 dark:text-white">
                      {milestone.title}
                    </h5>
                    <ul className="mt-1.5 space-y-1">
                      {milestone.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400"
                        >
                          • {h}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Verification & Test Suites
                </h5>
                <div className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 dark:divide-white/10 dark:border-white/10">
                  {CAPSTONE_DATA.verificationSummary.map((row) => (
                    <div
                      key={row.suiteName}
                      className="flex flex-col justify-between gap-2 bg-[#FAF9F6] px-4 py-3 sm:flex-row sm:items-center dark:bg-zinc-950"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                          {row.suiteName}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-zinc-400">{row.notes}</div>
                      </div>
                      <span className="w-fit rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                        {row.result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Previous / Next chapter pagination when in focused mode */}
          {!showAllChapters && (
            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveChapter(CHAPTERS[Math.max(0, activeIndex - 1)].id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous Chapter
              </button>

              <span className="font-mono text-xs text-slate-500 dark:text-zinc-500">
                {activeIndex + 1} / {CHAPTERS.length}
              </span>

              <button
                type="button"
                disabled={activeIndex === CHAPTERS.length - 1}
                onClick={() =>
                  setActiveChapter(CHAPTERS[Math.min(CHAPTERS.length - 1, activeIndex + 1)].id)
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Next Chapter
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightboxOpen && activeVisual && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Documentation screenshot lightbox"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-white">
              <div>
                <span className="font-mono text-[11px] text-sky-400">{activeVisual.category}</span>
                <h5 className="text-sm font-bold sm:text-base">{activeVisual.title}</h5>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIdx(
                      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIdx((prev) => (prev + 1) % galleryItems.length)
                  }
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-zinc-950 hover:bg-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <img
              src={activeVisual.imageUrl}
              alt={activeVisual.alt}
              className="max-h-[75vh] w-full bg-zinc-950 object-contain"
            />
            <p className="border-t border-white/10 px-5 py-3 text-xs text-zinc-300">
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
      className="border-b border-slate-200/80 bg-slate-100/50 py-16 sm:py-24 dark:border-white/10 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              02 · Capstone Documentation & Live Visuals
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Deep dive into my capstone build
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              Live frontend screenshots, interactive UI previews, system architecture diagrams,
              what I owned, and every verification check.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDocsModal}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-zinc-800"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Expand Full Docs Reader
          </button>
        </div>

        <CapstoneDocsContent />
      </div>
    </section>
  );
}
