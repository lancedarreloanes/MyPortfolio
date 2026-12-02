import { useState, type MouseEvent } from 'react';

interface HoverPortraitProps {
  defaultPrimarySrc: string;
  defaultHoverSrc: string;
  altPrimary: string;
  altHover: string;
}

export function HoverPortrait({
  defaultPrimarySrc,
  defaultHoverSrc,
  altPrimary,
  altHover,
}: HoverPortraitProps) {
  const [isActive, setIsActive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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
          src={defaultPrimarySrc}
          alt={altPrimary}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-[50%_45%] transition-all duration-500 ease-out ${
            isActive ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        <img
          src={defaultHoverSrc}
          alt={altHover}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover object-[50%_100%] transition-all duration-500 ease-out ${
            isActive ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
          }`}
        />

        {/* Subtle Sharingan crimson glint flare on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-red-600/25 blur-2xl transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-500">
          肖像 // DUAL_PORTRAIT
        </span>
        <span className="font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-500">
          HOVER / TAP
        </span>
      </div>
    </div>
  );
}
