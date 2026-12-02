import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Camera, RotateCcw, Sparkles, Upload } from 'lucide-react';

interface HoverPortraitProps {
  defaultPrimarySrc: string;
  defaultHoverSrc: string;
  altPrimary: string;
  altHover: string;
  idleBadge: string;
  hoverBadge: string;
}

export function HoverPortrait({
  defaultPrimarySrc,
  defaultHoverSrc,
  altPrimary,
  altHover,
  idleBadge,
  hoverBadge,
}: HoverPortraitProps) {
  const [isActive, setIsActive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [showCustomizer, setShowCustomizer] = useState(false);

  const [customPrimary, setCustomPrimary] = useState<string | null>(null);
  const [customHover, setCustomHover] = useState<string | null>(null);

  const primaryObjectUrl = useRef<string | null>(null);
  const hoverObjectUrl = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (primaryObjectUrl.current) URL.revokeObjectURL(primaryObjectUrl.current);
      if (hoverObjectUrl.current) URL.revokeObjectURL(hoverObjectUrl.current);
    };
  }, []);

  const primarySrc = customPrimary ?? defaultPrimarySrc;
  const hoverSrc = customHover ?? defaultHoverSrc;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-yRatio * 6).toFixed(2)),
      y: Number((xRatio * 6).toFixed(2)),
    });
  };

  const resetPointer = () => {
    setIsActive(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleUpload = (slot: 'primary' | 'hover') => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (slot === 'primary') {
      if (primaryObjectUrl.current) URL.revokeObjectURL(primaryObjectUrl.current);
      primaryObjectUrl.current = url;
      setCustomPrimary(url);
    } else {
      if (hoverObjectUrl.current) URL.revokeObjectURL(hoverObjectUrl.current);
      hoverObjectUrl.current = url;
      setCustomHover(url);
    }
  };

  const resetCustomPhotos = () => {
    if (primaryObjectUrl.current) URL.revokeObjectURL(primaryObjectUrl.current);
    if (hoverObjectUrl.current) URL.revokeObjectURL(hoverObjectUrl.current);
    primaryObjectUrl.current = null;
    hoverObjectUrl.current = null;
    setCustomPrimary(null);
    setCustomHover(null);
  };

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* Subtle ambient glow behind portrait */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 rounded-3xl blur-2xl transition-opacity duration-500 ${
          isActive
            ? 'bg-gradient-to-tr from-blue-500/30 via-teal-400/20 to-indigo-500/30 opacity-100 dark:from-sky-400/25 dark:via-indigo-500/20 dark:to-emerald-400/20'
            : 'bg-gradient-to-tr from-slate-400/20 via-transparent to-blue-500/15 opacity-70 dark:from-sky-500/10 dark:to-indigo-500/10'
        }`}
      />

      {/* Interactive hover frame */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isActive}
        aria-label="Interactive developer portrait. Hover, focus, or click to swap portrait photo."
        onMouseEnter={() => setIsActive(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetPointer}
        onFocus={() => setIsActive(true)}
        onBlur={resetPointer}
        onClick={() => setIsActive((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsActive((prev) => !prev);
          }
        }}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-2xl shadow-slate-900/10 transition-[transform,border-color,box-shadow] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-white/15 dark:shadow-black/60 dark:focus-visible:ring-sky-400"
      >
        {/* Primary portrait */}
        <img
          src={primarySrc}
          alt={altPrimary}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
            isActive ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        {/* Hover alternate portrait */}
        <img
          src={hoverSrc}
          alt={altHover}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
            isActive ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
          }`}
        />

        {/* Subtle bottom vignette for crisp badge legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
        />

        {/* Top-left state pill */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-all duration-300">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              isActive ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-sky-400'
            }`}
          />
          <span className="font-mono tracking-tight">{isActive ? hoverBadge : idleBadge}</span>
        </div>

        {/* Bottom bar inside portrait */}
        <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 text-xs text-white/90">
          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            <span className="font-mono text-[11px]">
              {isActive ? 'Frame 02 / 02' : 'Frame 01 / 02'}
            </span>
          </div>
          <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/80 backdrop-blur-md">
            Hover or tap
          </span>
        </div>
      </div>

      {/* Live local photo preview bar */}
      <div className="mt-3 flex items-center justify-between px-1">
        <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">
          SYS.PORTRAIT // DUAL-FRAME
        </span>
        <button
          type="button"
          onClick={() => setShowCustomizer((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-blue-600 transition hover:bg-blue-50 dark:text-sky-400 dark:hover:bg-sky-400/10"
        >
          <Camera className="h-3.5 w-3.5" />
          {showCustomizer ? 'Hide photo tester' : 'Test your own photos'}
        </button>
      </div>

      {showCustomizer && (
        <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs shadow-lg dark:border-white/10 dark:bg-zinc-900">
          <p className="mb-2.5 text-slate-600 dark:text-zinc-400">
            Select two local photos to preview your hover swap instantly. To save permanently, replace{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-zinc-800 dark:text-zinc-200">
              public/images/avatar-primary.jpg
            </code>{' '}
            and{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-zinc-800 dark:text-zinc-200">
              avatar-hover.jpg
            </code>
            .
          </p>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-2.5 py-2 font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-sky-400 dark:hover:text-sky-300">
              <Upload className="h-3.5 w-3.5" />
              <span>Primary Pic</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('primary')} />
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-2.5 py-2 font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-sky-400 dark:hover:text-sky-300">
              <Upload className="h-3.5 w-3.5" />
              <span>Hover Pic</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('hover')} />
            </label>
          </div>
          {(customPrimary || customHover) && (
            <button
              type="button"
              onClick={resetCustomPhotos}
              className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3 w-3" />
              Reset to default studio portraits
            </button>
          )}
        </div>
      )}
    </div>
  );
}
