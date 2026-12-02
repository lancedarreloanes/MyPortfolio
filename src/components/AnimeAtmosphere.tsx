import { AkatsukiCloudIcon, CrowSilhouette } from './AkatsukiMotifs';

interface FeatherSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  blur: string;
  isCrow?: boolean;
}

const DRIFT_ITEMS: FeatherSpec[] = [
  { left: '12%', size: 32, duration: '19s', delay: '-2s', blur: 'blur-[0.8px]' },
  { left: '28%', size: 28, duration: '25s', delay: '-11s', blur: 'blur-[0.4px]', isCrow: true },
  { left: '46%', size: 22, duration: '23s', delay: '-8s', blur: 'blur-[0.5px]' },
  { left: '66%', size: 36, duration: '21s', delay: '-15s', blur: 'blur-[1px]' },
  { left: '78%', size: 30, duration: '27s', delay: '-6s', blur: 'blur-[0.5px]', isCrow: true },
  { left: '90%', size: 28, duration: '18s', delay: '-4s', blur: 'blur-[0.6px]' },
];

export function AnimeAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Atmospheric smoky mist */}
      <div className="ambient-hero-glow absolute inset-0" />

      {/* Akatsuki crimson moonlight aura */}
      <div className="absolute -top-24 right-8 h-88 w-88 rounded-full bg-red-700/12 blur-3xl dark:bg-red-600/16" />
      <div className="absolute bottom-8 left-1/4 h-72 w-72 rounded-full bg-red-900/10 blur-3xl dark:bg-red-800/12" />

      {/* Subtle watermarked Akatsuki cloud motifs */}
      <div className="absolute top-20 right-10 opacity-[0.06] dark:opacity-[0.07]">
        <AkatsukiCloudIcon className="h-28 w-48" />
      </div>
      <div className="absolute bottom-24 left-72 hidden opacity-[0.05] lg:block dark:opacity-[0.06]">
        <AkatsukiCloudIcon className="h-24 w-40 -rotate-6" />
      </div>

      {/* Drifting crimson feathers and crow silhouettes */}
      {DRIFT_ITEMS.map((item, idx) =>
        item.isCrow ? (
          <div
            key={idx}
            style={{
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
            className={`animate-feather absolute -top-16 opacity-25 dark:opacity-35 ${item.blur}`}
          >
            <CrowSilhouette className="h-full w-full text-stone-800 dark:text-zinc-500" />
          </div>
        ) : (
          <svg
            key={idx}
            viewBox="0 0 64 64"
            fill="none"
            style={{
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
            className={`animate-feather absolute -top-16 opacity-35 dark:opacity-55 ${item.blur}`}
          >
            <path
              d="M54 8C34 12 18 28 10 54C24 48 42 34 54 8Z"
              fill="currentColor"
              className="text-red-700/55 dark:text-red-600/70"
            />
            <path
              d="M10 54C22 40 36 24 54 8"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-red-900/65 dark:text-red-400/75"
            />
          </svg>
        )
      )}
    </div>
  );
}
