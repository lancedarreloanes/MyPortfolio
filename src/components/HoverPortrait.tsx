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
    <div className="relative h-full flex flex-col justify-between">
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
        className={`group relative aspect-[4/4.4] w-full cursor-pointer overflow-hidden border bg-zinc-950 transition-all duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
          isActive
            ? 'border-emerald-500 shadow-[0_0_24px_rgba(34,197,94,0.28)] dark:border-[#22C55E]'
            : 'border-emerald-700/45 shadow-lg dark:border-green-500/40'
        }`}
      >
        <img
          src={primarySrc}
          alt={altPrimary}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
            isActive ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        <img
          src={hoverSrc}
          alt={altHover}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
            isActive ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
          }`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
        />

        {/* Top-left terminal badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 border border-green-500/40 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-xs">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              isActive ? 'bg-[#22C55E] shadow-[0_0_8px_#22C55E]' : 'bg-emerald-400/70'
            }`}
          />
          <span>{isActive ? hoverBadge : idleBadge}</span>
        </div>

        {/* Bottom bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between font-mono text-[10px] text-white/90">
          <span className="flex items-center gap-1 border border-green-500/30 bg-black/70 px-2 py-0.5">
            <Sparkles className="h-3 w-3 text-[#22C55E]" />
            {isActive ? 'IMG_02/02' : 'IMG_01/02'}
          </span>
          <span className="border border-green-500/30 bg-black/70 px-2 py-0.5 text-green-300">
            HOVER / TAP
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-wider text-slate-500 dark:text-green-500/60">
          PORTRAIT // DUAL_FRAME
        </span>
        <button
          type="button"
          onClick={() => setShowCustomizer((prev) => !prev)}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-700 hover:underline dark:text-[#22C55E]"
        >
          <Camera className="h-3 w-3" />
          {showCustomizer ? 'CLOSE TESTER' : 'SWAP YOUR PHOTOS'}
        </button>
      </div>

      {showCustomizer && (
        <div className="cyber-panel mt-2 border p-3 font-mono text-[11px]">
          <p className="mb-2 text-slate-600 dark:text-zinc-400">
            Test your 2 photos live, or save permanently to{' '}
            <code className="text-emerald-700 dark:text-[#22C55E]">public/images/avatar-primary.jpg</code> &amp;{' '}
            <code className="text-emerald-700 dark:text-[#22C55E]">avatar-hover.jpg</code>.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer items-center justify-center gap-1.5 border border-dashed border-emerald-700/40 bg-emerald-500/5 px-2 py-1.5 font-semibold text-emerald-800 hover:border-emerald-600 dark:border-green-500/40 dark:text-green-300">
              <Upload className="h-3 w-3" />
              <span>PRIMARY</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('primary')} />
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-1.5 border border-dashed border-emerald-700/40 bg-emerald-500/5 px-2 py-1.5 font-semibold text-emerald-800 hover:border-emerald-600 dark:border-green-500/40 dark:text-green-300">
              <Upload className="h-3 w-3" />
              <span>HOVER</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleUpload('hover')} />
            </label>
          </div>
          {(customPrimary || customHover) && (
            <button
              type="button"
              onClick={resetCustomPhotos}
              className="mt-2 flex w-full items-center justify-center gap-1 border border-emerald-800/20 py-1 text-[10px] text-slate-600 dark:border-green-500/25 dark:text-zinc-400"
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
