interface FeatherSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  blur: string;
  rotate: number;
}

const FEATHERS: FeatherSpec[] = [
  { left: '14%', size: 34, duration: '19s', delay: '-2s', blur: 'blur-[1px]', rotate: -18 },
  { left: '38%', size: 22, duration: '24s', delay: '-9s', blur: 'blur-[0.5px]', rotate: 24 },
  { left: '62%', size: 38, duration: '21s', delay: '-14s', blur: 'blur-[1.5px]', rotate: -12 },
  { left: '82%', size: 26, duration: '17s', delay: '-5s', blur: 'blur-[0.5px]', rotate: 32 },
  { left: '92%', size: 30, duration: '26s', delay: '-18s', blur: 'blur-[1.5px]', rotate: -26 },
];

export function AnimeAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Atmospheric misty glow */}
      <div className="ambient-hero-glow absolute inset-0" />

      {/* Soft top-right smoky silhouette aura */}
      <div className="absolute -top-28 right-0 h-96 w-96 rounded-full bg-red-700/10 blur-3xl dark:bg-red-600/12" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-red-800/8 blur-3xl dark:bg-red-700/10" />

      {/* Subtle drifting crimson feathers */}
      {FEATHERS.map((f, idx) => (
        <svg
          key={idx}
          viewBox="0 0 64 64"
          fill="none"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
          className={`animate-feather absolute -top-16 opacity-35 dark:opacity-55 ${f.blur}`}
        >
          <path
            d="M54 8C34 12 18 28 10 54C24 48 42 34 54 8Z"
            fill="currentColor"
            className="text-red-700/50 dark:text-red-600/65"
          />
          <path
            d="M10 54C22 40 36 24 54 8"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-red-900/60 dark:text-red-400/70"
          />
        </svg>
      ))}
    </div>
  );
}
