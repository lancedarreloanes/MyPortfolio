import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Camera, RotateCcw, Upload } from 'lucide-react';
import { MangekyoCrest } from './AkatsukiMotifs';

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
      x: Number((-yRatio * 5).toFixed(2)),
      y: Number((xRatio * 5).toFixed(2)),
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
    <div className="relative flex h-full flex-col justify-between">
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
        className={`group relative aspect-[4/4.4] w-full cursor-pointer overflow-hidden border bg-zinc-950 transition-all duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
          isActive
            ? 'border-red-600 shadow-[0_0_28px_rgba(220,38,38,0.28)] dark:border-red-500'
            : 'border-stone-900/30 shadow-xl dark:border-white/25'
        }`}
      >
        {/* Corner anime editorial ticks */}
        <span className="pointer-events-none absolute top-0 left-0 z-10 h-3.5 w-3.5 border-t-2 border-l-2 border-red-600 dark:border-red-500" />
        <span className="pointer-events-none absolute right-0 bottom-0 z-10 h-3.5 w-3.5 border-r-2 border-b-2 border-red-600 dark:border-red-500" />

        <img
          src={primarySrc}
          alt={altPrimary}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
            customPrimary ? 'object-center' : 'object-[50%_100%]'
          } ${isActive ? 'scale-105 opacity-0' : 'scale-100 opacity-100'}`}
        />

        <img
          src={hoverSrc}
          alt={altHover}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
            customHover ? 'object-center' : 'object-[50%_45%]'
          } ${isActive ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'}`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />

        {/* Top-left editorial badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-xs">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              isActive ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-zinc-300'
            }`}
          />
          <span>{isActive ? hoverBadge : idleBadge}</span>
        </div>

        {/* Subtle Sharingan crimson glint flare on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-red-600/30 blur-2xl transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Bottom bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[10px] text-white/90">
          <span className="flex items-center gap-1.5 border border-white/20 bg-black/75 px-2 py-0.5">
            <MangekyoCrest
              className={`h-3.5 w-3.5 text-red-500 transition-transform duration-700 ${
                isActive ? 'rotate-180' : 'rotate-0'
              }`}
            />
            {isActive ? 'FRAME_02/02' : 'FRAME_01/02'}
          </span>
          <span className="border border-red-500/45 bg-black/75 px-2 py-0.5 text-red-300">
            HOVER / TAP
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-500">
          肖像 // DUAL_PORTRAIT
        </span>
        <button
          type="button"
          onClick={() => setShowCustomizer((prev) => !prev)}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-red-700 hover:underline dark:text-red-400"
        >
          <Camera className="h-3 w-3" />
          {showCustomizer ? 'CLOSE TESTER' : 'SWAP YOUR PHOTOS'}
        </button>
      </div>

      {showCustomizer && (
        <div className="anime-panel mt-2 border p-3 font-mono text-[11px]">
          <p className="mb-2 text-stone-600 dark:text-zinc-400">
            Test your 2 photos live, or save permanently to{' '}
            <code className="text-red-700 dark:text-red-400">public/images/avatar-primary.jpg</code> &amp;{' '}
            <code className="text-red-700 dark:text-red-400">avatar-hover.jpg</code>.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer items-center justify-center gap-1.5 border border-dashed border-stone-900/30 bg-red-700/5 px-2 py-1.5 font-semibold text-stone-800 hover:border-red-700 dark:border-white/25 dark:text-zinc-200 dark:hover:border-red-500">
              <Upload className="h-3 w-3 text-red-600 dark:text-red-400" />
              <span>PRIMARY</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('primary')} />
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-1.5 border border-dashed border-stone-900/30 bg-red-700/5 px-2 py-1.5 font-semibold text-stone-800 hover:border-red-700 dark:border-white/25 dark:text-zinc-200 dark:hover:border-red-500">
              <Upload className="h-3 w-3 text-red-600 dark:text-red-400" />
              <span>HOVER</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('hover')} />
            </label>
          </div>
          {(customPrimary || customHover) && (
            <button
              type="button"
              onClick={resetCustomPhotos}
              className="mt-2 flex w-full items-center justify-center gap-1 border border-stone-900/20 py-1 text-[10px] text-stone-600 dark:border-white/20 dark:text-zinc-400"
            >
              <RotateCcw className="h-3 w-3" />
              RESET DEFAULT
            </button>
          )}
        </div>
      )}
    </div>
  );
}
